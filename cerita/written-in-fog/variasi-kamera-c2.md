# Variasi kamera C2 (s14 saja) — Written in Fog

Hanya `shot/s14.js` diubah (+ still bukti `still-variasi-c2/` dan laporan
ini). Durasi shot tetap 4,4 dtk, konvergensi akhir tetap. Checker penuh
tidak dijalankan (sesuai tugas). Konteks: flag7 genre dekat 25% di luar
target ≥27–28%; ambang dekat checker fh ≥0,26 (`alat/_genre.mjs`).

## Masalah versi sebelumnya

Buka lebar-tinggi [2.45, 1.90, 1.60] lensa 42 menyatu ke bingkai lama
[1.92, 1.56, 1.38] lensa 47,5 pada 2,5 dtk. Perkiraan fh muka Theo
(hy 0,25; fh = hy/(jarak·tan(lensa/2))): 0,249 di awal, 0,252 pada
+0,60 — **di bawah ambang 0,26 sampai ±1,15 dtk**. Jadi paruh awal s14
tidak menyumbang waktu muka-dekat sama sekali; hanya ±3,25 dari 4,4 dtk
shot yang terhitung dekat.

## Perubahan

Jalur posisi **tidak diubah** (titik awal dan konvergensi sama persis,
jadi risiko tembus/pembicara yang sudah lulus tidak disentuh). Yang
dipersempit lensanya dan digeser bidik awalnya:

| | Sebelum | Baru |
|---|---|---|
| pos | [2.45, 1.90, 1.60] → [1.92, 1.56, 1.38] pada 2,5 dtk | sama persis |
| lihat awal | [-0.20, 1.10, 0.12] → [-0.26, 1.32, 0.20] | [-0.33, 1.10, 0.12] → nilai lama yang sama |
| lensa | 42 → 47,5 (seg 0–2,5 dtk) | **35 → 47,5** (seg 0–2,5 dtk) |

Geser lihat ke barat mengimbangi penyempitan lensa supaya Theo tidak
terdorong ke tepi kiri dan STAY tetap utuh. Sesudah 2,5 dtk
pos/lihat/lensa identik versi lama.

## Perkiraan fh muka (Theo / June)

| t | Sebelum | Baru |
|---|---|---|
| 0 | 0,249 / 0,170 | **0,303 / 0,207** |
| +0,60 | 0,252 / 0,171 | **0,297 / 0,201** |
| +1,50 | 0,267 / 0,175 | **0,283 / 0,186** |
| +2,50 (konvergensi) | 0,268 / 0,178 | 0,268 / 0,178 (sama) |
| +2,60–akhir | ±0,265 / 0,178 | sama persis |

Waktu dekat s14: ±3,25 dtk → **4,4 dtk penuh** (+1,15 dtk). Terhadap
total film 68,98 dtk itu **±+1,7 poin persen** genre dekat dari s14
saja (25% → ±26,7% bila perkiraan fh tepat dan tidak ada perubahan
lain; sisanya menuju 27–28% harus datang dari shot lain). Margin fh
awal 0,28–0,30 cukup di atas ambang untuk menyerap galat perkiraan
pusat kepala (condong/offset rig).

## Bukti still (native 720×1280, `still-variasi-c2/`)

`node --check` lulus. `alat/lihat.mjs --shot s14 --di 0.6,1.5,2.6 --k 1`;
lembar kontak gagal dibuat (python sistem kekurangan numpy/scipy/
soundfile, sama seperti laporan sebelumnya), still dinilai satu per satu.
Tiga iterasi dipakai: dekat+38,5 dan titik lama+35/lihat -0,27 sama-sama
menempelkan topi Theo ke tepi kiri; lihat awal -0,33 yang membebaskannya.

- **s14 +0,60** — Theo besar dari sudut tinggi peron timur, muka sedih
  terbaca jelas sedang/baru bicara, pusat muka ±0,20 lebar layar (tidak
  mepet; topi menyentuh tepi kiri seperti badan di bingkai lama),
  STAY utuh, June utuh di balik kaca dan lebih besar dari sebelumnya,
  ambang kaca diagonal + strip lantai peron kosong di latar depan bawah
  terbaca. Deretan bohlam terpotong di atas pada detik ini, kembali
  terlihat pada +1,50. Lulus.
- **s14 +1,50** — dorong masuk berjalan: topi utuh dengan margin, STAY
  utuh, June utuh, bohlam terlihat, lantai peron tetap terbaca. Lulus.
- **s14 +2,60** — identik byte-per-byte dengan still konvergensi
  sebelumnya (md5 sama dengan `still-variasi-c/s14+2.60.png`):
  konvergensi ke bingkai lama terbukti persis, beat telapak/June bicara
  tidak berubah. Lulus.

## Tempo / beda dari tetangga

s13 (lensa 62) dan s15 (lensa 58) dekat setinggi mata dari dalam kafe;
s14 kini membuka lebih tinggi (y 1,90), dari sisi peron, dan jauh lebih
sempit (lensa 35) dengan muka Theo justru lebih besar dari bingkai
konvergensinya, lalu melonggar sambil turun-maju ke bingkai lama.
Skala/sudut awal tetap jelas beda, gerak kamera tetap bermotif
(dorong masuk sesudah kereta pergi), durasi dan sambungan tidak berubah.

## Risiko / yang perlu dibuktikan checker penuh

1. **Genre dekat**: sumbangan s14 diperkirakan +1,7 poin; angka akhir
   (target ≥27–28%) milik checker dan bergantung juga pada shot lain.
2. **Muka mepet**: topi Theo menyentuh tepi kiri sekitar +0,60 dan kepang
   June menyentuh tepi kanan; pusat muka keduanya jauh dari tepi, tetapi
   ambang muka-mepet checker yang membuktikan sepanjang gerak.
3. **Pembicara/tembus**: jalur posisi identik versi yang lulus dan muka
   pembicara (Theo, l15 mulai 0,25 dtk) lebih besar; seharusnya aman,
   checker yang membuktikan.
4. Peron kosong kini berupa strip latar depan, bukan bidang lebar;
   bila penilai tempo/genre menganggapnya kurang terbaca, lensa awal
   36–37 masih memberi fh ±0,29 dengan sedikit ruang lebih.
