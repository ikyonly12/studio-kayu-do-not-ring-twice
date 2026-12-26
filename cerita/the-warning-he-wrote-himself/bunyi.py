"""Bunyi khas "The Warning He Wrote Himself": ruang keamanan stasiun
pukul 11:11 — jam dinding, kertas catatan, kunci pintu, dengung monitor,
ketukan dari sisi lain pintu, kunci cadangan meluncur di bawah pintu,
telepon meja tua, pensil menulis peringatan yang sama, dan bantingan
pintu yang mengunci Elias di luar.

Motif loop dijaga tetap sama setiap kali kembali, sesuai arahan cerita:
pola tiga ketukan `knock` (s04, s13, s15) dan luncuran kunci
`key_slide` (s05 masuk, s14 keluar) memakai waktu dan kekuatan tetap,
bukan acak, supaya penonton mengenalinya sebagai kejadian yang sama.
Jadwal terpasang di cerita.json:
  latar   {"nama": "station_hum", "dari": "s01", "sampai": "s16", "db": -36}
  s01/s04/s16 clock_tick, s01/s02/s10 paper_slide, s03/s08/s12 lock_click,
  s03/s07/s09 monitor_hum, s04/s13/s15 knock, s05/s14 key_slide,
  s06/s15 phone_ring, s11 pencil_write, s12 door_slam.

Deterministik: hanya generator berbenih `r` dari mesin dan rumus tetap
terhadap nomor sampel. Tanpa jam, tanpa acak tak berbenih. Setiap fungsi
mengembalikan tepat `n` sampel mono float.
"""
import numpy as np
from mesin.suara.perkakas import *


def _rapikan(x, puncak=0.8, keluar=0.06):
    """Tepi halus anti-klik dan puncak terkendali."""
    x = np.asarray(x, float)
    if len(x) == 0:
        return x
    return rata(tepi(x, masuk=0.003, keluar=keluar), puncak)


def _ledak(r, m, lo, hi, luruh):
    """Desis tersaring sepanjang `m` sampel yang meluruh cepat:
    bahan klik dan ketukan."""
    m = max(2, m)
    return pita(desis(r, m), lo, hi) * np.exp(-waktu(m) / luruh)


def station_hum(r, n):
    """Dengung latar stasiun malam untuk `latar` s01-s16, db -36:
    dengung listrik lampu, udara ventilasi rendah, dan gemuruh rel jauh
    yang membesar-mengecil sangat pelan. Tanpa pengumuman, tanpa musik,
    tanpa keramaian — stasiunnya kosong, dan itu masalahnya. Dibuat
    untuk lama berapa pun; campur memberi lebur di kedua ujung dan
    menurunkan latar saat Elias berbicara."""
    t = waktu(n)
    listrik = (
        np.sin(2 * np.pi * 100 * t)
        + 0.38 * np.sin(2 * np.pi * 200 * t)
        + 0.10 * np.sin(2 * np.pi * 300 * t)
    ) * 0.13
    listrik *= 0.90 + 0.10 * pelan(r, n, 2.3)
    udara = rendah(desis(r, n), 420) * 0.30 * (0.72 + 0.28 * pelan(r, n, 1.1))
    # Gemuruh jauh di rel: membesar lalu hilang, periodenya tetap
    # supaya terasa seperti tempat, bukan kejadian.
    jauh = rendah(desis(r, n), 110) * 0.55
    jauh *= (0.5 + 0.5 * np.sin(2 * np.pi * t / 23.0 - 1.2)) ** 3
    return _rapikan(listrik + udara + jauh, puncak=0.42, keluar=0.25)


def clock_tick(r, n):
    """Jam dinding 11:11: satu tik tiap detik, bergantian tik-tok,
    kering dan dekat. Terpasang 3,2-4,6 dtk db -28 sampai -30 di
    s01/s04/s16; komposisi awal dan akhir memakai bunyi yang sama
    persis, jadi polanya tetap dan mulai tepat di awal."""
    y = np.zeros(n)
    lama = n / SR
    detik, i = 0.0, 0
    while detik < lama:
        # Tik sedikit lebih tinggi daripada tok, seperti jarum detik
        # jam dinding plastik tua.
        f = 2100.0 if i % 2 == 0 else 1650.0
        badan = pukul(
            r, min(n, int(0.09 * SR)),
            [(f, 0.55, 0.018), (f * 1.83, 0.22, 0.010), (420, 0.30, 0.025)],
            acak=0.02,
        )
        klik = _ledak(r, len(badan), 2600, 8200, 0.006) * 0.55
        taruh(y, badan + klik, detik)
        detik += 1.0
        i += 1
    return _rapikan(y, puncak=0.62, keluar=0.04)


def paper_slide(r, n):
    """Kertas catatan/logbook digeser di meja: dua gesekan serat kertas
    yang tidak rata, yang kedua lebih pendek saat Elias berhenti
    membaca. Terpasang 0,7-0,8 dtk db -24/-25 di s01/s02/s10."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    # Dua usapan: panjang lalu pendek, dengan jeda kecil di tengah.
    usap = np.exp(-((u - 0.30) / 0.20) ** 2) + 0.65 * np.exp(-((u - 0.74) / 0.12) ** 2)
    serat = pita(desis(r, n), 1500, 7200) * (0.55 + 0.45 * pelan(r, n, 0.045))
    badan = rendah(desis(r, n), 900) * 0.35
    return _rapikan((serat + badan) * usap, puncak=0.52)


def lock_click(r, n):
    """Kunci pintu ruang keamanan: gagang berderak, lalu grendel logam
    masuk dengan bunyi berat kecil. Dua tahap yang sama di s03 (mengunci),
    s08 (gagang terkunci ditekan), dan s12 (membuka) — 0,7-0,8 dtk,
    db -18/-22. Bunyi yang sama untuk mengunci orang di luar dan di dalam."""
    y = np.zeros(n)
    m = min(n, int(0.30 * SR))
    if m > 64:
        derak = _ledak(r, m, 1800, 6800, 0.012) * 0.45
        taruh(y, derak, 0.005)
        taruh(y, _ledak(r, m, 2200, 7600, 0.010) * 0.35, 0.09)
    if m > 64:
        grendel = pukul(
            r, m,
            [(310, 0.85, 0.055), (720, 0.45, 0.035),
             (1980, 0.38, 0.022), (3350, 0.16, 0.012)],
            acak=0.02,
        )
        taruh(y, grendel + _ledak(r, m, 900, 5200, 0.016) * 0.6, 0.24)
    return _rapikan(y, puncak=0.78)


def monitor_hum(r, n):
    """Dengung monitor keamanan: dengung listrik rendah dan desis
    elektronik tipis, nyaris terasa lebih daripada terdengar.
    Terpasang 4,2-5,0 dtk db -33 sampai -35 di s03/s07/s09; hilang
    dari s11 saat Elias menulis, sesuai arahan bunyi cerita."""
    t = waktu(n)
    dengung = (
        np.sin(2 * np.pi * 100 * t)
        + 0.45 * np.sin(2 * np.pi * 200 * t)
        + 0.12 * np.sin(2 * np.pi * 400 * t)
    ) * 0.16
    # Nada sangat tinggi khas layar tua, sengaja amat kecil.
    layar = np.sin(2 * np.pi * 15625 * t) * 0.012
    elektronik = pita(desis(r, n), 3200, 9800) * 0.10
    elektronik *= 0.80 + 0.20 * pelan(r, n, 0.6)
    return _rapikan(dengung + layar + elektronik, puncak=0.38, keluar=0.18)


def knock(r, n):
    """Tiga ketukan di pintu berkaca kawat, pola tetap yang sama
    persis di s04, s13, dan s15 (1,0-1,2 dtk, db -16/-20): dua
    ketukan rapat, jeda, satu ketukan terakhir yang sama kerasnya.
    Berongga dan berat — pintu logam tipis, bukan pintu kayu rumah."""
    y = np.zeros(n)
    m = min(n, int(0.42 * SR))
    for detik, k in ((0.0, 1.0), (0.30, 0.92), (0.68, 1.0)):
        if m <= 64:
            break
        pintu = pukul(
            r, m,
            [(92, 1.0, 0.11), (186, 0.55, 0.075),
             (337, 0.34, 0.045), (612, 0.16, 0.025)],
            acak=0.015,
        )
        hantam = rendah(desis(r, m), 650) * np.exp(-waktu(m) / 0.035) * 0.8
        kaca = _ledak(r, m, 2800, 7600, 0.020) * 0.14
        taruh(y, pintu + hantam + kaca, detik, k=k)
    return _rapikan(y, puncak=0.90)


def key_slide(r, n):
    """Kunci cadangan kuningan meluncur di lantai masuk dari bawah
    pintu, lalu melambat dan berhenti. Motif tetap yang sama di s05
    (masuk ke sepatu Elias) dan s14 (Elias luar menyelipkannya
    kembali): gesekan logam panjang dengan denting gigi kunci yang
    makin jarang. Terpasang 1,4-1,5 dtk, db -20."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    # Meluncur cepat lalu melambat: keras di awal, menghilang di ujung.
    laju = (1.0 - u) ** 1.35 * np.clip(u / 0.06, 0, 1)
    gesek = pita(desis(r, n), 2400, 8600) * 0.42 * laju
    gesek *= 0.65 + 0.35 * pelan(r, n, 0.05)
    lantai = rendah(desis(r, n), 1100) * 0.22 * laju
    y = gesek + lantai
    # Denting gigi kunci kuningan pada waktu tetap yang merenggang
    # mengikuti perlambatan luncuran.
    m = min(n, int(0.16 * SR))
    for detik, k in ((0.03, 0.55), (0.16, 0.48), (0.34, 0.40),
                     (0.58, 0.30), (0.88, 0.20)):
        if m <= 64 or detik >= lama:
            continue
        denting = pukul(
            r, m,
            [(2870, 0.55, 0.045), (4310, 0.32, 0.030), (6180, 0.15, 0.016)],
            acak=0.02,
        )
        taruh(y, denting, detik, k=k)
    return _rapikan(y, puncak=0.72)


def phone_ring(r, n):
    """Telepon meja hitam tua berdering: dua lonceng logam dipukul
    bergantian cepat, dua semburan dering dalam 1,2-1,4 dtk
    (s06 db -20, s15 db -24). Bukan bunyi elektronik — telepon yang
    sama yang diangkat Elias di kedua sisi loop."""
    y = np.zeros(n)
    lama = n / SR
    # Pemukul lonceng sekitar 19 kali per detik, bergantian dua nada.
    langkah = 1.0 / 19.0
    m = min(n, int(0.14 * SR))
    detik, i = 0.0, 0
    while detik < min(lama, 1.18) and m > 64:
        # Jeda pendek di tengah: dering, diam sebentar, dering lagi.
        if not (0.52 <= detik < 0.66):
            f = 1244.0 if i % 2 == 0 else 1661.0
            lonceng = dawai(
                f, m, redup=0.16,
                nada=((1.0, 1.0), (2.74, 0.38), (5.43, 0.14)),
            )
            taruh(y, lonceng, detik, k=0.30)
        detik += langkah
        i += 1
    if m > 64:
        badan = pukul(r, m, [(240, 0.35, 0.04), (520, 0.18, 0.025)], acak=0.03)
        taruh(y, badan, 0.0, k=0.5)
    return _rapikan(y, puncak=0.70)


def pencil_write(r, n):
    """Pensil menulis peringatan yang sama di kertas kosong (s11,
    2,2 dtk, db -24): goresan grafit pendek-pendek berkelompok
    seperti kata-kata, dengan jeda antar kata. Bunyi terkecil di
    film, dan yang paling menentukan — ia menulisnya sendiri."""
    t = waktu(n)
    lama = max(n / SR, 0.05)
    u = np.clip(t / lama, 0, 1)
    # Kelompok goresan: empat kelompok kata, tiap kelompok berdenyut
    # mengikuti gerakan huruf, bukan desis rata.
    kata = np.zeros(n)
    for pusat, lebar in ((0.14, 0.10), (0.38, 0.09), (0.60, 0.08), (0.83, 0.11)):
        kata += np.exp(-((u - pusat) / lebar) ** 2)
    huruf = 0.55 + 0.45 * np.sin(2 * np.pi * 7.0 * t + 1.3 * np.sin(2 * np.pi * 2.1 * t))
    grafit = pita(desis(r, n), 2100, 6800) * (0.60 + 0.40 * pelan(r, n, 0.035))
    kertas = rendah(desis(r, n), 800) * 0.25
    y = (grafit * huruf + kertas) * np.clip(kata, 0, 1)
    # Ketukan ujung pensil saat titik dan awal kata.
    m = min(n, int(0.05 * SR))
    for detik in (0.06, 0.62, 1.10, 1.58):
        if m > 64 and detik < lama:
            taruh(y, _ledak(r, m, 1600, 5600, 0.008) * 0.30, detik)
    return _rapikan(y, puncak=0.48)


def door_slam(r, n):
    """Pintu ruang keamanan terbanting dan terkunci di belakang Elias
    (s12, 0,9 dtk, db -15): hantaman terberat di film — badan pintu
    logam, grendel menyambar, lalu kaca kawat dan kusen bergetar
    sebentar sebelum hening s13. Satu-satunya kejutan keras."""
    y = np.zeros(n)
    m = min(n, int(0.70 * SR))
    if m > 64:
        badan = pukul(
            r, m,
            [(54, 1.0, 0.16), (96, 0.85, 0.12),
             (201, 0.48, 0.07), (389, 0.26, 0.04)],
            acak=0.015,
        )
        hantam = rendah(desis(r, m), 520) * np.exp(-waktu(m) / 0.045) * 1.1
        taruh(y, badan + hantam, 0.0)
        # Grendel menyambar sesaat sesudah bantingan.
        grendel = pukul(
            r, m,
            [(340, 0.6, 0.04), (2140, 0.42, 0.02), (3680, 0.18, 0.011)],
            acak=0.02,
        )
        taruh(y, grendel + _ledak(r, m, 1200, 6400, 0.014) * 0.5, 0.11)
        # Getar kaca kawat dan kusen yang mereda.
        getar = pita(desis(r, m), 1900, 5800) * np.exp(-waktu(m) / 0.16) * 0.16
        taruh(y, getar, 0.02)
    return _rapikan(y, puncak=0.95, keluar=0.10)
