# Perubahan

## 6.0.0
**Directing mengikuti genre, di semua aspek**
- Baru: `genre`, `arahan`, dan `peran` di `cerita.json`. Dua belas aspek (struktur, narator, blocking, akting, kamera, lensa, cahaya, tempo, bunyi, teks, bahan, payoff) diputuskan dari naskah menurut 14 genre. `panduan/11-DIRECTING-PER-GENRE.md`, `alat/arahan.mjs`.
- `periksa` mengukur 16 hal per genre, dari terang dan gelap sampai panjang shot dan hening. Palet dan ukuran yang mirip episode lain disebutkan.

**Gambar dan gerak**
- Baru: pemeriksa badan, tangan, dan benda yang saling tembus, menyebut titiknya; pemeriksa kaki meluncur, putaran dan jalan terlalu cepat, tangan merayap, tokoh tidak berkedip, muka gelap saat berbicara.
- Baru: rok, gaun, dan mantel panjang yang ikut paha dan betis (`busana.kain.panjang`), langkah kecil, `dariBadan`, `jadwalTangan`.
- Diperbaiki: kaki yang menapak tidak bergeser saat gerak disambung, kedip sepanjang film, ancang-ancang jalan dan lari, putar bertahap, lutut searah telapak, napas dan reaksi tiap tokoh berbeda.
- Denah memperlihatkan perabot dan ruang badan, dan menyebut jalur yang menyerempet.

**Gerbang**
- `PERHATIAN` harus diperbaiki atau dijawab lewat `abaikan`; yang berulang di tiga shot menjadi `TAHAN`; semuanya disebut lagi oleh `serah`.
- Baru: `penilai` (menilai gambar tanpa naskah), `setuju` (persetujuan terikat pada gambar yang dilihat), `keadaan` (sudah sampai mana), `bersih`, `lihat --strip`.
- `--disetujui` dihapus. GitHub Actions memeriksa gerbang yang sama, dan `gabung` mencocokkan hash tiap gambar.
- Waktu tiap perintah dicatat dan diringkas.
- Diperbaiki: kalimat naskah yang sebaris dengan nama pembicara ("Ana opens a box. ANA: ...") tidak lagi hilang dari pemeriksaan.

## 5.0.0
- Paket disusun ulang untuk produksi banyak episode: gerbang persetujuan, bible gaya terukur, panduan membangun adegan baru dan memperluas mesin.
- Baru: `doktor`, `matriks` (bukti gambar tiap baris naskah), `serah` (pemeriksaan MP4 akhir dan salinan WhatsApp), `gabung` (hasil GitHub Actions).
- Baru: cuaca (hujan, salju, daun, lantai basah) dan tempat untuk kemampuan tambahan.
- Render final ditahan bila matriks belum lulus, cerita berubah sesudah diperiksa, atau pengguna belum menyetujui.
- Diperbaiki: badan kayu yang menembus baju di bahu tokoh lebar; `tabung` menerima angka atau daftar jari-jari; puncak rambut dan topi `kulitKepala` tertutup; `lihat --tokoh` mengitari hewan buatan `buat()` dari dekat; isian `cahaya` yang salah bentuk ditolak, tidak lagi menjadi gambar putih.

## 4.0.1
- Orang yang roboh tidak tegak lagi sebelum jatuh; teks tidak menimpa muka; peringatan benda melintang di depan mulut dan mata; pembagian proses render lebih cepat.

## Memindahkan cerita dari versi 5
Salin `cerita/<id>/` dan `mesin/tambahan/` ke folder versi 6 yang baru. Tambahkan `genre`, `arahan`, dan `peran`; jalankan `node alat/keadaan.mjs --cerita <id>` dan ikuti urutannya. Semua gambar dirender ulang. Cerita lama biasanya mendapat temuan baru: itu cacat yang dulu tidak terlihat, bukan kesalahan pemeriksa.

## Memindahkan cerita dari versi 4
Salin folder `cerita/<id>/`. Bentuk berkasnya sama. Sidik gambarnya berubah, jadi semua gambar dirender ulang, dan `matriks.json` perlu dibuat sebelum final.
