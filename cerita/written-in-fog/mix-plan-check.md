# Written in Fog — mix plan check (read-only)

- Waktu cek: **2026-12-26 00:05 WIB** (Asia/Jakarta)
- Lingkup: audit saja; tidak ada render, tidak ada edit audio/`cerita.json`/`campur.py`.
  Satu-satunya berkas yang ditulis adalah laporan ini.
- Berkas diperiksa:
  - `mesin/suara/campur.py` — sha256 `c3d1204c1f73a8bef5401067c3aeeec6982ecb813cbcfce92edefd835f31b632`
  - `cerita.json` — sha256 `e2c7f36fa4b77429c6af9aea0ac7e3d14b394da2daf2d1e6275acbd91c189949`
  - `suara/l21.wav` — sha256 `088797855a2972aaf0d4ee404c2ae27829d5c02fc5586deab6c0c1ba65c34328`
  - `suara/l09.wav` — sha256 `55e6571f2f57f74097196440e4295c7c589018f3852ddbfd664cfc685efd65f2`
  - `alat/film.mjs`, `alat/_rakit.mjs`, `alat/serah.mjs`, `sfx-final-check.md`
- Pengukuran baris suara: RMS/peak/actRMS dihitung dari WAV mentah (26 baris,
  48 kHz); LUFS per baris via `ffmpeg ebur128=peak=true` (pengukuran, bukan render).

## Vonis ringkas

| # | Item rencana | Vonis |
|---|---|---|
| 1 | Ducking efek −2 dB, latar −7 dB saat dialog | ✅ **LOLOS** — persis terpasang di `campur.py` (maksimum, bertahap; lihat rincian) |
| 2 | Target −14 ±1 LUFS, peak ≤ −0,9 dB | ✅ **LOLOS sebagai rencana** — `campur.py` menargetkan lebih ketat (−14 ±0,4, peak ≤ −1,0); hasil akhir tetap wajib dibaca dari `suara.json` sesudah rakit |
| 3 | l21 keras +3,38 dB → gain −3,40 dB | ✅ **LOLOS, sudah otomatis** — normalisasi `campur.py` menerapkan tepat −3,40 dB ke l21; gain manual tambahan yang harus diterapkan = **0,00 dB** |
| 4 | l09 lift +3,0 dB | ✅ **LOLOS, sudah otomatis** — normalisasi `campur.py` menerapkan +2,99 dB (≈ +3,0) ke l09; gain manual tambahan = **0,00 dB** |
| 5 | Level hum s17–s19 | ⚠️ **BERSYARAT** — dobel lapis `cafe_hum` (efek −32 + latar −30) membuat hum efektif ≈ −27,9 dB di luar dialog, bukan −32 (sama dengan temuan `sfx-final-check.md` item 5) |

**Kesimpulan: rencana campur LOLOS untuk ducking, target LUFS/peak, dan gain
l21/l09 — dengan syarat satu lapis `cafe_hum` s17–s19 dipilih sebelum rakit,
dan `suara.json` hasil rakit diverifikasi (lihat §2). Jangan menerapkan gain
manual −3,40/+3,00 di titik mana pun; keduanya sudah diterapkan mesin.**

## 1. Ducking efek −2 dB / latar −7 dB

Di `campur.py`, sesudah semua trek disusun:

```python
latar = redam(latar, vo, 7); efek = redam(efek, vo, 2); tubuh = redam(tubuh, vo, 5)
```

- Nilai maksimum persis: **efek −2,00 dB, latar −7,00 dB** (bunyi gerak tubuh −5 dB).
- Bukan saklar instan: pemicunya selubung RMS trek dialog (jendela 960 sampel =
  20 ms, ambang −46 dBFS pada rata-rata kanal), attack 0,09 dtk, release
  0,35 dtk, dihitung tiap 480 sampel (10 ms) lalu diinterpolasi. Jadi pada
  suku kata pertama penurunan belum penuh; di jeda antarbaris latar naik lagi
  dengan release 0,35 dtk. Ini perilaku ducking yang wajar, tetapi angka
  −2/−7 adalah plafon, bukan nilai tetap selama shot.
- Yang **tidak** di-duck: trek `tembus` dan gema ruang (`basahan`). Di episode
  ini tidak ada bunyi `tembus`, dan `tempat` kafe-stasiun tidak punya `ruang`,
  jadi `basahan` kosong — tidak ada jalur bunyi yang lolos ducking di episode ini.
- `hening` s13 (di 0,8, lama 2,2) mengalikan efek+latar+tubuh+gema dengan
  selubung hening (bawaan −60 dB, masuk 0,3 / keluar 0,8) di atas ducking;
  dialog tidak ikut diredam. s13 tidak punya dialog, jadi tidak ada konflik.

Level efektif saat dialog penuh (db jadwal − ducking):

| Bunyi | db jadwal | Saat dialog |
|---|---|---|
| latar `cafe_hum` s01–s16 | −34 | **−41** |
| latar `cafe_hum` s17–s19 | −30 | **−37** (lihat catatan dobel di bawah) |
| `finger_glass` s01 | −25 | −27 |
| `train_arrive` s02 | −26 | −28 |
| `finger_glass` s05 | −24 / −26 | −26 / −28 |
| `train_leave` s11 | −30 | −32 |
| `door_bell` s17 | −29 | −31 |
| `cafe_hum` per-shot s17–s19 (trek efek) | −32 | −34 |
| `cup_set` s19 | −22 | −24 (s19 tanpa dialog, jadi praktiknya tetap −22) |
| `train_leave` s13 | −20 | tetap −20 (tanpa dialog; lalu diredam selubung hening) |

Catatan dobel hum s17–s19: kedua lapis dijumlahkan, dan karena ducking-nya
berbeda (latar −7, efek −2), hum efektif ≈ **−27,9 dB di luar dialog**
(−30 ⊕ −32) dan ≈ **−32,2 dB saat dialog** (−37 ⊕ −34) — bukan −32/−39
seperti satu lapis −32. Angka gabungan perkiraan (dua generator beda benih,
dianggap tak berkorelasi). Keputusan satu lapis ada di `sfx-final-check.md`.

## 2. Target −14 ±1 LUFS, peak ≤ −0,9 dB

- `campur.py`: `LUFS, PUNCAK = -14.0, -1.0`. Gain awal dari pengukuran
  `ebur128` trek total, lalu limiter true-peak-ish (oversample 4×, langit
  awal −1,8 dB, jendela ±4 ms) dan iterasi sampai 8 kali: berhenti bila
  |LUFS − (−14)| ≤ **0,4** dan peak ≤ **−1,0 dB**, diukur pada `suara.m4a`
  AAC 192k hasil enkode. Itu lebih ketat dari target −14 ±1 / ≤ −0,9.
- Rakit tidak menggeser angka itu: `film.mjs` dan `_rakit.mjs` memasang
  `suara.m4a` dengan `-c:a copy`.
- Gerbang akhir `serah.mjs` mengukur MP4 final: gagal bila |LUFS + 14| > 1
  atau peak > −0,9 (pesan galatnya menulis −1, kodenya −0,9).
- Dua caveat yang harus dicek sesudah rakit (tidak bisa dibuktikan tanpa render):
  1. Bila 8 iterasi habis tanpa memenuhi syarat, `campur.py` **tidak**
     menggagalkan proses — ia mengembalikan hasil terakhir apa adanya.
     Baca `lufs`/`puncakDb` di `suara.json` folder rakit sebelum percaya.
  2. Salinan WhatsApp di `serah.mjs` dienkode ulang AAC 128k sesudah
     pengukuran gerbang; peak salinan itu tidak diukur ulang. Margin
     −1,0 vs −0,9 memberi ruang 0,1 dB untuk geseran enkode ulang.

## 3. Gain l21 dan l09 — sudah diterapkan normalisasi, jangan ditambah

`campur.py` menormalisasi **setiap** baris dialog sebelum ditaruh di trek:

```python
x = x / RMS(sampel dengan |x| > 0,02 × peak)   # actRMS → 0 dB
taruh(vo, x, posisi, db(-20))                  # lalu −20 dB
```

Jadi gain bersih per baris = `−20 − actRMS_dB(baris)`. Terukur dari WAV mentah:

| Baris | RMS mentah | LUFS mentah | actRMS mentah | Gain bersih campur | LUFS sesudah normalisasi* |
|---|---|---|---|---|---|
| l21 "Two cups?" (Theo, s17) | −19,20 dB (+3,38 vs rata-rata 26 baris −22,58) | −18,4 | −16,60 dB | **−3,40 dB** | ≈ −21,8 |
| l09 "Safer is lonely." (June, s08) | −24,86 dB (−2,28 vs rata-rata) | −24,8 | −22,99 dB | **+2,99 dB** | ≈ −21,8 |
| Median 26 baris | −22,63 dB | −22,6 | −20,26 dB | −0,26…+0,26 dB | ≈ −22,1 |

\* Perkiraan: LUFS mentah + gain bersih (pan tengah tidak mengubah total daya).

Artinya angka rencana itu **persis** yang sudah dilakukan mesin:
l21 keras +3,38 dB (RMS) dipotong −3,40 dB, l09 diangkat +2,99 ≈ +3,0 dB.
Sesudah normalisasi keduanya duduk di ≈ −21,8 LUFS, hanya +0,25 dB di atas
median baris — seimbang, tidak perlu koreksi lagi.

### Nilai gain persis yang harus diterapkan saat rakit

| Baris | Gain otomatis campur (sudah pasti terjadi) | Gain manual tambahan |
|---|---|---|
| l21 | **−3,40 dB** | **0,00 dB — jangan ditambah** |
| l09 | **+2,99 dB** | **0,00 dB — jangan ditambah** |

Peringatan dua arah, supaya tidak salah titik terap:

- Mengedit WAV mentah sebesar −3,40/+3,00 **sebelum** campur = hasil akhir
  berubah **0,00 dB**: normalisasi membagi ulang dengan actRMS baru dan
  membatalkan edit itu persis (ambang 0,02×peak juga tak berubah skala).
  Tidak berbahaya, tetapi sia-sia dan mengotori berkas sumber.
- Menerapkan −3,40/+3,00 **sesudah** normalisasi (mis. mengubah `db(-20)`
  per baris di kode) = koreksi dobel: l21 jatuh ke ≈ −25,2 LUFS
  (−3,15 di bawah median) dan l09 naik ke ≈ −18,8 LUFS (+3,24 di atas
  median, baris terkeras di film). Itu membalik masalahnya.
- Saat ini memang tidak ada jalur gain per baris: `ucapan` di `cerita.json`
  hanya `id/siapa/teks`, dan `campur.py` hanya membaca `saring` per baris.
  Jadi tidak ada yang perlu — dan tidak ada tempat — untuk memasang gain
  manual. Biarkan normalisasi bekerja.

## Syarat sebelum/sesudah rakit

1. Putuskan satu lapis `cafe_hum` s17–s19 (hapus latar −30 atau hapus
   per-shot −32) — satu-satunya item mix yang belum bersih.
2. Sesudah rakit, baca `suara.json`: terima hanya bila `lufs` dalam
   −14 ±0,4 (target mesin; gerbang serah ±1) dan `puncakDb` ≤ −1,0
   (gerbang serah ≤ −0,9), serta `ucapanTenggelam` kosong
   (dialog ≥6 dB di atas bunyi lain per baris).
3. Gain l21/l09: tidak ada tindakan. Verifikasi cukup dari angka di §3.
