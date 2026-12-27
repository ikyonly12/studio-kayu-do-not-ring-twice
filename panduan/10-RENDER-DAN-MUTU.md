# Render, mutu, dan masalah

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


## Hasil

| | Ukuran | Gambar per detik | Video | Suara |
|---|---|---|---|---|
| Animatic (`pratinjau`) | 360 × 640 | 24, gambar ditahan | H.264 | AAC |
| Draf | 360 × 640 | 24 | H.264 CRF 20 | AAC 192k |
| Final | 720 × 1280 | 24 | H.264 CRF 16, yuv420p | AAC 192k, -14 LUFS, puncak -1 dB |
| WhatsApp | 720 × 1280 | 24 | H.264, di bawah 16 MB | AAC 128k |

**Selalu sama.** Setiap gambar dihitung dari nomor gambarnya, bukan dari jam atau pemutaran. Acak memakai benih. Dua mesin dengan versi paket yang sama menghasilkan gambar yang sama atau berbeda sangat tipis bila prosesornya berbeda.

**Hanya yang berubah.** Tiap shot punya sidik dari mesin, dunia, tokoh, adegan, dan jadwalnya. Mengubah satu shot hanya menggambar ulang shot itu. Mengubah `dunia.js` atau `tokoh.js` menggambar ulang semuanya, jadi bereskan keduanya sebelum final.

## Merender

    node alat/lihat.mjs --cerita <id> --shot s03 --di 0,1.2      # still
    node alat/pratinjau.mjs --cerita <id>                       # animatic
    node alat/film.mjs --cerita <id> --mutu draf --menit 4
    node alat/setuju.mjs --cerita <id> --kutipan "<kata pengguna>"
    # --cicil/--shot final DIKUNCI prosedural sebelum matriks+penilai+gerbang internal lulus (OVERRIDE LOKAL butir 7)
    node alat/film.mjs --cerita <id> --mutu final --shot s03    # mengukur waktu
    node alat/film.mjs --cerita <id> --mutu final --menit 4
    node alat/serah.mjs --cerita <id>

`--menit 4` berhenti sebelum terminal memutusnya. Ulangi perintah yang **sama** sampai tertulis `SELESAI`. Waktu tiap perintah dicatat; `keadaan` dan `serah` meringkasnya. Pada empat inti prosesor, satu menit final memakan sekitar 15 sampai 30 menit.

Final ditahan bila: ada ucapan tanpa rekaman; `periksa`, `matriks`, atau `penilai` belum lulus; ceritanya berubah sesudah salah satunya; atau pengguna belum menyetujui gambar versi ini. `--cek-gerbang` memeriksa semuanya tanpa menggambar.

**Pemeriksaan cepat.** Hasil tiap shot disimpan menurut sidiknya. Sesudah satu shot berubah, `periksa` hanya menghitung shot itu, lalu menilai seluruh film lagi; bila tidak ada yang berubah, jawabannya keluar dalam beberapa detik. `--ulang` menghitung semuanya. Satu mesin hanya menjalankan satu pekerjaan berat.

**Bukti** pemeriksaan, matriks, dan penilai ada di `cerita/<id>/bukti/` dan ikut ke git; isinya hanya ditulis alat.

**Persetujuan** disimpan `setuju` di `cerita/<id>/bukti.json` bersama sidik gambarnya. Ia hanya mau mencatat sesudah ada pratinjau atau draf dari versi yang sama. Mengubah satu shot menggugurkannya. Berkas ini ikut ke GitHub, dan alur di sana memeriksanya lebih dulu.

## GitHub Actions

Pilihan, untuk video panjang atau mesin lambat. Minta izin sebelum mengunggah naskah dan memakai kuota.

1. Repo **privat** menjaga naskah tetap rahasia, tetapi memakai menit dari kuota akun pengguna. Repo **publik** tidak memakai kuota menit, tetapi naskah, dunia, dan gambarnya bisa dilihat siapa saja. Biarkan pengguna yang memilih.
2. Unggah isi folder ini beserta `cerita/<id>/`. Rekaman `suara/*.wav` tidak ikut karena `.gitignore`; gerak mulutnya (`suara/*.json`) ikut.
3. **Tidak ada secret yang diperlukan.** Alurnya hanya membaca repo.
4. Folder ini harus menjadi akar repo; kalau tidak, GitHub tidak menemukan alurnya.
5. Jalankan satu perintah, dan ulangi yang **sama** sampai selesai:

```
node alat/github.mjs --cerita <id> --periksa
node alat/github.mjs --cerita <id> --izin "<kata pengguna>" --mesin 40 --menit 4
```

`--periksa` tidak mengirim apa pun. Ia memastikan gerbang terbuka, syarat serah terpenuhi, semua perubahan sudah di-commit dan terkirim, dan salinan bersih dari commit itu (tanpa `out/`, tanpa WAV) lolos gerbang yang sama seperti di GitHub. Perintah kedua mengirim **satu** run, menunggu, mengunduh, menggabungkan, merakit dengan suara di sini, lalu menjalankan `serah`. Nomor run disimpan di `out/<id>/github.json`, jadi mengulang perintah tidak mengirim dua kali. Alat ini tidak membuat commit dan tidak melakukan push.

Tiap mesin mengirim klip 4:4:4 bermutu tinggi, bukan ribuan PNG: sekitar seperenam ukurannya, dan sesudah dirakit bedanya dari PNG asli hampir tidak terukur. `gabung` menyebut klip yang hilang, rusak, atau berasal dari versi cerita yang berbeda. Bagian dibagi menurut berat tiap shot. Artefak disimpan 3 hari.

Bila satu bagian gagal: `gh run rerun <nomor run> --failed`, lalu ulangi perintah yang sama. Tanpa GitHub CLI: jalankan `render` dari tab Actions, unduh semua artefak `gambar-*` ke satu folder, lalu `gabung --dari <folder>`, `film --mutu final --rakit-saja`, dan `serah`.

## Gerbang mutu

Tiga tingkat, dan artinya tetap:

| | Artinya | Yang boleh kamu lakukan |
|---|---|---|
| `TAHAN` | Penonton pasti melihatnya | Diperbaiki. Hanya sebagian jenis yang bisa dijawab lewat `abaikan`; pesan galatnya menyebutkannya |
| `PERHATIAN` | Mungkin salah, mungkin disengaja | Diperbaiki, atau dijawab: `"abaikan": [{ "shot": "s03", "jenis": "muka-mepet", "alasan": "<minimal lima kata, dari gambarnya>" }]` |
| Mata | Tidak bisa diukur | Kamu membuka gambarnya |

`PERHATIAN` yang belum dijawab membuat `periksa` belum lulus. Jenis yang sama di tiga shot atau lebih berubah menjadi `TAHAN`. Yang dijawab muncul lagi di laporan `serah` untuk pengguna.

| Yang diperiksa | Otomatis | Matamu |
|---|---|---|
| Naskah dan gambar cocok | `matriks`, `periksa --naskah-saja` | `lembar.png` tanpa suara |
| Tiap shot membawa keterangan baru | `sebab` wajib dan tidak boleh disalin | Sebutkan satu hal baru per shot |
| Sebab-akibat tidak patah | `sambung` wajib | "tapi" atau "makanya", bukan "lalu" |
| Pembicara terlihat, mulut ikut suara | `periksa` | Buka satu gambar saat bibir rapat |
| Arah pandang dan badan | `periksa`, `sambungan.png` | Tatap ke lawan bicara, garis tidak diseberangi |
| Muka, tangan, benda terpotong | `periksa` untuk muka | Kaki dan tangan di `lembar.png` |
| Benda menutupi kamera | `periksa` memberi `PERHATIAN` | Setiap peringatan dibuka |
| Badan, tangan, dan benda tidak saling tembus | `periksa`: di atas 4 cm `TAHAN`, menyebut titiknya | Rambut, topi, dan hiasan |
| Kaki tidak meluncur, putaran wajar, tidak membeku | `periksa` | `lihat --strip` untuk shot tersulit |
| Muka terbaca di tempat gelap | `periksa`, `muka-gelap` | |
| Muka terpisah dari latarnya | `periksa`, `menyatu-latar`, untuk muka yang berbicara | Benda penting terhadap latarnya |
| Tangan sungguh menyentuh bendanya | `periksa`, `tangan-melayang`, bila tangannya diam dan celahnya terlihat | Benda yang benar yang disentuh |
| Orang di naskah ada di gambarnya | `periksa`, `orang-absen` | |
| Bunyi tidak tertutup hening | `periksa`, `bunyi-tertutup` | Telinga pengguna |
| Satu tokoh satu suara | `periksa`, `suara-campur`, dari `--asal` | Telinga pengguna |
| Sesuai genrenya | `periksa`: 16 ukuran, 12 aspek | Bandingkan dengan `arahan` |
| Dimengerti orang yang belum tahu ceritanya | `penilai` | Orang lain, bukan pembuatnya |
| Cahaya bersumber | terlalu gelap ditolak | "Cahayanya datang dari ___" |
| Teks terbaca | letak, daerah aman, kecepatan baca | `lembar.png` dari `serah` |
| Dialog lebih jelas | `serah`, selisih dB | Telinga pengguna |
| Gambar kosong, hitam, beku, rusak | `periksa`, `film`, `serah` | |
| Panjang, ukuran, codec, besar berkas | `serah` | |
| Berasal dari episode baru | contoh panduan dan dunia salinan ditolak | Tidak mirip `acuan/` atau episode lama |

### Penilai yang belum tahu ceritanya

`node alat/penilai.mjs --cerita <id>` membuat lembar gambar tanpa teks dan tanpa naskah, beserta `pertanyaan.txt`. Berikan keduanya kepada orang lain atau sesi terpisah yang **tidak** membaca naskahnya. Jawabannya disimpan di `cerita/<id>/penilai.json`: siapa yang menilai, kode di gambar, cerita yang ia tangkap, genre yang ia rasakan, dan nilai 1 sampai 5 dengan bukti dari gambar. Ditolak bila ada nilai 2 ke bawah atau genre yang ia rasakan bukan genre ceritanya. Penilaian diri sendiri diterima, tetapi ditulis apa adanya dan disebutkan kepada pengguna.

### Matriks naskah dan gambar

`node alat/matriks.mjs --cerita <id>` dijalankan berulang; tiap kali ia menyebut langkah berikutnya.

1. Membuat `cerita/<id>/matriks.json`: satu baris untuk tiap narasi, dialog, dan kejadian di naskah.
2. Kamu mengisi `aksi`, `benda`, `reaksi` sebelum menggambar. Ganti `shot` dan `detik` ke saat yang paling membuktikan.
3. Sesudah adegannya ada, ia menggambar buktinya di `out/<id>/matriks/lembar-1.png` dan seterusnya, dengan angka di pojok tiap gambar.
4. Kamu membuka lembarnya dan mengisi `kode` (angka itu), `tampak` (yang benar-benar terlihat), dan `cocok`.
5. `LULUS` hanya bila semuanya `cocok: true`. Shot yang berubah harus dilihat lagi.

`cocok: true` berarti orang yang belum membaca naskah bisa menangkap barisnya dari gambar itu.

## Masalah yang sering muncul

| Pesan atau gejala | Yang dilakukan |
|---|---|
| Tidak tahu sampai mana | `node alat/keadaan.mjs --cerita <id>` |
| "menembus ..." dengan titik `[x, y, z]` | Lihat titik itu dengan `lihat --shot`. Pindahkan orang atau bendanya; kurangi `maju`, `condong`, atau ubah `tinggi` dudukan |
| "meluncur" | `akar` atau `mentah` menggeser badan tanpa langkah. Pakai `jalan`, `putar`, atau `rangkai` |
| "genre ..." di luar rentang | Perbaiki videonya, atau `arahan.menyimpang` dengan kutipan naskah |
| Persetujuan gugur | Ada gambar yang berubah. Buat pratinjau baru, tunjukkan, minta lagi |
| `npm install` gagal pada `gl` | Pakai Node 22 atau 24. Unduhannya dari github.com; bila jaringan menutupnya, minta pengguna membukanya |
| Gambar 5 detik lebih | Pasang `xvfb` dan `libgl1-mesa-dri` |
| Python tidak ditemukan | Buat `.venv` menurut README; semua alat menemukannya sendiri |
| "masih berjalan sejak ..." | Pekerjaan berat lain belum selesai. Tunggu, atau tambahkan `--antre`. Jangan membuka terminal kedua |
| Situs suara tertutup | Minta izin membuka huggingface.co, cas-server.xethub.hf.co, us.aws.cdn.hf.co; atau pakai rekaman |
| "berpindah sendiri" | Letaknya ditulis ulang. Pindahkan ke `adegan/`, sambung dengan `rangkai` |
| "tidak sampai" pada tangan | Orang terlalu jauh dari bendanya |
| Final minta diperiksa lagi | Cerita berubah sesudah `periksa`. Jalankan lagi `periksa`, lalu `matriks` |
| Render terputus | Ulangi perintah yang sama; yang sudah jadi tidak diulang |
| Ruang penuh | `node alat/bersih.mjs --cerita <id>` memperlihatkan, `--hapus` menghapus. Gambar final tidak disentuh |
| Muse tidak bisa membuka gambar | Berhenti dan katakan. Tanpa mata, mutunya tidak bisa dijaga |

## OVERRIDE SUTRADARA — ZIP ADALAH LANTAI, BUKAN LANGIT-LANGIT

Mutu bukan hanya checker lulus. Loop sutradara aktif menilai still/animatic/draft dari rasa genre, hook, orientasi ruang, ritme, dan payoff; alternatif blocking/kamera/cahaya/hening/reaksi yang lebih bagus diterapkan dengan alasan visual tercatat. Penilai kedua menilai rasa. Shot alternatif hook/payoff/transisi loop dipertimbangkan sebelum freeze. Shot kaku/bingung/datar diperbaiki walau checker lulus, selama P0 dan waktu memungkinkan. Penyimpangan dari ZIP didokumentasikan beserta hasil ukurnya.
