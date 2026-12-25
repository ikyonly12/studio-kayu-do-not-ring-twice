# Perbaikan kamera s16 — Written in Fog

Hanya `shot/s16.js` yang diubah (+ still proof di `still-s16-fix/` dan laporan ini).
Checker penuh tidak dijalankan (sesuai tugas).

## Masalah

Checker gabungan: muka June terhalang benda#0 (badan Theo) 100% muka, 90% shot,
terburuk 1,88 dtk; pembicara June hanya terbaca 67% mulai 1,79 dtk.
Baris Theo "Then open the door" 0,25–1,58 dtk; baris June "It was never locked"
1,79–3,53 dtk; lama shot 4,08 dtk.

## Nilai lama → baru

| | Lama | Baru |
|---|---|---|
| pos | [2.45, 1.75, 2.65] → [2.6, 1.75, 2.75] (drift pelan) | [2.4, 1.95, 2.2] diam s/d 0,4 dtk → [2.35, 2.7, 1.0] pada 2,0 dtk, diam sesudahnya |
| lihat | [0.45, 1.22, 0] → [0.55, 1.22, 0] | [0.42, 1.2, 0] → [0.3, 1.12, 0] (gerak sama 0,4–2,0 dtk) |
| lensa | 53 → 55 | 56 → 60 (0,4–2,0 dtk) |
| fokus/bukaan/cahaya | theo / 0.009 / kunci tenggara | tidak berubah |

Gagasan: kamera mulai dekat komposisi lama di tenggara peron (Theo terbaca saat
berbalik ke pintu), lalu naik + maju ke timur laut di bawah kanopi selama Theo
berputar dan mulai berjalan. Dari titik akhir yang tinggi, badan Theo selalu
jatuh di bawah muka June di layar, jadi ia tidak pernah menyeberangi garis
kamera→June selama baris June. Kamera lama yang rendah duduk hampir persis di
sumbu June→pintu, sehingga Theo pasti menyeberangi garis itu.

## Model proyeksi (sebelum render)

Geometri: June diam di [-0.36, -0.42] (kepala ≈ [-0.36, 1.44, -0.42]), Theo
[0, 0.42] → [1.55, 0.48] lewat [0.72, 0.56], jalan mulai 1,5 dtk. Laju Theo
dikalibrasi dari cache letak kamera lama (`out/written-in-fog/letak/s16-*.json`):
pusat muka June model (0.33, 0.42) vs nyata (0.32, 0.42); Theo menyeberangi
June ≈2,0 dtk dan bebas ≈2,4 dtk pada kamera lama. Oklusi dihitung pada kisi
77 titik muka bawah yang sama seperti `halangK` checker, melawan kapsul Theo
(kepala r=0,21 y 1,36–1,86; badan r=0,28 y 0–1,42), sampel tiap 0,04 dtk.

| Ukuran selama baris June 1,79–3,53 dtk | Lama (model) | Baru (model) |
|---|---|---|
| Oklusi muka June rata-rata | 37,9% | **0,0%** |
| Oklusi terburuk sesaat | 100% | **0%** (margin kapsul +3 cm: rata-rata 1,8%, maks 17% sesaat ≈2,6 dtk) |
| Fraksi waktu oklusi >10% | 41% | 0% |
| Perkiraan June terbaca | ≈59–67% (checker: 67%) | **≈100%** (hadap ≈0,9, selalu dalam bingkai) |

Theo selama barisnya: fraksi hadap>0,2 model 76%, sama dengan model kamera lama
(checker tidak menandai Theo); still 0,90 membuktikan mukanya terbaca.
Posisi layar titik akhir: June (0,54; 0,31), STAY (0,38; 0,33),
gagang (0,80; 0,75), Theo di pintu (0,65; 0,74).

Ukuran muka (tinggi layar, proksi genre dekat): June 0,103 → **0,119**,
Theo 0,154 → **0,166**, dan Theo di akhir shot ≈0,30 (kelas dekat ≥0,2).
Muka tidak mengecil; genre dekat tidak turun dari shot ini.

Sambungan: komposisi awal hampir sama dengan lama (June 0,37/0,39; Theo
0,20/0,38; gagang 0,93/0,62 vs lama 0,33/0,42; 0,21/0,39; 0,92/0,59), arah
layar dan sisi garis June–Theo tidak berubah dari s15. Di akhir s16 nilai garis
ternormalisasi ≈+0,09 (di bawah ambang tandai 0,17) vs kamera lama ≈+0,48 yang
berlawanan tanda dengan s17; arah kamera s16→s17 tetap beda jauh (bukan gambar
kembar). Gerak kamera 1,42 m dalam 1,6 dtk, halus (halus), lalu diam 2,08 dtk.

## Vonis still (native 720×1280, satu proses, `still-s16-fix/`)

- **+0.90** — muka Theo terbaca jelas di kiri, June terlihat di balik kaca
  (huruf Y menyentuh tepi mukanya), pintu + gagang emas terbaca di kanan.
- **+1.88** (titik terburuk lama) — muka June utuh dan terbaca, STAY utuh,
  Theo di kiri bawah tidak menyentuh muka June, gagang emas terlihat.
- **+2.50 / +2.75** — June utuh, STAY terbaca, topi Theo di bawah dagu June
  tanpa tumpang tindih, pintu + gagang emas terbaca di kanan.
- **+3.60** — June utuh, STAY terbaca, pintu terbaca; gagang tertutup kepala/
  badan Theo yang sudah tiba di pintu (terlihat jelas sampai +2.75, selama
  sebagian besar baris June).

`node --check shot/s16.js` lulus. Catatan alat: `lihat.mjs` merender kelima
still, lalu gagal membuat lembar kontak karena python sistem kekurangan
numpy/scipy/soundfile; lembar `lembar-s16-fix.png` dibuat manual dengan PIL
dari still yang sama.

## Risiko / yang perlu dibuktikan checker penuh

1. Sudut tinggi ≈30° ke bawah: fasad jadi diagonal dan Theo terlihat dari
   belakang-atas sesudah ≈1,6 dtk. Itu selama baris June (Theo sedang berjalan
   ke pintu), tetapi nuansa romantis setinggi mata berkurang di shot ini.
2. Gagang emas tertutup Theo sesudah ia tiba di pintu (≈3,0 dtk ke atas);
   payoff bertumpu pada gagang yang terlihat 1,88–2,75 dtk + pintu/STAY yang
   selalu terbaca.
3. June agak lembut di akhir (fokus Theo, bukaan 0,009; kabur model maks
   ≈0,010 < ambang 0,014) ditambah tabir embun — mata dan mulut tetap terbaca
   di still, tetapi checker muka-gelap/kabur yang membuktikan.
4. Kamera akhir y=2,7 berada ≈13 cm di bawah sisi bawah kanopi (ambang
   kamera-menempel 10 cm) dan gerak kamera menambah fraksi "kamera bergerak"
   genre romantis; keduanya perlu konfirmasi checker penuh.
5. Model oklusi adalah kapsul, bukan mesh persis; margin +3 cm masih aman
   (maks 17% sesaat), tetapi angka akhir tetap milik checker.
