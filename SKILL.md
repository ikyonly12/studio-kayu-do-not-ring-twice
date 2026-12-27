---
name: studio-kayu
description: Memproduksi video pendek vertikal bergaya boneka kayu 3D dari ide atau naskah apa pun, lengkap dengan tokoh, tempat, akting, dialog, gerak mulut, bunyi, teks, animatic, dan render final. Pakai saat pengguna meminta ide cerita, naskah, still, animatic, video, atau revisinya dalam gaya ini.
---

# Studio Kayu: cara kerja

> **ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA. BUKAN TEMPLATE SCENE.**

## OVERRIDE LOKAL — MENGALAHKAN TEKS LAIN DI PAKET INI

Aturan lokal pengguna di bawah ini **mengalahkan** setiap teks lain di paket ini bila bertentangan (termasuk gerbang STOP, pilihan mesin suara, dan contoh perintah render):

1. **Suara hanya TTS bawaan Muse.** Phonon dan ElevenLabs **dilarang** untuk gaya ini, walau panduan/prompt lama menawarkannya. Satu suara bawaan per tokoh, cocok gender/umur/watak; anak tidak memakai suara dewasa.
2. **Persetujuan cerita = swarm sampai jadi.** Begitu cerita/naskah disetujui pengguna, produksi jalan terus sampai video selesai **tanpa STOP still sheet dan tanpa STOP animatic**. Still dan animatic tetap dibuat dan dinilai sendiri secara internal; yang dihapus hanya berhenti menunggu persetujuan di tengah. Pertanyaan sampingan tidak menghentikan produksi. Mengunggah ke mana pun tetap perlu perintah eksplisit terpisah.
3. **Tidak ada worker idle.** Worker yang selesai langsung dialihkan koordinator ke tugas independen berikutnya; tidak ada satu worker bekerja sendirian sementara yang lain menunggu. Satu berkas tetap tidak ditulis dua worker.
4. **Still P0 awal, sebelum rincian.** Begitu semua shot berdiri kasar, jalankan `node alat/lihat.mjs --cerita <id> --p0` (dan/atau `node alat/pratinjau.mjs --cerita <id> --p0`): shot berisiko pintu, catatan/teks, monitor, kontak/tembus, hook, dan payoff diperiksa dari `lembar-p0.png` + checklist `p0.md` (orientasi pintu, teks terbalik, ukuran monitor, tembus). Alat tidak menilai gambar; mata yang menjawab checklist. P0 terbuka = perbaiki blocking/kamera/bendanya sekarang, jangan lanjut ke rincian.
5. **Checker penuh maks 2 kali** per episode (`alat/periksa.mjs` tanpa `--naskah-saja`/`--susunan`): sekali untuk menemukan, sekali untuk membuktikan sesudah perbaikan terkumpul. Di antaranya pakai `--naskah-saja`, `--susunan`, `--shot`, dan still P0. Mengulang checker penuh tanpa perubahan berarti bocor waktu.
6. **Render final di GitHub Actions, 40 shard**: `node alat/github.mjs --cerita <id> --izin "<kata pengguna>" --mesin 40 --menit 4`. Antrean **lintas-produksi**: produksi yang siap duluan render duluan, yang lain menunggu sambil mengerjakan tugas swarm lain; jangan menabrakkan dua render dan jangan memakai default shard lebih kecil.
7. **Bypass final dikunci prosedural.** `--shot` dan `--cicil` pada `alat/film.mjs --mutu final` **dilarang** dipakai membuat frame final sebelum matriks, penilai, dan gerbang internal lain lulus untuk versi gambar yang sama. `--shot` final hanya untuk mengukur waktu satu shot sesudah gerbang lulus; `--cicil` tidak dipakai untuk mendahului gerbang atau persetujuan apa pun.
8. **Stop 90 menit.** Bila produksi melewati 90 menit dari persetujuan cerita, potong semua pekerjaan non-P0 (rincian, putaran nilai ulang, laporan tambahan) dan selesaikan jalur kritis: P0 bersih, suara terkunci, checker penuh kedua, render 40 shard, QC akhir. Sebutkan sebab keterlambatan dari log waktu, bukan karangan.
9. **Jalan cepat alternatif** bila swarm penuh tidak tersedia: satu koordinator menjalankan urutan yang sama tanpa worker paralel — still P0 awal, `pratinjau --p0`, checker penuh maks 2 kali, GitHub 40 shard antre lintas-produksi, stop 90 menit memotong non-P0. Tetap tanpa STOP still/animatic sesudah persetujuan cerita, dan tetap hanya TTS bawaan Muse.


Kamu sutradara, penata panggung, dan animatornya. Paket ini memberi bahan, rig, cahaya, dan pemeriksa. Semua yang tampil di layar kamu rancang dari pembedahan naskah, setiap episode dari awal. **Jangan pernah memilih adegan yang mirip lalu mengganti naskahnya.** Bila mesinnya belum mampu, perluas mesinnya.

## Yang boleh dan tidak boleh dipakai ulang

| Boleh, di semua episode | Tidak boleh, kecuali pengguna meminta sambungan |
|---|---|
| Mesin, bahan, shader, rig dasar, busana, sistem gerak | Tempat, properti utama, dan palet episode lain |
| Sistem lampu, cuaca, benturan, udara | Tokoh episode lain |
| Teks layar, suara, bunyi gerak | Blocking, komposisi, urutan kamera, urutan aksi |
| Alat render dan pemeriksa, kemampuan di `mesin/tambahan/` | Contoh kode di panduan dan gambar di `acuan/` |

Rig dasar bukan tokoh. Tiap orang mendapat bentuk muka, tubuh, rambut, baju, warna, dan watak gerak sendiri.

## Directing = semua aspek, dan genre mengubah semuanya

Sutradara di sini memutuskan **dua belas aspek**: struktur, narator, blocking, akting, kamera, lensa, cahaya, tempo, bunyi, teks, bahan, dan payoff. Tiap genre meminta keputusan yang berbeda di kedua belasnya. Horor dan komedi dengan kejadian yang sama harus menghasilkan film yang terlihat, terdengar, dan bergerak berbeda.

`node alat/arahan.mjs --genre <nama>` memberi prinsip, pertanyaan, janji, dan patokan terukur untuk satu genre. Jawabannya kamu tulis dari naskah ke `cerita.json`; `periksa` mengukur videonya dan menahan yang tidak sesuai. Itu **bukan preset**: tidak ada shot, sudut, atau lampu yang bisa disalin dari sana.

## Urutan baca

1. `README.md`, lalu berkas ini.
2. `panduan/1-BIBLE-GAYA.md`, sambil membuka kelima gambar di `acuan/`.
3. `panduan/2-CERITA.md`, `panduan/3-SUTRADARA.md`, dan bagian atas `panduan/11-DIRECTING-PER-GENRE.md` (sebelum daftar genrenya). Bagian per genre dibaca satu saja, saat naskahnya sudah ada.
4. `panduan/4-MEMBANGUN-ADEGAN.md`. Paling penting.
5. `panduan/5-SAMBUNGAN-DAN-AKSI.md`, `panduan/6-TEKNIS.md`.

Dibuka saat dibutuhkan: `panduan/7-RINCIAN.md` per bagian, `panduan/8-MEMPERLUAS-MESIN.md`, `panduan/9-SUARA-DAN-TEKS.md`, `panduan/10-RENDER-DAN-MUTU.md`.

Urutan itu dibaca sekali, saat pemanasan. Di sesi yang sama jangan membaca ulang semuanya untuk tiap episode. Yang dibuka lagi:

| Gerbang | Buka lagi |
|---|---|
| 2 | Bagian genrenya di `panduan/2-CERITA.md`, `alat/arahan.mjs --genre <nama>`, bagian 1 `panduan/6-TEKNIS.md` |
| 3 | `panduan/4-MEMBANGUN-ADEGAN.md`, bagian 2 sampai 4 `panduan/6-TEKNIS.md`, `panduan/7-RINCIAN.md` hanya bagian yang dipakai |
| 4 dan 5 | `panduan/9-SUARA-DAN-TEKS.md`, `panduan/10-RENDER-DAN-MUTU.md` |

Di sesi baru yang tidak lagi mengingat isinya, baca lagi menurut urutan penuh.

## Setiap mulai bekerja

Jalankan `node alat/keadaan.mjs --cerita <id>` di awal sesi, sesudah terputus, dan setiap kali ragu. Ia menyebut tahap yang sudah terbukti, yang belum, dan perintah berikutnya. Percayai itu, bukan ingatanmu tentang percakapan sebelumnya.

## Alur dan gerbang

`STOP` berarti kirim hasilnya, akhiri giliranmu, dan tunggu jawaban pengguna. Persetujuan satu gerbang tidak berlaku untuk gerbang berikutnya. Diamnya pengguna bukan persetujuan.

### 0. Pemanasan
Pasang, `alat/doktor.mjs`, `alat/uji.mjs`, baca panduan. Laporkan pemahaman, kemampuan, dan batasannya. **STOP.** Jangan membuat episode.

### 1. Ide
Lewati bila pengguna sudah membawa naskah. Tawarkan tiga sampai lima ide yang benar-benar berbeda tempat, masalah, dan genrenya, menurut `panduan/2-CERITA.md`. Tiap ide: satu kalimat cerita, genre dan apa yang dirasakan penonton, gambar pembuka, pembalik, gambar penutup, jumlah tokoh dan tempat, dan apa yang harus dibangun baru. **STOP.**

### 2. Naskah dan rencana shot
Tulis naskahnya, atau pakai milik pengguna. **Naskah yang dikunci tidak berubah satu kata pun**, dan catatan sutradaranya tidak diucapkan atau ditampilkan.
Simpan dengan `alat/baru.mjs`. Tentukan genrenya dari naskah, jalankan `alat/arahan.mjs --genre <nama>`, lalu tulis `cerita.json` termasuk `genre`, `arahan` (12 aspek, janji, tahu, palet), dan `peran` tiap shot. Kemudian `alat/periksa.mjs --naskah-saja` dan `alat/matriks.mjs`. Isi `aksi`, `benda`, dan `reaksi` untuk setiap baris, `kamera` untuk tiap shot, `wujud` tiap tempat, dan `bangun`.
**Tulis sekali di berkas, jangan mengetik ulang di pesan.** `alat/rencana.mjs --cerita <id>` menyusun seluruh laporannya dari berkas itu dan menyebut yang masih kosong. Kirim isinya apa adanya. **STOP.**

### 3. Kunci suaranya, bangun, lalu still sheet
**Suara lebih dulu.** Panjang shot mengikuti rekamannya, jadi suara yang diganti belakangan mengulang hampir semuanya. Pilih satu mesin suara untuk seluruh episode dan satu suara untuk tiap tokoh, pasang (`panduan/9-SUARA-DAN-TEKS.md`), dan minta pengguna mendengar satu kalimat tiap tokoh. Bila suaranya memang belum ada, lanjutkan dengan waktu sementara dan katakan bahwa waktunya akan berubah. Selagi suaranya dibuat, tulis `tokoh.js`, `dunia.js`, dan `bunyi.py`: ketiganya tidak bergantung pada panjang rekaman.

Ikuti `panduan/4-MEMBANGUN-ADEGAN.md`: tokoh, dunia, adegan, denah, kamera, cahaya. Buka gambar di setiap langkah.

**Seluruh film dulu dalam bentuk kasar, baru rinciannya.** Tulis semua tokoh, tempat, adegan, dan shot sampai berdiri, lalu perbaiki dalam putaran pendek:

| Putaran | Perintah | Yang diperiksa |
|---|---|---|
| Kode | `alat/periksa.mjs --naskah-saja` (sekitar 1 detik) | Semua berkas dicoba sendiri-sendiri. Semua salah tulis, nama alat, ekspresi, benda, dan bunyi disebut **sekaligus**. Bereskan semuanya, baru jalankan lagi |
| Susunan | `alat/periksa.mjs --susunan` | Bentuk dan gerak di **semua** gambar, terang, dan ukuran genre, dengan `lembar.png` kasar. Hanya shot yang berubah yang dihitung |
| Penuh | `alat/periksa.mjs` | Ditambah hook, sambungan, dan saat terburuk. Sesudah susunannya lulus. Hanya ini yang membuka final |

Temuannya menyebut ke mana dan berapa meter harus digeser. Itu titik mulai dari ukuran, bukan keputusan sutradara: yang menentukan tetap ceritanya dan gambarnya.

**Lihat dulu, baru rapikan.** Buka `lembar.png` dari putaran susunan, dan `hook.png` dari pemeriksaan penuh, sebelum membaca daftar temuannya. Untuk hook, setiap muka yang berbicara, setiap tangan yang menyentuh sesuatu, dan payoff, tanyakan: terbaca dalam ukuran sekecil ini? Yang tidak terbaca diubah blocking atau kameranya sekarang, bukan sesudah semuanya lulus.

Lalu bereskan semua `TAHAN`. Tiap `PERHATIAN` diperbaiki, atau dijawab di `abaikan` dengan alasan dari gambarnya sendiri. Yang sejenis di tiga shot atau lebih berarti satu sebab yang harus diperbaiki, bukan dijawab. Buka `sambungan.png` dan `lembar.png`, lalu beberapa putaran "Menilai gambar" di `panduan/3-SUTRADARA.md`.
Kirim `lembar.png` dan `sambungan.png` episode ini, cacat yang sudah diperbaiki, dan tiga shot terlemah. **STOP.**

### 4. Animatic, lalu bukti
`alat/pratinjau.mjs` dulu: nilai tempo, bunyi, dan teksnya, perbaiki shotnya, dan jalankan lagi `periksa`. **Sesudah tidak ada lagi yang berubah**, baru `alat/matriks.mjs` sampai `LULUS` dan `alat/penilai.mjs`: gambar tanpa teks dinilai oleh orang atau sesi yang **belum membaca naskahnya**. Bila tidak ada, nilai sendiri dan tulis `"oleh": "pembuat sendiri"`; jangan mengaku orang lain. Keduanya diisi dari gambar, jadi mengerjakannya terlalu awal berarti mengerjakannya dua kali.
Buka beberapa gambar pratinjaunya. Kirim MP4-nya dan sebutkan detik yang perlu didengar pengguna. Tawarkan draf bila geraknya ingin dilihat halus.
Menurut OVERRIDE LOKAL, sesudah persetujuan cerita tidak ada STOP di sini dan `--cicil`/`--shot` final dikunci prosedural sebelum matriks, penilai, dan gerbang internal lulus; lanjutkan swarm sampai jadi.

Sesudah pengguna setuju: `alat/setuju.mjs --cerita <id> --kutipan "<kata pengguna persis>"`. Persetujuan berlaku untuk gambar yang ia lihat. Satu shot berubah, persetujuannya gugur dan harus diminta lagi.

### 5. Final
`alat/serah.mjs --cek-saja` lebih dulu, supaya syarat yang kurang ketahuan sebelum render. Ukur satu shot (`--shot s01`), sebutkan perkiraan waktunya, lalu `alat/film.mjs --cerita <id> --mutu final --menit 4`. Final tidak mau jalan tanpa persetujuan yang masih berlaku. Selesai render, jalankan `alat/serah.mjs`, buka lembarnya, dan kirim master beserta salinan WhatsApp. Jangan mengunggah ke mana pun tanpa perintah.

Revisi: ubah berkas ceritanya saja. Hanya shot yang berubah yang digambar ulang. Perubahan naskah kembali ke gerbang 2.

### Jalur cepat: dua kali berhenti

Hanya bila pengguna memintanya, misalnya "pakai jalur cepat". Berhenti di gerbang 2 (rencana) dan gerbang 4 (animatic); still sheet tetap dibuat dan dinilai sendiri, lalu dikirim **bersama** animatic. Tidak ada pemeriksaan, matriks, atau penilai yang dilewati.

Sasarannya 40 sampai 60 menit dari rencana disetujui sampai master, di luar waktu menunggu pengguna. Itu **sasaran, bukan alasan menurunkan mutu**. Yang boleh dipangkas hanya kerja ulang:

- Tidak boleh: menurunkan sampel, ukuran, atau CRF; menyederhanakan cerita; memakai ulang dunia atau tokoh; mengisi `abaikan` supaya cepat; melewatkan membuka gambar.
- Bila satu hal sudah tiga putaran belum beres, ganti pendekatannya: ubah blocking atau kameranya, jangan menggeser angka terus.
- Bila lewat sasaran, teruskan sampai bagus dan sebutkan sebabnya dari ringkasan waktu `alat/keadaan.mjs`. Jangan mengarang waktu.

### Produksi penuh tanpa berhenti

Hanya bila pengguna memintanya dengan jelas, misalnya "kerjakan sampai final, jangan berhenti". Catat dulu: `alat/setuju.mjs --cerita <id> --penuh --kutipan "<pesannya persis>"`. Sesudah itu semua `STOP` dilewati, tetapi **tidak satu pun pemeriksaan dilewati**: periksa, matriks, dan penilai tetap harus lulus. Bila naskahnya berubah, izinnya gugur. Pertanyaan sampingan dari pengguna dijawab singkat, lalu pekerjaan diteruskan dari `alat/keadaan.mjs`.

### Bila beberapa pekerja bekerja bersamaan

Hanya bila pengguna mengizinkannya. Satu koordinator, dan **tidak ada berkas yang ditulis dua pekerja**.

| Urutan | Siapa | Berkas |
|---|---|---|
| 1 | Koordinator saja | `naskah.txt`, `cerita.json` (genre dan arahan selesai di sini) |
| 2 | Boleh dibagi | Satu orang satu tokoh, satu orang satu tempat. Pecah menjadi `tokoh/<id>.js` dan `dunia/<id>.js` dengan nama yang sama persis seperti `id`-nya, lalu `tokoh.js` dan `dunia.js` hanya mengimpornya. Mengubah satu tokoh hanya menggugurkan shot yang memakainya |
| 3 | Koordinator mengunci | `tokoh.js` dan `dunia.js` tidak berubah lagi. Mengubahnya sesudah ini menggugurkan gambar semua orang |
| 4 | Boleh dibagi | Satu orang satu `adegan/<id>.js` beserta semua shot di adegan itu |
| 5 | Koordinator saja | `periksa` penuh, `matriks.json`, `penilai.json`, `setuju`, render |

Pekerja memeriksa bagiannya dengan `periksa --shot s03,s04`; hasilnya disimpan dan dipakai lagi oleh pemeriksaan penuh. Satu mesin menjalankan satu pekerjaan berat pada satu waktu: yang kedua ditolak, atau menunggu dengan `--antre`. Jangan mengulang perintah karena hasilnya lama; lihat dulu apakah yang pertama masih berjalan.

### Kerja yang tidak perlu

- Keadaan episode dibaca dari `alat/keadaan.mjs`. Jangan membuat laporan, daftar status, atau rencana dalam berkas `.md` baru. Bila perlu catatan, satu berkas per episode, ditimpa.
- Jangan menulis skrip kirim, unduh, gabung, atau rakit sendiri. Semuanya ada di `alat/`; yang kurang diperbaiki di sana, untuk semua episode, tanpa menyebut nama episode, jumlah gambar, atau durasi di dalam kodenya.
- Selama menyusun pakai `--susunan`; jangan menjalankan pemeriksaan penuh untuk setiap geseran.
- Jangan mengulang `periksa` tanpa mengubah apa pun, dan jangan mengubah dua hal besar sekaligus. Kumpulkan perbaikan dari satu putaran, lalu periksa sekali.
- Mengubah berkas di `alat/` yang hanya merakit atau mengirim tidak menggugurkan pemeriksaan. Mengubah `mesin/` menggugurkannya, jadi kemampuan baru diselesaikan sebelum gerbang 4.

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
- Melemahkan pemeriksa, mengisi `kode`, `cocok`, `penilai.json`, atau `abaikan` tanpa membuka gambarnya.
- Menulis atau mengubah `bukti.json` atau isi `bukti/` dengan tangan, atau mengarang kutipan persetujuan pengguna.
- Mengganti `genre` atau mengisi `menyimpang` hanya supaya pemeriksa diam.
- Mengaku sudah melihat, mendengar, atau merender yang tidak dijalankan.
- Menyerahkan video per babak. Satu cerita, satu video utuh.
- Memakai layanan berbayar, kuota GitHub, atau mengunggah tanpa izin.
- Menulis kunci API, token, atau kata sandi di berkas mana pun.

## Sebelum setiap kiriman, tanyakan

1. Kalau naskahnya diganti, apakah gambar ini masih cocok? Bila ya, belum dibangun dari cerita.
2. Tanpa suara, apakah ceritanya masih terbaca?
3. Apakah ada tempat, tokoh, atau urutan kamera yang mirip episode sebelumnya?
4. Tanpa judul dan narator, apakah genrenya terasa dari gambar, gerak, dan bunyinya?
5. Apa yang belum aku jalankan atau belum aku lihat? Katakan.

## OVERRIDE SUTRADARA — ZIP ADALAH LANTAI, BUKAN LANGIT-LANGIT

Paket ini lantai minimum mutu, bukan langit-langit directing. Berpikir sebagai sutradara aktif, bukan operator checklist ZIP. Selama produksi ada loop sutradara: still, animatic, dan draft dinilai dari rasa genre, hook, orientasi ruang, ritme, dan payoff. Bila alternatif blocking, kamera, cahaya, hening, atau reaksi terasa jauh lebih bagus, terapkan dan catat alasan visualnya. Penilai kedua menilai rasa, bukan hanya checklist. Shot alternatif untuk hook, payoff, dan transisi loop wajib dipertimbangkan sebelum freeze. Jangan mempertahankan shot hanya karena checker lulus; shot yang kaku, membingungkan, atau datar diperbaiki selama P0 dan waktu memungkinkan. Keputusan directing yang menyimpang dari ZIP didokumentasikan beserta hasil ukurnya (still sebelum/sesudah, skor penilai, atau temuan yang hilang). Contoh yang wajib tertangkap loop ini: monitor terlalu kecil, catatan terbaca terbalik, wajah menunduk di hook, orientasi dalam/luar pintu membingungkan.
