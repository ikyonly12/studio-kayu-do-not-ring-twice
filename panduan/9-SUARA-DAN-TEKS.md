# Suara dan teks layar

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


Perintah dan tabel bunyi kata ada di `6-TEKNIS.md` bagian 5 dan 6. Berkas ini menjelaskan cara memutuskannya.

## Berkas yang diterima

WAV, MP3, M4A, FLAC, atau OGG; mono atau stereo; frekuensi apa pun. Terbaik: WAV 48 kHz tanpa musik, tanpa gema, tanpa efek radio. Satu berkas per ucapan, atau satu rekaman panjang dengan `batas.json`.

Bila rekaman memuat musik atau dua orang berbicara bersamaan, gerak mulutnya tidak akan tepat. Minta rekaman terpisah.

## Memilih suara

| Yang dicocokkan | Cara |
|---|---|
| Gender | Harus sama dengan `gender` tokoh; pemeriksa menolak yang berbeda |
| Umur | Anak tidak memakai suara dewasa yang dinaikkan. Bila tidak ada suara yang cocok, katakan kepada pengguna |
| Badan | Tokoh besar dan berat: suara lebih rendah dan lambat |
| Watak | Pilih dari satu kalimat tersulitnya, bukan dari kalimat perkenalan |
| Pembeda | Narator dan semua tokoh harus bisa dibedakan dengan mata tertutup |

Suara hanya dari TTS bawaan Muse (lihat OVERRIDE LOKAL di atas); Phonon dan ElevenLabs dilarang. Gunakan nama suara bawaan dari daftar yang tersedia, jangan menebak. Meniru suara orang nyata dilarang tanpa izinnya.

Sesudah dipasang, laporkan nama suara dan seed tiap tokoh kepada pengguna, dan sebut ucapan yang memuat nama asing atau emosi kuat untuk didengar lebih dulu.

## Kunci suara sebelum mengatur waktu

1. Pilih mesin suaranya, lalu suara tiap tokoh, lalu dengarkan. Satu mesin untuk seluruh episode.
2. Pasang semua ucapan dengan `--asal`. Baru sesudah itu panjang shot, aksi, dan bunyi diatur.
3. Laju bicara diatur di mesinnya, sama untuk satu tokoh dari awal sampai akhir. Ucapan yang tidak muat berarti shotnya dipanjangkan atau kalimatnya diusulkan lebih pendek; bukan suaranya dipercepat. Di atas 4,4 kata per detik `periksa` menegur.
4. Keras tiap ucapan disamakan sendiri saat dirakit, jadi tidak perlu diratakan di luar.

Satu jadwal bunyi: `cerita.json`. Jangan menyusun campuran suara lain di luar mesin; bunyi yang tidak tercatat di sana tidak bisa diperiksa terhadap ucapan dan `hening`.

## Waktu

- Panjang shot mengikuti ucapannya. Beri 0,15 sampai 0,3 detik sebelum bicara dan 0,3 sampai 0,6 detik sesudah kalimat penting, supaya wajahnya sempat terbaca.
- Narator dan dialog tidak bertumpuk.
- Tindakan yang menyertai kata ditulis dengan `ucap(id).mulai` atau `.selesai`, supaya tetap tepat bila rekamannya diganti.
- Suara boleh menyeberangi potongan dengan `di` negatif atau `lewat`.

## Mulut

Mulut dihitung dari rekaman dan bunyi tiap kata (`bunyi-kata.json` untuk selain bahasa Indonesia). Sebelum ada rekaman, mulut hanya buka-tutup sementara. Tokoh yang berbicara harus terlihat mukanya; pengecualiannya diisi `mukaTertutup` beserta alasannya.

Narator tidak pernah punya mulut di layar, kecuali naskahnya mengatakan ia tokoh.

## Urutan keras

| Lapisan | Kedudukan |
|---|---|
| Dialog dan narasi | Selalu paling jelas, sama kerasnya satu sama lain |
| Bunyi kejadian | Jelas, sebentar; turun saat orang berbicara |
| Langkah, sentuhan, sendi | Otomatis, di bawah dialog |
| Suasana ruangan dan musik | Paling pelan; turun 7 dB saat orang berbicara |

Mulai dari `db` -12 untuk bunyi kejadian, -26 untuk suasana, -24 untuk musik. `serah` menolak ucapan yang kurang dari 6 dB di atas bunyi lain.

- **Suasana:** satu bunyi khas per tempat, lewat `latar`. Yang memberi tahu tempatnya, bukan yang memenuhi ruang.
- **Foley:** langkah, sentuhan, dan duduk sudah berbunyi sendiri. Tulis sendiri hanya bunyi benda dalam cerita.
- **Musik:** tidak disertakan. Pasang sebagai `latar` dengan `berkas` milik pengguna yang izinnya jelas. Hening sering lebih kuat.

## Bunyi mengikuti genrenya

Bukan daftar bunyi, melainkan apa yang **berubah** pada bunyinya. Tulis di `arahan.bunyi`, lalu kerjakan:

- Apa yang hilang, dan pada shot mana? Hilangnya bunyi biasa lebih kuat daripada bunyi baru. Pakai `hening`.
- Bunyi atau suara mana yang mendahului gambarnya? `di` negatif atau `lewat`.
- Seberapa ramai? Komedi memberi satu bunyi jelas untuk satu lelucon; horor mengurangi; aksi menebalkan hanya di benturannya.
- Teks: pada shot tunggu dan payoff, sering lebih baik tidak ada kata sama sekali.

## Suara di dalam dunia cerita

| Keadaan | Cara |
|---|---|
| Radio, telepon, pengeras | `saring: "radio"` atau `"telepon"`. Pasang rekaman yang bersih; jangan menyaringnya dua kali |
| Dari balik dinding | `saring: { "dari": 80, "sampai": 600 }` |
| Jauh di luar | Saring sempit, `pan` ke arah sumbernya, `ruang` tempat itu |
| Bisikan | Rekam sebagai bisikan. Mengecilkan suara biasa tidak menjadi bisikan |
| Ruangan | `ruang` di `tempat`; narator tidak bergema |

Penonton harus melihat atau bisa menebak sumbernya.

## Sasaran akhir

-14 LUFS (beda paling banyak 1), puncak paling tinggi -1 dB, AAC 192 kbps, 48 kHz. Dicapai sendiri saat dirakit.

## Memeriksa suara

| Masalah | Yang memeriksa |
|---|---|
| Rekaman hilang | `periksa` menyebut "waktu sementara"; final menolak; `serah` menolak |
| Rekaman untuk kalimat lain | Ditolak saat jadwal disusun |
| Terpotong shot | Ditolak: shot lebih pendek daripada ucapannya |
| Tenggelam | `serah` menyebut ucapan dan selisih dB-nya |
| Mulut tidak cocok | Bukan otomatis: buka `lihat --shot` pada bunyi m, b, p (bibir rapat) dan a (terbuka) |
| Salah ucap, emosi salah | Hanya telinga pengguna |

## Teks layar

Dibuat sendiri dari `ucapan`: frasa pendek, tiap kata muncul saat diucapkan, krem untuk narator dan kuning untuk tokoh, letaknya menghindari muka, tangan yang bekerja, dan tombol aplikasi. Aturan isinya ada di `6-TEKNIS.md` bagian 1.

Yang perlu kamu putuskan hanya kata yang ditekan (`tekan`), paling banyak satu per kalimat. Teks tidak pernah memuat catatan sutradara atau membocorkan rahasia sebelum waktunya.
