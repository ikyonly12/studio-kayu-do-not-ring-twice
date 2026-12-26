# Suara dan teks layar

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

Suara gratis: `python -m mesin.suara.phonon --daftar` menampilkan nama dan gambarannya. Bahasa Inggris saja. Gunakan nama dari keterangan suaranya, jangan menebak. Meniru suara orang nyata dilarang tanpa izinnya.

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
