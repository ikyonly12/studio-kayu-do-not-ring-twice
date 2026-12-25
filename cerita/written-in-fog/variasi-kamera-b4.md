# Variasi kamera B4 — perbaikan s10 Written in Fog

Hanya `shot/s10.js` yang diubah (+ proof still di `still-variasi-b4/` dan
laporan ini). Durasi/timing tidak disentuh (tetap 3,875 dtk / 93 frame).
Checker penuh tidak dijalankan (sesuai tugas); margin diukur per frame
khusus s10 lewat pengukur muka mesin yang sama dengan checker
(`pusat[0] ± 0,75·tinggi`, 93 frame), bukan model perkiraan.

## Masalah (checker flag8) dan kenapa lihat saja tidak cukup

- PERHATIAN s10: muka Theo mepet tepi 31% waktu terlihat; genre dekat
  32% aman. Kamera b3 pos [0.58,1.66,-2.90]→[0.53,1.65,-2.85], lihat
  [-0.20,1.33,0.05], lensa 32.
- Terukur ulang per frame pada kamera b3: mepet Theo 29/93 frame
  (31%, cocok flag8), margin kiri Theo min **-2,2%** (@0,75 dtk) dan
  margin kanan June min **2,2%** (@0,46 dtk). Di awal shot bentang
  model kedua muka 99,6% lebar layar (slack total cuma 0,4%): kepala
  June masih di cx 0,756 dan Theo di cx 0,179 sebelum keduanya
  menoleh ke jari (~0,7–1,0 dtk). Pan/lihat murni hanya menukar tepi
  yang mepet — target Theo >5% dan June >4% sepanjang shot mustahil
  dari pos b3. Contoh terukur: lihat -0,20→-0,15 memberi Theo min
  2,8% tetapi June min -2,7%.
- Karena itu pos dan lensa ikut digeser sedikit di file yang sama:
  pos barat memampatkan jarak layar June–Theo lewat paralaks (June
  dekat kamera, Theo jauh), lensa sedikit lebih lebar memberi slack,
  lihat memusatkan ulang.

## Perubahan

| | B3 (flag8) | B4 |
|---|---|---|
| pos | [0.58, 1.66, -2.90] → [0.53, 1.65, -2.85] | [0.25, 1.66, -2.90] → [0.22, 1.65, -2.85] dorong-geser sangat pelan yang sama |
| lihat | [-0.20, 1.33, 0.05] | [-0.165, 1.33, 0.05] |
| lensa | 32 | 33,5 |
| fokus/bukaan | titik tangan [-0.16, 1.26, 0] / 0.011 | tetap |

Terukur per frame sepanjang shot (93 frame, sesudah perubahan):

- **Margin kiri Theo min 5,53%** (@0,75 dtk; di still +0,00 = 5,97%,
  +1,38 = 9,87%, +3,80 = 11,53%) — di atas target 5% sepanjang shot,
  mepet (<2%) 0/93 frame, jadi `[muka-mepet]` Theo seharusnya hilang.
- **Margin kanan June min 4,12%** (@0,46 dtk; +0,00 = 4,21%,
  +1,38 = 10,49%, +3,80 = 9,93%) — di atas target 4% sepanjang shot.
  (June tampak 0 sepanjang shot karena membelakangi kamera, jadi
  checker memang tidak menghitungnya; angka ini margin model yang
  sama seperti tugas.)
- **fh June 0,284–0,291** (≥0,27 sepanjang shot) dan **fh Theo
  0,254–0,268**. Genre dekat memakai fh terbesar yang terlihat
  (≥0,26), jadi s10 tetap menyumbang waktu dekat penuh lewat June;
  dekat 32% tidak dikorbankan shot ini. Catatan jujur: fh Theo
  sendiri di bawah 0,27 sepanjang shot (di b3 pun terukur
  0,263–0,278, min di bawah 0,27) — menaikkan fh Theo ke ≥0,27
  sepanjang shot hanya bisa dengan lensa ≤31,5 + pos x≤-0,05, dan
  di titik itu tangan/celah hilang (lihat iterasi ditolak).

Iterasi yang ditolak dari ukuran/still-nya:

- Lihat saja [-0.15,1.33,0.05] dari pos b3: Theo min 2,8%, June
  min -2,7% (di atas).
- Pos x0,10 lensa 32,5 dan x-0,05 lensa 31,5 (yang terakhir memenuhi
  semua angka margin + fh Theo ≥0,271): tangan June dan celah hover
  hilang di balik kepala June di still +1,38/+3,80, hanya sisa ujung
  jari — melanggar syarat tangan/celah terbaca.
- Pos animasi x0,12 tahan lalu geser timur ke 0,36 (ungkap tangan):
  margin lolos tipis (Theo 5,13%, June 4,17%) tetapi kamera bergerak
  menyamping 0,24 m dalam ~1 dtk mengubah kelas gerak kamera shot
  ini (genre kamera/diam ikut bergeser ±5,9% durasi film); statis
  x0,25 memberi margin lebih lega tanpa risiko itu.

## Vonis still (native 720×1280, `still-variasi-b4/`)

- **s10-0.00** — kepala Theo utuh di kiri (margin visual topi ±3%,
  muka terbaca: mata, hidung, mulut di balik embun dan huruf YA),
  kepala June utuh di kanan (margin visual ±8%); tangan belum naik,
  sesuai timing adegan.
- **s10-1.38** — Theo utuh, muka terbaca menunduk ke jari; jari Theo
  pucat terlihat di kiri pipi June, jari June kecil oranye di bawah
  dagunya, celah di antara keduanya terbuka walau sempit. June tidak
  mepet dan tidak terhalang.
- **s10-3.80** — sesudah langkah Theo: telapak/jari Theo terbaca di
  kiri kepala June, jari June di tepi pipinya mulai naik ke posisi
  s11, ujung jari berhadapan dengan celah jelas (coincidence tetap
  milik s11); kedua kepala utuh, YA terbaca.

Catatan visual: tangan/celah lebih sempit daripada b3 (harga
kompresi paralaks), tetapi keduanya terbaca di +1,38 dan jelas di
+3,80. June tetap membelakangi kamera seperti b3 (kepang/syal yang
bercerita); sudut tetap beda besar dari s09/s11 peron timur.

## Verifikasi

- `node --check shot/s10.js` lulus.
- Margin/fh di atas dari pengukuran per frame s10 saja (93 frame,
  pengukur muka mesin, sampel 6 seperti checker) sebelum dan sesudah
  perubahan; bukan checker penuh.
- Proof still s10 +0.00/+1.38/+3.80 di `still-variasi-b4/`, PNG
  720×1280, dirender dengan `PYTHON=$PWD/.venv/bin/python node
  alat/lihat.mjs --cerita written-in-fog --shot s10 --di 0,1.38,3.80
  --k 1 --s 12`, lalu dibuka dan dinilai di atas. Still tanpa
  subtitle (alat lihat).
- Checker penuh tidak dijalankan.

## Risiko untuk checker penuh

1. Margin June min 4,12% hanya 0,12 poin di atas target tugas,
   tetapi June tampak 0 (membelakangi) sehingga `[muka-mepet]` June
   tidak terpicu; margin visual kepalanya ±8% di still terburuk.
   Margin Theo min 5,53% memberi bantalan 3,5 poin di atas ambang
   mepet checker (2%).
2. fh Theo 0,254–0,268 di bawah 0,27 (tetapi June 0,284+ menjaga
   kelas dekat shot ini); bila penilai menuntut fh Theo ≥0,27 juga,
   satu-satunya titik yang terukur memenuhinya (x-0,05, lensa 31,5)
   mengorbankan keterbacaan tangan/celah — perlu keputusan manusia,
   bukan geseran lihat.
3. Pos x0,25 lebih selatan/barat daripada b3: komposisi lebih
   frontal, tangan lebih sempit, huruf STAY makin tertutup kepala
   June (YA tetap terbaca). Kamera tetap di atas counter, jauh dari
   perabot; tidak ada tembus/menempel terlihat di still. Gerak
   kamera tetap dorong-geser sangat pelan yang sama (±0,06 m),
   lensa 33,5 masih di rentang film.
