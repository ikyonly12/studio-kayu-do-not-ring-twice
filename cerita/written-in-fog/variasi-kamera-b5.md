# Variasi kamera B5 — perbaikan s10 Written in Fog (muka Theo terhalang)

Hanya `shot/s10.js` yang diubah (+ proof still di `still-variasi-b5/` dan
laporan ini). Durasi/timing tidak disentuh (tetap 3,875 dtk / 93 frame).
Checker penuh tidak dijalankan (sesuai tugas); oklusi, margin, dan fh
diukur per frame khusus s10 lewat pengukur muka mesin yang sama dengan
checker (`mesin/gambar/bingkai.js`, kisi rapat 77 titik, margin
`pusat[0] ± 0,75·tinggi`), bukan model perkiraan.

## Benda penghalang: kepala June (rambut + sisi kulit kepala)

Checker hanya menyebut "benda", jadi pengukurnya diinstrumentasi di
salinan /tmp (paket asli tidak disentuh) untuk menyebut leluhur mesh
yang memotong sinar ke kisi muka Theo. Hasilnya definitif:
`Scene/june/Group/Group/Group/Mesh`, dua bahan — cokelat rambut
`5a3a24` dan kulit `d9a878`. Bukan tangan June, bukan topi Theo
(topi menempel di `kepala` dan dikecualikan sebagai "diri"), bukan
huruf YA/kaca.

Sebabnya kompresi paralaks B4: pos barat x0,25 memampatkan jarak
layar June–Theo supaya margin tepi lulus, tetapi saat Theo melangkah
mendekat (mulai s10+2,45) mukanya masuk di balik kepala June.
Baseline B4 terukur ulang persis flag9b: halang 45/93 frame (48%),
1,75–3,83 dtk, terburuk 32,47% muka (25/77 titik) @2,96 dtk;
margin kiri Theo min 5,53%, kanan June min 4,12%, fh June
0,284–0,291.

## Kenapa bukan geseran statis

- Timur saja (x0,30/0,35/0,40/0,45, lensa 33,5): halang turun
  37/25/18/6 frame, terburuk 29,9/24,7/20,8/16,9%, tetapi margin
  kanan June jatuh 3,60/3,09/2,62/2,19% (<4%).
- Turun saja (y1,56/1,46/1,36): terburuk 27,3/24,7/20,8%, frame
  halang tetap ~40/93, margin June <4%. Naik malah memperburuk
  (y1,86: terburuk 36,4%) — kepala June yang besar makin menimpa
  muka Theo secara vertikal.
- Statis bebas halang memang ada (mis. [0,68, 1,40], [0,62, 1,20],
  [0,60, 1,35, -2,60] lensa 36: semua 0/93 frame), tetapi bentang
  model kedua muka di awal shot ~100% lebar layar, jadi setiap
  kombinasi lihat/lensa yang memberi margin >4% kedua sisi
  menurunkan fh June ke <0,27, dan sebaliknya. Contoh terdekat:
  x0,50 lensa 34,5 lihat -0,20 → margin seimbang ~4,3% tetapi fh
  June min 0,269 dan halang masih 5 frame (terburuk 11,7%).
- Karena margin kritis di awal shot (June @0,46, Theo @0,75) dan
  halangan kritis di akhir (puncak langkah @2,88–3,04), busur
  kamera yang bergerak di antara keduanya memisahkan kedua
  kendala itu menurut waktu.

## Perubahan

| | B4 (flag9b) | B5 |
|---|---|---|
| pos | [0.25, 1.66, -2.90] → [0.22, 1.65, -2.85] dorong-geser sangat pelan | [0.23, 1.66, -2.90] → [0.71, 1.34, -2.86] busur pelan ke timur + turun sepanjang shot (smoothstep) |
| lihat | [-0.165, 1.33, 0.05] tetap | [-0.165, 1.33, 0.05] → [-0.155, 1.24, 0.05] |
| lensa | 33,5 tetap | 33,5 → 34 |
| fokus/bukaan | [-0.16, 1.26, 0] / 0,011 | tetap |

Awal busur nyaris persis B4 (x0,23, 2 cm lebih barat sebagai
bantalan margin June selama busur mulai bergerak); akhir busur
adalah titik terkecil yang terukur bebas halang: akhir x0,70 masih
gagal 1 frame @2,96 (3,9% muka), x0,71 lulus 0/93.

Terukur per frame sepanjang shot (93 frame, sesudah perubahan):

- **Halang muka Theo 0/93 frame** (dari 45/93); sisa maks 1/77
  titik kisi (1,30%) @2,92 dtk, di bawah ambang penamaan checker
  (>1 titik), jadi `[muka-terhalang]` s10 seharusnya hilang.
  `tampak` Theo min 0,67 (dari 0,50).
- **Margin kiri Theo min 4,99%** (@2,63 dtk) dan **margin kanan
  June min 4,10%** (@0,46 dtk) — keduanya >4% sepanjang shot.
- **fh June 0,273–0,290** (≥0,27 sepanjang shot, kelas dekat
  penuh terjaga; dekat 32% tidak dikorbankan), fh Theo
  0,253–0,259.
- Kecepatan kamera maks 0,224 m/dtk, di atas ambang bergerak
  genre (0,04 m/dtk) selama 85/92 interval frame (3,54 dtk).
  Genre kamera bergerak flag9b 46% dari 69 dtk; s10 sebelumnya
  diam, jadi naik ~5,1 poin ke ~51%, masih di dalam rentang
  romantis 5–55%. Ini harga yang disadari: shot berubah dari
  "diam" menjadi busur pelan yang termotivasi langkah Theo.

## Vonis still (native 720×1280, `still-variasi-b5/`)

- **s10-1.38** — muka Theo utuh dan terbaca menunduk ke jari,
  tepi rambut June jelas terpisah dari pipinya; jari June kecil
  oranye di bawah dagu, jari Theo pucat di balik kaca, celah
  hover sempit tetapi terbuka; YA terbaca.
- **s10-2.96** (terburuk flag9b) — muka Theo utuh: mata, hidung,
  mulut terbaca, ada celah latar antara pipi/nidungnya dan rambut
  June; jari June terbaca jelas di kiri bawah wajahnya, tangan
  Theo samar di balik kaca di bawah dagunya. Huruf YA sebagian
  tertutup topi/kepala June pada detik ini (sama seperti B4).
- **s10-3.80** — muka Theo utuh, kedua tangan terbaca: telapak
  Theo di balik kaca, jari June terangkat di tepi pipinya,
  celah di antara ujung jari jelas (coincidence tetap milik
  s11); YA terbaca, kedua kepala utuh di dalam bingkai.

Komposisi akhir lebih rendah dan lebih timur daripada B4 (sill
jendela diagonal, tangan bawah June terlihat), tetapi tetap di
dalam kafe di belakang June dan beda sudut besar dari s09/s11.

## Verifikasi

- `node --check shot/s10.js` lulus.
- Angka di atas dari pengukuran per frame s10 saja (93 frame,
  pengukur muka mesin) sebelum dan sesudah perubahan, termasuk
  sapuan pos statis timur/turun/dekat dan frontier akhir busur
  0,64–0,72; bukan checker penuh.
- Proof still s10 +1.38/+2.96/+3.80 di `still-variasi-b5/`, PNG
  720×1280, dirender dengan `PYTHON=$PWD/.venv/bin/python node
  alat/lihat.mjs --cerita written-in-fog --shot s10 --di
  1.38,2.96,3.80 --k 1 --s 12`, lalu dibuka dan dinilai di atas.
  Still tanpa subtitle (alat lihat).
- Checker penuh tidak dijalankan.

## Risiko untuk checker penuh

1. Margin June min 4,10% hanya 0,10 poin di atas target tugas
   (tetapi June tampak 0/membelakangi, jadi `[muka-mepet]` June
   tidak terpicu checker; margin visual kepalanya ±7% di still).
   Margin Theo min 4,99% memberi bantalan ~3 poin di atas ambang
   mepet checker (2%).
2. fh June min 0,273 hanya 0,003 di atas 0,27, tetapi ambang
   kelas dekat genre adalah 0,26, jadi sumbangan dekat s10 aman.
3. Genre kamera bergerak naik ke ~51% (maks 55%): masih cocok,
   tetapi menyisakan ruang gerak kamera ~2,8 dtk untuk shot lain.
   Bila penilai menolak busur, alternatif statis terbaik yang
   terukur (x0,50, lensa 34,5, lihat -0,20) menyisakan halang
   5/93 frame terburuk 11,7% — di bawah ambang PERHATIAN checker
   (<10% shot) tetapi melanggar syarat "tidak terhalang sepanjang
   shot" dan fh June 0,269; perlu keputusan manusia.
4. Busur 0,58 m selama 3,875 dtk adalah gerak kamera paling
   terasa di shot ini; arahnya mengikuti langkah Theo mendekat
   dan mengungkap mukanya dari balik kepala June, tetapi
   kehalusannya hanya bisa dinilai dari video, bukan still.
