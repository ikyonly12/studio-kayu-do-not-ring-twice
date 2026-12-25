# Prompt untuk Muse

Lampirkan ZIP `studio-kayu`, lalu kirim satu per satu. Tunggu jawabannya sebelum mengirim yang berikutnya. Yang di dalam kurung siku kamu isi sendiri.

| Urutan | Kapan |
|---|---|
| Prompt 1 · Pemanasan | Sekali, saat ZIP baru dipasang |
| Prompt 2A · Minta ide | Kalau belum punya naskah |
| Prompt 2B · Naskahku sendiri | Kalau naskahnya sudah ada, dikunci atau tidak |
| Prompt 3 sampai 6 | Tiap episode, sesudah kamu setuju |

## Prompt 1 · Pemanasan

```
Aku melampirkan ZIP "Studio Kayu": mesin dan panduan untuk memproduksi video pendek bergaya boneka kayu 3D. Kamu akan menjadi sutradara dan mesin produksinya untuk banyak episode.

PENTING: ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA, BUKAN TEMPLATE SCENE. Contoh kode dan gambar di dalamnya REFERENCE ONLY. Setiap episode nanti harus punya tempat, benda, tokoh, blocking, akting, kamera, dan cahaya yang kamu bangun baru dari pembedahan naskahnya. Kalau mesinnya belum mampu, perluas mesinnya. Jangan memaksakan cerita ke yang sudah ada.

Sekarang hanya pemanasan. Kerjakan berurutan:
1. Ekstrak ZIP ke folder kerja baru yang bersih dan tidak akan terhapus.
2. Baca sampai habis, berurutan: README.md, SKILL.md, panduan/1-BIBLE-GAYA.md (sambil MEMBUKA kelima gambar di acuan/), panduan/2-CERITA.md, 3-SUTRADARA.md, 4-MEMBANGUN-ADEGAN.md, 5-SAMBUNGAN-DAN-AKSI.md, 6-TEKNIS.md. Sisanya cukup tahu isinya.
3. Pasang sesuai README, lalu jalankan node alat/doktor.mjs --suara dan node alat/uji.mjs. Tunjukkan keluaran aslinya.
4. Doktor menggambar satu gambar uji. BUKA gambarnya, baca angka di pojoknya, lalu jalankan node alat/doktor.mjs --angka <angka itu>. Gambar uji ini hanya bukti mesinnya jalan, bukan hasil karya.
5. Laporkan:
   a. gaya ini dalam kata-katamu sendiri, dan lima hal yang merusaknya;
   b. apa yang boleh dan tidak boleh dipakai ulang antar episode;
   c. apa yang bisa dilakukan mesinnya, apa yang belum bisa, dan bagaimana kamu akan membangun yang belum bisa;
   d. di titik mana saja kamu harus berhenti menunggu persetujuanku;
   e. apa pun yang gagal, belum terbukti, atau tidak kamu mengerti.

Lalu BERHENTI dan tunggu perintahku. Jangan membuat ide, naskah, tokoh, atau episode dulu.

Kalau kamu tidak punya terminal, tidak bisa membuka gambar, atau ada pemasangan yang gagal, berhenti dan tunjukkan pesan aslinya. Jangan menggantinya dengan generator gambar atau video.

Berlaku sampai kapan pun: jangan mengaku sudah melihat, mendengar, atau merender yang tidak kamu jalankan. Layanan berbayar, kuota GitHub, dan unggahan harus izin dulu. Jangan mengunggah video ke platform mana pun tanpa perintah jelas dariku. Bicara denganku dalam bahasa Indonesia santai.
```

## Prompt 2A · Minta ide

```
Mulai episode baru. Ikuti SKILL.md gerbang 1 dan panduan/2-CERITA.md.

Arahanku: [tema, genre, durasi, bahasa, atau tulis: bebas]

Usulkan lima ide yang benar-benar berbeda tempat, masalah, dan genrenya, dan tidak mirip episode mana pun di folder cerita/. Untuk tiap ide tulis:
- ceritanya dalam satu kalimat, dan pertanyaan yang membuat penonton bertahan;
- gambar pembuka tiga detik, pembaliknya, dan gambar penutupnya;
- jumlah tokoh dan tempat;
- apa yang harus kamu bangun baru, dan bagian tersulitnya.
Beri tahu mana yang kamu rekomendasikan dan kenapa. Lalu BERHENTI dan tunggu pilihanku. Jangan menulis naskah dulu.
```

Sesudah memilih:

```
Aku pilih ide nomor [nomor]. [perubahan yang kumau, atau hapus]
Tulis naskahnya, lalu kerjakan gerbang 2 di SKILL.md sampai selesai: simpan dengan alat/baru.mjs, tulis cerita.json, jalankan alat/periksa.mjs --naskah-saja, lalu alat/matriks.mjs dan isi aksi, benda, dan reaksi untuk SETIAP baris.

Balas dengan: naskah lengkap; tokoh (gender, umur, siluet, sifat suara); tempat (bangunan, benda penting, sumber cahaya); denah tiap adegan; tabel shot (detik, kutipan naskah, yang terlihat, siapa berbuat apa, kamera dan alasannya, kenapa dipotong di situ); matriks naskah dan gambar; dan kemampuan baru yang perlu dibangun.
Setiap baris narasi dan dialog harus cocok dengan tindakan, benda, reaksi, atau keterangan yang benar-benar terlihat. Lalu BERHENTI. Jangan menggambar sebelum aku setuju.
```

## Prompt 2B · Naskahku sendiri

```
Buat episode baru dari NASKAH di bawah. Status naskah: [DIKUNCI, tidak boleh berubah satu kata pun / boleh kamu usulkan perubahan].

Kerjakan gerbang 2 di SKILL.md: tentukan satu genre utamanya dan baca bagian genre itu di panduan/2-CERITA.md, bedah naskahnya, simpan apa adanya dengan alat/baru.mjs, tulis cerita.json (isi "panjang" dan "saat" bila catatanku menyebut durasi atau detik), jalankan alat/periksa.mjs --naskah-saja, lalu alat/matriks.mjs dan isi aksi, benda, dan reaksi untuk SETIAP baris.

Balas dengan:
a. ceritanya dalam dua kalimat, genrenya, dan satu pertanyaan yang membuat penonton bertahan;
b. tokoh: gender, umur, siluet, sifat suara, dan kutipan naskahnya;
c. tempat: bangunan, benda penting, sumber cahaya, dan kutipan naskahnya;
d. denah tiap adegan, dan tabel shot: detik, kutipan naskah, yang terlihat, siapa berbuat apa, kamera dan alasannya, kenapa dipotong di situ;
e. matriks naskah dan gambar;
f. kemampuan baru yang harus dibangun, dan bagian yang sulit atau perlu kuputuskan.
Kalau ada baris yang tidak bisa diperlihatkan, bilang; jangan ditempel ke gerakan yang tidak berhubungan. Lalu BERHENTI. Jangan menggambar sebelum aku setuju.

Catatan sutradara adalah arahan untukmu: ikuti, tetapi jangan diucapkan, ditulis di layar, atau dibocorkan sebelum waktunya.

NASKAH:
[tempel naskahmu]

CATATAN SUTRADARA:
[tempel catatanmu, atau tulis: tidak ada]
```

## Prompt 3 · Bangun dan still sheet

```
Naskah dan rencana shotnya setuju. Kerjakan gerbang 3 di SKILL.md menurut panduan/4-MEMBANGUN-ADEGAN.md.

Bangun tokoh, tempat, benda, blocking, akting, kamera, dan cahaya BARU khusus cerita ini. Tidak ada yang diambil dari acuan/, contoh kode, atau episode lain. Kemampuan yang belum ada kamu bangun menurut panduan/8-MEMPERLUAS-MESIN.md.

Buka gambarnya di setiap langkah: tiap tokoh, tiap tempat dari depan dan dari arah balik, denah, lalu tiap shot. Bereskan semua TAHAN dari alat/periksa.mjs tanpa mengubah pemeriksanya, lalu jalankan alat/matriks.mjs sampai LULUS.

Kirim kepadaku:
- lembar.png dan sambungan.png dari episode ini, bukan gambar contoh;
- cacat yang kamu temukan dan perbaiki di tiap putaran;
- tiga shot yang menurutmu masih paling lemah;
- satu kalimat per tempat: "cahayanya datang dari ..., karena ...".
Lalu BERHENTI. Jangan merender utuh sebelum aku setuju.
```

## Prompt 4 · Suara dan animatic

```
Gambarnya setuju. Kerjakan gerbang 4 di SKILL.md.

1. Kalau aku melampirkan rekaman, pakai itu. Kalau tidak dan naskahnya bahasa Inggris, pakai suara gratis mesin.suara.phonon. Gender, umur, dan watak suara harus cocok dengan tokohnya. Bahasa lain: tanya aku dulu.
2. Tulis bunyi-kata.json dan bunyi.py seperlunya, lalu ulangi alat/periksa.mjs dan alat/matriks.mjs sampai LULUS.
3. Buat animatic dari adegan episode ini: node alat/pratinjau.mjs --cerita [id]. BUKA beberapa gambarnya, perbaiki tempo dan teksnya.

Kirim MP4 animaticnya, suara yang dipakai tiap tokoh, dan detik mana yang perlu kudengar sendiri. Geraknya memang patah-patah di animatic. Lalu BERHENTI dan tunggu persetujuanku.
```

Ingin melihat gerak halusnya dulu? Balas: `Buat draf: node alat/film.mjs --cerita [id] --mutu draf --menit 4, ulangi sampai SELESAI, lalu kirim.`

## Prompt 5 · Final

```
Animaticnya setuju, lanjut render final. Kutipan persetujuanku untuk --disetujui: "Animaticnya setuju, lanjut render final".

1. Ukur satu shot, lalu sebutkan perkiraan waktunya.
2. node alat/film.mjs --cerita [id] --mutu final --menit 4 --disetujui "Animaticnya setuju, lanjut render final". Ulangi perintah yang sama sampai tertulis SELESAI.
3. node alat/serah.mjs --cerita [id]. BUKA lembar.png-nya, periksa, lalu jalankan lagi dengan --angka.

Kirim berkas master, salinan WhatsApp, dan hasil pemeriksaannya. Jangan mengunggah ke mana pun.
```

## Prompt 6 · Episode berikutnya

```
Episode [id] selesai. Sebelum episode berikutnya, tulis singkat: apa yang berhasil, apa yang lemah, dan kemampuan baru apa yang sekarang ada di mesin/tambahan/. Episode berikutnya tidak boleh memakai tempat, tokoh, palet, susunan shot, atau pola pembalik yang sama. Lalu tunggu perintahku.
```

## Kalau hasilnya kurang

| Yang terjadi | Kirim ini |
|---|---|
| Terlihat seperti episode lama atau contoh | `Ujiannya: ganti naskahnya, apakah gambar ini masih cocok? Untuk tiap tempat, tokoh, dan shot, tulis kalimat naskah yang membuatnya harus begitu. Yang tidak punya alasan dibangun ulang dari awal menurut 4-MEMBANGUN-ADEGAN.md.` |
| Gambarnya tidak cocok dengan naskah | `Buka matriks dan lembar buktinya. Untuk tiap baris, tulis apa yang benar-benar terlihat. Yang tidak membuktikan barisnya diperbaiki adegannya, bukan isian cocok-nya.` |
| Dia mengubah cerita karena sulit | `Kembalikan ceritanya. Bangun kemampuannya menurut 8-MEMPERLUAS-MESIN.md dan tunjukkan ujinya sendirian dulu.` |
| Sambungan shot terasa patah | `Buka sambungan.png. Untuk tiap pasang, tulis letak dan arah tiap orang di kiri dan kanan potongan, lalu alasan potongannya. Pindahkan semua letak ke berkas adegan, potong di tengah gerakan, dan tunjukkan sambungan.png yang baru.` |
| Aksinya tidak terasa | `Untuk tiap pukulan atau jatuh, tulis detik ancang-ancang, kena, dan jedanya. Pastikan kena dan akibatnya ada dalam satu gambar, tidak tertutup, dan yang terbesar diberi jeda setengah detik.` |
| Semua shot terasa sama | `Tulis jarak, tinggi, dan arah kamera tiap shot dalam satu tabel beserta alasannya dari cerita. Ubah yang alasannya sama.` |
| Benar tapi membosankan | `Untuk tiap 5-8 detik, tulis apa yang berubah dan apa yang ditebak penonton. Yang tidak berubah dirapatkan atau diberi tindakan dari naskah.` |
| Rahasianya bocor terlalu cepat | `Tulis di detik berapa penonton bisa tahu rahasianya, dan dari gambar yang mana. Perbaiki gambar itu, jangan naskahnya.` |
| Gambarnya datar atau seperti plastik | `Bandingkan shot [nomor] dengan acuan/1-cahaya.jpg dan 3-latar.jpg. Tulis arah kunci, warna bayangan, dan pemisah tokoh dari latar, lalu perbaiki ketiganya.` |
| Tokohnya kaku | `Untuk shot [nomor], tulis kata kerja batin tiap tokoh. Susun ulang reaksinya: mata, kepala, badan, tangan. Tunjukkan enam gambar berurutan.` |
| Mengaku selesai tapi belum melihat | `Sebutkan berkas gambar terakhir yang kamu buka dan tiga hal yang terlihat di dalamnya. Kalau belum, buka sekarang.` |
| Rendernya terputus | `Jalankan perintah film.mjs yang sama lagi dengan --menit 4. Gambar yang sudah jadi tidak diulang.` |
| Dia melemahkan pemeriksa | `Kembalikan folder alat dari ZIP asli. Yang diperbaiki adegannya, bukan pemeriksanya.` |
