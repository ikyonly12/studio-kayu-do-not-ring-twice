"""Perkakas untuk bunyi.py di setiap cerita: bahan mentah untuk merakit bunyi, bukan kumpulan bunyi jadi.
r = numpy Generator berbenih; n = jumlah sampel; semua keluaran mono float di -1..1."""
import numpy as np
from scipy.signal import butter, sosfilt
SR = 48000
def waktu(n): return np.arange(n) / SR
def pita(x, a, b, orde=2): return sosfilt(butter(orde, [a, b], 'band', fs=SR, output='sos'), x)
def rendah(x, f, orde=2): return sosfilt(butter(orde, f, 'low', fs=SR, output='sos'), x)
def tinggi(x, f, orde=2): return sosfilt(butter(orde, f, 'high', fs=SR, output='sos'), x)
def desis(r, n): return r.standard_normal(n)
def pelan(r, n, detik, lo=0.0, hi=1.0):
    """Nilai acak yang berubah halus, satu titik tiap `detik`."""
    m = max(2, int(n / SR / detik) + 3); p = r.random(m) * (hi - lo) + lo; x = np.arange(n) / SR / detik; i = np.minimum(x.astype(int), m - 2); u = x - i; u = u * u * (3 - 2 * u); return p[i] * (1 - u) + p[i + 1] * u
def dawai(f, n, redup=1.2, nada=((1, 1), (2, 0.4), (3, 0.2), (4, 0.1))):
    """Nada yang meluruh. nada: [(kelipatan frekuensi, keras)]"""
    t = waktu(n); return sum(k * np.sin(2 * np.pi * f * m * t) * np.exp(-t * m ** 0.5 / redup) for m, k in nada)
def pukul(r, n, daftar, acak=0.05):
    """Benda padat yang dipukul. daftar: [(frekuensi, keras, lama luruh detik)] sesuai bahan dan ukurannya."""
    t = waktu(n); return sum(k * np.sin(2 * np.pi * f * (1 + acak * (r.random() - 0.5)) * t) * np.exp(-t / d) for f, k, d in daftar)
def tepi(x, masuk=0.004, keluar=0.02):
    x = np.array(x, float); a, b = min(len(x), int(masuk * SR)), min(len(x), int(keluar * SR)); x[:a] *= np.linspace(0, 1, a); x[len(x) - b:] *= np.linspace(1, 0, b); return x
def taruh(y, x, detik, k=1.0):
    p = int(detik * SR); e = min(len(y) - p, len(x))
    if e > 0: y[p:p + e] += k * x[:e]
    return y
def rata(x, puncak=0.9): return x * puncak / (np.abs(x).max() + 1e-9)
