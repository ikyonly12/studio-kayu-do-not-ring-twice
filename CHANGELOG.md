# Perubahan

## 5.0.0
- Paket disusun ulang untuk produksi banyak episode: gerbang persetujuan, bible gaya terukur, panduan membangun adegan baru dan memperluas mesin.
- Baru: `doktor`, `matriks` (bukti gambar tiap baris naskah), `serah` (pemeriksaan MP4 akhir dan salinan WhatsApp), `gabung` (hasil GitHub Actions).
- Baru: cuaca (hujan, salju, daun, lantai basah) dan tempat untuk kemampuan tambahan.
- Render final ditahan bila matriks belum lulus, cerita berubah sesudah diperiksa, atau pengguna belum menyetujui.
- Diperbaiki: badan kayu yang menembus baju di bahu tokoh lebar; `tabung` menerima angka atau daftar jari-jari; puncak rambut dan topi `kulitKepala` tertutup; `lihat --tokoh` mengitari hewan buatan `buat()` dari dekat; isian `cahaya` yang salah bentuk ditolak, tidak lagi menjadi gambar putih.

## 4.0.1
- Orang yang roboh tidak tegak lagi sebelum jatuh; teks tidak menimpa muka; peringatan benda melintang di depan mulut dan mata; pembagian proses render lebih cepat.

## Memindahkan cerita dari versi 4
Salin folder `cerita/<id>/`. Bentuk berkasnya sama. Sidik gambarnya berubah, jadi semua gambar dirender ulang, dan `matriks.json` perlu dibuat sebelum final.
