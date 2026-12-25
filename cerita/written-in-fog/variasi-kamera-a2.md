# Variasi kamera a2: perbaikan s06 + s08 — Written in Fog

Masalah (checker gabungan-flag6): variasi tempo sebelumnya menaruh kedua
kamera di tenggara dalam kafe (s06 z-1,78..-1,45; s08 z-1,55..-1,22),
di belakang June. June pembicara terbaca 0% (membelakangi) di kedua shot,
Theo mepet tepi 100% (s06) dan 34% (s08).

Perbaikan: kamera dipindah ke sudut timur-laut dalam kafe (x~2,16..1,94,
z-0,68..-0,48), ketinggian/gerak/skala variasi dipertahankan (s06 tinggi
turun-mendekat, s08 rendah naik-mendekat). Durasi/timing/naskah tidak
berubah; hanya `shot/s06.js`, `shot/s08.js`, laporan ini, dan still proof.

## Model arah hadap (sebelum render)

Kepala June di [-0,36;1,42;-0,42], Theo di [0;1,58;0,46]. Arah hadap
kepala June: ke Theo [0,59;0,81], ke STAY [0,36;0,93] (xz ternormalisasi;
tatapan s06 ke Theo, awal s08 masih ke STAY lalu beralih ke Theo di
s08+0,4). Checker `pembicara-tertutup` membaca muka bila dot( hadap,
vektor ke kamera ) > 0,2 (`mesin/gambar/bingkai.js`).

Kalibrasi model terhadap hasil checker yang sudah diketahui:
- Kamera lama yang lulus: s06 dot ke-Theo 0,37; s08 dot 0,56/0,32.
- Variasi flag6 yang TAHAN: s06 dot 0,02..0,09; s08 dot 0,09..0,18
  (keduanya <0,2, cocok dengan terbaca 0%) dan Theo mepet di s06
  (margin kiri model -0,00..-0,03, ambang mepet 0,02).

Kamera baru, sepanjang shot (u 0..1):
- s06 dot ke-Theo 0,48->0,55, ke-STAY 0,25->0,32.
- s08 dot ke-Theo 0,48->0,55, ke-STAY 0,25->0,33.
Keduanya jauh di atas 0,2 pada kedua arah tatapan, jadi June terbaca
profil-depan selama barisnya, bukan punggung.

Margin tepi model (pusat muka ± 0,75*tinggi muka; mepet bila <0,02):
- s06: June kanan 0,058..0,066, Theo kiri 0,045..0,064.
- s08: June kanan 0,035..0,048, Theo kiri 0,039..0,068.
Tinggi muka model: s06 June 0,159..0,162 / Theo 0,183..0,191;
s08 June 0,165..0,170 / Theo 0,183..0,195 (kelas sedang, >=0,16).
Garis pandang ke Theo menembus bidang kaca di x 0,87..0,95,
y 1,19..1,23 (s08) dan 1,78..1,82 (s06), di dalam kaca
(x -1,15..1,15, y 0,55..2,25), bukan kusen pintu. Kamera di dalam ruang
(x<=2,16 dari dinding kanan x2,30; z<=-0,48 dari dinding depan z-0,06).

## Perubahan persis

### s06 — tinggi dari atas, mendorong turun-mendekat
- pos: `[1.6, 2.16, -1.78] -> [1.38, 2.02, -1.45]` menjadi
  `[2.16, 2.18, -0.68] -> [1.96, 1.99, -0.5]` (gerak +-0,33 m).
- lihat: `[-0.34, 1.24, -0.02]` menjadi `[-0.16, 1.3, 0.04]`.
- lensa: `54 -> 60` menjadi `57 -> 61` (melebar pelan saat mendekat,
  ukuran muka hampir tetap membesar sedikit).
- cahaya/fokus/bukaan tidak berubah (kunci 4.9, tepi 1.9, fokus june,
  bukaan 0.016).

### s08 — rendah dari bawah, naik-mendekat pelan
- pos: `[1.55, 0.68, -1.55] -> [1.32, 0.84, -1.22]` menjadi
  `[2.16, 0.62, -0.68] -> [1.94, 0.87, -0.48]` (gerak +-0,39 m).
- lihat: `[-0.12, 1.32, 0.02]` menjadi `[-0.15, 1.36, 0.04]`.
- lensa: `50 -> 54` menjadi `55 -> 59`.
- fokus/bukaan tidak berubah (june, 0.014).

Perbedaan tempo terhadap tetangga dipertahankan: s05 peron setinggi
mata lensa 36->45; s06 dalam tinggi (y2,18->1,99) bergerak lensa 57->61
dua muka; s07 dekat diam y1,92 lensa 40 June sendiri; s08 dalam rendah
(y0,62->0,87) bergerak lensa 55->59 dua muka; s09 peron y1,05 naik
menunduk ke sepatu. Ketinggian, sisi, skala, dan gerak berganti di
setiap potongan.

## Genre dekat

`dekat` menghitung waktu muka terbesar >=0,26 tinggi layar
(`alat/_genre.mjs` ukurGerak). Muka terbesar s06/s08 pada variasi flag6
adalah Theo 0,18..0,22 dan pada kamera baru 0,18..0,20 — keduanya di
bawah 0,26, jadi kedua shot menyumbang 0 sebelum dan sesudah; `dekat`
28% tidak turun karena perubahan ini. Kelas skala tetap sedang
(muka terbesar >=0,16 sepanjang kedua shot). Ukuran muka kembali ke
skala kamera lama yang lulus (June +-0,16) karena di bingkai tegak dua
muka yang terbaca + tidak mepet tidak muat pada ukuran variasi flag6
(model: June 0,20 memaksa margin tepi negatif untuk keduanya).

## Bukti

- `node --check shot/s06.js` dan `shot/s08.js`: lulus.
- Still proof di `still-variasi-a2/` (360x640, perintah
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s06 --di 0.91,2.51 --k 0.5 --s 8`, idem s08
  0.94,3.64). Semua dibuka dan dinilai:
  - `s06-0.91.png` (Theo "You never speak"): muka June profil-depan
    terbaca (mata/hidung/mulut), Theo utuh di kiri di balik kaca,
    STAY terbalik terbaca, sudut tinggi jelas (lantai terlihat).
  - `s06-2.51.png` (June "You never stay"): June pembicara terbaca,
    Theo tidak terpotong tepi, tidak ada tembus dinding/kaca.
  - `s08-0.94.png` (June "One word. No names"): June terbaca dari
    bawah, Theo utuh di kiri, lampu kaca diagonal menegaskan sudut
    rendah.
  - `s08-3.64.png` (June "Safer is lonely"): June terbaca, telapaknya
    menempel kaca di tengah, Theo terbaca; kepala June dekat tepi
    kanan tetapi muka utuh dengan ruang.
- Checker penuh TIDAK dijalankan (sesuai tugas).

## Risiko checker (perkiraan, belum dibuktikan checker penuh)

- `pembicara-tertutup`: risiko rendah — dot hadap model 0,48..0,55
  saat baris June (ambang 0,2), still mengonfirmasi profil-depan.
  Sisa risiko: tatapan transisi STAY di awal s08 (dot model 0,25)
  dan ayunan kepala kecil; masih di atas ambang.
- `muka-mepet`: risiko rendah-sedang — margin model terkecil 0,035
  (June kanan akhir s08) dan 0,039 (Theo kiri akhir s08) di atas
  ambang 0,02; pusat kepala sebenarnya bergeser sedikit karena
  condong/puntir, jadi ini yang paling perlu dibuktikan checker.
- `garis`: aman — tanda sisi kamera terhadap garis June-Theo sama
  (negatif) dengan s05/s07/s09.
- `potongan-kembar`: aman — s06->s07 dan s07->s08 jumlah tokoh
  terlihat berubah (2->1->2); s05->s06 dan s08->s09 beda sisi
  peron/dalam dan arah kamera jauh.
- `muka-terhalang`: garis pandang Theo menembus kaca di x0,87..0,95
  (jauh dari tiang x1,15); tidak ada benda di depan muka June.
- `kamera-menempel`: kamera >=0,14 m dari dinding kanan dan
  >=0,42 m dari dinding depan.
- Genre `kamera` (waktu bergerak): kedua shot tetap bergerak
  sepanjang shot seperti variasi flag6, jadi tidak naik.
- Visual: sepertiga bawah s08 gelap (lantai/foreground rendah);
  muka June lebih kecil daripada variasi flag6, setara kamera lama.
