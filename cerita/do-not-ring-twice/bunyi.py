"""Bunyi khas "Do Not Ring Twice": bel museum, klik lengan patung raja kayu,
pintu lemari tinggi, dan benang hitam yang ditarik.

Deterministik: hanya memakai generator berbenih `r` dari mesin dan rumus
tetap terhadap nomor sampel. Tanpa jam, tanpa acak tak berbenih.
Integrator memasangnya di cerita.json lewat "bunyi" per shot, misalnya:
  {"nama": "bel_museum_dua", "di": 0.15, "lama": 2.8, "db": -16}
  {"nama": "klik_lengan_patung", "di": <detik klik>, "lama": 0.35, "db": -12}
  {"nama": "benang_ditarik", "di": <detik benang bergerak>, "lama": 0.7, "db": -20}
  {"nama": "pintu_lemari_tinggi", "di": <detik pintu dibuka>, "lama": 1.0, "db": -16}
  {"nama": "bel_museum_satu", "di": <detik bel penutup>, "lama": 2.2, "db": -16}
"""
import numpy as np
from mesin.suara.perkakas import *


def _rapikan(x, puncak=0.88):
    """Tepi halus anti-klik di ujung berkas dan puncak terkendali."""
    x = np.asarray(x, float)
    if len(x) == 0:
        return x
    return rata(tepi(x, masuk=0.003, keluar=0.05), puncak)


def _satu_pukulan_bel(r, n):
    """Satu pukulan bel perunggu: parsial tak harmonis yang meluruh lama,
    ditambah ketukan pemukul yang singkat di awalnya."""
    nada = ((1.0, 1.0), (2.02, 0.55), (2.74, 0.34), (3.76, 0.18), (5.40, 0.07))
    x = dawai(587.0, n, redup=1.5, nada=nada)
    m = min(n, int(0.05 * SR))
    if m > 64:
        ketuk = pita(desis(r, m), 1800, 6500) * np.exp(-waktu(m) / 0.012)
        x[:m] += 0.35 * ketuk
    return x


def bel_museum_satu(r, n):
    """Bel penutup berbunyi sekali (shot terakhir). Lama disarankan 2,2 dtk."""
    y = np.zeros(n)
    taruh(y, _satu_pukulan_bel(r, n), 0.02)
    return _rapikan(y)


def bel_museum_dua(r, n):
    """Bel berbunyi dua kali: tanda masih ada orang di dalam (shot pembuka).
    Pukulan kedua sekitar 0,85 dtk sesudah yang pertama, atau di 45% lama
    bila lama yang diberikan integrator lebih pendek. Lama disarankan 2,8 dtk
    supaya ekor pukulan kedua terdengar sebelum kalimat penting berikutnya."""
    y = np.zeros(n)
    taruh(y, _satu_pukulan_bel(r, n), 0.02)
    jeda = min(0.87, 0.45 * n / SR)
    taruh(y, _satu_pukulan_bel(r, n), jeda, k=0.92)
    return _rapikan(y)


def klik_lengan_patung(r, n):
    """Sendi lengan raja kayu berpindah takik: tiga klik kayu kering beruntun
    cepat lalu ketukan tumpul terakhir saat lengan berhenti menunjuk.
    Lama disarankan 0,35 dtk; bunyinya selesai jauh sebelum itu."""
    y = np.zeros(n)
    for i, detik in enumerate((0.0, 0.055, 0.11)):
        m = min(n, int(0.045 * SR))
        if m <= 64:
            break
        klik = pita(desis(r, m), 1400, 7000) * np.exp(-waktu(m) / 0.008)
        kayu = pukul(r, m, [(210 + 60 * i, 0.5, 0.03), (520 + 90 * i, 0.28, 0.018)], acak=0.02)
        taruh(y, klik + kayu, detik, k=0.75 + 0.12 * i)
    m = min(n, int(0.12 * SR))
    if m > 64:
        berhenti = pukul(r, m, [(165, 0.8, 0.07), (410, 0.4, 0.04), (980, 0.16, 0.02)], acak=0.02)
        taruh(y, berhenti, 0.17)
    return _rapikan(y, puncak=0.8)


def pintu_lemari_tinggi(r, n):
    """Pintu lemari tinggi dibuka: derit engsel kayu yang naik perlahan,
    gesekan tepi pintu, lalu klik kait kecil di akhir bukaan.
    Lama disarankan 1,0 dtk."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    # Derit: frekuensi dasar naik 95 -> 150 Hz dengan goyangan tetap,
    # kerasnya membengkak di tengah bukaan lalu mengecil.
    f = 95 + 55 * u + 7 * np.sin(2 * np.pi * 5.5 * t)
    fase = 2 * np.pi * np.cumsum(f) / SR
    selubung = np.sin(np.pi * np.clip(u * 1.15, 0, 1)) ** 1.5
    derit = (np.sin(fase) + 0.45 * np.sin(2 * fase) + 0.2 * np.sin(3.01 * fase)) * selubung
    gesek = rendah(desis(r, n), 900) * 0.22 * selubung * (0.6 + 0.4 * pelan(r, n, 0.09))
    y = 0.55 * derit + gesek
    m = min(n, int(0.06 * SR))
    if m > 64:
        kait = pita(desis(r, m), 1200, 6000) * np.exp(-waktu(m) / 0.01)
        kait += pukul(r, m, [(240, 0.5, 0.035), (610, 0.25, 0.02)], acak=0.02)
        taruh(y, kait, max(0.0, lama - 0.16), k=0.7)
    return _rapikan(y, puncak=0.78)


def benang_ditarik(r, n):
    """Benang hitam menegang dan menarik pergelangan patung: desis serat
    sangat pelan, getar benang tipis, dan derit kayu nyaris tak terdengar.
    Sengaja halus; pasang di db sekitar -20 supaya tidak menenggelamkan
    dialog. Lama disarankan 0,7 dtk."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    selubung = np.sin(np.pi * u) ** 2
    serat = tinggi(desis(r, n), 3500) * 0.16 * selubung
    # Getar benang: nada tinggi yang cepat meluruh, muncul saat benang tegang.
    getar = dawai(1175.0, n, redup=0.22, nada=((1, 0.35), (2, 0.14), (3.02, 0.05)))
    getar *= np.clip((u - 0.35) / 0.1, 0, 1)
    derit_kecil = np.sin(2 * np.pi * (140 + 40 * u) * t) * 0.08 * selubung
    return _rapikan(serat + getar + derit_kecil, puncak=0.55)
