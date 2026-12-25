# Bible gaya: Boneka Kayu

Identitas gambar yang sama di setiap episode, dengan ukuran yang bisa diperiksa. Yang tetap adalah **bahan, proporsi, cahaya, dan cara bergeraknya**. Tempat, tokoh, benda, dan komposisi selalu baru.

Gambar pembanding ada di `acuan/`: buka semuanya sekali sebelum bekerja. Semuanya `REFERENCE ONLY`, sengaja memakai boneka gundul supaya tidak ada yang bisa disalin.

## Dalam satu kalimat

Panggung boneka kayu yang diperlakukan seperti film sungguhan: semua benda dipahat, dicat tangan, atau ditenun, disorot cahaya samping yang bersumber jelas, dan difilmkan dari dekat dengan lensa nyata.

## Bahan dunia

Hanya ada empat keluarga bahan. Apa pun yang kamu buat harus masuk ke salah satunya.

| Bahan | Tampak seperti | Isian |
|---|---|---|
| Kayu telanjang | Garis tahun lebar, kusam, sendi lebih gelap | `cat: 0`, `#b98a5c` sampai `#d2a676`, sendi `#8c5f3c` |
| Kayu dicat | Sapuan kuas, sedikit mengilap, terkelupas di sudut | `wear` 0,1 terawat; 0,3 dipakai; 0,5 tua |
| Kain | Benang terlihat dari dekat, tepi berjahit, tebal 4 mm | `jenis: 'kain'`, `tenun` `polos`, `kepar`, `rajut` |
| Logam, kaca, tanah | Paling sedikit; hanya bila bendanya memang begitu | `jenis: 'polos'` dengan `metal`, `rough`; `lempung` untuk tanah dan batu |

Pohon, awan, api, makanan, dan hewan juga dibuat seolah oleh tukang kayu: bentuk sederhana, sudut tumpul, bekas cat. Lihat `acuan/4-bahan.jpg`.

## Tokoh

| Ukuran | Dewasa | Anak |
|---|---|---|
| Tinggi | 1,73 m | 1,28 m |
| Tinggi kepala | 0,46 m, kira-kira 1/3,7 badan | 0,40 m, kira-kira 1/3,2 badan |
| Garis tengah mata | 9 cm, seperlima tinggi kepala | 9 cm |
| Yang aman diubah | tinggi 0,85–1,15; lebar 0,85–1,4 | sama |

- **Kepala besar, mata besar, badan ramping, tangan kecil dengan empat jari dan jempol.** Mata berwarna cokelat hangat kecuali cerita berkata lain, dengan satu titik pantul cahaya.
- **Muka** dari kayu keras. Yang bergerak hanya alis, kelopak, mata, bibir, dan rahang bergaris seperti boneka. Tidak ada kulit yang mengerut, air mata yang mengalir, atau pipi yang memerah sendiri.
- **Sendi bola** terlihat di leher, bahu, siku, lutut bila tidak tertutup baju. Jangan disembunyikan dengan sengaja; itu tanda pengenalnya.
- **Baju dari kain sungguhan**, longgar, dengan jahitan. Bukan cat di badan.
- Setiap tokoh dalam satu cerita berbeda di sedikitnya tiga hal yang terlihat dari siluet: rahang atau dahi, tinggi atau lebar, rambut atau topi, potongan baju, benda yang selalu dibawa.

## Gerak

Boneka yang berpikir, bukan robot dan bukan manusia. Berat terasa: ada ancang-ancang, tumpuan, dan sedikit lewat sebelum berhenti. Mata selalu lebih dulu. Geraknya halus 24 gambar per detik; **bukan stop-motion patah-patah**.

## Tempat

- Dibangun dari papan, balok, bata, dan kain dengan ukuran manusia. Dinding dan lantai selalu punya petak, noda, atau sudut gelap (`rinci`). Lihat `acuan/3-latar.jpg`.
- Sedikit tidak sempurna: papan beda warna, pintu yang catnya habis di dekat gagang. Tidak ada garis yang kotor secara merata.
- Ruang utuh. Bila kamera berbalik, dunianya masih ada.

## Warna

- Kayu adalah warna netralnya. Sisanya warna cat yang diredam: hijau lumut, biru kelabu, merah bata, krem, mustar.
- Bagi kira-kira 60% warna tempat, 30% warna kedua, 10% satu warna yang paling jenuh. Warna 10% itu milik hal terpenting dalam cerita.
- Tiap cerita punya paletnya sendiri, dipilih dari perasaannya. Jangan memakai palet episode sebelumnya.
- Kulit kayu tokoh harus beda terang dari latarnya; bila tidak, ubah latarnya.

## Cahaya

1. Selalu ada sumber yang bisa ditunjuk.
2. Kunci dari samping, 35 sampai 70 derajat dari garis kamera. Cahaya depan membuat kayu seperti plastik: lihat `acuan/1-cahaya.jpg`.
3. Bayangan punya warna, biasanya kebalikan kuncinya: kunci hangat, bayangan dingin.
4. Tepi terang tipis memisahkan tokoh dari latar.
5. Gelap boleh, muka hilang tidak boleh.

### Waktu dan cuaca

Titik mulai yang sudah dirender dan terlihat di `acuan/5-waktu.jpg`. Angkanya untuk `cahaya` dan `langit` di dunia.js. Sesudah itu sesuaikan dengan tempat dan perasaan ceritamu; dua cerita malam tidak harus sama.

| Waktu | `kunci` warna, kuat, arah | `kubahAtas` / `kubahBawah`, `kubah` | `langit` atas / bawah | Catatan |
|---|---|---|---|---|
| Siang | `#fff3dc`, 4,2, tinggi | `#a9c4e6` / `#8f8674`, 1,3 | `#5f8fc4` / `#c9dcea` | Bayangan pendek; paling rawan datar, jadi pakai naungan bangunan atau pohon |
| Sore | `#ffc27a`, 4,4, rendah | `#93a7cc` / `#8a6f55`, 0,9 | `#7f95b8` / `#f2cf9a` | Bayangan panjang membantu komposisi |
| Senja | `#ffb890`, 2,6, sangat rendah | `#7f90cc` / `#5f5668`, 1,2 | `#2b3866` / `#d9a08c` | Sisi gelap biru keunguan |
| Malam | `#9db8f0`, 1,1, dari bulan | `#3a4c80` / `#1d2030`, 0,7 | `#0a1228` / `#1c2a4a` | Selalu ada satu `lampu` hangat; muka berada di dalam cahayanya |
| Hujan | `#dbe6f2`, 2,2, `lembut: 0.5` | `#8ea0b6` / `#55585c`, 1,2 | `#4a5668` / `#8995a3` | `cuaca: { jenis: 'hujan' }`; lantai basah otomatis |
| Kabut | `#f2efe4`, 2, `lembut: 0.6` | `#b4bfc8` / `#85827c`, 1,3 | `#aeb8bf` / `#c3c9c9` | `kabut: { jauh: 0.07 }`; siluet lebih penting daripada warna |
| Dalam ruangan | dari jendela atau lampu | warna dinding yang memantul, 0,6–0,9 | gelap, `tampak: false` | Bohlam `kuat` 4–6, lampu meja 1–2 |

## Udara dan kedalaman

- Debu halus hanya di dalam berkas cahaya. Hujan, salju, dan daun jatuh lewat `cuaca`.
- Tiga lapis: depan agak gelap dan kabur, tengah tajam, belakang lebih pucat. `bukaan` 0,012 sampai 0,03.
- Latar kabur dari lensa, bukan karena dibiarkan kosong.

## Layar

Tegak 9:16, 720 × 1280, 24 gambar per detik. Muka yang berbicara mengisi sedikitnya seperlima tinggi layar. Kira-kira sepertujuh atas dan seperlima bawah layar bisa tertutup tombol dan judul; jangan menaruh hal penting di sana.

## Yang membedakannya

- Dari boneka jari atau diorama: ukurannya manusia, kameranya film, dan aktingnya halus.
- Dari animasi 3D biasa: setiap permukaan terlihat dibuat tangan, sendinya jujur, dan mukanya tidak elastis.
- Dari video AI: tokoh, tempat, dan benda persis sama dari shot ke shot, karena memang geometri yang sama.

## Yang merusak identitasnya

Kulit, rambut, atau kain yang tampak nyata seperti foto; plastik mengilap; kulit menembus baju; neon jenuh di mana-mana; cahaya rata; latar polos; mulut elastis seperti karet; kamera yang terus bergerak tanpa sebab; gambar atau video buatan generator AI ditempel ke dalam adegan; logo, merek, dan tokoh milik orang lain.

## Benar dan salah

| Salah | Benar |
|---|---|
| Tokoh takut dengan muka takut, badan tegak, menatap kamera | Mata ke arah ancaman, kepala menjauh, bahu naik, satu tangan menutupi dada (`acuan/2-pose.jpg`) |
| Dapur berupa satu dinding dengan sepuluh perabot | Dapur kecil utuh dengan meja yang tergores, satu cangkir retak, dan cahaya dari jendela yang terlihat |
| Malam dibuat dengan menggelapkan semuanya | Malam dibuat dari biru tipis, siluet bertepi, dan satu lampu yang menerangi muka |
| Dua tokoh berbeda warna baju | Dua tokoh yang sebagai bayangan hitam pun tidak tertukar |
