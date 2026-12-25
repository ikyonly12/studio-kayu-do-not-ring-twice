# Render, mutu, dan masalah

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
    node alat/film.mjs --cerita <id> --mutu final --shot s03    # mengukur waktu
    node alat/film.mjs --cerita <id> --mutu final --menit 4
    node alat/serah.mjs --cerita <id>

`--menit 4` berhenti sebelum terminal memutusnya. Ulangi perintah yang **sama** sampai tertulis `SELESAI`. Waktu tiap perintah dicatat; `keadaan` dan `serah` meringkasnya. Pada empat inti prosesor, satu menit final memakan sekitar 15 sampai 30 menit.

Final ditahan bila: ada ucapan tanpa rekaman; `periksa`, `matriks`, atau `penilai` belum lulus; ceritanya berubah sesudah salah satunya; atau pengguna belum menyetujui gambar versi ini. `--cek-gerbang` memeriksa semuanya tanpa menggambar.

**Persetujuan** disimpan `setuju` di `cerita/<id>/bukti.json` bersama sidik gambarnya. Ia hanya mau mencatat sesudah ada pratinjau atau draf dari versi yang sama. Mengubah satu shot menggugurkannya. Berkas ini ikut ke GitHub, dan alur di sana memeriksanya lebih dulu.

## GitHub Actions

Pilihan, untuk video panjang atau mesin lambat. Minta izin sebelum mengunggah naskah dan memakai kuota.

1. Repo **privat** menjaga naskah tetap rahasia, tetapi memakai menit dari kuota akun pengguna. Repo **publik** tidak memakai kuota menit, tetapi naskah, dunia, dan gambarnya bisa dilihat siapa saja. Biarkan pengguna yang memilih.
2. Unggah isi folder ini beserta `cerita/<id>/`. Rekaman `suara/*.wav` tidak ikut karena `.gitignore`; gerak mulutnya (`suara/*.json`) ikut.
3. **Tidak ada secret yang diperlukan.** Alurnya hanya membaca repo.
4. Tab Actions, `render`, Run workflow: isi `cerita` dan jumlah mesin. Beberapa mesin menggambar bagian yang berbeda.
5. Semua bagian harus hijau. Bagian yang merah dijalankan ulang dengan "Re-run failed jobs".
6. Unduh semua artefak `gambar-*` (disimpan 3 hari) ke satu folder. Dengan GitHub CLI: `gh run download <nomor run> --dir unduhan --pattern "gambar-*"`.
7. Gabungkan dan periksa, lalu rakit dengan suara di mesin yang punya rekamannya:

```
node alat/gabung.mjs --cerita <id> --dari unduhan
node alat/film.mjs --cerita <id> --mutu final --rakit-saja
node alat/serah.mjs --cerita <id>
```

`gabung` menyebut gambar yang hilang, rusak (dicocokkan dengan hash dari mesin pembuatnya), atau berasal dari versi cerita yang berbeda. Alurnya memperingatkan bila reponya publik. Jalankan alur ini pada commit yang sama dengan berkas ceritamu.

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
| Python tidak ditemukan | `pip install -r requirements.txt` di Python yang sama, atau isi variabel `PYTHON` |
| Situs suara tertutup | Minta izin membuka huggingface.co, cas-server.xethub.hf.co, us.aws.cdn.hf.co; atau pakai rekaman |
| "berpindah sendiri" | Letaknya ditulis ulang. Pindahkan ke `adegan/`, sambung dengan `rangkai` |
| "tidak sampai" pada tangan | Orang terlalu jauh dari bendanya |
| Final minta diperiksa lagi | Cerita berubah sesudah `periksa`. Jalankan lagi `periksa`, lalu `matriks` |
| Render terputus | Ulangi perintah yang sama; yang sudah jadi tidak diulang |
| Ruang penuh | `node alat/bersih.mjs --cerita <id>` memperlihatkan, `--hapus` menghapus. Gambar final tidak disentuh |
| Muse tidak bisa membuka gambar | Berhenti dan katakan. Tanpa mata, mutunya tidak bisa dijaga |
