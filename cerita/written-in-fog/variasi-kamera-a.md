# Variasi kamera s06 + s08 (tempo tengah) — Written in Fog

Masalah: dua penilai buta Tempo=2; s06 dan s08 nyaris kembar (keduanya
dari dalam kafe sisi timur setinggi mata, June profil kanan, Theo di
balik kaca kiri, diam). Tetangga: s05 peron timur setinggi mata sedang
(lensa 36→45), s07 peron dekat diam (48), s09 peron menunduk ke sepatu.

Batasan yang dijaga: durasi/timing/naskah tidak berubah; hanya
`shot/s06.js` dan `shot/s08.js` yang diedit. Kamera tetap di sisi timur
garis tatapan June–Theo (menyeberang ke barat akan memicu checker
`garis` di potongan s05→s06 dan s07→s08), jadi variasi diambil dari
ketinggian, skala, lensa, dan gerak kamera — bukan sisi berlawanan.

## Perubahan persis

### s06 — tinggi dari atas, mendorong turun-mendekat
- pos: `[2.1, 1.6, -1.05] → [2.05, 1.59, -1.0]` (nyaris diam)
  menjadi `[1.6, 2.16, -1.78] → [1.38, 2.02, -1.45]`
  (sudut dalam kafe, ±0,55 m di atas mata, gerak ±0,4 m selama shot).
- lihat: `[-0.215, 1.2, -0.02]` menjadi `[-0.34, 1.24, -0.02]`.
- lensa: `60` tetap menjadi `54 → 60`.
- cahaya/fokus/bukaan tidak berubah (kunci 4.9, tepi 1.9, fokus june,
  bukaan 0.016).
- Hasil: satu-satunya bidikan dari atas di rangkaian tengah; June
  terlihat sebadan dengan lantai dan bangku counter, Theo + YATS tetap
  terbaca di kaca. Muka June ±0,95× ukuran lama di awal, ±1,25× di
  akhir (tidak mengecil).

### s08 — rendah dari bawah, naik-mendekat pelan
- pos: `[1.8, 1.66, -0.5]` diam menjadi
  `[1.55, 0.68, -1.55] → [1.32, 0.84, -1.22]`
  (dekat lantai, gerak ±0,4 m selama shot).
- lihat: `[-0.15, 1.3, 0.02]` menjadi `[-0.12, 1.32, 0.02]`.
- lensa: `64` tetap menjadi `50 → 54` (lebih lebar, tetapi kamera
  lebih dekat sehingga muka tidak mengecil: June ±0,76× di awal,
  ±0,98× di akhir terhadap ukuran lama; di still muka tetap besar).
- fokus/bukaan tidak berubah (june, 0.014).
- Hasil: bidikan dari bawah; June menjulang di depan kaca, Theo dan
  YATS terbaca, telapak June menyentuh kaca di tengah bingkai pada
  "Safer is lonely" (3,64 dtk). Berlawanan arah vertikal dengan s06.

Rangkaian tengah sekarang: s05 peron sedang setinggi mata → s06 dalam
tinggi mendorong → s07 peron dekat diam → s08 dalam rendah naik → s09
peron menunduk ke sepatu. Sisi, ketinggian, skala, dan gerak berganti
di setiap potongan.

## Bukti
- `node --check` s06.js dan s08.js: lulus.
- Still proof di `still-variasi-a/`: `s06-0.91.png` (Theo "You never
  speak"), `s06-2.51.png` (June "You never stay"), `s08-0.94.png`
  (June "One word. No names"), `s08-3.64.png` (June "Safer is
  lonely"). Semua dibuka dan dinilai: pembicara terbaca, muka tidak
  terpotong tepi, tidak ada tembus dinding/kaca (kamera di dalam ruang
  x<2,3, z>-3; garis pandang ke Theo menembus bidang kaca di dalam
  rentang x -1,15..1,15, y 0,55..2,25), STAY (terbalik YATS dari dalam,
  sama seperti sebelumnya) tetap terbaca.
- Iterasi pertama s08 terlalu dekat (kedua muka mepet tepi) dan s06
  memotong muka Theo di kiri; keduanya ditarik mundur/digeser dan
  dirender ulang — still di folder adalah versi final.
- Checker penuh TIDAK dijalankan (sesuai tugas).

## Risiko checker (perkiraan, belum dibuktikan checker penuh)
- `garis`: aman — kedua kamera tetap timur garis June–Theo, tanda
  sisi sama dengan s05/s07/s09.
- `potongan-kembar`: aman — arah kamera s05→s06, s06→s07, s07→s08,
  s08→s09 beda jauh (>50°) dan skala berubah.
- `muka-mepet`: risiko kecil-sedang di akhir s08 (kepala June dekat
  tepi kanan, muka utuh) dan awal s06 (topi Theo dekat tepi kiri,
  muka utuh). Sudah digeser menjauhi tepi; ambang flag >25% waktu
  terlihat, keras >40% untuk pembicara — perkiraan di bawah itu,
  tetapi ini yang paling perlu dibuktikan checker.
- Genre `dekat` (muka ≥26% tinggi layar): muka s06 membesar, s08
  kurang-lebih sama dengan lama, jadi tidak ada penurunan dari kedua
  shot ini; muka di still ±15–22% sehingga keduanya kemungkinan memang
  tidak menyumbang `dekat` sebelum maupun sesudah — 29% tidak turun
  karena perubahan ini.
- `pembicara-tertutup/kabur`: fokus tetap june; Theo berbicara di s06
  awal dan s08 tengah ("Safer") dari balik kaca seperti sebelumnya,
  kini mukanya lebih besar/utuh di bingkai. Bukaan tidak berubah.
- Genre `kamera` (waktu kamera bergerak): naik — dua shot yang tadinya
  diam kini bergerak ±0,09–0,11 m/dtk, masih di dalam rentang romantis
  selama totalnya tidak melewati 0,55; s06+s08 = 8,8 dtk dari ±66 dtk.
