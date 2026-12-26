"""Pasang rekaman suara ke ucapan, lalu susun gerak mulutnya.
Satu berkas per ucapan:   python -m mesin.suara.pasang --cerita x --ucapan l01 --berkas suara.mp3
Tambahkan --asal "mesin/nama suara/pengaturan" supaya asal rekamannya tercatat di suara/<id>.json.
Satu berkas semua dialog: python -m mesin.suara.pasang --cerita x --berkas dialog.mp3 --batas batas.json     batas: [["l01", 0.0, 3.6], ...] detik
Bahasa Indonesia dibaca dari ejaannya. Bahasa lain memakai cerita/<id>/bunyi-kata.json: { "kata": "KELAS KELAS" }. Mulutnya perkiraan, bukan pengukuran fonem."""
import argparse, hashlib, json, re, subprocess, sys, tempfile, unicodedata
from pathlib import Path
import numpy as np, soundfile as sf
from . import viseme
SR = 48000; VOKAL = {'AA', 'EH', 'IY', 'OH', 'UW', 'AX'}
GABUNG = {'ng': 'KG', 'ny': 'TD', 'sy': 'SH', 'kh': 'KG'}
def bunyi(teks):
    """Ejaan Indonesia -> kelas bunyi berurutan."""
    t = ''.join(c for c in unicodedata.normalize('NFKD', teks.lower()) if not unicodedata.combining(c)); return [GABUNG[m] if m in GABUNG else viseme.HURUF[m] for m in re.findall('ng|ny|sy|kh|[a-z]', t) if m in GABUNG or m in viseme.HURUF]
def aktif(x, sr, langkah=0.01, celah=0.12):
    """Bagian yang berbunyi, sebagai [(mulai, akhir)] detik. Celah pendek di dalam kata disambung."""
    n = int(sr * langkah); e = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)); a = np.flatnonzero(e > max(np.percentile(e, 95) * 0.06, 1e-4)); R = []
    for i in a:
        if R and i * langkah - R[-1][1] <= celah: R[-1][1] = (i + 1) * langkah
        else: R.append([i * langkah, (i + 1) * langkah])
    return [(p, q) for p, q in R if q - p >= 0.03]
def bobot(k): return sum(1.0 if b in VOKAL else 0.6 for b in k)
def kata(teks, kamus=None):
    """[(bunyi satu kata, diikuti tanda baca)]. kamus {kata: "KELAS KELAS"} untuk bahasa yang ejaannya tidak sama dengan bunyinya."""
    def b1(w):
        if kamus is None: return bunyi(w)
        k = re.sub(r"[^a-z']", '', w.lower().replace('’', "'")).strip("'")
        if k and k not in kamus: raise ValueError(f'kata "{k}" belum ada di kamus bunyi')
        return [viseme.kelas(x) for x in kamus[k].split()] if k else []
    return [(b, bool(re.search(r'[.,;:?!…–—]', w))) for w in teks.split() if (b := b1(w))]
def bagi(K, bagian):
    """Pasangkan kata utuh ke bagian berbunyi, berurutan: lama bagian harus sepadan dengan isi katanya, dan jeda sebaiknya jatuh di tanda baca. Mengembalikan [(bunyi, bagian)]."""
    bagian = [list(b) for b in bagian]
    while len(bagian) > len(K): i = min(range(len(bagian) - 1), key=lambda i: bagian[i + 1][0] - bagian[i][1]); bagian[i][1] = bagian.pop(i + 1)[1]
    c = np.concatenate([[0], np.cumsum([bobot(k) for k, _ in K])]); L = np.array([q - p for p, q in bagian]); c = c / c[-1]; L = L / L.sum(); n, m = len(K), len(bagian); D = np.full((m + 1, n + 1), np.inf); D[0, 0] = 0; asal = np.zeros((m + 1, n + 1), int)
    for g in range(1, m + 1):
        for z in range(g, n - (m - g) + 1):
            for a in range(g - 1, z):
                v = D[g - 1, a] + (c[z] - c[a] - L[g - 1]) ** 2 + (0.02 if z < n and not K[z - 1][1] else 0)
                if v < D[g, z]: D[g, z], asal[g, z] = v, a
    R, z = [], n
    for g in range(m, 0, -1): a = asal[g, z]; R.append(([b for k, _ in K[a:z] for b in k], tuple(bagian[g - 1]))); z = a
    return R[::-1]
def sebar(teks, bagian, kamus=None):
    """Potongan [(bunyi, mulai, akhir)]: di tiap bagian, waktu dibagi menurut bobot bunyi."""
    P = []
    for k, (p, q) in bagi(kata(teks, kamus), bagian):
        t = p
        for b in k: u = t + (q - p) * bobot([b]) / bobot(k); P.append((b, float(t), float(min(u, q)))); t = u
    return P
def kata_hilang(teks, kamus): return sorted({k for w in teks.split() if (k := re.sub(r"[^a-z']", '', w.lower().replace('’', "'")).strip("'")) and k not in kamus})
def ubah(berkas):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(berkas), '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
    if r.returncode: raise ValueError(f'ffmpeg tidak bisa membaca {berkas}: {r.stderr.decode(errors="replace").strip()[-300:]}')
    x = np.frombuffer(r.stdout, np.float32).astype(float)
    if len(x) < SR // 20 or np.abs(x).max() < 1e-4: raise ValueError(f'{berkas} kosong atau terlalu pendek')
    return x
def rapikan(x, a=0, z=None, muka=0.04, ekor=0.1):
    """Buang hening di depan dan belakang, tanpa memotong bunyi."""
    q = x[int(a * SR):int(z * SR) if z else None]; B = aktif(q, SR)
    if not B: raise ValueError(f'tidak ada suara di antara {a} dan {z} detik')
    y = q[int(max(0, B[0][0] - muka) * SR):int((B[-1][1] + ekor) * SR)].copy(); n, m = int(0.004 * SR), int(0.03 * SR); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m); return y
def pasang(d, C, uid, x, sumber, fps=24, asal=None):
    u = next((q for q in C['ucapan'] if q['id'] == uid), None)
    if not u: raise ValueError(f'ucapan "{uid}" tidak ada di cerita.json')
    kf = d / 'bunyi-kata.json'; kamus = json.loads(kf.read_text('utf8')) if kf.exists() else None; teks = u['teks']
    if C['bahasa'] != 'id' and kamus is None: raise ValueError(f'bahasa {C["bahasa"]} memerlukan {kf}. Tulis bunyi setiap kata di naskah; kelasnya ada di PANDUAN.md.')
    if kamus is not None and C['bahasa'] != 'id' and (h := kata_hilang(teks, kamus)): raise ValueError(f'{uid}: kata belum ada di bunyi-kata.json: {", ".join(h)}')
    k = None if C['bahasa'] == 'id' else kamus; bagian = aktif(x, SR); pot = sebar(teks, bagian, k) if kata(teks, k) else None; m = viseme.jejak(x, SR, fps, pot); m['mutu'] = 'perkiraan-bunyi' if pot else 'perkiraan-energi'; (d / 'suara').mkdir(exist_ok=True)
    w = d / 'suara' / f'{uid}.wav'; sf.write(w, x, SR, 'PCM_24'); n = len(teks.split()); laju = round(n / max(0.1, sum(q - p for p, q in bagian)), 2); (d / 'suara' / f'{uid}.json').write_text(json.dumps({'teks': teks, 'detik': len(x) / SR, 'sumber': sumber, 'rekaman': hashlib.sha1(w.read_bytes()).hexdigest()[:16], 'kataPerDetik': laju, **({'asal': asal} if asal else {}), 'mulut': m}, ensure_ascii=False), 'utf8'); return len(x) / SR
if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('--cerita', required=True); p.add_argument('--berkas', required=True); p.add_argument('--ucapan'); p.add_argument('--batas'); p.add_argument('--asal', help='mesin/suara/pengaturan, misalnya "tts-x/NamaA/speed 100"'); a = p.parse_args(); d = Path('cerita') / a.cerita
    try:
        C = json.loads((d / 'cerita.json').read_text('utf8')); x = ubah(a.berkas); nama = Path(a.berkas).name
        if a.batas: K = [(i, rapikan(x, s, e)) for i, s, e in json.loads(Path(a.batas).read_text('utf8'))]
        elif a.ucapan: K = [(a.ucapan, rapikan(x))]
        else: sys.exit('Isi --ucapan atau --batas')
        for i, y in K: print(f'{i}: {pasang(d, C, i, y, nama, asal=a.asal):.2f} dtk')
    except (ValueError, OSError) as e: sys.exit(str(e))
