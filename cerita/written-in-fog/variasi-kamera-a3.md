# Variasi kamera a3: perbaikan s08 — Written in Fog

Masalah (checker gabungan-flag7): kamera s08 mulai di `[2.16, 0.62, -0.68]`,
hanya 3,40 cm dari daun-tanaman di 0,00 dtk (TAHAN kamera-menempel), dan
genre `dekat` 25% DI LUAR rentang romantis (butuh >=27% aman). Pembicara
June s08 sudah lulus dan tidak boleh rusak. Durasi/timing/naskah tidak
berubah; hanya `shot/s08.js`, laporan ini, dan still proof.

## Akar masalah

Pot tanaman di sudut dekat pintu sisi dalam `[2.02, -0.72]`, daunnya
tabung menyebar +-0,14 m dari pusat pot sampai y0,72 (`dunia.js`).
Kamera lama mulai persis di dalam sebaran daun itu. Selain itu muka
terbesar s08 lama hanya Theo 0,183..0,195 tinggi layar, di bawah ambang
`dekat` genre 0,26 (`alat/_genre.mjs` ukurGerak: muka terbesar dengan
layar>0,5 dan tinggi>=0,26), jadi shot ini menyumbang 0 detik dekat.

Dua muka sekaligus tidak bisa mencapai 0,26 dengan margin aman: model
proyeksi (tervalidasi persis terhadap margin/tinggi muka laporan a2)
memberi maksimum muka terbesar 0,196 bila margin tepi kedua muka
>=0,02. Jadi dekat diambil dari gerak kamera: dua-muka rendah selama
"One word. No names." dan "Safer.", lalu dorongan masuk ke dekat June
saat "Safer is lonely." dan Theo keluar bingkai kiri sesudah barisnya
selesai.

## Perubahan persis (`shot/s08.js` saja)

Lintasan berkunci u (0..1 dari lama 4,88 dtk), interpolasi halus:

- pos: `[2.16, 0.62, -0.68] -> [1.94, 0.87, -0.48]` menjadi
  `[1.96, 0.52, -0.44]` (u0) -> `[1.90, 0.66, -0.46]` (u0,5) ->
  `[1.50, 0.80, -0.50]` (u0,66) -> `[1.38, 0.86, -0.52]` (u1).
  Fase pertama melayang naik pelan di utara pot tanaman, fase kedua
  mendorong masuk ke June, fase ketiga meneruskan pelan.
- lihat: `[-0.15, 1.36, 0.04]` tetap menjadi
  `[-0.06, 1.33, 0.04]` -> `[-0.08, 1.35, 0.02]` ->
  `[-0.30, 1.40, -0.28]` -> `[-0.32, 1.41, -0.30]`
  (geser dari tengah dua muka ke June saat mendorong).
- lensa: `55 -> 59` (melebar) menjadi `59 -> 58,5 -> 44 -> 42`
  (menyempit saat mendorong, jadi muka June membesar).
- fokus/bukaan tidak berubah (june, 0,014).

Perbedaan tempo terhadap tetangga dipertahankan: s06 dalam tinggi
(y2,18->1,99) dua muka; s07 dekat diam agak tinggi (y1,92, lensa 40)
June sendiri sejak awal; s08 dalam rendah (y0,52->0,86) bergerak,
mulai dua-muka berakhir dekat June; s09 peron y1,05 naik menunduk ke
sepatu. Ketinggian, skala awal/akhir, dan gerak berganti di tiap
potongan.

## Model (sebelum checker penuh)

Kepala June [-0,36;1,42;-0,42] (hy 0,228), Theo [0;1,58;0,46]
(hy 0,250), dikalibrasi dari tinggi muka a2. Arah hadap June: ke Theo
[0,59;0,81], ke STAY [0,36;0,93]; ambang terbaca dot>0,2.

- Jarak benda terdekat: daun-tanaman minimum model 16,7 cm sepanjang
  lintasan (di +-1,96 dtk). Model jarak daun yang sama memberi 2,6 cm
  pada posisi lama yang checker ukur 3,40 cm, jadi model konservatif
  dan jarak sebenarnya diperkirakan >=16,7 cm, di atas syarat 12 cm
  dan jauh dari ambang kamera-menempel 10 cm (TAHAN <5 cm). Benda
  lain lebih jauh: dinding kanan >=0,34 m, bidang kaca/pintu z0
  >=0,44 m, lantai >=0,52 m, pot >=0,35 m.
- Pembicara June: dot hadap 0,58->0,54 (ke Theo) dan 0,35->0,31
  (ke STAY, tatapan awal sebelum beralih di s08+0,4), lebih baik dari
  kamera lama (0,48->0,55 dan 0,25->0,33), jadi June tetap
  profil-depan terbaca selama barisnya.
- Margin tepi model (pusat muka +- 0,75*tinggi muka; mepet bila
  <0,02, temuan bila >25% waktu terlihat): fase dua-muka 0..2,44 dtk
  June kanan 0,037..0,045 dan Theo kiri 0,032..0,080. Theo mulai
  mepet +-2,66 dtk, sesudah barisnya "Safer." (1,82..2,61 dtk)
  selesai, dan keluar penuh +-2,8 dtk; mepet hanya +-0,24 dari
  +-2,78 dtk terlihat (9%). June tidak pernah mepet (margin akhir
  0,10).
- Genre dekat: tinggi muka June 0,162->0,172 pada fase dua-muka lalu
  naik melewati 0,26 mulai +-3,0 dtk sampai 0,32 di akhir; Theo
  0,184->0,195. Muka terbesar >=0,26 selama +-1,88 dtk dari shot
  4,88 dtk, sumbangan +-2,7 poin persen dari film +-69 dtk (sebelumnya
  0), cukup mengangkat dekat 25% ke kisaran 27,7% bila angka lain
  tidak berubah.
- Garis pandang ke Theo menembus kaca di x0,94..1,00, y1,04..1,12,
  di dalam kaca (x-1,15..1,15, y0,55..2,25) dan lepas dari tiang
  kaca x1,15 serta kusen pintu.

## Bukti

- `node --check cerita/written-in-fog/shot/s08.js`: lulus.
- Still proof di `still-variasi-a3/` (360x640, perintah
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s08 --di 0,0.94,3.64 --k 0.5 --s 8`).
  Semua dibuka dan dinilai:
  - `s08-0.00.png`: sudut rendah jelas (kaca diagonal menjulang,
    bohlam rentang miring), June profil terbaca di kanan dengan ruang
    tepi, Theo utuh di kiri di balik kaca tidak mepet, STAY terbalik
    terbaca, tanaman tidak masuk bingkai, tidak ada tembus benda.
  - `s08-0.94.png` (June "One word. No names."): muka June
    profil-depan terbaca (mata/hidung/mulut), Theo utuh di kiri,
    komposisi dua muka seimbang.
  - `s08-3.64.png` (June "Safer is lonely."): June dekat besar
    profil-depan terbaca, telapaknya menempel kaca di kiri-tengah,
    bayangan telapak Theo samar di tepi kiri kaca, Theo sudah keluar
    bingkai sesuai rancangan; tidak ada muka terpotong tepi.
- Checker penuh TIDAK dijalankan (sesuai tugas).

## Risiko checker (perkiraan, belum dibuktikan checker penuh)

- `kamera-menempel`: risiko rendah — jarak model terdekat 16,7 cm
  ke daun-tanaman, model konservatif terhadap kalibrasi flag7.
- `pembicara-tertutup`: risiko rendah — dot hadap June naik dari
  kamera lama pada kedua arah tatapan; Theo terbaca utuh selama
  barisnya dan baru keluar sesudahnya.
- `muka-mepet`: risiko rendah — June margin minimum model 0,037;
  Theo mepet hanya +-9% waktu terlihat saat keluar bingkai
  (ambang temuan 25%, TAHAN >40% untuk pembicara).
- Genre `dekat`: naik +-2,7 poin persen dari s08 saja; angka akhir
  tergantung perubahan shot lain pada gabungan yang sama.
- Genre `kamera` (waktu bergerak): kamera bergerak sepanjang shot
  seperti sebelumnya, kini terkonsentrasi pada dorongan
  2,44..3,22 dtk; fase pertama melayang 0,16 m dalam 2,44 dtk.
- Visual: dorongan+zoom 2,44..3,22 dtk cukup terasa (pos bergerak
  +-0,43 m, lensa 58,5->44) tetapi termotivasi baris "Safer is
  lonely."; sepertiga bawah fase dua-muka tetap gelap seperti versi
  lama.
