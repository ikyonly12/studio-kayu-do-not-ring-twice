# Perbaikan kamera s17 — Written in Fog

Hanya `shot/s17.js` diubah (+ still bukti di `still-s17-kamera/`).
Checker penuh tidak dijalankan (sesuai tugas); penilaian dari model
proyeksi + proof still. `node --check shot/s17.js` lulus.

## Sebab geometri

- Bidang muka Theo condong ke barat (tatapan ke cangkirTheo), jadi dari
  kamera lama di selatan (2,1; -1,35→-2,75) garis kamera→muka tepat
  menimpa palang kaca pintu x=1,55; makin kamera mundur, palang makin
  membelah muka (terburuk +1,08 saat pintu mulai membuka).
- Lihat lama sudah menggeser ke barat sejak awal (x 1,45→0,95 di
  u=0,24), jadi Theo terdorong ke tepi kiri selama barisnya sendiri
  (0,25–1,13) dan mepet 65% waktu terlihat.

## Perubahan persis (shot/s17.js)

- `pos`: `[2.18,1.70,-0.95]` ditahan sampai u=0,274 (±1,05 dtk),
  lalu mundur ke `[2.10,1.72,-2.75]` di u=0,561 (±2,15 dtk), ditahan
  sampai akhir. (Lama: mulai [2.1,1.72,-1.35], mundur sejak awal.)
- `lihat`: `[1.50,1.30,0.15]` → `[1.47,1.28,0.10]` (u=0,274) →
  `[-0.35,1.12,-0.85]` (u=0,483, ±1,85 dtk) → `[-0.68,1.10,-1.08]`
  (u=0,653) → `[-0.45,1.12,-1.08]` (akhir; lama -0,85).
- `lensa`: 74 ditahan sampai 0,235×lama, lalu 74→66 sampai
  0,705×lama. (Lama: 74→66 merata sepanjang shot.)
- `cahaya.tepi 1.9`, `fokus 'theo'`, `bukaan 0.007` tidak berubah.

Idenya: kamera dekat timur laut pintu memberi paralaks yang menggeser
palang ke kanan muka Theo dan memperbesar mukanya selama baris +
tangan menarik gagang; relay mundur+geser baru mulai sesudah baris
Theo selesai, Theo keluar kiri, June masuk kanan dari koridor, lalu
dua cangkir; lihat akhir digeser ke timur supaya Theo yang tiba di
sisi meja ikut masuk bingkai, bukan mepet tepi kiri.

## Model proyeksi (sebelum render)

Model ray-cast daun pintu (kotak daun lokal, poros 1,95, rotasi
-1,85×pintu) terhadap kisi muka Theo, dua varian arah muka (selatan /
barat daya), 24 fps sepanjang shot:

- Halang daun/palang saat muka di bingkai: 0 frame, kedua varian.
- Pembicara Theo (0,25–1,13): terbaca 100% model (target ≥90%).
- Mepet tepi Theo: ~6% waktu terlihat model (target <20%).
- June di bingkai selama barisnya (1,33–3,33): ~92% model.
- Tinggi muka Theo 0–1,5 dtk: 0,22→0,17 (kamera lama 0,18→0,12);
  muka tidak diperkecil, genre dekat tidak turun dari s17.
- Gagang di bingkai 0,95–±1,45 (pintu mulai membuka + tangan Theo
  menarik/melepas gagang), lalu keluar kiri saat relay ke June.

Catatan kalibrasi: pusat muka Theo nyata ±0,07 lebih barat dari model
root (condong/tatapan); lihat awal dan akhir digeser menutup selisih
itu berdasarkan still pertama.

## Bukti still (still-s17-kamera/)

- `s17-0.57.png`: dua mata Theo terbaca, palang jauh di kanan muka
  (celah jelas), topi tidak terpotong tepi bingkai, gagang kuningan
  terlihat kanan. Muka besar, pintu memenuhi bingkai.
- `s17-0.96.png`: sama; tangan Theo terlihat di balik kaca menuju
  gagang; palang tidak menyentuh muka.
- `s17-1.08.png` (terburuk lama): tangan Theo di gagang, pintu mulai
  membuka, palang tetap bersih di kanan muka.
- `s17-2.54.png`: June tiba di sisi meja kanan, dua cangkir beruap
  utuh di tengah meja; Theo sedang di luar bingkai kiri (sudah masuk).
- `s17-3.75.png`: June berdiri di kursinya siap duduk, dua cangkir
  utuh di tengah, Theo masuk kembali dari kiri dengan kepala hampir
  utuh di bingkai (tepi topi menyentuh tepi kiri).

## Risiko / sisa

- Gagang keluar bingkai ±1,45 sedangkan daun masih berayun sampai
  2,05: dari kamera tenggara, gagang yang berayun ke timur-selatan
  dan June di koridor barat tidak muat bersamaan di bingkai potret;
  yang dipertahankan adalah gagang terlihat saat pintu dibuka dan
  ditarik Theo. Ayunan daun sesudahnya terbaca dari Theo yang masuk.
- Theo mepet tepi hanya mungkin pada frame keluar (±1,25–1,4) dan
  frame akhir masuk kembali; model ±6%, target <20% — perlu
  dibuktikan checker gabungan.
- June masuk bingkai ±1,5, barisnya mulai 1,33: model 92% di
  bingkai; keterbacaan pembicara June bergantung hadap/occlusion
  nyata, perlu checker gabungan.
- June "duduk" baru mulai s17+4,1 (di s18); di akhir s17 ia tiba di
  kursi dan siap duduk — itu waktu adegan, bukan kamera.
- Kamera awal 12 cm dari dinding timur (x=2,18, muka dalam 2,30):
  di atas ambang kamera-menempel 10 cm, tapi tipis; jangan geser
  pos awal lebih ke timur.
- `alat/lihat.mjs` merender still dengan benar, tetapi lembar
  gabungannya gagal karena python numpy/scipy/soundfile/pillow tidak
  ditemukan di lingkungan ini; still dinilai satu per satu.
