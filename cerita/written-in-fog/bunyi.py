"""Bunyi khas "Written in Fog": jari di kaca berembun, kereta terakhir,
lonceng pintu kafe kecil, cangkir diletakkan, dan dengung kafe malam.

Romansa lewat pengurangan bunyi: kereta membesar lalu mengecil sampai
hening, dan bunyi terkecil (cangkir) menjadi payoff. Jadwal terpasang di
cerita.json:
  latar   {"nama": "cafe_hum", "dari": "s01", "sampai": "s16", "db": -34}
  s01     {"nama": "finger_glass", "di": 0.3, "lama": 0.9, "db": -25}
  s02     {"nama": "train_arrive", "di": 0.3, "lama": 2.2, "db": -26}
  s05     {"nama": "finger_glass", "di": 0.4, "lama": 0.9, "db": -24}
          {"nama": "finger_glass", "di": 2.8, "lama": 0.9, "db": -26}
  s11     {"nama": "train_leave", "di": 0.05, "lama": 3.5, "db": -30}
          (mengecil sendiri ke nyaris hening; jangan ditumpuk dialog)
  s13     {"nama": "train_leave", "di": 0.5, "lama": 2.7, "db": -20}
  s17     {"nama": "door_bell", "di": 0.0, "lama": 1.2, "db": -29}
  s17     {"nama": "cafe_hum", "di": 0.0, "lama": 3.83, "db": -32}
  s18     {"nama": "cafe_hum", "di": 0.0, "lama": 4.63, "db": -32}
  s19     {"nama": "cup_set", "di": 0.5, "lama": 0.6, "db": -22}
  s19     {"nama": "cafe_hum", "di": 0.0, "lama": 2.38, "db": -32}
  cafe_hum s17-s19 per-shot satu lapis menggantikan latar, bukan menumpuknya.

Deterministik: hanya generator berbenih `r` dari mesin dan rumus tetap
terhadap nomor sampel. Tanpa jam, tanpa acak tak berbenih.
"""
import numpy as np
from mesin.suara.perkakas import *


def _rapikan(x, puncak=0.8):
    """Tepi halus anti-klik dan puncak terkendali."""
    x = np.asarray(x, float)
    if len(x) == 0:
        return x
    return rata(tepi(x, masuk=0.004, keluar=0.06), puncak)


def finger_glass(r, n):
    """Ujung jari menggeser embun di kaca dingin: desis basah sangat pelan
    dengan gesekan kaca tipis yang naik-turun mengikuti gerakan menulis.
    Sengaja kecil; lama terpasang 0,9 dtk, db -24 sampai -26."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    selubung = np.sin(np.pi * u) ** 1.5
    # Gesekan kaca: nada tipis yang frekuensinya bergeser seperti jari
    # yang menulis satu huruf, bukan bunyi derit pintu.
    f = 1500 + 650 * np.sin(2 * np.pi * 1.7 * u) + 180 * np.sin(2 * np.pi * 5.3 * u)
    fase = 2 * np.pi * np.cumsum(f) / SR
    gesek = (np.sin(fase) + 0.35 * np.sin(2.01 * fase)) * 0.16
    embun = pita(desis(r, n), 2400, 7500) * 0.30 * (0.55 + 0.45 * pelan(r, n, 0.11))
    return _rapikan((gesek + embun) * selubung, puncak=0.42)


def _rel_klik(r, n, posisi, keras):
    """Klik roda di sambungan rel pada detik-detik `posisi`."""
    y = np.zeros(n)
    m = min(n, int(0.09 * SR))
    if m <= 64:
        return y
    for detik, k in zip(posisi, keras):
        klik = pita(desis(r, m), 700, 4200) * np.exp(-waktu(m) / 0.016)
        ketuk = pukul(r, m, [(118, 0.7, 0.045), (265, 0.35, 0.025)], acak=0.03)
        taruh(y, klik * 0.7 + ketuk, detik, k=k)
    return y


def train_arrive(r, n):
    """Kereta terakhir mendekat dari jauh: dengung rendah membesar, klik
    rel makin rapat dan jelas, lalu desis rem tipis di akhir. Tidak ada
    klakson; yang terasa adalah pilihan yang mendekat. Terpasang 2,2 dtk, db -26 supaya dialog tetap di atasnya."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    membesar = 0.10 + 0.90 * u ** 1.6
    dengung = rendah(desis(r, n), 320) * 1.15 * membesar
    dengung *= 0.75 + 0.25 * pelan(r, n, 0.23)
    nada = (np.sin(2 * np.pi * 54 * t) + 0.5 * np.sin(2 * np.pi * 108 * t)) * 0.10 * membesar
    # Klik rel: jaraknya menyempit saat kereta mendekat.
    posisi, detik, jeda = [], 0.05, 0.62
    while detik < lama - 0.08 and jeda > 0.16:
        posisi.append(detik)
        detik += jeda
        jeda *= 0.82
    keras = [0.18 + 0.55 * (p / lama) for p in posisi]
    rem = pita(desis(r, n), 3200, 8200) * 0.10 * np.clip((u - 0.72) / 0.28, 0, 1) ** 2
    return _rapikan(dengung + nada + _rel_klik(r, n, posisi, keras) + rem, puncak=0.72)


def train_leave(r, n):
    """Kereta pergi tanpa Theo: dengung dan klik rel mengecil terus
    sampai nyaris hening di ujungnya. Inilah bunyi yang hilang di s11
    dan s13; akhir berkas sengaja hampir senyap. Terpasang 3,5 dtk db -30 di s11 dan 2,7 dtk db -20 di s13."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    mengecil = (1 - u) ** 1.9
    dengung = rendah(desis(r, n), 300) * 1.15 * mengecil
    dengung *= 0.75 + 0.25 * pelan(r, n, 0.27)
    nada = (np.sin(2 * np.pi * 52 * t) + 0.5 * np.sin(2 * np.pi * 104 * t)) * 0.10 * mengecil
    # Klik rel: jaraknya melebar dan kerasnya turun saat kereta menjauh.
    posisi, detik, jeda = [], 0.04, 0.30
    while detik < lama * 0.88:
        posisi.append(detik)
        detik += jeda
        jeda *= 1.22
    keras = [0.62 * (1 - p / lama) ** 1.6 for p in posisi]
    y = dengung + nada + _rel_klik(r, n, posisi, keras)
    # Paksa ekor benar-benar menghilang, bukan berhenti mendadak.
    y *= 1 - np.clip((u - 0.82) / 0.18, 0, 1) ** 2
    return _rapikan(y, puncak=0.68)


def door_bell(r, n):
    """Lonceng kecil di atas pintu kafe saat pintu yang tak pernah
    terkunci akhirnya dibuka: dua denting tipis, yang kedua lebih pelan.
    Terpasang 1,2 dtk, db -29."""
    y = np.zeros(n)
    nada = ((1.0, 1.0), (2.76, 0.42), (5.40, 0.16), (8.93, 0.05))
    taruh(y, dawai(2093.0, n, redup=0.55, nada=nada), 0.01)
    taruh(y, dawai(2637.0, n, redup=0.45, nada=nada), 0.21, k=0.55)
    m = min(n, int(0.04 * SR))
    if m > 64:
        ketuk = pita(desis(r, m), 2500, 8000) * np.exp(-waktu(m) / 0.008)
        taruh(y, ketuk, 0.01, k=0.22)
    return _rapikan(y, puncak=0.55)


def cup_set(r, n):
    """Cangkir keramik diletakkan di meja kayu: denting kecil, ketukan
    tumpul, lalu geser alas yang sangat pendek. Bunyi terkecil di film
    dan payoff-nya; lama terpasang 0,6 dtk, db -22."""
    y = np.zeros(n)
    m = min(n, int(0.30 * SR))
    if m > 64:
        keramik = pukul(
            r, m,
            [(2380, 0.55, 0.055), (3560, 0.30, 0.035), (5210, 0.14, 0.018)],
            acak=0.02,
        )
        meja = pukul(r, m, [(172, 0.75, 0.05), (430, 0.30, 0.028)], acak=0.03)
        taruh(y, keramik + meja, 0.02)
    m = min(n, int(0.10 * SR))
    if m > 64:
        geser = pita(desis(r, m), 1800, 6500) * np.exp(-waktu(m) / 0.03) * 0.20
        taruh(y, geser, 0.075)
    return _rapikan(y, puncak=0.62)


def cafe_hum(r, n):
    """Dengung kafe stasiun tengah malam untuk `latar`: lemari pendingin
    rendah, udara ruangan hangat, tanpa musik dan tanpa keramaian.
    Dibuat untuk lama berapa pun; campur memberi lebur dan penurunan
    saat orang berbicara. Terpasang db -34 sebagai latar s01-s16 dan -32 per-shot s17-s19."""
    t = waktu(n)
    dengung = (
        np.sin(2 * np.pi * 100 * t)
        + 0.42 * np.sin(2 * np.pi * 200 * t)
        + 0.14 * np.sin(2 * np.pi * 300 * t)
    ) * 0.16
    dengung *= 0.88 + 0.12 * pelan(r, n, 1.7)
    udara = rendah(desis(r, n), 520) * 0.34 * (0.72 + 0.28 * pelan(r, n, 0.9))
    return _rapikan(dengung + udara, puncak=0.45)
