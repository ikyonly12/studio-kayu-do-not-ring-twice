# Peta paket

> ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA. BUKAN TEMPLATE SCENE.

Tiap berkas dijelaskan di sini. Arti kolom **Status**:

| Status | Artinya |
|---|---|
| Pakai | Dipakai ulang di semua episode; tidak perlu dan tidak sebaiknya diubah |
| Perluas | Dipakai ulang; boleh ditambah menurut `panduan/8-MEMPERLUAS-MESIN.md` |
| Kunci | Tidak boleh diubah Muse |
| Referensi | Hanya untuk dilihat atau dibaca |
| Isi | Memang tempat Muse menulis |

## Mencari fungsi yang kamu minta

Nama foldernya mengikuti mesin yang sudah jalan (bahasa Indonesia, dan kodenya saling mengimpor dengan nama itu), jadi berbeda dari contoh struktur yang umum. Fungsinya lengkap:

| Fungsi | Di sini | Alasan |
|---|---|---|
| `style/bible`, `lighting-and-color` | `panduan/1-BIBLE-GAYA.md`, rincian isian di `panduan/7-RINCIAN.md` | Identitas dibaca sekali; rincian dibuka per bagian |
| `style/storytelling` | `panduan/2-CERITA.md` | |
| `style/camera-and-editing` | `panduan/3-SUTRADARA.md`, `panduan/5-SAMBUNGAN-DAN-AKSI.md` | Kamera dan sambungan tidak bisa dipisah dari letak orang |
| `style/world-building`, `characters-and-acting` | `panduan/4-MEMBANGUN-ADEGAN.md` | Digabung supaya dikerjakan berurutan |
| `style/audio-and-voice`, `subtitles` | `panduan/9-SUARA-DAN-TEKS.md` | |
| Directing per genre | `panduan/11-DIRECTING-PER-GENRE.md`, data di `alat/_genre.mjs` | Prinsip dan rentang, bukan preset |
| `style/quality-gates` | `panduan/10-RENDER-DAN-MUTU.md`, dijalankan oleh `alat/periksa.mjs`, `alat/matriks.mjs`, `alat/serah.mjs` | |
| `engine/`, `primitives/` | `mesin/` | Bahan, rig, lampu, dan partikel saling memakai; dipisah menurut subfolder |
| `tools/doctor`, `preview`, `stills`, `animatic`, `render`, `qc` | `alat/doktor.mjs`, `alat/lihat.mjs`, `alat/periksa.mjs`, `alat/pratinjau.mjs`, `alat/film.mjs`, `alat/serah.mjs` | |
| `examples/` | `acuan/`, dan satu contoh kode kecil di `panduan/4-MEMBANGUN-ADEGAN.md` | Sengaja tanpa episode contoh, supaya tidak ada yang bisa disalin |
| `tests/` | `alat/uji.mjs`, `mesin/suara/uji_suara.py` | |
| `VERSION` | `VERSI.txt` | |

## Pembuka

Jenis: panduan.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `README.md` | Gambaran, pemasangan, dan daftar perintah | Pertama | — | Referensi |
| `SKILL.md` | Alur kerja, gerbang persetujuan, larangan | Kedua, dan tiap mulai episode | — | Kunci |
| `PROMPT-MUSE.md` | Prompt yang dikirim pengguna | Dipakai pengguna | — | Referensi |
| `MANIFEST.md` | Berkas ini | Saat mencari sesuatu | — | Referensi |
| `LICENSES.md` | Lisensi semua bagian dan yang tidak boleh komersial | Sebelum menambah aset | — | Referensi |
| `CHANGELOG.md` | Perubahan dan cara memindahkan cerita lama | Saat memperbarui ZIP | — | Referensi |
| `VERSI.txt` | Nomor versi | — | — | Kunci |
| `package.json` | Paket Node dan versinya | Saat `npm install` | → `node_modules/` | Kunci |
| `package-lock.json` | Mengunci versi supaya gambarnya tetap sama | Saat `npm install` | — | Kunci |
| `requirements.txt` | Paket Python | Saat `pip install` | — | Kunci |
| `.gitignore` | Menahan rekaman suara, hasil, dan cache keluar dari Git | Bila memakai GitHub | — | Pakai |

## Panduan

Jenis: panduan. Dibaca berurutan; 7 sampai 10 dan bagian per genre di 11 dibuka saat dibutuhkan.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `panduan/1-BIBLE-GAYA.md` | Identitas gambar yang terukur | Pemanasan; saat menilai gambar | — | Referensi |
| `panduan/2-CERITA.md` | Bercerita khusus boneka kayu, 14 genre, uji naskah | Gerbang 1 dan 2 | — | Referensi |
| `panduan/3-SUTRADARA.md` | Cara memutuskan shot, akting, dan menilai gambar | Gerbang 2 dan 3 | — | Referensi |
| `panduan/4-MEMBANGUN-ADEGAN.md` | Langkah membuat adegan yang belum pernah ada. Terpenting | Gerbang 3 | — | Referensi |
| `panduan/5-SAMBUNGAN-DAN-AKSI.md` | Satu adegan satu waktu, potongan, gerak aksi | Gerbang 2 dan 3 | — | Referensi |
| `panduan/6-TEKNIS.md` | Bentuk semua berkas cerita dan semua isiannya | Saat menulis berkas | — | Referensi |
| `panduan/7-RINCIAN.md` | Isian lanjutan bahan, busana, muka, lampu, akting, ruang | Per bagian | — | Referensi |
| `panduan/8-MEMPERLUAS-MESIN.md` | Membangun kemampuan baru tanpa merusak mutu | Saat mesin belum mampu | — | Referensi |
| `panduan/9-SUARA-DAN-TEKS.md` | Memilih suara, urutan keras, teks layar | Gerbang 3 | — | Referensi |
| `panduan/10-RENDER-DAN-MUTU.md` | Render, GitHub Actions, gerbang mutu, masalah umum | Gerbang 3 sampai 5 | — | Referensi |
| `panduan/11-DIRECTING-PER-GENRE.md` | Dua belas aspek penyutradaraan untuk 14 genre: prinsip, pertanyaan, janji, patokan terukur | Bagian atas saat pemanasan; satu genre di gerbang 2 | ditulis dari `alat/_genre.mjs` | Referensi |

## Acuan

Jenis: contoh. `REFERENCE ONLY`: tidak boleh ditiru, dikirim, atau dipasang di video.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `acuan/REFERENCE-ONLY.md` | Aturan pemakaian folder ini | Pemanasan | — | Referensi |
| `acuan/1-cahaya.jpg` | Cahaya depan dan samping | Saat menilai cahaya | — | Referensi |
| `acuan/2-pose.jpg` | Akting muka saja dan seluruh badan | Saat menilai pose | — | Referensi |
| `acuan/3-latar.jpg` | Latar polos dan latar berincian | Saat membangun tempat | — | Referensi |
| `acuan/4-bahan.jpg` | Enam permukaan dari dekat | Saat memilih bahan | — | Referensi |
| `acuan/5-waktu.jpg` | Enam waktu dan cuaca | Saat menentukan cahaya | — | Referensi |

## Perintah

Jenis: alat dan pengujian. Dijalankan dari folder utama. Perlu Node; sebagian memanggil Python dan FFmpeg.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `alat/doktor.mjs` | Memeriksa lingkungan dan menggambar satu gambar uji | Pemanasan | → `out/doktor/uji.png` | Kunci |
| `alat/uji.mjs` | Uji otomatis mesin dan pemeriksa | Pemanasan; sesudah mengubah mesin | → lulus atau gagal | Kunci |
| `alat/baru.mjs` | Memulai episode dari naskah | Gerbang 2 | naskah → `cerita/<id>/` | Kunci |
| `alat/periksa.mjs` | Pemeriksa naskah, gerak, sambungan, teks, gambar | Gerbang 2 sampai 4 | cerita → `lembar.png`, `sambungan.png`, laporan | Kunci |
| `alat/matriks.mjs` | Membuktikan tiap baris naskah punya gambar | Gerbang 2 sampai 4 | cerita → `matriks.json`, lembar bukti | Kunci |
| `alat/arahan.mjs` | Prinsip, pertanyaan, dan patokan satu genre; atau arahan sebuah cerita | Gerbang 2; saat genrenya tidak terasa | nama genre → teks | Kunci |
| `alat/keadaan.mjs` | Tahap yang sudah terbukti dan perintah berikutnya | Awal sesi; sesudah terputus | cerita → teks, `keadaan.json` | Kunci |
| `alat/penilai.mjs` | Lembar tanpa teks untuk penilai yang belum membaca naskah | Gerbang 4 | cerita → lembar, `pertanyaan.txt`; `penilai.json` → lulus atau tidak | Kunci |
| `alat/setuju.mjs` | Mencatat persetujuan pengguna untuk versi yang persis itu | Gerbang 4 | kutipan → `bukti.json` | Kunci |
| `alat/bersih.mjs` | Menghapus gambar sementara; final tidak disentuh | Saat ruang penuh | → ruang kosong | Kunci |
| `alat/lihat.mjs` | Still satu tokoh, tempat, atau shot | Gerbang 3 | cerita → PNG | Kunci |
| `alat/denah.mjs` | Jalur orang dan kamera dari atas, tanpa 3D | Gerbang 3 | cerita → PNG | Kunci |
| `alat/denah.py` | Menggambar denahnya | Dipanggil `denah` | — | Kunci |
| `alat/pratinjau.mjs` | Animatic bersuara dan berteks | Gerbang 4 | cerita → MP4 kecil | Kunci |
| `alat/film.mjs` | Draf dan final; bisa dilanjutkan dan dibagi | Gerbang 4 dan 5 | cerita → MP4 | Kunci |
| `alat/gabung.mjs` | Menyatukan gambar dari banyak mesin | Sesudah GitHub Actions | unduhan → `out/` | Kunci |
| `alat/rencana.mjs` | Laporan rencana untuk pengguna, disusun dari berkas cerita | Gerbang 2 | `cerita.json`, `matriks.json` → `out/<id>/rencana.md` | Kunci |
| `alat/github.mjs` | Render di GitHub: kirim, tunggu, unduh, gabung, rakit, serah | Gerbang 5, dengan izin | repo → master | Kunci |
| `alat/serah.mjs` | Pemeriksaan MP4 akhir, master, WhatsApp | Gerbang 5 | MP4 final → dua MP4, lembar | Kunci |
| `alat/paket.mjs` | Membuat ZIP ini; tidak dipakai Muse | — | → ZIP | Kunci |
| `.github/workflows/render.yml` | Render final di banyak mesin | Pilihan, dengan izin pengguna | repo → artefak `gambar-*` | Kunci |

## Bagian dalam perintah

Jenis: alat. Dipanggil oleh perintah di atas; tidak dijalankan langsung.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `alat/_cerita.mjs` | Membaca cerita, mencocokkan dengan naskah, menyusun jadwal | — | — | Kunci |
| `alat/_sambung.mjs` | Memeriksa potongan antar-shot | — | — | Kunci |
| `alat/_suasana.mjs` | Memeriksa isian suara dan ruang | — | — | Kunci |
| `alat/_teks.mjs` | Frasa, letak teks, dan sidik gambar | — | — | Kunci |
| `alat/_genre.mjs` | Data 14 genre, pemeriksa arahan, dan pengukurnya | — | — | Kunci |
| `alat/_gerak.mjs` | Mengukur kaki meluncur, putaran, kecepatan, kedip, rayapan tangan | — | — | Kunci |
| `alat/_temuan.mjs` | Memilah `TAHAN`, `PERHATIAN`, dan yang dijawab lewat `abaikan` | — | — | Kunci |
| `alat/_bukti.mjs` | Aturan gerbang final | — | — | Kunci |
| `alat/_klip.mjs` | Pembagian kerja dan klip antarmesin | — | — | Kunci |
| `alat/_matriks.mjs` | Aturan matriks | — | — | Kunci |
| `alat/_cekkode.mjs` | Mencoba semua kode dan bunyi cerita tanpa menggambar; semua kesalahan sekaligus | Dipanggil `periksa` | kode → daftar kesalahan | Kunci |
| `alat/_kode.mjs` | Angka bukti di gambar | — | — | Kunci |
| `alat/_dokumen.mjs` | Memeriksa tautan dan perintah di dokumen | — | — | Kunci |
| `alat/_render.mjs` | Menjalankan proses penggambar | — | — | Kunci |
| `alat/_gambar.mjs` | Proses penggambarnya | — | — | Kunci |
| `alat/_rakit.mjs` | Merakit MP4 pratinjau | — | — | Kunci |
| `alat/_meja.js` | Meja abu-abu untuk melihat tokoh | — | — | Kunci |
| `alat/_umum.mjs` | Alat kecil bersama | — | — | Kunci |
| `alat/kode.py` | Menulis angka bukti dan lembarnya | — | — | Kunci |
| `alat/lembar.py` | Menyusun lembar gambar | — | — | Kunci |
| `alat/nilai_gambar.py` | Mengukur terang, isi, dan gerak gambar | — | — | Kunci |
| `alat/teks.py` | Menggambar teks layar | — | — | Kunci |
| `alat/fon/teks.txt` | Fon teks layar (Londrina Solid), disimpan sebagai teks | — | — | Kunci |
| `alat/fon/OFL.txt` | Lisensi fon itu | — | — | Kunci |

## Mesin: susunan

Jenis: mesin. Perlu `three` dan `gl`. Mengubah apa pun di `mesin/` membuat semua gambar dihitung ulang.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `mesin/panggung.js` | Panggung kosong yang menggambar isi cerita | Tiap gambar | berkas cerita → gambar | Perluas |
| `mesin/adegan.js` | Satu waktu untuk semua shot, benturan, kamera berjalur | Tiap adegan | — | Perluas |
| `mesin/alat.js` | Isi `A`, perkakas yang diterima semua berkas cerita | Dibaca saat mencari fungsi | — | Perluas |
| `mesin/huruf.js` | Tulisan di dalam adegan | Papan dan label | teks → geometri | Perluas |
| `mesin/inti/util.js` | Bentuk dasar, vektor, acak berbenih | — | — | Pakai |
| `mesin/inti/waktu.js` | Laju gambar tunggal, 24 per detik | — | — | Kunci |
| `mesin/tambahan/BACA.md` | Daftar kemampuan buatan Muse | Tiap menambah kemampuan | — | Isi |

## Mesin: boneka

Jenis: mesin. Rig dasar tanpa identitas; orangnya ditulis di `tokoh.js`.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `mesin/boneka/polos.js` | Boneka gundul dan semua ukuran tubuhnya | Saat mengubah proporsi | `tokoh.js` → boneka | Perluas |
| `mesin/boneka/rig.js` | Badan, kepala, lengan, jari, kaki | — | — | Perluas |
| `mesin/boneka/wajah.js` | Kepala yang dipahat | — | — | Perluas |
| `mesin/boneka/mulut.js` | Bentuk mulut | — | — | Pakai |
| `mesin/boneka/ekspresi.js` | Sembilan ekspresi bernama; katalog awal | Contoh angka untuk `raut` | — | Perluas |
| `mesin/boneka/busana.js` | Baju, lengan, kerah, kain lepas | — | — | Perluas |
| `mesin/boneka/kain.js` | Kain pinggang, rok, gaun, dan mantel panjang yang ikut kaki | — | — | Pakai |

## Mesin: gambar

Jenis: mesin (bahan, shader, cahaya, partikel).

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `mesin/gambar/bahan.js` | Kayu, cat, dan tenunan | — | warna → bahan | Perluas |
| `mesin/gambar/rinci.js` | Petak, noda, dan sudut gelap | Latar | — | Perluas |
| `mesin/gambar/lampu.js` | Lampu, senter, jendela, api, debu | — | — | Perluas |
| `mesin/gambar/suasana.js` | Cahaya dan warna yang berubah | — | — | Perluas |
| `mesin/gambar/atmosfer.js` | Kabut, udara, permukaan basah | — | — | Pakai |
| `mesin/gambar/cuaca.js` | Hujan, salju, daun | Luar ruangan | — | Perluas |
| `mesin/gambar/langit.js` | Langit, awan, bintang | — | — | Perluas |
| `mesin/gambar/accum.js` | Bayangan lembut, kabur lensa, kabur gerak | — | — | Pakai |
| `mesin/gambar/hemat.js` | Mempercepat tanpa mengubah hasil | — | — | Kunci |
| `mesin/gambar/bingkai.js` | Mengukur muka dan penghalang untuk pemeriksa | — | — | Kunci |
| `mesin/gambar/tembus.js` | Mencari badan, tangan, dan benda yang saling tembus | — | — | Kunci |
| `mesin/gambar/letak.js` | Letak muka dan tangan di layar untuk teks | — | — | Kunci |
| `mesin/gambar/derau.js` | Derau untuk shader | — | — | Pakai |

## Mesin: gerak

Jenis: mesin. Semua fungsi murni dari waktu.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `mesin/gerak/gerak.js` | Berdiri, berjalan, duduk, jongkok, tangga | — | — | Perluas |
| `mesin/gerak/aksi.js` | Lari, lompat, jatuh, pukul, dorong, lempar | Aksi | — | Perluas |
| `mesin/gerak/akting.js` | Ancang-ancang, tumpuan, mendengarkan | Otomatis | — | Pakai |
| `mesin/gerak/peran.js` | Tangan memegang, kedip, napas | — | — | Pakai |
| `mesin/gerak/tatap.js` | Mata lebih dulu, kepala menyusul | — | — | Pakai |
| `mesin/gerak/ucap.js` | Muka yang ikut berbicara | — | — | Pakai |
| `mesin/gerak/langkah.js` | Siklus langkah | — | — | Pakai |
| `mesin/gerak/tapak.js` | Kaki menapak tetap | — | — | Pakai |
| `mesin/gerak/pegas.js` | Terlambat, lewat, lalu tenang | — | — | Pakai |
| `mesin/gerak/susulan.js` | Rambut, tali, benda gantung | — | — | Perluas |
| `mesin/gerak/kejadian.js` | Mencari saat gerak berbunyi | — | — | Pakai |

## Mesin: suara

Jenis: mesin. Perlu Python dan FFmpeg.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `mesin/suara/pasang.py` | Memasang rekaman dan menyusun gerak mulut | Gerbang 3 | rekaman → WAV dan data mulut | Pakai |
| `mesin/suara/phonon.py` | Suara Inggris gratis | Gerbang 3 | teks → rekaman terpasang | Pakai |
| `mesin/suara/viseme.py` | Bunyi kata menjadi bentuk mulut | — | — | Pakai |
| `mesin/suara/jejak.mjs` | Memutar gerak mulut di gambar | — | — | Pakai |
| `mesin/suara/perkakas.py` | Bahan mentah untuk `bunyi.py` | Saat menulis bunyi | — | Perluas |
| `mesin/suara/campur.py` | Menggabungkan semua suara dan mengatur kerasnya | Saat merakit | → AAC | Pakai |
| `mesin/suara/ruang.py` | Gema, radio, telepon, hening | — | — | Perluas |
| `mesin/suara/kayu.py` | Bunyi langkah, sentuhan, sendi | Otomatis | — | Perluas |
| `mesin/suara/kejadian.mjs` | Daftar kejadian berbunyi seluruh film | — | — | Pakai |
| `mesin/suara/cek.py` | Mencoba semua bunyi cerita sebelum dirakit | Dipanggil `periksa` | `bunyi.py` → daftar kesalahan | Kunci |
| `mesin/suara/uji_suara.py` | Uji bagian suara | Dipanggil `uji` | — | Kunci |
| `mesin/suara/__init__.py` | Penanda modul Python | — | — | Kunci |
| `mesin/__init__.py` | Penanda modul Python | — | — | Kunci |

## Tempat episode

Jenis: hasil kerja Muse.

| Berkas | Fungsi dan alasannya | Kapan | Masuk → keluar | Status |
|---|---|---|---|---|
| `cerita/BACA.md` | Penanda folder yang sengaja kosong | — | — | Isi |

## Dibuat saat bekerja

`cerita/<id>/` berisi `naskah.txt`, `cerita.json`, `tokoh.js`, `dunia.js`, `adegan/`, `shot/`, `matriks.json`, `penilai.json`, `bukti.json`, `bukti/`, `keadaan.json`, `suara/`, dan bila perlu `bunyi.py` dan `bunyi-kata.json`. `out/<id>/` berisi gambar dan video; boleh dihapus, akan dibuat lagi. Simpan `cerita/` dan `mesin/tambahan/`.

## Sengaja tidak disertakan

| Yang tidak ada | Alasannya |
|---|---|
| Episode, adegan, tokoh, atau tempat contoh yang lengkap | Pernah disertakan, dan akibatnya naskah baru dipaksa masuk ke adegan lama |
| Preset kamera, blocking, dan daftar gerak kamera, juga per genre | Kamera harus berasal dari naskah; genre hanya memberi prinsip dan rentang. Hanya titik mulai jarak dan lensa di `panduan/4-MEMBANGUN-ADEGAN.md` |
| Lembar tokoh dan palet jadi | Tiap cerita punya tokoh dan paletnya sendiri; dibuat Muse dengan `alat/lihat.mjs` |
| Contoh video dan animatic | Besar, dan akan ditiru urutannya |
| Rekaman suara dan musik | Tergantung tokoh dan izin; dipasang per episode |
| Model suara | 65 MB; diunduh dari sumber resminya saat pertama dipakai |
| `node_modules`, cache, hasil render | Dipasang atau dibuat ulang dengan perintah di README |
| Kunci API, token, kata sandi | Tidak ada yang diperlukan |
