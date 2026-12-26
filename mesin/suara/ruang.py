"""Suasana ruang: gema prosedural dari ukuran dan bahan ruang, saringan radio/telepon, dan hening yang disengaja.
Isian `ruang` di tempat: { "ukuran": [panjang, lebar, tinggi], "bahan": "kayu" | { "dinding", "lantai", "atap" }, "isi": 0..1, "basah": dB, "lantai": "kayu" }"""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
# Serapan bahan pada nada rendah, tengah, tinggi (sekitar 250, 1000, 4000 Hz)
SERAP = {'kayu': (0.16, 0.09, 0.1), 'batu': (0.02, 0.03, 0.05), 'tembok': (0.05, 0.06, 0.08), 'kaca': (0.2, 0.08, 0.04), 'logam': (0.05, 0.05, 0.06), 'kain': (0.2, 0.55, 0.7), 'tanah': (0.3, 0.5, 0.6), 'terbuka': (0.97, 0.97, 0.97)}
def periksa(R, apa):
    u = R.get('ukuran', [5, 4, 2.7])
    if len(u) != 3 or not all(isinstance(x, (int, float)) and 0.5 <= x <= 200 for x in u): raise SystemExit(f'{apa}: ruang.ukuran harus [panjang, lebar, tinggi] meter, masing-masing 0,5 sampai 200')
    b = R.get('bahan', 'tembok'); b = {'dinding': b, 'lantai': b, 'atap': b} if isinstance(b, str) else {'dinding': 'tembok', 'lantai': 'kayu', 'atap': 'tembok', **b}
    for x in b.values():
        if x not in SERAP: raise SystemExit(f'{apa}: bahan ruang "{x}" tidak ada. Yang ada: {", ".join(SERAP)}')
    return u, b
def dengung(R, apa='ruang'):
    """Lama gema (RT60) tiga pita dan kuat gema terhadap suara langsung pada jarak 1,5 m, menurut rumus Eyring."""
    (p, l, t), b = periksa(R, apa); V = p * l * t; S = 2 * (p * l + p * t + l * t); isi = float(R.get('isi', 0.3)); rt, k = [], []
    for i in range(3):
        A = p * l * (SERAP[b['lantai']][i] + SERAP[b['atap']][i]) + 2 * (p + l) * t * SERAP[b['dinding']][i] + isi * V ** (2 / 3) * (0.5, 0.8, 0.9)[i]; a = min(0.99, A / S)
        rt.append(min(6.0, 0.161 * V / (-S * np.log(1 - a) + (0, 0.004, 0.02)[i] * V))); k.append(16 * np.pi * 1.5 ** 2 * (1 - a) / (S * a))
    return rt, k
def tanggapan(R, r, apa='ruang'):
    """Tanggapan ruang stereo tanpa suara langsungnya: pantulan awal dari dinding, lalu ekor yang meluruh per pita."""
    (p, l, t), b = periksa(R, apa); rt, k = dengung(R, apa); n = int(SR * min(6.0, max(rt) * 1.1 + 0.06)); w = np.arange(n) / SR; y = np.zeros((n, 2)); ukuran = np.array([p, l, t]); sumber = ukuran * [0.42, 0.55, 0.5]; telinga = ukuran * [0.58, 0.4, 0.55]; d0 = max(1.0, np.linalg.norm(sumber - telinga)); al = [1 - np.mean(SERAP[b[x]]) for x in ('dinding', 'dinding')] + [None]
    for i in range(-2, 3):
        for j in range(-2, 3):
            for m in range(-2, 3):
                o = abs(i) + abs(j) + abs(m)
                if o == 0 or o > 3: continue
                q = np.array([[c * u + (s if c % 2 == 0 else u - s)] for c, u, s in zip((i, j, m), ukuran, sumber)])[:, 0] - telinga; d = np.linalg.norm(q); g = al[0] ** (abs(i) + abs(j)) * (1 - np.mean(SERAP[b['lantai' if m < 0 else 'atap']])) ** abs(m); a = int((d - d0) / 343 * SR + r.integers(0, 24)) + 24
                if a < n: s = np.clip(q[0] / d, -1, 1); y[a, 0] += g / d * np.sqrt((1 - 0.7 * s) / 2); y[a, 1] += g / d * np.sqrt((1 + 0.7 * s) / 2)
    y = sosfilt(butter(1, 7000, 'low', fs=SR, output='sos'), y, axis=0); awal = np.sqrt((y ** 2).sum() / 2) + 1e-12; campur = min(0.08, 0.004 * (p * l * t) ** 0.5); ekor = np.zeros((n, 2))
    for i, f in enumerate(((None, 500), (500, 2200), (2200, 11000))):
        x = sosfilt(butter(2, f[1] if f[0] is None else list(f), 'low' if f[0] is None else 'band', fs=SR, output='sos'), r.standard_normal((n, 2)), axis=0) * (np.exp(-6.91 * w / rt[i]) * np.clip(w / campur, 0, 1) ** 1.5)[:, None]; ekor += x / (np.sqrt((x ** 2).sum() / 2) + 1e-12) * np.sqrt(k[i] * ((f[1] - (f[0] or 0)) / 24000)) * (0.8, 1, 0.55)[i]
    e = np.sqrt((ekor ** 2).sum() / 2); y = ekor + y / awal * e * 0.7; y = sosfilt(butter(2, 140, 'high', fs=SR, output='sos'), y, axis=0); y[-int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))[:, None]
    kuat = 10 ** ((-13 - 9 * np.log1p(np.exp((-10 - 10 * np.log10(np.mean(k) * 0.12)) / 9)) + float(R.get('basah', 0))) / 20) # ucapan harus tetap jelas: gema mendekati paling keras 13 dB di bawah suara langsung, kecuali `basah` dinaikkan
    m = np.abs(np.fft.rfft(y[:, 0])) ** 2 + np.abs(np.fft.rfft(y[:, 1])) ** 2; f = np.fft.rfftfreq(n, 1 / SR); return y / (np.sqrt(m[(f > 200) & (f < 4000)].mean() / 2) + 1e-12) * kuat # diukur di pita ucapan, bukan dari jumlah tenaganya
def gema(kirim, R, r, apa): return fftconvolve(kirim[:, None], tanggapan(R, r, apa), axes=0)[:len(kirim)] if np.abs(kirim).max() > 0 else np.zeros((len(kirim), 2))
SARING = {'radio': {'dari': 320, 'sampai': 3600, 'kotor': 0.35, 'desis': -34}, 'telepon': {'dari': 380, 'sampai': 3200, 'kotor': 0.15, 'desis': -48}}
def saring(x, o, r):
    """Suara lewat alat: pita sempit, sedikit pecah, dan desis yang hanya ada selama ucapan."""
    if isinstance(o, str):
        if o not in SARING: raise SystemExit(f'saring "{o}" tidak ada. Pakai {", ".join(SARING)}, atau {{"dari": 400, "sampai": 3000, "kotor": 0.2, "desis": -40}}')
        o = SARING[o]
    o = {'dari': 400, 'sampai': 3000, 'kotor': 0.2, 'desis': None, **o}
    if not 20 <= o['dari'] < o['sampai'] <= 20000: raise SystemExit('saring: "dari" harus lebih kecil daripada "sampai", antara 20 dan 20000 Hz')
    B = butter(4, [o['dari'], o['sampai']], 'band', fs=SR, output='sos'); y = sosfilt(B, x); a = np.sqrt((y[np.abs(y) > 0.02 * np.abs(y).max()] ** 2).mean()) + 1e-9; g = 1 + 5 * o['kotor']; y = np.tanh(y / a * 0.4 * g) / g / 0.4
    if o['desis'] is not None: L = int(0.02 * SR); s = min(len(x) // 2, L); w = np.ones(len(x)); w[:s] = np.linspace(0, 1, s); w[len(x) - s:] = np.linspace(1, 0, s); y = y + r.standard_normal(len(x)) * 10 ** (o['desis'] / 20) * w
    return sosfilt(B, y)
def selubung(n, daftar):
    """Penguat hening. daftar: [(mulai, akhir, masuk, keluar, dB)] detik film. masuk/keluar 0 = putus mendadak (5 milidetik, tanpa klik)."""
    e = np.ones(n); t = np.arange(n) / SR
    for a, z, m, k, d in daftar: m, k = max(m, 0.005), max(k, 0.005); u = np.clip((t - a) / m, 0, 1); v = np.clip((t - z) / k, 0, 1); s = lambda x: x * x * (3 - 2 * x); e *= 1 - (1 - 10 ** (d / 20)) * s(u) * (1 - s(v))
    return e
