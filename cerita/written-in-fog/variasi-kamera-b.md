# Variasi kamera B (s07 + s10) — Written in Fog

Hanya `shot/s07.js` dan `shot/s10.js` yang diubah (+ still proof di
`still-variasi-b/` dan laporan ini). Durasi/timing tidak disentuh.
Checker penuh tidak dijalankan (sesuai tugas); tetangga dibaca read-only
dan dirender baseline-nya untuk perbandingan skala.

## Masalah

Dua penilai buta memberi Tempo=2: repetisi tengah. Baseline still
menunjukkan sebabnya: s07 lama (profil Theo raksasa kiri, June di balik
embun kanan) hampir sama komposisinya dengan s09, dan s06/s08/s10/s11
semuanya dua wajah/badan lewat kaca dari timur dengan skala mirip.

## s07 — hening, embun puncak (2,58 dtk, tanpa ucapan)

| | Lama | Baru |
|---|---|---|
| pos | [1.55, 1.52, 1.3] (peron) | [1.85, 1.92, -0.85] (dalam kafe, agak tinggi), diam |
| lihat | [-0.25, 1.32, 0.02] | [-0.6, 1.06, -0.1] |
| lensa | 48 | 40 |
| fokus/bukaan | theo / 0.018 | june / 0.014 |

June sendirian besar di kanan dalam kafe kosong (lantai + dinding
kosong), menatap kaca berembun puncak dan STAY terbalik (YATS) di kiri;
Theo hanya bayangan samar di tepi kiri luar bingkai. Beda jelas dari
s06 (June badan penuh kecil fh muka ±0,163, Theo utuh di kiri) dan s08
(dua kepala fh ±0,176/0,207): muka June kini fh ±0,281 (1,6–1,7×
tetangga), pusat layar ±(0,75; 0,34), STAY ±(0,27; 0,30), arah kamera
beda 52,8° dari s07 lama (9–12° dari s06/s08, tetapi rasio skala
>1,3 sehingga bukan gambar kembar). Profil Theo yang mengulang s09
hilang.

Genre dekat: fh June 0,281 ≥ ambang dekat 0,26 selama seluruh shot
(statis), jadi kontribusi dekat s07 tidak turun. Kandidat lebih lebar
yang menampilkan dua wajah + ruang (fh maks ±0,20) sengaja ditolak:
s10 lama sudah kelas dekat penuh, jadi tidak ada kompensasi dan dekat
akan turun ±3,9 poin dari 29%.

Vonis still (native 720×1280, `still-variasi-b/`):

- **s07-0.61** — mata June profil terbaca jelas menatap YATS, embun
  tebal memenuhi kaca kiri, June sendirian di ruang kosong.
- **s07-1.81** — sama, mata tetap terbaca, tidak ada tembus/mepet
  terlihat (model mepet kanan 0,75+0,75×0,281=0,964 < 0,98).

Iterasi pertama (kamera [1.5, 1.85, -1.85]) ditolak dari still-nya:
June membelakangi kamera, mata hanya tepi. Kamera digeser ke timur
dekat kaca sampai hadap model ±0,34 dan mata terbaca.

## s10 — tangan hover sebelum kaca (3,89 dtk, narator)

| | Lama | Baru |
|---|---|---|
| pos | [2.18, 1.62, -1.94] diam | [1.42, 1.34, -0.76] → [1.28, 1.31, -0.68] dorong sangat pelan |
| lihat | [0.05, 1.29, 0.02] | [-0.2, 1.3, 0] |
| lensa | 32.5 | 46 |
| fokus/bukaan | june / 0.018 | titik tangan [-0.16, 1.26, 0] / 0.011 |

Jauh lebih dekat ke tangan/kaca: jarak kamera ke tangan ±1,6 m
(lama ±3,0 m, s11 ±3,1 m). Dua tangan + celah hover disengaja di
tengah (model tangan June ±(0,69; 0,54), Theo ±(0,34; 0,54)), muka
reaksi June besar di tepi kanan dan profil Theo di tepi kiri balik
embun. Arah kamera beda 51,2° dari s09 (profil Theo utuh + June utuh)
dan 37,7° dari s11 (badan penuh lebar dari peron); coincidence jari
sejajar tetap puncak s11, di s10 celahnya masih terbuka jelas.
Pembicara s10 narator, tidak ada syarat muka pembicara.

Genre dekat: fh muka June ±0,33 dan Theo ±0,35 ≥ 0,26, kelas dekat
penuh seperti lama, tidak turun.

Vonis still:

- **s10-2.01** (hover sudah tiba, Theo belum melangkah) — dua tangan
  berhadapan dengan celah jelas di tengah, mata June besar terbaca
  menatap tangan Theo, profil Theo + tangannya terbaca di balik embun.
- **s10-3.01** (sesudah langkah Theo, sebelum konvergensi s11) —
  celah hover masih terbuka, tidak ada tembus tangan/kaca terlihat.

## Verifikasi

- `node --check shot/s07.js` dan `node --check shot/s10.js` lulus.
- Proof still 2 detik kunci per shot di `still-variasi-b/`
  (s07-0.61, s07-1.81, s10-2.01, s10-3.01), semua PNG 720×1280,
  dirender satu proses berurutan per shot dengan
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s07|s10 --di ... --k 1 --s 12`, lalu dibuka
  dan dinilai di atas. Still tanpa subtitle (alat lihat).

## Risiko untuk checker penuh

1. s07: Theo di luar bingkai hampir seluruh shot (tanpa ucapan di s07,
   jadi bukan bicara-di-luar-gambar, tetapi checker/penilai bisa
   membaca jeda ini sebagai June sendirian — itu memang maksudnya:
   kesepian sebelum "Safer is lonely"). Muka June mepet model 0,964,
   margin tipis ke ambang 0,98; hadap model ±0,34 di atas ambang
   tampak 0,2.
2. s07 arah kamera hanya beda 9–12° dari s06/s08 (sama-sama dalam
   timur); pembeda adalah skala 1,6–1,7× + Theo absen + sudut tinggi.
   Bila penilai masih membaca repetisi, langkah berikutnya adalah
   s07 lebar dua wajah dengan kompensasi dekat dari shot lain —
   di luar jangkauan tugas ini karena dekat tidak boleh turun.
3. s10: kedua muka terpotong di tepi bingkai. Model tampak keduanya
   <0,5 (June hadap ±0,24 dan ±45% kotak muka di layar; Theo ±28%
   kotak di layar) sehingga muka-mepet seharusnya tidak terpicu,
   tetapi angka persisnya milik checker. Kamera dorong pelan
   ±0,16 m/3,89 dtk menambah sedikit fraksi kamera bergerak genre.
4. Fokus titik tangan s10 + bukaan 0.011: muka June/Theo di luar
   bidang fokus tangan; still menunjukkan mata June tetap tajam,
   tetapi kabur pembicara tidak relevan (narator) dan kabur muka
   reaksi perlu konfirmasi checker.
5. Kamera s07 [1.85, 1.92, -0.85] dan s10 [1.42..1.28, 1.34..1.31,
   -0.76..-0.68] jauh dari perabot/kaca (≥0,67 m dari benda terdekat
   model), tidak ada tembus/menempel terlihat di still.
