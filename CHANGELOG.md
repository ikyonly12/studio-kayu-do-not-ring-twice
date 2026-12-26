# Perubahan

## 6.2.0
Pra-produksi lebih cepat, diukur dengan membangun satu cerita uji dari nol. Mesin gambarnya tidak berubah: gambar final dari versi 6.1.0 dan 6.2.0 sama sampai ke pikselnya pada shot yang dibandingkan. Tidak ada pemeriksaan yang dikurangi.

**Menyusun**
- `periksa --naskah-saja` sekarang mencoba semua kode dan bunyi tanpa menggambar. Semua kesalahan disebut sekaligus dalam sekitar satu detik, bukan satu per putaran.
- Baru: `periksa --susunan` untuk putaran memperbaiki. Bentuk dan gerak semua gambar tetap diperiksa; yang dikurangi hanya jumlah dan kehalusan gambar contohnya. Tidak membuka final.
- Temuan tangan dan muka menyebut ke mana dan berapa meter harus digeser. Benda tanpa nama disebut ukuran dan letaknya.
- Bunyi yang belum ditulis ketahuan di `periksa`, bukan saat pratinjau dirakit.
- `hias` menerima semua alat yang diterima `dunia.js`. Titik `muka()` di luar kepala ditolak; dulu diam-diam menghasilkan bentuk rusak.

**Tidak mengerjakan dua kali**
- Baru: `alat/rencana.mjs` menyusun laporan gerbang 2 dari `cerita.json` dan `matriks.json`.
- Baru: `film --mutu final --cicil` menggambar final selagi pengguna menonton animatic. Videonya tetap menunggu persetujuan.
- Jalur cepat di `SKILL.md` dan Prompt 3 Cepat: dua kali berhenti, semua pemeriksaan tetap berlaku.

**Memindah episode dari 6.1.0:** salin `cerita/<id>/`, jalankan `periksa`, buat pratinjau baru, dan minta persetujuan lagi. Isinya tidak perlu diubah.

## 6.1.0
Perbaikan dari audit produksi sungguhan ("Written in Fog"). Tampilan dan cara berceritanya tidak berubah.

**Yang salah di 6.0.0**
- Sidik cerita ikut menghitung rekaman WAV yang tidak dikirim ke GitHub, dan bukti pemeriksaan disimpan di `out/`. Gerbang selalu tertutup di salinan bersih. Sekarang buktinya di `cerita/<id>/bukti/`, dan sidiknya sama dengan atau tanpa WAV.
- `serah` berhenti dengan galat program pada produksi penuh.
- Memperbaiki alat perakit menggugurkan pemeriksaan yang tidak ada hubungannya.
- Bila `periksa` dibunuh terminal, penggambarnya terus berjalan dan memperlambat semua perintah berikutnya. Sekarang ikut berhenti.
- Ukuran genre yang tampil sama dengan batasnya dianggap di luar batas.

**Lebih cepat**
- `periksa` menyimpan hasil tiap shot dan hanya menghitung yang berubah.
- Tokoh dan tempat yang dipecah menjadi `tokoh/<id>.js` dan `dunia/<id>.js` hanya menggugurkan shot yang memakainya.
- Satu pekerjaan berat per mesin; yang kedua ditolak atau menunggu dengan `--antre`. Proses yang mati tercatat.
- Python di `.venv` ditemukan sendiri, dan ketiadaannya ketahuan sebelum menggambar.
- Suara dikunci sebelum gambar, dan matriks serta penilai diisi sesudah animatic, supaya tidak dikerjakan dua kali.

**GitHub**
- Baru: `alat/github.mjs`, satu perintah dari kirim sampai serah, untuk cerita apa pun. Menguji salinan bersih lebih dulu dan tidak mengirim dua kali.
- Artefaknya klip 4:4:4, sekitar seperenam ukuran PNG. Sampai 40 mesin, dibagi menurut berat shot, satu cerita satu run.

**Pemeriksa baru**
- `tangan-melayang`, `menyatu-latar`, `orang-absen`, `bunyi-tertutup`, `suara-campur`, `mesin-suara-campur`, `bicara-cepat`, dan WAV yang diganti tanpa dipasang.
- Muka terhalang disebut dalam persen waktu berbicara. Lebih dari lima jawaban `abaikan` diberi catatan. `serah --cek-saja` sebelum render.

**Memindah episode dari 6.0.0:** salin `cerita/<id>/` ke folder baru, jalankan `periksa`, `matriks`, `penilai`, lalu minta persetujuan lagi. Naskah, tokoh, dunia, dan shotnya tidak perlu diubah.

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
