# Perbaikan tangan s17 lanjutan (flag4) — Written in Fog

Hanya `adegan/kafe-malam.js` diubah (+ still bukti `still-tangan-s17b/`
dan laporan ini). Jalan/duduk/June/s11 tidak disentuh.
`node --check adegan/kafe-malam.js` lulus. Checker penuh tidak
dijalankan (sesuai tugas); angka di bawah dari probe numerik pose s17
saja (adegan + rig + kapsul yang sama seperti pemeriksa tembus,
tanpa lapisan akting `hidupkan`). Probe yang sama pada kode lama
mereproduksi flag4: jarak 20,1 cm @+1,42 (checker 20 cm), lengan
bawah × kusen 1,32 cm @+1,17 (checker 1,26), tangan × tuas 0,94 cm
@+0,86 (checker 1,06 @+0,88) — selisih model ≲1,2 mm.

## Sebab

- TAHAN jarak: sesudah lepas lama +1,30 target `ke` terus mengikuti
  busur tuas yang berlari ±1,7 m/dtk, sedangkan `k` masih >0,95
  sampai ±+1,45 (pulang 0,55) sehingga checker tetap menuntut tangan
  sampai ke sasaran yang sudah kabur. Jarak model: 0 @+1,25,
  3,3 cm @+1,30, 10,2 cm @+1,35, 20,1 cm @+1,42. Jadi membekukan
  target di lepas lama saja tidak cukup (sudah 3,3 cm > ambang 2 cm).
- Tembus kusen: titik genggam lama lokal x=-0,72 membuat ruas lengan
  bawah (r 3,73 cm) melintasi z kusen (-0,06..0,06) di x≈1,245,
  hanya 2,5 cm dari muka timur kusen-pintu-kiri x=1,22.
- Tembus gagang: ruas telapak saat pendekatan (k≈0,95, jari masih
  terbuka genggam 0,16) menyapu tabung tuas sebelum menetap di atasnya.

## Perubahan persis (satu entri tangan kiri Theo s17)

- Titik genggam lokal daun `[-0.72, 1.044, 0.072]` ->
  `[-0.68, 1.048, 0.080]` (4 cm lebih timur, masih di tuas
  x lokal -0,79..-0,63; 8 mm lebih ke peron, 4 mm lebih tinggi).
- `gagangTheo(t)` dibekukan di titik lepas: waktu busur
  `tt = min(t, s17+1.25)`. Posisi kontinu (tidak ada lompat);
  sesudah +1,25 tuas meluncur keluar dari jari yang membuka,
  tangan pulang dari titik beku `[1.282, 1.048, -0.150]`.
- `lepas: s17+1.3 -> s17+1.25`; mulai +0,45, tiba +0,95,
  pulang 0,55, genggam 0,8, tebal 0,014 tetap. Genggaman penuh
  +0,95..1,25 persis; jari membuka +1,25..1,35, tangan mulai
  pulang +1,30 dan bebas penuh ±+1,80 saat Theo melangkah masuk.
- `jari: [-0.29, -0.12, -0.92] -> [-0.29, 0.06, -0.92]`
  (ruas telapak terangkat saat pendekatan); telapak tetap.

Bunyi: peristiwa sentuh mesin lahir dari genggam melewati 0,45
sesudah tiba; tiba/genggam tidak berubah, jadi bunyi sentuh tetap
di ±+0,99, tidak ada bunyi ganda/hilang. Lepas 50 ms lebih awal
tidak membuat peristiwa bunyi baru.

## Model jarak sasaran + margin tembus (probe, +0,30..+2,20 tiap 1/48 dtk)

Jarak pergelangan ke sasaran saat `k>0,95`: **0,0 cm di semua
sampel** (termasuk +1,42; di sana k sudah 0,93 dan jarak tetap 0).
Margin tembus terburuk (negatif = lepas, bukan tembus):

| pasangan | terburuk | di |
|---|---|---|
| tangan kiri × kusen-pintu-kiri | -3,35 cm | +1,97 |
| lengan bawah kiri × kusen-pintu-kiri | -0,78 cm | +1,99 |
| tangan kiri × gagang-pintu (tuas) | -0,39 cm | +0,86 |
| lengan bawah kiri × gagang-pintu | -5,25 cm | +1,24 |
| tangan kiri × daun (kiri + rel tengah) | -4,90 cm | +0,78 |
| lengan bawah kiri × daun | -8,87 cm | +0,74 |
| tangan/lengan bawah kiri × badan sendiri | -20,1 / -15,0 cm | — |

Pada momen flag4 lama: +0,88 tangan×tuas -0,53 cm; +1,17 lengan
bawah×kusen -1,93 cm, tangan×kusen -3,85 cm; +1,25 (lepas, genggam
masih 0,8) tangan×tuas -1,42 cm; +1,42 jarak 0, tangan sudah
membuka dan pulang, tuas/daun menjauh (margin >27 cm).
Margin lengan bawah×kusen -0,78 cm @+1,99 adalah fase pulang/ayun
jalan sesudah k=0 (pose dasar, sama seperti sebelum edit dan tidak
ditandai flag4); selama genggaman marginnya ≥1,93 cm.

## Bukti still (native 720x1280)

Perintah: `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
written-in-fog --shot s17 --di 0.88,1.08,1.17,1.42 --k 1 --s 12`
(exit 0, log `still-tangan-s17b/s17.log`, semua PNG terverifikasi
720x1280, tanpa subtitle). Dibuka dan dinilai, termasuk crop area
tangan +0,88/+1,08:

- `s17+0.88.png`: tangan mendekat di balik kaca pintu setinggi rel
  tengah, jari mulai menutup ke arah tuas; tidak terlihat menembus
  tuas/roset. Tuas emas menonjol di kanan adalah tuas sisi dalam.
- `s17+1.08.png`: kepalan menutup turun di atas rel tengah setinggi
  tuas, kilau emas tuas sisi peron terlihat di bawah kepalan —
  sama terbacanya dengan still lulus sebelumnya (kepalan kini
  sedikit lebih timur, dekat roset, tidak melayang). **Lulus.**
- `s17+1.17.png`: blur gerak, kepalan tetap di rel/tuas mengikuti
  daun yang membuka; lengan bawah lepas dari kusen, tidak ada
  tembus terlihat.
- `s17+1.42.png`: kamera relay sudah berpindah, Theo/pintu hampir
  keluar bingkai kiri; tidak ada lengan tertarik/artefak. Tangan
  tidak terlihat di still ini (kamera, bukan perubahan ini);
  jarak model di +1,42 = 0.

## Risiko untuk checker ulang

- Margin terkecil model: tangan×tuas 3,9 mm @+0,86 (pendekatan).
  Selisih probe vs checker pada kode lama ≲1,2 mm dan pemeriksa
  mengabaikan tembus <5 mm, jadi risiko ditandai ulang kecil;
  genggaman +0,95..1,25 marginnya 1,4-1,6 cm.
- Kecepatan tangan berubah mendadak di +1,25 (berhenti mengikuti
  daun) — disengaja sebagai lepas; posisi kontinu, jari membuka
  bersamaan dan kamera sedang relay/blur, jadi tidak ada lompat.
  Bila penilai membaca tangan "tersentak berhenti", obatnya
  meluruhkan target sesudah lepas, bukan mengembalikan lepas lama.
- Titik genggam lebih timur: ujung tuas barat (-0,79) menonjol
  ±6 cm dari kepalan; terbaca menggenggam dekat pangkal tuas,
  wajar, dan still +1,08 tetap lulus.
- Edit ini membatalkan sidik checker flag4; checker penuh diulang
  koordinator (genre dekat 29% tidak disentuh perubahan ini).
