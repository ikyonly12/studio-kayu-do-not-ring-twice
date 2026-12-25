# Audit palang/tiang kaca di belakang kepala — Written in Fog (snapshot)

- **Snapshot:** 2026-12-26 ±00:09 WIB (Asia/Jakarta). File episode terakhir berubah 00:05:46 WIB (pekerja paralel); angka di bawah adalah keadaan sesudah itu.
- **Paket:** `~/workspace/studio-kayu-6.0.0-work/studio-kayu/`, episode `cerita/written-in-fog/`
- **Sifat:** read-only. Tidak ada file episode yang diedit, checker/render/`--help` tidak dijalankan. Satu-satunya file yang ditulis adalah audit ini (hitung proyeksi dan lembar kontak still di `/tmp/palang-audit/`).

## Metode

1. **Geometri dunia** (`dunia.js`): semua garis tegak yang rentang-y-nya menyentuh tinggi kepala/leher didaftar (tabel berikut).
2. **Proyeksi analitik** per shot s01–s19 pada u = 0 / 0,5 / 1: kamera `pos`/`lihat`/`lensa` dari `shot/sXX.js` (lensa = FOV vertikal derajat, aspek 9:16 — `mesin/panggung.js:75`), posisi badan dari `adegan/kafe-malam.js`, pusat kepala June y≈1,44 (tinggi 0,96 × headY 1,5), Theo y≈1,61 (1,07 × 1,5), setengah lebar kepala June 0,17 m / Theo 0,20 m (`tokoh.js` head hx). Hasil dinyatakan sebagai **dx dalam satuan setengah-lebar-kepala terproyeksi (hw)**: |dx| < 1 = garis jatuh di dalam siluet kepala (tersembunyi di belakang kepala, muncul lagi di atas kepala dan di celah leher/bahu — terbaca sebagai garis menembus kepala/leher); 1–1,3 = menyinggung tepi rambut/topi; > 1,3 = ada celah bersih. Kedalaman dibandingkan untuk membedakan garis **di belakang** kepala vs **di depan** (menghalangi muka).
3. **Laporan + still lama** sebagai pembanding: `out/written-in-fog/periksa/laporan.json` dan still `periksa/sXX-*.png` bertanggal 23:48–23:58 WIB, **sebelum** edit kamera 23:58–00:05 WIB, jadi tidak persis sama dengan kode sekarang; dipakai hanya untuk pola, bukan angka.

Catatan ketelitian: pusat kepala didekati dari posisi badan; `condong`/`puntir`/tatapan menggeser kepala nyata ±0,05–0,15 m, jadi dx ±0,3 hw adalah margin wajar. Kesimpulan "tepat di tengah" (|dx| ≤ 0,2) dan "bersih" (|dx| ≥ 1,3) tidak berubah oleh margin itu; yang di kisaran 0,8–1,3 bisa bergeser antara menyinggung dan bersih.

## Inventaris garis tegak (dari `dunia.js`)

| Garis | x, z (m) | y (m) | Lebar | Catatan |
|---|---|---|---|---|
| `palang-kaca` | −1,00, 0 | 0,55–2,25 | 0,045 | **Hanya satu** palang tegak di kaca besar (baris 106: `for (const x of [-1.0])`), walau komentar baris 101 menyebut "dua palang tegak menjauhi tengah" |
| `tiang-kaca` kiri / kanan | −1,15 / +1,15, 0 | 0,49–2,31 | 0,09 | Rangka sisi kaca besar |
| `kusen-pintu-kiri` / `-kanan` | 1,185 / 1,915, 0 | 0–2,14 | 0,07 | |
| `daun-pintu-kiri` / `-kanan` (tertutup) | 1,205 / 1,895, 0 | 0–2,08 | 0,07 | Berayun membuka ke dalam mulai s17 |
| `palang-kaca-pintu` (tertutup) | 1,55, 0 | 1,08–1,98 | 0,04 | Tepat di tengah kaca pintu; ikut berayun |
| `tiang-kanopi` | ±2,85, 1,95 | 0–2,78 | ⌀≈0,10 | Jauh, gelap |
| `tiang-lampu-stasiun` | −2,20, 1,60 | 0–2,50 | ⌀≈0,10 | Jauh, gelap |
| `siku-rak` | −1,95 dan −0,35, −2,87 | ±1,57 dan ±1,93 (tinggi 0,18) | 0,04 | Pendek, redup di dinding belakang |
| kabel lampu gantung | −0,95,−1,25 dan 0,85,−2,15 | 2,08/2,18–2,78 | 0,016 | Di atas kepala; tidak pernah menyentuh siluet kepala/leher |
| `tiang-sinyal`, `tiang-pagar`, tiang sandaran/bangku | — | puncak ≤0,95 | — | Di bawah leher; tidak relevan |

Akar masalahnya geometris: hampir semua kamera berada miring jauh di x≈+2,1…+3,0 menengok ke barat laut, sehingga bidang kaca z=0 terkompresi kuat di layar. Sinar kamera→kepala June [−0,36, −0,42] yang diperpanjang sampai z=0 mendarat di x≈−0,97…−1,0 pada kamera-kamera dalam (s02/s08/s10) — **persis di palang x=−1,00**, dan tiang kiri x=−1,15 hanya 0,15 m di sebelahnya sehingga ikut jatuh di dalam siluet kepala. Komentar dunia.js baris 101–102 ("supaya wajah dan tulisan di x=−0,15 tidak terpotong palang") benar untuk pandangan tegak lurus, tetapi tidak untuk kamera miring yang dipakai.

## Tabel semua shot

dx = posisi garis relatif pusat kepala (hw), tanda = sisi layar. "Belakang" = garis di belakang kepala; "depan" = garis di depan kepala (menghalangi). Hanya garis |dx| ≤ 1,6 yang dicantumkan; shot tanpa cantuman = bersih pada ambang itu.

| Shot | Garis tegak yang menembus/menyinggung kepala-leher | Kelas |
|---|---|---|
| s01 | — (terdekat: gugus tiang-kanan/kusen di belakang Theo, dx +1,7) | Bersih |
| s02 | **June: `palang-kaca` dx +0,1 belakang; `tiang-kaca` kiri dx +0,5 belakang** (sepanjang shot, kamera diam). Tiang kanopi/lampu jauh dx −1,5/−1,9 | **Mengganggu** |
| s03 | **Theo: `tiang-kaca` kiri dx +0,5, `palang-kaca` dx +0,6, keduanya belakang** (sepanjang shot, diam) | **Mengganggu** |
| s04 | **June: `palang-kaca` dx +0,5→+0,7 belakang; `tiang-kaca` kiri dx +0,9→+1,2 belakang**; tiang kanopi jauh menyapu dx −0,4→+0,1 dan tiang lampu dx −1,0→−0,5 (keduanya jauh/redup lewat embun) | **Mengganggu** (palang); kosmetik (kanopi/lampu) |
| s05 | Theo: `tiang-kaca` kiri dx +1,3→+1,1, `palang-kaca` +1,4→+1,2 belakang (celah tipis di tepi topi). June: tiang-kanan **depan** dx +1,5 (bingkai latar depan, bersih dari kepala) | Kosmetik |
| s06 | June: palang/tiang-kiri dx −1,4/−1,2 belakang (celah bersih). Theo di balik embun: tiang kanopi + tiang lampu dx +0,5 belakang, jauh (kedalaman ±5,5 vs 2,4) dan redup | Kosmetik |
| s07 | **Theo: `palang-kaca` dx −0,4, `tiang-kaca` kiri dx −0,7, keduanya belakang** (sepanjang shot, diam, bidikan hening dekat) | **Mengganggu** |
| s08 | **June: `palang-kaca` dx −0,1, `tiang-kaca` kiri dx +0,2, keduanya belakang** (sepanjang shot, diam) | **Mengganggu — terburuk** |
| s09 | Theo: `tiang-kaca` kiri dx +0,8, `palang-kaca` dx +0,9 belakang (menyinggung tepi topi/leher sepanjang shot) | Kosmetik–sedang |
| s10 | Sama persis s08 (kamera identik): **June: palang dx −0,1, tiang-kiri dx +0,2 belakang** | **Mengganggu — terburuk** |
| s11 | June di balik kaca: gugus **depan** `tiang-kaca` kanan dx +0,9→+0,6, `kusen-pintu-kiri` +1,0→+0,7, `daun-pintu-kiri` +1,1→+0,8 — tepi bingkai pintu memotong sisi kepala/muka June dan makin masuk saat kamera mendorong. Theo: palang/tiang-kiri dx +1,2 belakang (celah tipis) | **Mengganggu** (depan, June); kosmetik (Theo) |
| s12 | Hanya `siku-rak` kiri jauh/redup: Theo dx −0,2, June dx −0,9 belakang. (Yang menutup muka June di shot ini bukan palang: kepala Theo di latar depan tumpang-tindih layar dengan kepala June, xNDC Theo −0,10 vs June 0,00) | Kosmetik (palang); tumpang-tindih tokoh di luar cakupan |
| s13 | June: tiang lampu jauh dx +0,4 belakang (redup, lewat kaca), `palang-kaca` dx +1,1 menyinggung tepi rambut. Theo bersih dari garis tetap; bingkai jendela kereta yang lewat menyapu latar belakangnya sesaat | Kosmetik |
| s14 | June di balik kaca: gugus **depan** tiang-kanan/kusen/daun-kiri dx +0,5/+0,6/+0,7 memotong sisi kepala sepanjang shot diam. Theo bersih (palang dx +1,3 di akhir) | **Mengganggu** (depan, June) |
| s15 | June: `tiang-kaca` kiri dx −0,8, `palang-kaca` dx −1,0 belakang (menyinggung tepi rambut kiri). Theo: tiang lampu/kanopi jauh dx +1,0/+1,1 | Kosmetik |
| s16 | Awal: Theo `tiang-kaca` kiri dx +0,5, `palang-kaca` dx +0,6 belakang, lalu ia berjalan pergi (garis menyapu keluar). Akhir di pintu: gugus tiang-kanan/kusen/daun-kiri dx +0,2…+0,4 belakang kepala/leher Theo. June bersih; tiang kanopi kanan sempat di depan dx −0,7 pada u=1 tetapi sangat dekat kamera (kedalaman 0,6) di tepi bingkai | Mengganggu sesaat (awal & akhir); selebihnya kosmetik |
| s17 | Awal: **`palang-kaca-pintu` dx +0,4 di depan kepala Theo** yang berdiri di balik pintu tertutup (x pintu 1,55 = x Theo 1,55), sampai pintu membuka s17+0,95…2,05 lalu palang berayun pergi. Akhir: Theo di dalam, palang/tiang-kiri dx +0,6/+0,9 belakang sambil berjalan; tiang kanopi/lampu jauh dx +0,2/−0,3 | **Mengganggu sesaat** (awal); kosmetik (akhir) |
| s18 | Theo berjalan ke meja di bawah kamera yang menggeser: `palang-kaca` menyapu dx +1,4 → +0,2 (tengah shot, tepat di belakang kepala) → −0,9 di tepi bingkai; tiang lampu jauh dx +0,6 di tengah. June duduk bersih | Kosmetik–sedang (sapuan sesaat di shot FINALLY) |
| s19 | — (terdekat tiang-kiri dx −1,6 di belakang Theo) | Bersih |

## Yang mengganggu (perlu keputusan perbaikan)

1. **s08 dan s10 — June, palang tepat di tengah belakang kepala** (dx −0,1; tiang-kiri +0,2). Kamera identik dan diam di kedua shot, jadi garis gelap yang sama muncul di atas kepala dan menembus celah leher/braid dua kali. Ini kasus terjelas.
2. **s02 — June, palang dx +0,1 + tiang-kiri +0,5** di belakang kepala, diam sepanjang shot.
3. **s07 — Theo, palang dx −0,4 + tiang-kiri −0,7** di belakang kepala/topi, shot hening diam.
4. **s03 — Theo, tiang-kiri +0,5 + palang +0,6** di belakang kepala, diam.
5. **s04 — June, palang +0,5→+0,7** di belakang kepala (tiang-kiri menyusul ke tepi +0,9→+1,2).
6. **s11 dan s14 — June di balik kaca, tepi bingkai pintu di depan** memotong sisi kepala/mukanya (s11 dx +0,9→+0,6 makin masuk; s14 dx +0,5 diam). Ini bukan "di belakang kepala" melainkan menghalangi dari depan — sejalan dengan laporan lama `muka-terhalang` s11 (34% muka, 47% shot).
7. **Sesaat tapi di titik cerita penting:** s17 awal palang pintu di depan kepala Theo sebelum pintu dibuka (dx +0,4); s16 awal (palang/tiang-kiri +0,5/+0,6 di belakang Theo) dan akhir (gugus kusen +0,2…+0,4 di belakang Theo di pintu).

## Yang kosmetik (boleh dibiarkan)

- **Tepi rambut/topi dengan celah tipis:** s05 Theo (+1,1…+1,4), s06 June (−1,2…−1,4), s09 Theo (+0,8/+0,9 menyinggung), s11 Theo (+1,2), s13 June palang (+1,1), s14 Theo akhir (+1,3), s15 June (−0,8/−1,0 menyinggung).
- **Jauh dan redup lewat embun/kaca:** tiang kanopi & tiang lampu stasiun di s04, s06, s13, s15, s17 akhir, s18 tengah; siku rak di s12 dan s16 akhir. Secara geometri beberapa tepat di belakang kepala (dx 0,2–0,5), tetapi kedalamannya 2× lebih jauh, gelap, dan tertutup embun — di still lama tidak terbaca sebagai garis.
- **Sapuan saat berjalan:** s16 tengah, s17 akhir, s18 tengah — garis melintasi belakang kepala hanya sesaat karena tokoh/kamera bergerak; s18 paling terasa karena shot FINALLY, tetapi tetap sapuan, bukan garis diam menembus leher.
- **Bersih penuh:** s01 dan s19.

## Pembanding laporan lama (23:58 WIB, sebelum edit kamera terakhir)

- Laporan tidak punya jenis temuan "palang di belakang kepala" — pemeriksa hanya menangkap garis yang **menghalangi muka dari depan** (`muka-terhalang` s02, s11, s12, s16) dan muka mepet/tertutup. Jadi ketiadaan temuan di s02/s03/s04/s07/s08/s10 bukan bukti bersih; garis di belakang kepala memang di luar cakupan pemeriksa.
- `muka-terhalang` s11 (June 34%) dan s12 (June 71%, 100% shot) cocok dengan geometri sekarang untuk s11 (gugus bingkai pintu di depan June), sedangkan s12 menurut geometri sekarang disebabkan kepala Theo menimpa June di layar, bukan palang.
- `muka-terhalang` s02 (Theo 97%, sebab dinding-kanan) dan s16 (June 99% sesaat) berasal dari kamera lama; pada kamera sekarang s02 justru June yang kena palang di belakang kepala dan Theo bersih, dan s16 June bersih dari garis tegak. Angka laporan lama jangan dipakai untuk shot-shot itu.
- Still lama memperlihatkan pola yang sama secara visual: bingkai kaca/pintu tegak selalu jatuh dekat siluet kepala pada kamera miring dari x positif (mis. tepi tiang kanan menempel di belakang rambut June pada still s02, sudut tiang-kiri di belakang topi Theo pada still s07), walau posisi persisnya bergeser dari kode sekarang.

## Arah perbaikan (tanpa mengubah file di audit ini)

- **Menghapus/memindah palang saja tidak cukup** untuk s02/s08/s10: tiang-kiri x=−1,15 tetap di dx +0,2…+0,5 di belakang kepala June. Menggeser kamera ±0,3 m juga hampir tidak menolong (uji sensitivitas s08: dx palang hanya bergerak −0,1→+0,1/−0,3 hw) karena bidang kaca terkompresi.
- Yang efektif secara geometri: **geser blocking June ke kanan** (mis. x −0,36 → ±−0,15 membuat sinar kamera-dalam mendarat di z=0 pada x≈−0,79, bersih dari palang −1,00 dan tiang −1,15; tetapi menyentuh target tangan/tulisan), atau **kurangi kemiringan kamera dalam** (kamera lebih tegak menghadap kaca), atau terima garisnya sebagai bingkai jendela yang disengaja dan konsisten.
- Untuk Theo (s03/s07): palang+tiang-kiri jatuh di belakang kepala karena ia berdiri di x=0 dengan kamera miring dari kanan; geser kamera sedikit ke kiri/tegak atau geser Theo ±0,1 m akan memisahkan garis dari siluet — perlu dihitung per shot sebelum diubah.
- Untuk s11/s14 (bingkai pintu di depan June): geser kamera ke kiri beberapa cm atau bidik lebih ke kiri supaya gugus kusen keluar dari siluet June; ini juga yang diminta laporan `muka-terhalang`.
- s17 awal: palang pintu tepat di depan Theo karena keduanya di x=1,55; menggeser Theo berhenti di x≈1,4 atau 1,7 sebelum membuka pintu memisahkan palang dari kepalanya tanpa mengubah pintu.
