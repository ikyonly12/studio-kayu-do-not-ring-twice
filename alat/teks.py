"""Teks ucapan sebagai urutan PNG transparan, satu berkas per frame, untuk ditumpangkan ffmpeg. Fon: alat/fon (OFL), jatuh balik ke huruf bawaan Pillow.
python alat/teks.py susunan.json keluar/ lebar tinggi -> mencetak {"y": .., "n": ..}; keluar/f00000.png dan seterusnya
python alat/teks.py susunan.json --ukur             -> mencetak ukuran tiap frasa sebagai bagian lebar layar, tanpa menggambar"""
import base64, hashlib, io, json, math, os, shutil, sys, zlib
from functools import lru_cache
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import map_coordinates, zoom
GAYA = {'narator': dict(warna='#fff3dc', tekan='#ff9e66', besar=0.094), 'tokoh': dict(warna='#ffd978', tekan='#ffe678', besar=0.102)}  # krem untuk narator, kuning cat untuk tokoh; besar terhadap lebar layar
GARIS = (30, 17, 10); LEBAR, KALI, BARIS, SPASI = 0.70, 1.2, 1.0, 0.27  # lebar paling jauh, pembesaran kata penting, jarak baris, spasi kata
MASUK, MASUK_TEKAN = [(0.94, 0.55)], [(0.78, 0.55), (1.07, 1)]  # (ukuran, pekat) frame pertama tiap kata; sesudahnya diam
@lru_cache(None)
def data_fon(jalur=None):
    try: return Path(jalur).read_bytes() if jalur else zlib.decompress(base64.b64decode((Path(__file__).parent / 'fon' / 'teks.txt').read_text('ascii')))
    except (OSError, ValueError, zlib.error): return None
@lru_cache(None)
def fon(u, jalur=None):
    b = data_fon(jalur)
    try: return ImageFont.truetype(io.BytesIO(b), u) if b else ImageFont.load_default(u)
    except OSError: return ImageFont.load_default(u)
def lengkap(teks, jalur=None):
    """Semua huruf punya bentuk? Huruf yang tidak ada tampil sebagai kotak yang sama dengan huruf mustahil."""
    F = fon(40, jalur); b = lambda c: (F.getlength(c), bytes(F.getmask(c))); kosong = b('\U0010fffe'); return all(b(c) != kosong for c in set(teks) if not c.isspace())
def pilih_fon(T):
    """Satu fon untuk seluruh video, supaya tidak berganti di tengah: fon cerita, lalu fon paket, lalu bawaan Pillow."""
    semua = ''.join(t['text'] for t in T.get('teks') or [])
    for j in sorted({t['fon'] for t in T.get('teks') or [] if t.get('fon')}) + [None]:
        if data_fon(j) and lengkap(semua, j): return j
    return 'bawaan'
def susun(t, W, jalur):
    """Letak tiap kata: [(teks, besar, x, garis dasar, tekan)], lebar, tinggi. Satu atau dua baris, seimbang, di tengah."""
    g = GAYA[t['suara']]; K = t.get('kata') or [{'t': k} for k in t['text'].split()]; u = W * g['besar']
    while True:
        L = [fon(max(4, round(u * (KALI if k.get('tekan') else 1))), jalur).getlength(k['t']) for k in K]; sp = u * SPASI; lb = lambda a, b: sum(L[a:b]) + sp * (b - a - 1); n = len(K)
        if lb(0, n) <= W * LEBAR: P = [(0, n)]
        else: i = min(range(1, n), key=lambda i: max(lb(0, i), lb(i, n))) if n > 1 else n; P = [(0, i), (i, n)] if n > 1 else [(0, n)]
        m = max(lb(a, b) for a, b in P)
        if m <= W * LEBAR or u <= 6: break
        u *= 0.96
    o, y, puncak = [], 0, None
    for a, b in P:
        k = max(KALI if q.get('tekan') else 1 for q in K[a:b]); y += u * (0.86 * k if puncak is None else BARIS * k); puncak = y if puncak is None else puncak; x = -lb(a, b) / 2
        for i in range(a, b): o.append((K[i]['t'], max(4, round(u * (KALI if K[i].get('tekan') else 1))), x, y, bool(K[i].get('tekan')))); x += L[i] + sp
    return o, m, y + u * 0.24
def derau(r, h, w, petak): m, n = max(2, round(h / petak[0]) + 2), max(2, round(w / petak[1]) + 2); return zoom(r.random((m, n)), (h / m, w / n), order=1, grid_mode=True, mode='nearest')[:h, :w] - 0.5
@lru_cache(None)
def kata(teks, u, warna, urut, jalur):
    """Satu kata sebagai cat: tepi sedikit goyang, sapuan kering tipis, garis luar gelap lembut. Mengembalikan gambar dan titik garis dasarnya."""
    S = 2; F = fon(u * S, jalur); r = np.random.default_rng(int(hashlib.sha1(f'{teks}{urut}'.encode()).hexdigest()[:8], 16)); a, b, c, d = F.getbbox(teks, anchor='ls'); p = round(u * S * 0.34); w, h = int(c - a) + 2 * p, int(d - b) + 2 * p
    K = Image.new('L', (w, h)); ImageDraw.Draw(K).text((p - a, p - b), teks, font=F, fill=255, stroke_width=max(1, round(u * S * 0.012)), anchor='ls'); q = u * S
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); g = q * 0.035; M = map_coordinates(np.asarray(K, np.float32), [Y + g * derau(r, h, w, (q * 0.16, q * 0.16)), X + g * derau(r, h, w, (q * 0.16, q * 0.16))], order=1); K = Image.fromarray(M.astype(np.uint8))
    sapu = derau(r, h, w, (q * 0.035, q * 0.9)) + 0.5 * derau(r, h, w, (q * 0.03, q * 0.05)); nada = 1 - 0.30 * np.clip((sapu - 0.36) * 5, 0, 1) - 0.07 * np.clip(Y / h * 1.4 - 0.5, 0, 1)  # goresan kering dan sisi bawah sedikit lebih tua
    G = K.filter(ImageFilter.MaxFilter(2 * round(q * 0.062) + 1)).filter(ImageFilter.GaussianBlur(q * 0.022)).point(lambda v: min(255, round(v * 1.9))); B = ImageChops.offset(K, 0, round(q * 0.03)).filter(ImageFilter.MaxFilter(2 * round(q * 0.03) + 1)).filter(ImageFilter.GaussianBlur(q * 0.13)).point(lambda v: min(225, round(v * 1.1)))
    o = Image.new('RGBA', (w, h), (*GARIS, 0)); o.putalpha(ImageChops.lighter(G.point(lambda v: round(v * 0.94)), B)); R = np.array([int(warna[i:i + 2], 16) for i in (1, 3, 5)], np.float32); isi = np.dstack([np.clip(R * nada[..., None], 0, 255).astype(np.uint8), np.asarray(K)]); o.alpha_composite(Image.fromarray(isi, 'RGBA'))
    o = o.rotate((r.random() - 0.5) * 2.2, Image.BICUBIC, center=(w / 2, p - b)); return o.resize((round(w / S), round(h / S)), Image.LANCZOS), (p - a) / S, (p - b) / S
def gambar(t, W, H, yc, f, jalur, pudar=1.0):
    """Satu keadaan frasa pada frame f. yc: tengah frasa di dalam lembar."""
    o = Image.new('RGBA', (W, H)); g = GAYA[t['suara']]; L, _, tg = susun(t, W, jalur); K = t.get('kata') or []
    for i, (w, u, x, y, tekan) in enumerate(L):
        m = f - (K[i].get('in', t['in']) if i < len(K) else t['in']); A = MASUK_TEKAN if tekan else MASUK
        if m < 0: continue
        s, a = A[m] if m < len(A) else (1, 1); a *= pudar; z, px, py = kata(w, u, g['tekan' if tekan else 'warna'], i, jalur); cx, cy = z.width / 2, z.height / 2
        if s != 1: z = z.resize((round(z.width * s), round(z.height * s)), Image.BICUBIC)
        if a != 1: z = z.copy(); z.putalpha(z.getchannel('A').point(lambda v: round(v * a)))
        o.alpha_composite(z, (max(0, round(W / 2 + x - px + cx - z.width / 2)), max(0, round(yc - tg / 2 + y - py + cy - z.height / 2))))
    return o
def catat(teks, W, H):
    """Catatan kecil untuk pratinjau: nomor shot dan detik."""
    F = fon(round(W * 0.05), None); w = round(F.getlength(teks) + W * 0.04); h = round(W * 0.075); o = Image.new('RGBA', (w, h), (14, 10, 8, 170)); ImageDraw.Draw(o).text((w / 2, h / 2), teks, font=F, fill='#ffffff', anchor='mm'); return o
def buat(T, keluar, W, H):
    k = Path(keluar); k.mkdir(parents=True, exist_ok=True); [z.unlink() for z in k.glob('[ft]*.png')]  # sisa proses yang terhenti
    D = T.get('teks') or []; jalur = pilih_fon(T); N = T['totalFrames']; Y = [t.get('y', T.get('teksY', 0.7)) * H for t in D]; T2 = [susun(t, W, jalur)[2] / 2 + W * 0.05 for t in D]; C = T.get('catatan') or []
    atas = max(0, math.floor(min([y - q for y, q in zip(Y, T2)] + [H * 0.03 for _ in C[:1]] + [H - 2]) / 2) * 2); bawah = min(H, math.ceil(max([y + q for y, q in zip(Y, T2)] + [H * 0.03 + W * 0.08 for _ in C[:1]] + [atas + 2]) / 2) * 2); h = bawah - atas
    kosong = k / 'kosong.png'; Image.new('RGBA', (W, h)).save(kosong); isi = [None] * N; n = 0
    for i, t in enumerate(D):
        akhir = min(t['out'], N); lepas = akhir < N and not any(q['in'] <= akhir < q['out'] for q in D); masuk = [q.get('in', t['in']) for q in t.get('kata') or [{}]]
        for f in range(max(0, t['in']), akhir):
            ubah = f == t['in'] or any(0 <= f - m <= len(MASUK_TEKAN) for m in masuk); pudar = 0.45 if lepas and f == akhir - 1 else 1.0
            if ubah or pudar != 1 or isi[f - 1] is None: p = gambar(t, W, h, Y[i] - atas, f, jalur, pudar)
            isi[f] = p
    simpan = {}; label = {}
    for f in range(N):
        c = C[f] if f < len(C) else None; p = isi[f]; kunci = (id(p) if p else 0, c); z = k / f'f{f:05d}.png'
        if kunci == (0, None): asal = kosong
        elif kunci in simpan: asal = simpan[kunci]
        else:
            q = p or Image.new('RGBA', (W, h))
            if c: q = q.copy(); label.setdefault(c, catat(c, W, H)); q.alpha_composite(label[c], (round(W * 0.04), round(H * 0.03) - atas))
            asal = simpan[kunci] = k / f't{n:05d}.png'; n += 1; q.save(asal, compress_level=1)
        try: os.link(asal, z)
        except OSError: shutil.copyfile(asal, z)
    return {'y': atas, 'n': N, 'gambar': n, 'fon': jalur or 'paket'}
def ukur(T, W=720): j = pilih_fon(T); return {'fon': j or 'paket', 'ukuran': [[round(b / W, 4), round(c / W, 4)] for _, b, c in (susun(t, W, j) for t in T.get('teks') or [])]}
if __name__ == '__main__':
    T = json.load(open(sys.argv[1], encoding='utf8')); print(json.dumps(ukur(T) if sys.argv[2] == '--ukur' else buat(T, sys.argv[2], int(sys.argv[3]), int(sys.argv[4]))))
