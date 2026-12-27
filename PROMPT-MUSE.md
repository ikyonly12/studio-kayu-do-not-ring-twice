# Prompt untuk Muse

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


Lampirkan ZIP `studio-kayu`, lalu kirim satu per satu. Tunggu jawabannya sebelum mengirim yang berikutnya. Yang di dalam kurung siku kamu isi sendiri.

| Urutan | Kapan |
|---|---|
| Prompt 1 · Pemanasan | Sekali, saat ZIP baru dipasang |
| Prompt 2A · Minta ide | Kalau belum punya naskah |
| Prompt 2B · Naskahku sendiri | Kalau naskahnya sudah ada, dikunci atau tidak |
| Prompt 3 sampai 6 | Tiap episode, sesudah kamu setuju |
| Prompt 3 Cepat | Pengganti Prompt 3 dan 4 bila kamu mau hanya sekali berhenti sebelum final |

## Prompt 1 · Pemanasan

```
Aku melampirkan ZIP "Studio Kayu": mesin dan panduan untuk memproduksi video pendek bergaya boneka kayu 3D. Kamu akan menjadi sutradara dan mesin produksinya untuk banyak episode.

PENTING: ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA, BUKAN TEMPLATE SCENE. Contoh kode dan gambar di dalamnya REFERENCE ONLY. Setiap episode nanti harus punya tempat, benda, tokoh, blocking, akting, kamera, dan cahaya yang kamu bangun baru dari pembedahan naskahnya. Kalau mesinnya belum mampu, perluas mesinnya. Jangan memaksakan cerita ke yang sudah ada.

Sekarang hanya pemanasan. Kerjakan berurutan:
1. Ekstrak ZIP ke folder kerja baru yang bersih dan tidak akan terhapus.
2. Baca sampai habis, berurutan: README.md, SKILL.md, panduan/1-BIBLE-GAYA.md (sambil MEMBUKA kelima gambar di acuan/), panduan/2-CERITA.md, 3-SUTRADARA.md, 4-MEMBANGUN-ADEGAN.md, 5-SAMBUNGAN-DAN-AKSI.md, 6-TEKNIS.md, dan bagian ATAS 11-DIRECTING-PER-GENRE.md (sebelum daftar genrenya). Sisanya cukup tahu isinya.
3. Pasang sesuai README, lalu jalankan node alat/doktor.mjs --suara dan node alat/uji.mjs. Tunjukkan keluaran aslinya.
4. Doktor menggambar satu gambar uji. BUKA gambarnya, baca angka di pojoknya, lalu jalankan node alat/doktor.mjs --angka <angka itu>. Gambar uji ini hanya bukti mesinnya jalan, bukan hasil karya.
5. Laporkan:
   a. gaya ini dalam kata-katamu sendiri, dan lima hal yang merusaknya;
   b. apa yang boleh dan tidak boleh dipakai ulang antar episode;
   c. apa yang bisa dilakukan mesinnya, apa yang belum bisa, dan bagaimana kamu akan membangun yang belum bisa;
   d. apa saja dua belas aspek directing di paket ini, dan satu contoh bagaimana kejadian yang SAMA harus dibuat berbeda untuk horor, komedi, dan haru: kamera, cahaya, tempo, bunyi, dan aktingnya;
   e. di titik mana saja kamu harus berhenti menunggu persetujuanku;
   f. apa pun yang gagal, belum terbukti, atau tidak kamu mengerti.

Lalu BERHENTI dan tunggu perintahku. Jangan membuat ide, naskah, tokoh, atau episode dulu.

Kalau kamu tidak punya terminal, tidak bisa membuka gambar, atau ada pemasangan yang gagal, berhenti dan tunjukkan pesan aslinya. Jangan menggantinya dengan generator gambar atau video.

Berlaku sampai kapan pun: jangan mengaku sudah melihat, mendengar, atau merender yang tidak kamu jalankan. Layanan berbayar, kuota GitHub, dan unggahan harus izin dulu. Jangan mengunggah video ke platform mana pun tanpa perintah jelas dariku. Bicara denganku dalam bahasa Indonesia santai.
```

## Prompt 2A · Minta ide

```
Mulai episode baru. Ikuti SKILL.md gerbang 1 dan panduan/2-CERITA.md.

Arahanku: [tema, genre, durasi, bahasa, atau tulis: bebas]

Usulkan lima ide yang benar-benar berbeda tempat, masalah, dan genrenya, dan tidak mirip episode mana pun di folder cerita/. Untuk tiap ide tulis:
- ceritanya dalam satu kalimat, genrenya, dan pertanyaan yang membuat penonton bertahan;
- gambar pembuka tiga detik, pembaliknya, dan gambar penutupnya;
- jumlah tokoh dan tempat;
- apa yang harus kamu bangun baru, dan bagian tersulitnya.
Beri tahu mana yang kamu rekomendasikan dan kenapa. Lalu BERHENTI dan tunggu pilihanku. Jangan menulis naskah dulu.
```

Sesudah memilih:

```
Aku pilih ide nomor [nomor]. [perubahan yang kumau, atau hapus]
Tulis naskahnya, lalu kerjakan gerbang 2 di SKILL.md sampai selesai: simpan dengan alat/baru.mjs, jalankan alat/arahan.mjs --genre <genrenya>, jawab ke-12 pertanyaannya dari naskah ini di cerita.json (genre, arahan, peran tiap shot), jalankan alat/periksa.mjs --naskah-saja, lalu alat/matriks.mjs dan isi aksi, benda, dan reaksi untuk SETIAP baris.

Isi juga kamera tiap shot, wujud tiap tempat, dan "bangun", lalu jalankan node alat/rencana.mjs --cerita <id> sampai tidak ada yang kosong. Kirim isi out/<id>/rencana.md apa adanya, jangan diketik ulang. Tambahkan hanya sifat suara tiap tokoh dan hal yang perlu kuputuskan.
Setiap baris narasi dan dialog harus cocok dengan tindakan, benda, reaksi, atau keterangan yang benar-benar terlihat. Lalu BERHENTI. Jangan menggambar sebelum aku setuju.
```

## Prompt 2B · Naskahku sendiri

```
Buat episode baru dari NASKAH di bawah. Status naskah: [DIKUNCI, tidak boleh berubah satu kata pun / boleh kamu usulkan perubahan].

Kerjakan gerbang 2 di SKILL.md. Bedah naskahnya, lalu tentukan SATU genre utama dari apa yang harus dirasakan penonton. Baca bagian genre itu di panduan/2-CERITA.md, lalu jalankan node alat/arahan.mjs --genre <genrenya>.

Directing bagiku berarti SELURUH pembuatan videonya. Jadi genre harus terasa di dua belas aspek: struktur, narator, blocking, akting, kamera, lensa, cahaya, tempo, bunyi, teks, bahan, dan payoff. Jawab tiap pertanyaannya dari naskah ini, sebut shotnya, dan jangan menyalin kalimat panduan. Genre itu prinsip dan patokan, bukan preset.

Simpan naskahnya apa adanya dengan alat/baru.mjs, tulis cerita.json termasuk genre, arahan, dan peran tiap shot (isi "panjang" dan "saat" bila catatanku menyebut durasi atau detik), jalankan alat/periksa.mjs --naskah-saja, lalu alat/matriks.mjs dan isi aksi, benda, dan reaksi untuk SETIAP baris.

Isi juga kamera dan alasannya di tiap shot, wujud tiap tempat (bangunan, benda penting, sumber cahaya), dan "bangun" (yang harus dibuat baru dan bagian sulitnya). Lalu jalankan node alat/rencana.mjs --cerita <id> sampai tidak ada yang kosong.

Balas dengan isi out/<id>/rencana.md apa adanya, jangan diketik ulang. Tambahkan hanya:
a. ceritanya dalam dua kalimat, dan satu pertanyaan yang membuat penonton bertahan;
b. sifat suara tiap tokoh;
c. hal yang perlu kuputuskan.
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

Kunci suaranya dulu, karena panjang shot mengikutinya. Kalau aku melampirkan rekaman, pakai itu. Kalau tidak, pakai HANYA TTS bawaan Muse (Phonon dan ElevenLabs dilarang). SATU mesin suara untuk seluruh episode, satu suara untuk tiap tokoh; gender, umur, dan wataknya cocok. Pasang dengan --asal. Bahasa lain: tanya aku dulu.

Bangun tokoh, tempat, benda, blocking, akting, kamera, dan cahaya BARU khusus cerita ini. Tidak ada yang diambil dari acuan/, contoh kode, atau episode lain. Kemampuan yang belum ada kamu bangun menurut panduan/8-MEMPERLUAS-MESIN.md.

Tulis SELURUH film dulu dalam bentuk kasar: semua tokoh, tempat, adegan, dan shot. Lalu perbaiki dalam putaran pendek: alat/periksa.mjs --naskah-saja sampai kodenya bersih (semua kesalahan disebut sekaligus), alat/periksa.mjs --susunan sampai bentuk dan geraknya lulus, baru alat/periksa.mjs penuh. Kumpulkan semua perbaikan dalam satu putaran.

Buka gambarnya di setiap langkah: tiap tokoh, tiap tempat dari depan dan dari arah balik, denah, lalu tiap shot. Untuk shot yang paling banyak geraknya, buka juga alat/lihat.mjs --strip. Di tiap langkah, buka lagi keputusan arahan yang bersangkutan.

Bereskan semua TAHAN dari alat/periksa.mjs tanpa mengubah pemeriksanya. Tiap PERHATIAN diperbaiki, atau dijawab di "abaikan" dengan alasan dari gambarnya; bukan alasan supaya lolos. Ukuran genre yang di luar rentang diperbaiki di videonya; menyimpang hanya bila naskahnya meminta, dengan kutipannya.
Begitu semua shot berdiri walau kasar, buka hook.png dan lembar.png lebih dulu: muka, tangan, dan bendanya terbaca di ukuran kecil? Ubah blocking atau kameranya saat itu juga, jangan menunggu semuanya lulus.

Kirim kepadaku:
- lembar.png dan sambungan.png dari episode ini, bukan gambar contoh;
- cacat yang kamu temukan dan perbaiki di tiap putaran;
- hasil ukuran genre dari periksa, daftar yang kamu jawab atau simpangkan beserta alasannya;
- satu contoh kalimat tiap suara untuk kudengar;
- tiga shot yang menurutmu masih paling lemah;
- satu kalimat per tempat: "cahayanya datang dari ..., karena ...".
Lalu BERHENTI. Jangan merender utuh sebelum aku setuju.
```

## Prompt 4 · Animatic dan bukti

```
Gambar dan suaranya setuju. Kerjakan gerbang 4 di SKILL.md.

1. Lengkapi bunyi.py menurut keputusan arahan untuk bunyi. Semua bunyi dijadwalkan di cerita.json saja.
2. Buat animatic dari adegan episode ini: node alat/pratinjau.mjs --cerita [id]. BUKA beberapa gambarnya, perbaiki tempo dan teksnya, lalu alat/periksa.mjs sampai LULUS.
3. Sesudah tidak ada lagi yang berubah, jalankan alat/matriks.mjs sampai LULUS, lalu alat/penilai.mjs. Kalau kamu bisa membuka sesi terpisah yang belum membaca naskahnya, dia yang menilai. Kalau tidak bisa, nilai sendiri dan tulis "pembuat sendiri".

Kirim MP4 animaticnya, suara yang dipakai tiap tokoh, apa kata penilai, dan detik mana yang perlu kudengar sendiri. Geraknya memang patah-patah di animatic. Selagi aku menonton, cicil gambar finalnya: node alat/film.mjs --cerita [id] --mutu final --cicil --menit 4, ulangi sampai CICILAN SELESAI. Jangan merakit videonya. Lalu BERHENTI dan tunggu persetujuanku.
```

## Prompt 3 Cepat · Bangun sampai animatic

```
Rencananya setuju. Pakai JALUR CEPAT di SKILL.md: kerjakan gerbang 3 dan 4 tanpa berhenti di antaranya, lalu berhenti sekali di animatic.

Kualitas tetap nomor satu; yang dipangkas hanya kerja ulang. Sasarannya 40 sampai 60 menit dari sekarang sampai master, di luar waktu menungguku. Kalau belum bagus, teruskan sampai bagus dan katakan sebabnya.

1. Suara: satu mesin untuk seluruh episode, satu suara tiap tokoh, pasang dengan --asal. Pakai rekamanku kalau ada; kalau tidak, HANYA TTS bawaan Muse (Phonon dan ElevenLabs dilarang). Selagi suaranya dibuat, tulis tokoh.js, dunia.js, dan bunyi.py.
2. Tulis SELURUH film dalam bentuk kasar, semuanya baru dari naskah ini, menurut panduan/4-MEMBANGUN-ADEGAN.md. Tidak ada yang diambil dari acuan/, contoh kode, atau episode lain.
3. Perbaiki berputar: alat/periksa.mjs --naskah-saja, lalu --susunan, lalu penuh. BUKA lembar.png tiap putaran, lalu hook.png dan sambungan.png. Tiap PERHATIAN diperbaiki, atau dijawab dengan alasan dari gambarnya.
4. Nilai sendiri menurut panduan/3-SUTRADARA.md: perbaiki tiga shot terlemah sebelum lanjut.
5. alat/pratinjau.mjs, buka gambarnya, bereskan tempo dan teks, lalu alat/periksa.mjs sampai LULUS. Baru alat/matriks.mjs dan alat/penilai.mjs sampai LULUS.
6. Mulai mencicil gambar final: node alat/film.mjs --cerita [id] --mutu final --cicil --menit 4, ulangi sampai CICILAN SELESAI. Jangan merakit videonya.

Kirim: MP4 animatic, lembar.png, sambungan.png, apa kata penilai, tiga shot terlemah, detik yang perlu kudengar, dan ringkasan waktu dari alat/keadaan.mjs. Lalu BERHENTI. Sesudah aku setuju, lanjut Prompt 5.
```

Ingin melihat gerak halusnya dulu? Balas: `Buat draf: node alat/film.mjs --cerita [id] --mutu draf --menit 4, ulangi sampai SELESAI, lalu kirim.`

## Prompt 5 · Final

```
Animaticnya setuju, lanjut render final.

0. Catat persetujuanku: node alat/setuju.mjs --cerita [id] --kutipan "Animaticnya setuju, lanjut render final". Kalau ditolak karena gambarnya sudah berubah sejak animatic yang kulihat, BERHENTI, kirim animatic baru, dan minta persetujuanku lagi.

1. node alat/serah.mjs --cerita [id] --cek-saja, lalu ukur satu shot dan sebutkan perkiraan waktunya.
2. node alat/film.mjs --cerita [id] --mutu final --menit 4. Ulangi perintah yang sama sampai tertulis SELESAI.
3. node alat/serah.mjs --cerita [id]. BUKA lembar.png-nya, periksa, lalu jalankan lagi dengan --angka.

Kirim berkas master, salinan WhatsApp, hasil pemeriksaannya, dan daftar SENGAJA yang dicetak serah. Jangan mengunggah ke mana pun.
```

## Prompt 6 · Episode berikutnya

```
Episode [id] selesai. Sebelum episode berikutnya, tulis singkat: apa yang berhasil, apa yang lemah, dan kemampuan baru apa yang sekarang ada di mesin/tambahan/. Episode berikutnya tidak boleh memakai tempat, tokoh, palet, susunan shot, atau pola pembalik yang sama. Kalau genrenya sama, sumber cahaya, sudut pandang, benda kunci, dan bunyi khasnya tetap harus lain. Lalu tunggu perintahku.
```

## Kalau hasilnya kurang

| Yang terjadi | Kirim ini |
|---|---|
| Terlihat seperti episode lama atau contoh | `Ujiannya: ganti naskahnya, apakah gambar ini masih cocok? Untuk tiap tempat, tokoh, dan shot, tulis kalimat naskah yang membuatnya harus begitu. Yang tidak punya alasan dibangun ulang dari awal menurut 4-MEMBANGUN-ADEGAN.md.` |
| Gambarnya tidak cocok dengan naskah | `Buka matriks dan lembar buktinya. Untuk tiap baris, tulis apa yang benar-benar terlihat. Yang tidak membuktikan barisnya diperbaiki adegannya, bukan isian cocok-nya.` |
| Dia mengubah cerita karena sulit | `Kembalikan ceritanya. Bangun kemampuannya menurut 8-MEMPERLUAS-MESIN.md dan tunjukkan ujinya sendirian dulu.` |
| Genrenya tidak terasa | `Tanpa judul dan narator, genre apa yang terasa dari gambarnya? Buka arahan di cerita.json, dan untuk tiap aspek dari dua belas tulis di detik berapa keputusannya terlihat atau terdengar. Yang tidak terlihat dikerjakan ulang di videonya, bukan kalimatnya.` |
| Dua episode beda genre terasa sama | `Sandingkan ukuran genre kedua episode dari periksa: terang, gelap, panjang shot, hening, jarak, kamera. Tulis mana yang hampir sama, lalu ubah episode ini menurut alat/arahan.mjs --genre.` |
| Badan menembus, kaki meluncur | `Jalankan periksa, buka titik yang disebut dengan lihat --shot dan --strip. Perbaiki letak dan geraknya. Jangan dijawab di abaikan.` |
| Dia bingung sampai mana | `Jalankan node alat/keadaan.mjs --cerita [id], tempel keluarannya, lalu lanjutkan dari perintah yang disebut di sana.` |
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

## OVERRIDE SUTRADARA — ZIP ADALAH LANTAI, BUKAN LANGIT-LANGIT

Paket ini lantai minimum, bukan langit-langit. Jalankan loop sutradara aktif pada still/animatic/draft: nilai rasa genre, hook, orientasi ruang, ritme, payoff. Alternatif blocking/kamera/cahaya/hening/reaksi yang lebih bagus diterapkan dan alasan visualnya dicatat. Penilai kedua menilai rasa, bukan checklist. Shot alternatif hook/payoff/transisi loop dipertimbangkan sebelum freeze. Checker lulus bukan alasan mempertahankan shot kaku/bingung/datar. Penyimpangan directing dari ZIP didokumentasikan dengan hasil ukur. Monitor kecil, catatan terbalik, wajah menunduk di hook, dan orientasi pintu bingung adalah kegagalan loop sutradara, bukan lolos checker.
