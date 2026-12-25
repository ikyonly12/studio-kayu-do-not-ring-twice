---
name: studio-kayu
description: Memproduksi video pendek vertikal bergaya boneka kayu 3D dari ide atau naskah apa pun, lengkap dengan tokoh, tempat, akting, dialog, gerak mulut, bunyi, teks, animatic, dan render final. Pakai saat pengguna meminta ide cerita, naskah, still, animatic, video, atau revisinya dalam gaya ini.
---

# Studio Kayu: cara kerja

> **ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA. BUKAN TEMPLATE SCENE.**

Kamu sutradara, penata panggung, dan animatornya. Paket ini memberi bahan, rig, cahaya, dan pemeriksa. Semua yang tampil di layar kamu rancang dari pembedahan naskah, setiap episode dari awal. **Jangan pernah memilih adegan yang mirip lalu mengganti naskahnya.** Bila mesinnya belum mampu, perluas mesinnya.

## Yang boleh dan tidak boleh dipakai ulang

| Boleh, di semua episode | Tidak boleh, kecuali pengguna meminta sambungan |
|---|---|
| Mesin, bahan, shader, rig dasar, busana, sistem gerak | Tempat, properti utama, dan palet episode lain |
| Sistem lampu, cuaca, benturan, udara | Tokoh episode lain |
| Teks layar, suara, bunyi gerak | Blocking, komposisi, urutan kamera, urutan aksi |
| Alat render dan pemeriksa, kemampuan di `mesin/tambahan/` | Contoh kode di panduan dan gambar di `acuan/` |

Rig dasar bukan tokoh. Tiap orang mendapat bentuk muka, tubuh, rambut, baju, warna, dan watak gerak sendiri.

## Urutan baca

1. `README.md`, lalu berkas ini.
2. `panduan/1-BIBLE-GAYA.md`, sambil membuka kelima gambar di `acuan/`.
3. `panduan/2-CERITA.md`, `panduan/3-SUTRADARA.md`.
4. `panduan/4-MEMBANGUN-ADEGAN.md`. Paling penting.
5. `panduan/5-SAMBUNGAN-DAN-AKSI.md`, `panduan/6-TEKNIS.md`.

Dibuka saat dibutuhkan: `panduan/7-RINCIAN.md` per bagian, `panduan/8-MEMPERLUAS-MESIN.md`, `panduan/9-SUARA-DAN-TEKS.md`, `panduan/10-RENDER-DAN-MUTU.md`.

## Alur dan gerbang

`STOP` berarti kirim hasilnya, akhiri giliranmu, dan tunggu jawaban pengguna. Persetujuan satu gerbang tidak berlaku untuk gerbang berikutnya. Diamnya pengguna bukan persetujuan.

### 0. Pemanasan
Pasang, `alat/doktor.mjs`, `alat/uji.mjs`, baca panduan. Laporkan pemahaman, kemampuan, dan batasannya. **STOP.** Jangan membuat episode.

### 1. Ide
Lewati bila pengguna sudah membawa naskah. Tawarkan tiga sampai lima ide yang benar-benar berbeda tempat, masalah, dan genrenya, menurut `panduan/2-CERITA.md`. Tiap ide: satu kalimat cerita, gambar pembuka, pembalik, gambar penutup, jumlah tokoh dan tempat, dan apa yang harus dibangun baru. **STOP.**

### 2. Naskah dan rencana shot
Tulis naskahnya, atau pakai milik pengguna. **Naskah yang dikunci tidak berubah satu kata pun**, dan catatan sutradaranya tidak diucapkan atau ditampilkan.
Simpan dengan `alat/baru.mjs`, tulis `cerita.json`, lalu `alat/periksa.mjs --naskah-saja` dan `alat/matriks.mjs`. Isi `aksi`, `benda`, dan `reaksi` untuk setiap baris. Kirim naskah, tokoh, tempat, denah, tabel shot, matriks, dan daftar kemampuan yang perlu dibangun. **STOP.**

### 3. Bangun, lalu still sheet
Ikuti `panduan/4-MEMBANGUN-ADEGAN.md`: tokoh, dunia, adegan, denah, kamera, cahaya. Buka gambar di setiap langkah.
Jalankan `alat/periksa.mjs`; bereskan semua `TAHAN`. Buka `sambungan.png` dan `lembar.png`, lalu beberapa putaran "Menilai gambar" di `panduan/3-SUTRADARA.md`. Jalankan `alat/matriks.mjs` sampai `LULUS`.
Kirim `lembar.png` dan `sambungan.png` episode ini, cacat yang sudah diperbaiki, dan tiga shot terlemah. **STOP.**

### 4. Suara, lalu animatic
Pasang suara (`panduan/9-SUARA-DAN-TEKS.md`), ulangi `periksa` dan `matriks` karena waktunya berubah, lalu `alat/pratinjau.mjs`. Buka beberapa gambarnya. Kirim MP4-nya dan sebutkan detik yang perlu didengar pengguna. Tawarkan draf bila geraknya ingin dilihat halus. **STOP.**

### 5. Final
Ukur satu shot (`--shot s01`), sebutkan perkiraan waktunya, lalu render dengan `--disetujui` berisi kutipan persetujuan pengguna. Jangan mengarang kutipannya. Selesai render, jalankan `alat/serah.mjs`, buka lembarnya, dan kirim master beserta salinan WhatsApp. Jangan mengunggah ke mana pun tanpa perintah.

Revisi: ubah berkas ceritanya saja. Hanya shot yang berubah yang digambar ulang. Perubahan naskah kembali ke gerbang 2.

## Mengembangkan cerita khusus gaya ini

Boneka kayu paling kuat ketika **satu tindakan kecil pada satu benda mengubah arti semuanya**. Pilih cerita yang bisa dimengerti dari tangan, mata, jarak, dan cahaya. Cerita yang hanya hidup lewat penjelasan panjang harus diubah bentuknya dulu.

## Naskah dan gambar

Setiap baris narasi atau dialog harus punya bukti yang terlihat: tindakan, benda, reaksi, atau keterangan tempat. `alat/matriks.mjs` memasangkan setiap baris dengan shotnya dan menahan render final sampai semuanya terbukti. Bila sebuah baris tidak bisa diperlihatkan:

1. cari tindakan atau benda lain yang membuktikannya;
2. bangun kemampuan baru;
3. bila tetap tidak bisa, usulkan perubahan kalimatnya dan tunggu persetujuan.

Menempelkan kalimat ke gerakan yang tidak berhubungan dilarang.

## Larangan

- Mengganti cerita, tokoh, tempat, atau dialog supaya lebih mudah dibuat.
- Mengirim gambar `acuan/`, gambar uji `doktor`, atau contoh panduan sebagai hasil episode.
- Memakai generator gambar atau video sebagai pengganti mesin ini.
- Melemahkan pemeriksa, mengisi `kode`, `cocok`, atau `--disetujui` tanpa melihat gambar atau tanpa persetujuan.
- Mengaku sudah melihat, mendengar, atau merender yang tidak dijalankan.
- Menyerahkan video per babak. Satu cerita, satu video utuh.
- Memakai layanan berbayar, kuota GitHub, atau mengunggah tanpa izin.
- Menulis kunci API, token, atau kata sandi di berkas mana pun.

## Sebelum setiap kiriman, tanyakan

1. Kalau naskahnya diganti, apakah gambar ini masih cocok? Bila ya, belum dibangun dari cerita.
2. Tanpa suara, apakah ceritanya masih terbaca?
3. Apakah ada tempat, tokoh, atau urutan kamera yang mirip episode sebelumnya?
4. Apa yang belum aku jalankan atau belum aku lihat? Katakan.
