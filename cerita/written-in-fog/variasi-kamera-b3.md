# Variasi kamera B3 — perbaikan s10 Written in Fog

Hanya `shot/s10.js` yang diubah (+ proof still di `still-variasi-b3/` dan
laporan ini). Durasi/timing tidak disentuh. Checker penuh tidak
dijalankan (sesuai tugas).

## Masalah (checker flag7)

- PERHATIAN s10: muka Theo mepet tepi 73% waktu terlihat (kamera b2
  [1.38,1.53,-1.80]→[1.30,1.51,-1.72], lihat [-0.13,1.31,-0.03],
  lensa 44; model fh Theo 0,252→0,264, June 0,265→0,279).
- Genre dekat 25% DI LUAR, butuh naik: dari sumbu tenggara b2, fh Theo
  baru melewati ambang dekat 0,26 di akhir shot dan muka June separuh
  keluar tepi kanan, jadi s10 hampir tidak menyumbang waktu dekat.

Model proyeksi (dikalibrasi ke posisi tangan/muka b2): dari tenggara,
jarak pusat layar June–Theo ±0,68; pada fh ≥0,27 bentang
pusat±0,75·fh kedua muka ±0,99 lebar layar, tidak muat dengan margin
>4% di kedua tepi. Kamera harus jauh lebih selatan supaya sumbu
June–Theo termampatkan di layar (jarak pusat ±0,48).

## Perubahan

| | B2 (flag7) | B3 |
|---|---|---|
| pos | [1.38, 1.53, -1.80] → [1.30, 1.51, -1.72] | [0.58, 1.66, -2.90] → [0.53, 1.65, -2.85] dorong-geser sangat pelan ke barat laut |
| lihat | [-0.13, 1.31, -0.03] | [-0.20, 1.33, 0.05] |
| lensa | 44 | 32 |
| fokus/bukaan | titik tangan [-0.16, 1.26, 0] / 0.011 | tetap |

Kamera di dalam kafe selatan, di atas counter (atas counter y 0,93,
kamera y 1,66), di belakang June memandang utara — beda sudut besar
dari s09/s11 peron timur. Model sepanjang shot (awal→akhir, Theo
sesudah melangkah mendekat di akhir):

- fh June 0,295→0,302, Theo 0,275→0,283 — keduanya ≥0,27 sepanjang
  shot, jadi s10 menyumbang waktu dekat penuh, bukan hanya ekornya.
- Pusat layar June ±0,73, Theo ±0,25; margin model pusat±0,75·fh:
  Theo kiri 4,2–4,4%, June kanan 4,1–4,7% — di atas 4% sepanjang shot.
- Tangan Theo ±(0,40; 0,55), June ±(0,55; 0,57): celah hover
  ±0,15 lebar layar di tengah bingkai.

Iterasi yang ditolak dari model/still-nya: selatan penuh
[0.50,1.54,-2.82] lensa 33 (margin model ±5%, tetapi tangan June
masuk siluet kepalanya dan jari hampir hilang di still) dan
tenggara lebih timur x≥0,65 (tangan bebas, tetapi bentang kedua muka
>0,92 sehingga margin model turun ke ±3% pada fh ≥0,27). B3 adalah
titik tengahnya: tangan June tepat di luar tepi kepala.

## Vonis still (native 720×1280, `still-variasi-b3/`)

- **s10-1.38** — kepala Theo utuh di kiri (topi tidak terpotong, muka
  terbaca di balik embun: mata, hidung, mulut), kepala June utuh di
  kanan dengan margin visual ±7%; jari June terlihat di kiri pipinya,
  tangan Theo pucat di tengah, celah di antara keduanya terbuka.
- **s10-3.01** (sesudah langkah Theo) — Theo lebih besar, tetap utuh;
  mata di bawah lidah topi tetapi muka terbaca; kedua tangan kecil di
  tengah-kiri June, ujung jari berhadapan dengan celah jelas
  (coincidence tetap milik s11); tangan June di bawah dagu, tidak
  melintangi mukanya.
- **s10-3.80** — sama, tangan June mulai naik ke posisi s11, jari
  terbaca di samping pipi; Theo utuh, YA terbaca; June tidak mepet
  dan tidak terhalang.

Catatan visual: margin *visual* topi Theo lebih tipis daripada margin
model muka (±2–3% lebar layar; topi lebih lebar dari rumus
0,75·fh), tetapi topi utuh tidak terpotong di ketiga still. June
terlihat dari belakang-bahu: profil mata hanya celah tipis di tepi
kepala, kepang dan syal yang bercerita.

## Verifikasi

- `node --check shot/s10.js` lulus.
- Proof still s10 +1.38/+3.01/+3.80 di `still-variasi-b3/`, PNG
  720×1280, dirender satu proses dengan
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s10 --di 1.38,3.01,3.80 --k 1 --s 12`,
  lalu dibuka dan dinilai di atas. Still tanpa subtitle (alat lihat).
- Checker penuh tidak dijalankan.

## Risiko untuk checker penuh

1. Margin model tipis di atas ambang tugas (4,1–4,7%): bila pusat
   kepala sebenarnya ±0,01 lebih ke tepi daripada model, margin bisa
   turun ke ±3% — masih jauh di atas ambang mepet checker (2%),
   jadi `[muka-mepet]` Theo seharusnya hilang, tetapi klaim >4%
   persisnya milik checker. Margin visual topi Theo ±2–3% (utuh).
2. fh Theo model 0,275 di awal shot hanya 0,005 di atas target 0,27
   (tetapi 0,015 di atas ambang dekat genre 0,26); fh June 0,295+
   dengan titik muka di dalam bingkai ikut menyumbang dekat, jadi
   genre dekat s10 tidak bergantung pada satu muka saja.
3. June membelakangi kamera lebih kuat daripada b2 (hadapan model
   rendah): `[muka-terhalang]`/`[muka-mepet]` June kemungkinan tidak
   terpicu dan tangannya secara visual lepas dari muka, tetapi
   penilai manusia bisa membaca June "membelakangi" dan reaksi
   mukanya hilang di shot ini — tukar-menukar yang disengaja, karena
   dari sumbu timur/tenggara kedua muka utuh + fh ≥0,27 + margin >4%
   tidak muat sekaligus.
4. Tangan lebih kecil daripada b2 dan tangan Theo pucat di balik
   embun; celah hover terbaca di ketiga still tetapi puncak "hampir
   menyentuh" makin mengandalkan s11.
5. Kamera [0.58..0.53, 1.66..1.65, -2.90..-2.85] di atas counter,
   dekat dinding belakang (z -3,0) tetapi 0,7 m di atas permukaan
   counter dan jauh dari perabot lain; tidak ada tembus/menempel
   atau perabot menghalangi terlihat di still. Lensa 32 jauh lebih
   sempit daripada b2 (44): rentang lensa film melebar, gerak kamera
   sangat pelan (±0,07 m sepanjang shot).
