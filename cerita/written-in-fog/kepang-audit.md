# Audit kepang June vs lengan/bahu — Written in Fog (s01–s19, kecuali s13)

Audit read-only dari kode (tanpa checker/render). s13 dikecualikan sesuai tugas;
barisnya hanya disebut sebagai jembatan jadwal.

## Vonis ringkas

1. **Masalah utama bukan kepang menembus lengan saat berdiri, melainkan skala
   `bahuJune`.** Di `mesin/boneka/rig.js`, `P.bahu` ditambahkan langsung dalam
   **meter** ke y sendi bahu (`ikut(AS).y += bahu`), dan kepang menempel di
   `badan` (tidak ikut naik). Episode lain memakai bahu 0,018–0,06 m.
   `bahuJune` di `adegan/kafe-malam.js:139` memakai **0,08–0,30 m** — kira-kira
   10× terlalu besar. Akibatnya di hampir semua shot s01–s15 sendi bahu +
   kubah selongsong lengan terangkat lepas dari torso, lengan kiri tertarik
   lurus (jarak bahu–pergelangan idle melebihi panjang lengan), dan pada
   bahu ≥ ±0,16 kubah selongsong masuk ke juntai rambut kiri/kepala.
2. **Kepang ruas proper (10 ruas di depan dada) tidak tertembus lengan kiri
   idle saat berdiri** karena `puntirJune` 0,30–0,34 memutar bahu kiri ke
   belakang (z rig −0,45) sedangkan kepang menggantung di depan
   (z rig −0,26…−0,35): celah permukaan model ±2,7–5,8 cm.
3. **Risiko tembus kepang yang sesungguhnya ada di tiga tempat lain**, dan
   sebagian tetap ada walau `bahu` diperkecil:
   - **s12**: lengan bawah kiri menuju celemek melintasi ruas kepang 2–4
     (celah model −1,5…+0,5 cm pada bahu aktual 0,26–0,28).
   - **s16 akhir–s17 (jalan June)**: ayunan lengan kiri ke depan melintasi
     ruas bawah kepang (ruas 7), dan puntir → 0 membuat kubah bahu
     bersinggungan dengan ruas atas kepang (ruas 1).
   - **s17 akhir–s19 (tangan di paha, duduk)**: lengan bawah kiri menuju paha
     melintasi ruas bawah kepang (ruas 8), celah model ±−3 cm.

## Model jarak yang dipakai

Angka dari `tokoh.js` (June: tinggi 0,96, lebar 0,88) + `mesin/boneka/polos.js`
+ `mesin/boneka/rig.js`, ruang rig (pusat badan z = −0,4):

- Sendi bahu kiri nominal: x 0,166, y 1,085. Panjang lengan 0,240 + 0,230 =
  0,470 m; jari-jari lengan 0,036, selongsong lengan panjang
  `ar·(1,24−0,2u)` = 0,045 di bahu → 0,038 di pergelangan, kubah bahu r 0,045.
- Kepang (`tokoh.js:50-67`): pangkal di badan (0,135; +0,295; +0,055),
  10 ruas ellipsoid r 0,033→0,019, pusat ruas kira-kira
  (0,13–0,18; y 1,19→0,67; z −0,35→−0,26). Jadi kepang berada tepat di depan
  dada kiri, segaris x dengan bahu kiri — pemisahnya hanya sumbu z.
- Juntai rambut kiri (`tokoh.js:43`): ellipsoid pusat (0,152; 1,34; −0,37),
  jari-jari (0,045; 0,115; 0,062).
- Pergelangan kiri idle (`tanganSisi`, `sisi` June): (0,214; 0,636; −0,352).
  Jaraknya ke bahu nominal sudah 0,463 m (nyaris lurus penuh); setiap
  tambahan `bahu` membuat IK menarik pergelangan naik: bahu 0,08 → pergelangan
  terangkat ±7 cm dari sasaran idle, bahu 0,30 → ±28 cm (y ±0,92), sendi bahu
  di y 1,385 sejajar kepala (pusat kepala y 1,44).
- Celah dihitung sebagai jarak segmen lengan (bahu–siku, siku–pergelangan,
  IK sama seperti `mesin/inti/util.js:ik`, kutub siku kiri `sikuSisi`
  [0,45; −0,5; −1]) ke pusat ruas kepang, dikurangi jari-jari selongsong dan
  ruas. Ini model pendekatan: mengabaikan kerutan selongsong (±0,5 cm),
  ayunan akting tangan bebas (≤ ±3 cm di pergelangan, umumnya jauh lebih
  kecil), goyangan kepang dari `ayunan.badan` (rotasi dibatasi ±0,06 rad,
  ujung kepang bergeser ≤ ±3,5 cm), condong, dan napas. Celah di bawah
  ±2 cm karena itu dibaca sebagai "singgungan/tembus mungkin", bukan vonis
  piksel.

Celah idle berdiri (puntir 0,30) menurut `bahu`: 0 → +5,8 cm; 0,08 → +3,4 cm;
0,12 → +3,0 cm; 0,20–0,30 → +2,7 cm (ruas 0, lengan atas). Jadi lengan idle
tidak menembus kepang, tetapi makin dekat dan makin terlepas dari torso.

Kubah selongsong vs juntai rambut kiri: bahu 0,08 → celah +5,2 cm;
0,12 → +2,3 cm; **0,16 → ±0; 0,20 → −1,8 cm; 0,24–0,28 → −2,5 cm;
0,30 → −2,0 cm**. Ambang masuk juntai/kepala ±0,16.

## Jadwal yang relevan

`bahuJune = [[0, 0,08], [s07, 0,30], [s08, 0,12], [s13, 0,28], [s14, 0,10],
[s19, 0,02], [AKHIR, 0]]` dengan interpolasi halus antar-kunci — jadi nilainya
merangkak naik selama s01–s06 dan s08–s12, bukan hanya memuncak di s07/s13.
Rentang per shot di tabel dihitung dari `lama` kumulatif `cerita.json`
(mulai shot sebenarnya bisa bergeser sedikit oleh jadwal suara; rentangnya
tidak berubah berarti). Lapis akting menambah `bh` kecil (±0,004) di atasnya.

Tangan kiri June (`kiriJune`, `kafe-malam.js:108-110`): **hanya satu aksi** —
menyentuh celemek di s12 (`mulai s12+1,15, tiba s12+1,75, ke [-0,2; 1,02;
-0,3], lepas s12+3,5, pulang 0,8`). Di luar itu idle di sisi badan, kecuali
`tangan: 'paha'` mulai s17+3,2 (kiri tetap di paha; kanan diambil alih jadwal
meja s18–s19). Tangan kanan menulis/menempel kaca jauh dari kepang
(celah model ±21 cm), tidak dibahas per shot.

`puntirJune`: 0,30–0,34 selama s01–s16 awal (bahu kiri ke belakang, menjauhi
kepang), turun ke 0 saat June berbalik/jalan (s16+1,6), 0,18 saat duduk.

## Vonis per shot

| Shot | bahuJune | Tangan kiri | Vonis |
|---|---|---|---|
| s01 | 0,080–0,090 | idle (langkah kecil ke kaca) | **RUSAK RINGAN** — bahu sudah terangkat 8–9 cm lepas dari torso, lengan kiri tertarik; kepang aman (celah ±3,4 cm, juntai +5 cm). |
| s02 | 0,090–0,121 | idle | **RUSAK** — bahu naik melewati 12 cm; kepang aman, juntai masih +2,3 cm di ujung shot. |
| s03 | 0,121–0,149 | idle | **RUSAK** — mendekati ambang juntai (0,16); kepang aman. |
| s04 | 0,149–0,196 | idle | **TEMBUS Juntai** mulai ±tengah shot (bahu > 0,16): kubah selongsong masuk juntai rambut kiri ±1–2 cm; kepang ruas aman. |
| s05 | 0,196–0,276 | idle (kanan menulis) | **TEMBUS Juntai** sepanjang shot (−1,8…−2,5 cm); bahu sejajar leher/kepala bawah, lengan kiri terangkat kaku. Kepang ruas aman (celah ±2,7 cm). |
| s06 | 0,276–0,300 | idle | **TEMBUS Juntai, terburuk bersama s07 awal/s12** — puncak 0,30 di akhir shot. |
| s07 | 0,300 → 0,120 | idle | **TEMBUS Juntai di awal**, berangsur lepas; baru di bawah ambang 0,16 menjelang akhir shot. Kepang ruas aman. |
| s08 | 0,120–0,140 | idle | **RUSAK** — di bawah ambang juntai (celah ±2 cm) tetapi bahu tetap 12–14 cm terangkat. |
| s09 | 0,140–0,178 | idle | **RUSAK → TEMBUS Juntai di akhir shot** (melewati 0,16). |
| s10 | 0,178–0,220 | idle (kanan berhenti sebelum kaca) | **TEMBUS Juntai** sepanjang shot. Kepang ruas aman. |
| s11 | 0,220–0,262 | idle (kanan di kaca) | **TEMBUS Juntai** (−2,3…−2,5 cm). Kepang ruas aman. |
| s12 | 0,262–0,280 | **menyentuh celemek** s12+1,15…+3,5 | **TEMBUS ganda, shot terburuk selain s13** — kubah bahu di juntai (−2,4 cm) dan lengan bawah kiri melintasi ruas kepang 2–4: celah model −1,5 cm (pergelangan di titik celemek) s.d. +0,5 cm (pergelangan mundur 5 cm oleh offset `pegang`); dengan kerutan/goyangan, singgungan–tembus tipis sangat mungkin. Catatan: risiko lengan bawah ini nyaris tetap ada pada bahu kecil (bahu 0 → celah +0,2 cm; 0,03 → −0,1 cm), karena jalurnya memang melintasi bidang kepang. |
| s13 | 0,280 → 0,100 | pulang dari celemek di awal | *Dikecualikan dari audit ini.* |
| s14 | 0,090–0,100 | idle | **RUSAK RINGAN** — seperti s01: bahu 9–10 cm terangkat, kepang/juntai aman. |
| s15 | 0,075–0,090 | idle (kanan menunjuk kata) | **RUSAK RINGAN** — bahu 7,5–9 cm; kepang aman. |
| s16 | 0,051–0,075 | idle; berbalik s16+1,9, **jalan mulai s16+3,55** | **WASPADA → RISIKO TEMBUS di akhir shot** — bahu masih 5–7,5 cm (di atas wajar, tapi juntai aman); puntir → 0 membuat kubah bahu bersinggungan ruas atas kepang (celah idle puntir 0: +1,8 cm pada bahu 0, +0,4 cm pada 0,03, ±0 pada 0,06), lalu ayunan jalan lengan kiri ke depan melintasi ruas 7 (celah −0,9…−1,8 cm pada ayun 0,8–1,0; ±0 pada ayun 0,5). |
| s17 | 0,031–0,051 | idle jalan → `paha` dari s17+3,2 | **RISIKO TEMBUS** — jalan June berlanjut sampai ±s17+2,9 (risiko ruas 7 seperti s16), lalu putar/duduk dengan tangan di paha (risiko ruas bawah, lihat s18). Bahu sendiri sudah mendekati wajar. |
| s18 | 0,020–0,031 | **di paha** (duduk), kanan ke meja | **RISIKO TEMBUS kepang bawah** — lengan bawah kiri ke paha melintasi ruas 8 kepang, celah model ±−3 cm; ini geometri duduknya, bukan soal `bahu` (tetap ±−3 cm pada bahu 0,02–0,05). Perlu cek gambar: mungkin terbaca sebagai kepang tersampir di lengan, mungkin tembus. |
| s19 | 0,000–0,020 | **di paha** (duduk), kanan menyentuh Theo | **RISIKO TEMBUS kepang bawah** seperti s18; `bahu` sendiri sudah wajar (satu-satunya shot yang bersih dari soal skala bahu). |

## Kesimpulan untuk perbaikan (di luar audit ini)

- Skala `bahuJune` (dan simetrinya `bahuTheo` 0,10–0,34, di luar cakupan
  audit ini) tampaknya ditulis sebagai pecahan 0–1, padahal mesin membacanya
  meter. Membagi sepuluh (0,008–0,030) membuat semua shot berdiri bersih dari
  juntai dan torso; ambang aman kubah bahu ±0,12, ambang wajar visual ±0,03.
- Tiga risiko tembus kepang yang tidak selesai oleh perbaikan skala:
  jalur tangan kiri ke celemek (s12), ayunan jalan + puntir 0 (s16 akhir–s17),
  dan tangan kiri di paha saat duduk (s17 akhir–s19). Ketiganya perlu
  pemeriksaan gambar/still tersendiri; model kode saja tidak bisa memastikan
  tembus atau sekadar bersinggungan, terutama s18–s19 yang bergantung pada
  posisi paha/lutut hasil IK duduk.
