"""Gabungkan ucapan, bunyi, dan latar satu cerita menjadi satu trek. python -m mesin.suara.campur <cerita> <jadwal.json> <folder keluar>"""
import importlib.util, json, re, subprocess, sys, zlib
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from . import kayu, ruang
SR = 48000; db = lambda x: 10 ** (x / 20); LUFS, PUNCAK = -14.0, -1.0
def pan(x, p): a = (np.clip(p, -1, 1) + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1) if x.ndim == 1 else x
def ukur(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(p), '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf8', errors='replace').stderr; s = e[e.rindex('Summary:'):]; a = lambda k: float(re.search(k + r'\s+(-?[\d.]+|-inf)', s)[1]); return {'lufs': a('I:'), 'puncakDb': a('Peak:')}
def batasi(x, langit): n = len(x); up = np.abs(resample_poly(x, 4, 1, axis=0)).max(1)[:4 * n].reshape(n, 4).max(1); w = int(0.004 * SR) * 2 + 1; return np.minimum(1, uniform_filter1d(minimum_filter1d(np.minimum(1, langit / np.maximum(up, 1e-9)), w), w // 2))
def redam(stem, pemicu, turun, masuk=0.09, lepas=0.35):
    e = np.sqrt(np.convolve((pemicu ** 2).mean(1), np.ones(960) / 960, 'same')); L = 480; t = (e[::L] > db(-46)).astype(float); y = np.zeros(len(t)); s = 0.0
    for i, v in enumerate(t): s += (v - s) * (1 - np.exp(-L / SR / (masuk if v > s else lepas))); y[i] = s
    return stem * db(-turun * np.interp(np.arange(len(stem)), np.arange(len(y)) * L, y))[:, None]
def putus(x, n, turun=0.008): # ucapan berhenti tepat di sampel ke-n; 8 milidetik terakhir turun halus supaya tidak berbunyi klik
    x = x[:max(1, n)].copy(); m = min(len(x), int(turun * SR)); x[len(x) - m:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, m)); return x
def baca(p): x, sr = sf.read(p, always_2d=True); return x if sr == SR else resample_poly(x, SR, sr)
def campur(cerita, J, keluar, jadwal=None):
    d = Path('cerita') / cerita; out = Path(keluar); out.mkdir(parents=True, exist_ok=True); n = round(J['totalFrames'] / J['fps'] * SR); vo, efek, latar = (np.zeros((n, 2)) for _ in range(3)); mod = None; hilang = []
    C = json.loads((d / 'cerita.json').read_text('utf8')); suara = C.get('suara', {}); tubuh, tembus, basahan = (np.zeros((n, 2)) for _ in range(3)); T = {t['id']: t.get('ruang') for t in C['tempat']}; kirim = {i: np.zeros(n) for i, r in T.items() if r}; tempat = {s['id']: s['tempat'] for s in J['shot']}; acak = lambda k: np.random.default_rng(zlib.crc32(k.encode())); isian = {u['id']: u for u in C['ucapan']}
    if (d / 'bunyi.py').exists(): sp = importlib.util.spec_from_file_location('bunyi_cerita', d / 'bunyi.py'); mod = importlib.util.module_from_spec(sp); sp.loader.exec_module(mod)
    def bunyi(b, lama, kunci):
        if b.get('berkas'):
            x = baca(d / b['berkas'])
            if lama: x = np.tile(x, (int(np.ceil(lama / len(x))), 1))[:lama] if b.get('ulang') else x[:lama]
            return x
        f = getattr(mod, b['nama'], None) if mod else None
        if f is None: raise SystemExit(f"bunyi \"{b.get('nama')}\" belum ada di cerita/{cerita}/bunyi.py")
        x = np.asarray(f(np.random.default_rng(zlib.crc32(kunci.encode())), lama or int(b.get('lama', 1) * SR)), float)
        if not np.isfinite(x).all(): raise SystemExit(f"bunyi {b['nama']} menghasilkan angka tak hingga")
        return x if x.ndim == 2 else x[:, None]
    def taruh(st, x, p, k, pn=0):
        x = pan(x[:, 0], pn) if x.shape[1] == 1 else x; p = int(p)
        if p < 0: x, p = x[-p:], 0
        e = min(n - p, len(x))
        if e > 0: st[p:p + e] += x[:e] * k
    def ke_ruang(sid, x, p, k): # semua yang terdengar di dalam adegan, kecuali narator dan latar, ikut bergema
        if tempat[sid] not in kirim: return
        m = x.mean(1) if x.ndim == 2 else x; p = int(p); m, p = (m[-p:], 0) if p < 0 else (m, p); e = min(n - p, len(m))
        if e > 0: kirim[tempat[sid]][p:p + e] += m[:e] * k
    S = {s['id']: s for s in J['shot']}; letak = []
    for s in J['shot']:
        a = s['dari'] / J['fps']
        for u in s['ucapan']:
            w = d / 'suara' / f"{u['id']}.wav"
            if not w.exists(): hilang.append(u['id']); continue
            x = baca(w).mean(1); o = isian.get(u['id'], {}).get('saring', suara.get(u['siapa'], {}).get('saring')); x = ruang.saring(x, o, acak('saring' + u['id'])) if o else x; x = x / (np.sqrt((x[np.abs(x) > 0.02 * np.abs(x).max()] ** 2).mean()) + 1e-9); p = (a + u['di']) * SR
            if u.get('putus'): x = putus(x, round(u['detik'] * SR))
            taruh(vo, x[:, None], p, db(-20)); letak.append((u['id'], max(0, int(p)), int(p) + len(x)))
            if u['siapa'] != 'narator' and suara.get(u['siapa'], {}).get('ruang') is not False: ke_ruang(s['id'], x, p, db(-20))
        for i, b in enumerate(s['bunyi']):
            x = bunyi(b, None, f"{s['id']}{i}{b.get('nama')}"); q = ((a + b.get('di', 0)) * SR, db(b.get('db', -12))); taruh(tembus if b.get('tembus') else efek, x, *q, b.get('pan', 0))
            if b.get('ruang') is not False and not b.get('tembus'): ke_ruang(s['id'], x, *q)
    for i, b in enumerate(J['latar']):
        p, q = S[b['dari']]['dari'] if b.get('dari') else 0, S[b['sampai']]['dari'] + S[b['sampai']]['frame'] if b.get('sampai') else J['totalFrames']; g = b.get('geser', [0, 0]); p = max(0, p + g[0] * J['fps']); q = min(J['totalFrames'], q + g[1] * J['fps']); m = round((q - p) / J['fps'] * SR); x = bunyi(b, m, f"latar{i}{b.get('nama')}").copy(); f = min(len(x) // 4, int(b.get('lebur', 0.4) * SR)); x[:f] *= np.linspace(0, 1, f)[:, None]; x[len(x) - f:] *= np.linspace(1, 0, f)[:, None]; taruh(latar, x, p / J['fps'] * SR, db(b.get('db', -24)), b.get('pan', 0))
    def gerak(x, t, k, pn, sid): taruh(tubuh, x[:, None], t * SR, k, pn); ke_ruang(sid, x, t * SR, k)
    if jadwal and C.get('bunyiGerak') is not False: K = kayu.daftar(cerita, jadwal); jumlah_gerak = kayu.susun(K, C, J, gerak)
    else: jumlah_gerak = 0
    for i, x in kirim.items(): # ekor gema berhenti saat gambar pindah ke tempat lain
        e = np.zeros(n)
        for s in J['shot']:
            if s['tempat'] == i: e[round(s['dari'] / J['fps'] * SR):round((s['dari'] + s['frame']) / J['fps'] * SR)] = 1
        basahan += ruang.gema(x, T[i], acak('ruang' + i), f'tempat {i}') * uniform_filter1d(e, 1441)[:, None]
    if np.abs(vo).max() > 0: latar = redam(latar, vo, 7); efek = redam(efek, vo, 2); tubuh = redam(tubuh, vo, 5)
    H = []
    for i, h in enumerate(C.get('hening', [])):
        if h.get('shot') not in S:
            if any(q['id'] == h.get('shot') for q in C['shot']): continue # shot itu tidak ikut dirakit
            raise SystemExit(f'hening ke-{i + 1}: shot "{h.get("shot")}" tidak ada')
        s = S[h['shot']]; a = s['dari'] / J['fps'] + h.get('di', 0); H.append((a, a + h['lama'] if h.get('lama') else (s['dari'] + s['frame']) / J['fps'], h.get('masuk', 0.3), h.get('keluar', 0.8), h.get('db', -60)))
    if H: e = ruang.selubung(n, H)[:, None]; efek = efek * e; latar = latar * e; tubuh = tubuh * e; basahan = basahan * e
    total = vo + efek + latar + tubuh + basahan + tembus; m4a, wav = out / 'suara.m4a', out / 'suara.wav'; L = {'ucapanTanpaRekaman': hilang, 'bunyiGerak': jumlah_gerak}
    kelas = lambda x: 10 * np.log10((x ** 2).mean() + 1e-12); lain = efek + latar + tubuh + tembus; L['ucapanTenggelam'] = [{'id': i, 'db': round(float(v), 1)} for i, a, b in letak if b > a and a < n and (v := kelas(vo[a:b]) - kelas(lain[a:b])) < 6]
    if np.abs(total).max() < 1e-6: total = np.zeros((n, 2)); sf.write(wav, total, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-c:a', 'aac', '-b:a', '192k', str(m4a)], check=True); L['senyap'] = True; return L
    sf.write(wav, total, SR, 'FLOAT'); g = db(LUFS - ukur(wav)['lufs']); langit = db(PUNCAK - 0.8)
    for _ in range(8):
        y = total * g * batasi(total * g, langit)[:, None]; sf.write(wav, y, SR, 'PCM_24'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-c:a', 'aac', '-b:a', '192k', str(m4a)], check=True); u = ukur(m4a)
        if abs(u['lufs'] - LUFS) <= 0.4 and u['puncakDb'] <= PUNCAK: break
        if u['puncakDb'] > PUNCAK: langit *= db(PUNCAK - 0.25 - u['puncakDb'])
        if abs(u['lufs'] - LUFS) > 0.4: g *= db(LUFS - u['lufs'])
    return {**L, **u}
if __name__ == '__main__': r = campur(sys.argv[1], json.loads(Path(sys.argv[2]).read_text('utf8')), sys.argv[3], sys.argv[2]); Path(sys.argv[3], 'suara.json').write_text(json.dumps(r, indent=1), 'utf8'); print(json.dumps(r))
