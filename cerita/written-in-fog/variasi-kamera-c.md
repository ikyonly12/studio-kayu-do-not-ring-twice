# Variasi kamera C (s09 + s14) — Written in Fog

Hanya `shot/s09.js` dan `shot/s14.js` diubah (+ still bukti
`still-variasi-c/` dan laporan ini). Durasi/timing shot tidak berubah.
Checker penuh tidak dijalankan (sesuai tugas). Tetangga s08/s10/s13/s15
dibaca read-only: semuanya dekat setinggi mata (y 1,56–1,66) dari sisi
timur, s08/s10/s13/s15 dari dalam kafe. Strategi kedua shot: sudut/skala
**awal** dibedakan jelas, lalu kamera menyatu persis ke lintasan lama
sebelum beat yang dilindungi, sehingga beat itu identik dengan versi lama.

## s09 — buka rendah-dekat dari peron, menyatu sebelum zoom sepatu

| | Lama | Baru |
|---|---|---|
| pos awal | [2.15, 1.52, 1.25] | [1.75, 1.05, 1.35] ditahan s/d u 0,15 (0,6 dtk), lalu naik-mundur ke [2.15, 1.45, 1.25] pada u 0,4375 (1,75 dtk); kunci u 0,55/1 sama persis |
| lihat awal | [0.05, 1.02, 0.25] | [-0.05, 1.22, 0.22] ditahan s/d u 0,15, menyatu ke nilai lama pada u 0,4375; kunci tilt sepatu u 0,525/0,65/0,75 sama persis |
| lensa | 44 + 10·(seg 1,75–2,10 − seg 2,60–3,00), puncak 54 | tidak berubah sama sekali |

Theo ±17% lebih besar dan terlihat dari bawah setinggi pinggang (lawan
s08 lensa 64 dan s10 lensa 32,5 yang setinggi mata dari dalam), lantai
peron dan ambang kaca jadi diagonal latar depan; kamera naik selama baris
Theo "I know your handwriting" dan sudah persis di bingkai lama sebelum
June bicara dan sebelum zoom/tilt sepatu mulai. Dari 1,75 dtk pos/lihat/
lensa identik dengan versi lama (selisih pos <1 cm pada segmen
u 0,4375–0,55), jadi sol sepatu di atas zona UI ±0,82–0,83, topi utuh,
puncak zoom 54, dan beat kembali mulai 2,60 tidak bergeser.

## s14 — buka lebar-tinggi sesudah kereta pergi, dorong masuk sebelum June bicara

| | Lama | Baru |
|---|---|---|
| pos | [1.92, 1.56, 1.38] diam | [2.45, 1.90, 1.60] → [1.92, 1.56, 1.38] pada 2,5 dtk (u 0,568), diam sesudahnya |
| lihat | [-0.26, 1.32, 0.20] diam | [-0.20, 1.10, 0.12] → nilai lama pada 2,5 dtk |
| lensa | 47,5 diam | 42 → 47,5 (seg 0–2,5 dtk) |

Theo ±30% lebih kecil dari sudut tinggi-lebar peron timur: bingkai kaca
utuh, deretan bohlam, lampu gantung, meja+cangkir, dan lantai peron kosong
di latar depan terbaca sebagai "kereta sudah pergi, ia tetap tinggal"
(lawan s13 lensa 62 dan s15 lensa 58 yang dekat setinggi mata dari dalam).
Dorong masuk selesai 2,5 dtk, sebelum baris June dan telapak menempel
kaca (2,55–3,15); sesudah itu bingkai identik versi lama. Dua iterasi
still dipakai untuk membebaskan STAY: bidik awal dari tenggara menutup
huruf S/T di balik topi Theo, jadi titik awal digeser ke timur
(paralaks Theo–kaca membesar) sampai STAY utuh di +0,60.

## Bukti still (native 720×1280, `still-variasi-c/`)

`node --check` lulus untuk kedua file. `alat/lihat.mjs` merender still;
lembar kontak gagal dibuat (python sistem kekurangan numpy/scipy/
soundfile, sama seperti laporan sebelumnya), still dinilai satu per satu
dan dibandingkan dengan baseline versi lama pada detik yang sama.

- **s09 +0,90** — Theo besar dari sudut rendah, topi utuh, muka profil
  terbaca sedang bicara, huruf AY terbaca di kaca, muka + telapak June
  terbaca di balik kaca. Jelas beda skala/sudut dari baseline dan dari
  s08/s10. Lulus.
- **s09 +2,55** — komposisi sama dengan baseline: June menunduk ke sepatu,
  sol sepatu ±0,83 (di atas zona UI), topi utuh. Selisih piksel vs baseline
  rata-rata 0,70/255 (0,6% piksel >10) — riak kabut/udara, bukan geseran
  bingkai. Lulus.
- **s09 +3,70** — bingkai kembali sama dengan baseline, muka June naik
  terbaca. Lulus.
- **s14 +0,60** — lebar-tinggi: Theo lebih kecil di kiri muka sedih
  terbaca, STAY utuh, June utuh di balik kaca dengan meja+cangkir,
  lantai peron kosong di latar depan. Lulus.
- **s14 +2,60** — identik byte-per-byte dengan baseline (md5 sama):
  konvergensi ke bingkai lama terbukti persis. Lulus.

## Risiko / yang perlu dibuktikan checker penuh

1. **Genre dekat 29%** (lantai romantis 25%): paruh awal s14 lebih lebar
   (muka Theo ±0,69–1,0× skala lama selama 2,5 dtk) bisa mengurangi waktu
   muka-dekat; sebagian terkompensasi s09 yang lebih dekat di awal
   (±1,17× selama ±1,2 dtk). Perkiraan kasar bersih −1 sampai −2 poin
   persen, tetap di atas lantai, tetapi angka akhir milik checker.
2. **Kamera bergerak**: s09 kini bergerak 0,6–1,75 dtk dan s14 0–2,5 dtk
   (+±3,7 dtk ≈ +5,5 poin persen fraksi kamera-bergerak; patokan romantis
   5–55%). Aman kecuali nilai sekarang sudah di atas ±49%.
3. **Muka mepet**: muka Theo s14 awal dekat tepi kiri (seperti baseline)
   dan s09 awal besar di kiri; still menunjukkan topi/muka utuh, tetapi
   ambang muka-mepet checker yang membuktikan sepanjang gerak.
4. **Kamera menempel/tembus**: jalur baru menjauhi bangku peron
   (z ≤0,99), koper, dan tiang kanopi (2,85/1,95) dengan jarak ≥0,35 m;
   tidak ada tembus terlihat di still, checker yang membuktikan.
5. Penilai buta tempo: variasi ini mengubah skala/sudut awal dua shot
   tengah dan menambah dua gerak kamera bermotif (naik-mengungkap di s09,
   dorong-masuk sesudah kereta pergi di s14), tetapi repetisi isi
   (dua wajah di dua sisi kaca) tetap; skor tempo akhir milik penilai.
