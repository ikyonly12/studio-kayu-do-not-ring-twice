# Variasi kamera B2 — perbaikan s10 Written in Fog

Hanya `shot/s10.js` yang diubah (+ proof still di `still-variasi-b2/` dan
laporan ini). Durasi/timing tidak disentuh; pembicara s10 tetap narator.
Checker penuh tidak dijalankan (sesuai tugas).

## Masalah (checker gabungan-flag6)

- TAHAN `[muka-terhalang]` s10: benda melintang di depan muka June,
  terburuk 1,38 dtk menutup 14% muka, 63% shot — dari still lama terlihat
  tangan/lengan June sendiri yang naik melintasi muka bawahnya.
- PERHATIAN `[muka-mepet]` s10: muka June dan Theo mepet tepi 100% waktu
  terlihat (kamera variasi B [1.42,1.34,-0.76]→[1.28,1.31,-0.68],
  lihat [-0.2,1.3,0], lensa 46, fokus tangan).

Model proyeksi menunjukkan mundur lurus dari sumbu lama tidak cukup:
pada fh ≥0,27 jarak pusat layar June–Theo (±0,77) melebihi lebar aman
mepet (0,96 − 0,75·(fhJ+fhT) ≈ 0,55), jadi kamera juga harus digeser
ke tenggara supaya sumbu June–Theo termampatkan di layar.

## Perubahan

| | Variasi B (flag6) | B2 |
|---|---|---|
| pos | [1.42, 1.34, -0.76] → [1.28, 1.31, -0.68] | [1.38, 1.53, -1.80] → [1.30, 1.51, -1.72] dorong sangat pelan |
| lihat | [-0.2, 1.3, 0] | [-0.13, 1.31, -0.03] |
| lensa | 46 | 44 |
| fokus/bukaan | titik tangan [-0.16, 1.26, 0] / 0.011 | tetap |

Kamera di dalam kafe tenggara, di belakang bahu June, jarak ke tangan
±2,35→2,24 m (lama ±1,6 m; s11 ±3,1 m) — tangan tetap subjek dekat,
tetapi sudut pandang beda ±75° dari s09/s11 yang dari peron timur.
Model: tangan June ±(0,63; 0,54), Theo ±(0,41; 0,53) di tengah;
fh muka June 0,265→0,279, Theo 0,252→0,264.

Genre dekat tidak turun: fh June ≥0,26 sepanjang shot (model), Theo
menyusul ≥0,26 di akhir sesudah ia melangkah mendekat; kelas dekat
penuh seperti variasi B, hanya marginnya lebih tipis.

## Vonis still (native 720×1280, `still-variasi-b2/`)

- **s10-1.38** (titik terburuk terhalang lama) — tangan June sudah di
  bawah dagu, jari tidak melintangi mata/muka; kepala June utuh dengan
  margin kanan ±3% lebar layar, mata profil terbaca di tepi kepalanya;
  muka Theo utuh terbaca di balik embun (mata, hidung, topi), YAT
  terbaca; dua tangan berhadapan dengan celah jelas di tengah.
- **s10-2.01** (hover tiba) — sama: kedua kepala utuh di dalam
  bingkai, tangan June lepas dari muka, celah hover terbuka, YAT
  terbaca.
- **s10-3.01** (sesudah langkah Theo) — Theo lebih besar, mukanya
  tetap utuh dan terbaca, ujung jari kedua tangan mendekat tetapi
  celah masih terbuka (coincidence tetap milik s11); June tetap utuh
  di kanan, tangan di bawah dagu.

Iterasi yang ditolak dari still-nya: mundur ke [1.62,1.52,-1.62]
lensa 42 (mata June besar terbaca, tetapi kedua kepala masih menyentuh
tepi dan tangan masih di depan dagu) dan geser selatan penuh
[1.0,1.5,-2.0] lensa 46 (tepi paling aman, tetapi June membelakangi
kamera dan celah tangan menyempit). B2 adalah titik tengahnya.

## Verifikasi

- `node --check shot/s10.js` lulus.
- Proof still s10 +1.38/+2.01/+3.01 di `still-variasi-b2/`, PNG
  720×1280, dirender satu proses dengan
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s10 --di 1.38,2.01,3.01 --k 1 --s 12`,
  lalu dibuka dan dinilai di atas. Still tanpa subtitle (alat lihat).
- Checker penuh tidak dijalankan.

## Risiko untuk checker penuh

1. Muka June kini profil tepi dari belakang bahu: mata terbaca sebagai
   celah profil, bukan muka reaksi besar seperti variasi B. Hadap
   model rendah, jadi `[muka-mepet]`/`[muka-terhalang]` June
   kemungkinan tidak terpicu (tampak <0,5) dan tangan secara visual
   memang sudah lepas dari muka — tetapi penilai manusia bisa membaca
   June "membelakangi". Ini tukar-menukar yang disengaja: dari sumbu
   timur lama, kedua muka utuh + fh dekat tidak muat sekaligus.
2. Margin model mepet masih tipis/negatif di atas kertas
   (pusat±0,75·fh), karena pusat model kepala June terbukti ±0,07
   lebih kanan dari kepala di still; angka persisnya milik checker.
   Secara visual kedua kepala utuh, tetapi tepi topi Theo menyentuh
   tepi kiri pada 3.01 — `[muka-mepet]` Theo bisa tersisa sebagai
   PERHATIAN (narator, bukan TAHAN).
3. fh June model 0,265 di awal shot hanya sedikit di atas ambang
   dekat 0,26; bila fh checker sedikit lebih kecil, awal s10 bisa
   lepas dari kelas dekat dan genre dekat turun sebagian (bukan
   seluruh shot: dorong pelan menaikkan fh ke 0,279).
4. Celah hover lebih sempit di layar daripada variasi B (tangan
   ±0,22 lebar layar terpisah) dan tangan lebih kecil; tetap subjek
   tengah yang jelas, tetapi puncak "hampir menyentuh" kini lebih
   mengandalkan s11.
5. Kamera [1.38..1.30, 1.53..1.51, -1.80..-1.72] di ruang dalam
   tenggara, jauh dari kaca/perabot; tidak ada tembus/menempel
   terlihat di still. Fokus titik tangan + bukaan 0.011 tidak berubah;
   muka Theo di balik embun tetap terbaca di still.
