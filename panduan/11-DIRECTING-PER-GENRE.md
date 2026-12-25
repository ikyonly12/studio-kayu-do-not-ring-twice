# Directing per genre

> Genre **bukan preset**. Tidak ada adegan, sudut kamera, atau lampu jadi di sini. Genre memberi prinsip, rentang terukur, dan pertanyaan. Jawabannya selalu dari naskah, jadi dua cerita horor tetap harus menghasilkan dua film yang berbeda.

Directing di paket ini berarti **seluruh pembuatan videonya**, bukan hanya kamera. Ada dua belas aspek, dan genre mengubah semuanya: struktur, narator, blocking, akting, kamera, lensa, cahaya, tempo, bunyi, teks, bahan, payoff.

## Cara memakainya

1. Bedah naskahnya dulu. Tanyakan: penonton diminta **merasakan apa** dari menit pertama sampai gambar terakhir? Itulah genre utamanya. Bukan dari temanya: cerita tentang hantu bisa haru, cerita tentang perang bisa komedi.
2. `node alat/arahan.mjs --genre <nama>`, lalu baca **hanya** bagian itu. `node alat/arahan.mjs` menampilkan semua namanya.
3. Jawab dua belas pertanyaannya di `cerita.json`. Jawabannya harus menyebut shot, benda, dan orang dari naskah ini. Kalimat prinsip yang disalin ditolak.
4. Tandai peran tiap shot, janji genrenya, dan siapa yang tahu apa.
5. Jalankan `periksa`. Ia mengukur videomu terhadap patokan genre itu dan menyebut yang di luar rentang.
6. Yang di luar rentang: perbaiki videonya, atau simpangkan dengan sengaja (di bawah).

## Isian di cerita.json

```json
"genre": { "utama": "tegang", "pendamping": "haru", "alasan": "<kalimat naskah mana yang membuatnya genre ini>" },
"arahan": {
  "struktur": "...", "narator": "...", "blocking": "...", "akting": "...", "kamera": "...", "lensa": "...",
  "cahaya": "...", "tempo": "...", "bunyi": "...", "teks": "...", "bahan": "...", "payoff": "...",
  "janji": [{ "apa": "<wujud janji genre itu di naskah ini>", "shot": ["s02", "s05"] }],
  "tahu": [{ "shot": "s03", "penonton": "<yang diketahui penonton>", "tokoh": "<yang diketahui tokoh>" }],
  "palet": { "dominan": "#2c3a44", "kedua": "#8a5a34", "aksen": "#d9a441" },
  "menyimpang": [{ "ukuran": "dekat", "alasan": "<kenapa cerita ini butuh lain>", "kutipan": "<kalimat naskahnya>" }]
},
"shot": [{ "id": "s01", "peran": ["hook", "orientasi"] }]
```

| Isian | Aturannya |
|---|---|
| 12 aspek | Tiap aspek minimal delapan kata dan menunjuk paling sedikit satu shot. Tidak boleh sama dengan cerita lain |
| `peran` | Satu atau lebih per shot: `hook orientasi usaha tunggu reaksi petunjuk lelucon takjub napas balik puncak payoff penutup` |
| `janji` | Urut seperti daftar "Janji genre" di bagian genrenya. Peran shotnya harus cocok |
| `tahu` | Sedikitnya dua titik. Beda pengetahuan penonton dan tokoh adalah mesin rasa penasaran |
| `palet` | Tiga warna. Aksen hanya untuk benda atau orang yang menentukan cerita |
| `pendamping` | Boleh kosong. Meminjam satu atau dua warna rasa, tidak mengubah patokan |

## Menyimpang dengan sengaja

Patokan ini boleh dilanggar bila **naskahnya** meminta. Isi `menyimpang` dengan nama ukurannya, alasan, dan kutipan naskah. Yang menyimpang disebut lagi di laporan `serah`, supaya pengguna tahu. Terlalu banyak menyimpang (lebih dari empat ukuran) biasanya berarti genrenya salah pilih.

**Dari mana angkanya.** Patokan kerja studio ini, disusun dari kebiasaan tiap genre dan dicoba di mesin ini. Bukan hasil riset penonton, dan bukan jaminan retensi. Bila data tayang pengguna berkata lain, data itu yang menang.

## Genre mengubah setiap langkah kerja

| Langkah | Yang diputuskan oleh genre |
|---|---|
| Naskah | Urutan jawaban dan pertanyaan, porsi narator, letak hening |
| Rencana shot | Panjang tiap shot, seberapa beragam ukurannya, mana yang tanpa kata |
| Tokoh | Siluet yang mendukung peran: yang mengancam, yang lucu, yang rapuh |
| Dunia | Bahan, umur benda, udara, dan berapa banyak ruang kosong |
| Adegan | Jarak antar orang dan kapan berubah; kapan orang benar-benar diam |
| Kamera dan lensa | Dari mata siapa, seberapa sempit, bergerak atau menunggu |
| Cahaya | Terang rata-rata, bagian yang gelap, beda terang, warna bayangan |
| Bunyi | Apa yang hilang, apa yang mendahului gambar, di mana sunyi |
| Teks | Kapan tidak ada teks sama sekali |
| Penutup | Berapa lama gambar terakhir ditahan |

## Mengatur cahaya sampai cocok dengan genrenya

Yang paling menentukan terang dan gelap adalah **kunci**; kubah hanya mengisi bayangannya.

| Yang diinginkan | Yang diubah lebih dulu | Bukan |
|---|---|---|
| Lebih gelap, tetap terbaca | `kunci.sudut` lebih sempit dan `sisi` lebih samping, `kubah` turun | Menurunkan `exposure` |
| Lebih terang dan ramah | `kunci.kuat` naik, `sudut` lebar, warna kubah lebih muda | Hanya menaikkan `kubah`: hampir tidak berpengaruh bila warnanya gelap |
| Beda terang lebih tegas | `kunci` dari samping, latar digelapkan, tambah `tepi` | Menambah lampu dari depan |
| Beda terang lebih lembut | `kunci.lembut` naik, `kubah` naik dengan warna muda | Kabut tebal |
| Muka terlalu gelap | Pindahkan orangnya ke dalam cahaya, atau beri `lampu` yang punya sumber | Menaikkan `exposure` seluruh gambar |

`cahaya` di adegan atau shot menimpa yang ada di `dunia.js`. Bila perubahanmu tidak terlihat, periksa itu dulu.

## Bila genre yang sama dipakai lagi

Prinsipnya boleh sama, wujudnya tidak. Sebelum episode baru, baca `arahan` episode lama yang segenre dan ubah sedikitnya: sumber cahaya, jalur ancaman atau masalah, siapa pemilik sudut pandang, benda kunci, dan bunyi khasnya.

<!-- GENRE -->

## Horor (`horor`)

**Janji genre ini kepada penonton**

- Ancaman mendekat, tiap kali lebih dekat atau lebih jelas: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Buat satu aturan normal, lalu langgar sedikit demi sedikit. Penonton menunggu lebih lama daripada melihat. | Aturan apa yang dilanggar di tiap pendekatan, dan apa bekasnya di gambar? |
| Narator dan dialog | Narator tahu lebih banyak daripada tokoh dan mengatakannya datar. Tokoh makin sedikit bicara. Tidak ada yang menamai ketakutannya. | Kalimat mana yang lebih menakutkan bila dihapus dan diganti sunyi? |
| Blocking dan jarak | Sisakan ruang kosong di belakang atau di samping tokoh, dan arahkan badannya menjauh dari ruang itu. Ancaman memakai jalur yang sudah dikenal penonton. | Dari mana penonton takut sesuatu datang, dan seberapa jauh ancamannya di tiap pendekatan? |
| Akting dan gerak | Gerak kecil yang berhenti di tengah. Napas tertahan, mata bergerak sebelum kepala, kepala sebelum badan. Yang tidak wajar justru terlalu diam atau terlambat bereaksi. | Saat apa tokoh membeku, dan bagian badan mana yang masih bergerak? |
| Kamera | Tenang dan sabar. Bila bergerak, sangat pelan dan tanpa alasan yang dijelaskan. Boleh tinggal sesudah tokoh keluar dari gambar. Jangan memperlihatkan ancaman seluruhnya sebelum payoff. | Siapa yang sedang melihat dari tempat kamera ini? |
| Lensa dan fokus | Lebar untuk kesendirian, sempit untuk terjebak. Biarkan latar cukup tajam supaya penonton mencari sendiri. | Di shot mana latar harus terbaca karena ada yang berubah di sana? |
| Cahaya dan warna | Gelap sebagai isi, bukan kurang lampu. Satu sumber yang ada di cerita, muka hanya separuh terang, latar hampir hilang. Cahayanya memburuk karena kejadian. | Apa sumber cahayanya, kapan ia berkurang, dan muka siapa yang tetap terbaca? |
| Tempo dan penyuntingan | Shot memanjang menuju puncak, lalu satu potongan pendek. Potong sesudah penonton merasa seharusnya sudah dipotong. | Shot tunggu mana yang harus dua detik lebih lama daripada nyaman? |
| Bunyi dan hening | Kurangi satu lapisan bunyi tiap pendekatan. Bunyi datang sebelum sumbernya terlihat. Hening total sekali, tepat sebelum ancaman. Paling banyak satu kejutan keras. | Bunyi biasa mana yang tiba-tiba tidak ada? |
| Teks layar | Kecil dan jauh dari ruang kosong tempat ancaman. Pada shot tunggu tidak ada teks. | Di shot mana teks akan merusak ketakutan? |
| Bahan, udara, dan benda | Kayu tua, debu, kain berat, permukaan kusam. Satu benda biasa yang letaknya berubah. | Benda apa yang berpindah tanpa disentuh siapa pun? |
| Payoff dan penutup | Ancaman dipahami lewat satu gambar, bukan muncul berteriak. Sesudahnya sunyi. | Gambar mana yang membuat gambar pertama berarti lain? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 45% sampai 85% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 50% |
| panjang shot tengah (dtk) (`shot`) | 2,4 sampai 6 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| bunyi atau suara yang mendahului gambarnya (jumlah) (`mendahului`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 55% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 10% sampai 60% |
| waktu badan semua orang tenang (`diam`) | 35% sampai 90% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,04 sampai 0,2 |
| bagian gambar yang gelap (`gelap`) | 40% sampai 90% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,16 |

## Tegang (thriller) (`tegang`)

**Janji genre ini kepada penonton**

- Bahaya terlihat penonton sebelum tokohnya: 1 kali.
- Jalan keluar yang menghabiskan sesuatu: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Perlihatkan bahayanya dulu, baru orang yang belum tahu. Pilihannya sama-sama mahal, dan tiap solusi memakan waktu atau alat. | Apa batasnya, dan bagaimana penonton melihat batas itu makin dekat? |
| Narator dan dialog | Menyebut aturan atau batas waktu sekali. Dialog pendek dan menyembunyikan sesuatu. | Apa yang tokoh katakan untuk menutupi yang sebenarnya ia lakukan? |
| Blocking dan jarak | Bahaya dan tokoh ada di gambar yang sama tetapi terpisah: satu di depan, satu di belakang. Jalan keluar selalu terlihat dan makin sempit. | Apa yang berdiri di antara tokoh dan jalan keluarnya? |
| Akting dan gerak | Tangan bekerja teliti sementara muka berpura-pura biasa. Kesalahan kecil di jari lebih kuat daripada muka panik. | Tangan mengerjakan apa, dan kapan ia terpeleset? |
| Kamera | Bolak-balik antara bahaya, tangan, dan mata. Mendekat perlahan ketika pilihan menyempit. | Tiga hal apa yang harus dilihat bergantian supaya penonton menghitung sendiri? |
| Lensa dan fokus | Makin sempit menuju keputusan. Fokus berpindah dari orang ke bahaya hanya bila keduanya sudah dikenal. | Kapan ruang di sekitar tokoh hilang? |
| Cahaya dan warna | Satu daerah terang yang berbahaya untuk dimasuki, atau satu lampu yang memberi tahu waktu. Kontras tinggi, muka tetap terbaca. | Apakah terang berarti aman atau ketahuan di cerita ini? |
| Tempo dan penyuntingan | Potongan merapat sedikit demi sedikit, lalu satu shot panjang tepat sebelum keputusan. | Di mana deret panjang shotnya patah? |
| Bunyi dan hening | Satu bunyi berulang yang jaraknya makin rapat, lalu hilang. Bunyinya dari benda di ruangan. | Benda apa yang menghitung waktunya? |
| Teks layar | Singkat. Bila ada angka atau batas, tampilkan sekali saat pertama disebut. | Teks mana yang bisa diganti dengan benda? |
| Bahan, udara, dan benda | Benda yang bisa macet, patah, atau berbunyi. Permukaan keras yang membuat suara kecil terdengar. | Benda mana yang bisa mengkhianati tokoh? |
| Payoff dan penutup | Selamat, tetapi harganya terlihat di badan atau di benda yang hilang. | Apa yang tidak kembali? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 75% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 40% |
| panjang shot tengah (dtk) (`shot`) | 1,4 sampai 3,6 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2,2 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| bunyi atau suara yang mendahului gambarnya (jumlah) (`mendahului`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1 |
| waktu dengan muka besar di layar (`dekat`) | 20% sampai 70% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 20% sampai 75% |
| waktu badan semua orang tenang (`diam`) | 20% sampai 70% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,08 sampai 0,3 |
| bagian gambar yang gelap (`gelap`) | 15% sampai 75% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,2 |

## Misteri (`misteri`)

**Janji genre ini kepada penonton**

- Petunjuk yang terlihat di layar: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Tiga petunjuk yang semuanya terlihat. Yang kedua mendukung tebakan salah, yang ketiga membuat ketiganya berarti lain. | Apa tebakan salah penonton pada detik 25, dan gambar mana yang menanamnya? |
| Narator dan dialog | Jujur tentang yang terlihat, salah dalam kesimpulannya. Tokoh menjawab pertanyaan lain. | Kalimat mana yang benar dua kali dengan arti berbeda? |
| Blocking dan jarak | Petunjuk ada di dekat orang yang tidak memperhatikannya. Penyelidik bergerak menuju benda, bukan menuju penonton. | Siapa yang berdiri menutupi petunjuk, sengaja atau tidak? |
| Akting dan gerak | Mata berhenti sepersekian detik di benda lalu pura-pura tidak. Tangan menyentuh, mengembalikan, merapikan. | Siapa yang melirik terlalu cepat ke benda yang salah? |
| Kamera | Tahan pada benda sedikit lebih lama daripada perlu, tanpa menunjuknya. Komposisi yang sama kembali ketika artinya berubah. | Gambar mana yang akan diulang persis di akhir? |
| Lensa dan fokus | Dekat untuk bekas dan tekstur, lebih lebar supaya petunjuk berikutnya sudah ada di latar. | Petunjuk mana yang boleh sedikit tidak tajam pada kali pertama? |
| Cahaya dan warna | Kolam cahaya di tempat yang diselidiki; sekelilingnya redup. Cahaya berpindah ketika pemahaman berubah. | Apa yang berada tepat di luar lingkaran terang? |
| Tempo dan penyuntingan | Tenang dan teratur, jeda sesudah tiap petunjuk supaya penonton sempat menebak. Rapat hanya ketika ketiganya disambung. | Berapa lama penonton diberi waktu menebak sebelum petunjuk berikutnya? |
| Bunyi dan hening | Tiap petunjuk punya bunyi kecil. Bunyi itu kembali ketika jawabannya muncul. | Bunyi mana yang dikenali lagi di akhir? |
| Teks layar | Tidak menyebut petunjuknya dan tidak menutupinya. Letaknya menjauh dari benda penting. | Apakah teks membocorkan jawaban sebelum gambarnya? |
| Bahan, udara, dan benda | Bekas pakai, goresan, debu yang terhapus, benda yang sedikit bergeser. | Bekas apa yang hanya mungkin dibuat oleh satu orang? |
| Payoff dan penutup | Satu benda dari detik awal mendapat arti baru, terlihat, tanpa pidato. | Bisakah jawabannya dimengerti tanpa satu kata pun? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 75% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 55% |
| panjang shot tengah (dtk) (`shot`) | 2 sampai 4,8 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 1,8 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 50% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 10% sampai 55% |
| waktu badan semua orang tenang (`diam`) | 35% sampai 85% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,09 sampai 0,3 |
| bagian gambar yang gelap (`gelap`) | 15% sampai 75% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,18 |

## Komedi (`komedi`)

**Janji genre ini kepada penonton**

- Masalah naik satu tingkat: 3 kali.
- Lelucon yang disusul muka pendengarnya: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Tokoh mengejar tujuan yang salah dengan sungguh-sungguh. Masalah naik tiga tingkat, dan solusi pertama menjadi penyebab yang ketiga. | Kenapa masuk akal bagi tokohnya melakukan hal ini? |
| Narator dan dialog | Datar dan sopan terhadap kekacauan. Kalimat tokoh pendek; kata lucunya di ujung. | Kata mana yang harus menjadi kata terakhir? |
| Blocking dan jarak | Penyebab, akibat, dan orang yang belum tahu berada dalam satu gambar. Jarak bertubuh penuh supaya badannya ikut lucu. | Apa yang terjadi di belakang orang yang sedang serius berbicara? |
| Akting dan gerak | Serius sepenuhnya. Ancang jelas, tindakan cepat, lalu diam. Yang mendengar bereaksi terlambat setengah detik dan kecil. | Siapa yang membeku, dan berapa lama? |
| Kamera | Diam dan lurus supaya gerak tokohnya yang berbicara. Kamera tidak ikut melucu. Tahan pada reaksi. | Lelucon mana yang lebih lucu bila tidak dipotong? |
| Lensa dan fokus | Cukup lebar untuk melihat badan dan benda; dekat hanya untuk reaksi. | Apakah penyebab dan reaksinya muat dalam satu bidikan? |
| Cahaya dan warna | Terang, bayangan lembut, warna bersih, muka selalu terbaca. Suasana boleh serius bila itu leluconnya. | Apakah semua yang penting terlihat dalam sekali pandang? |
| Tempo dan penyuntingan | Cepat menuju kata terakhir, lalu berhenti. Jeda reaksinya setengah sampai satu setengah detik. Potong sebelum terasa menunggu tawa. | Berapa gambar jeda sebelum reaksinya, dan apakah tiap lelucon punya panjang yang berbeda? |
| Bunyi dan hening | Bunyi benda yang tepat waktu dan kering. Hening singkat sesudah lelucon. Tidak ada musik lucu terus-menerus. | Bunyi kecil apa yang datang terlambat? |
| Teks layar | Kata lucu tidak muncul sebelum diucapkan. Penekanan paling banyak satu kata per kalimat. | Apakah teks membocorkan leluconnya? |
| Bahan, udara, dan benda | Benda sehari-hari dengan satu sifat yang menyulitkan: licin, terlalu besar, berbunyi. | Benda mana yang selalu menang melawan tokohnya? |
| Payoff dan penutup | Lelucon awal kembali dengan arti baru, dan orang yang paling serius yang terkena. | Apa yang ditanam di sepuluh detik pertama untuk dipanen di sini? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 25% sampai 60% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 40% |
| panjang shot tengah (dtk) (`shot`) | 1,2 sampai 3,2 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 0,8 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 55% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 10 |
| waktu dengan kamera bergerak (`kamera`) | paling banyak 40% |
| waktu badan semua orang tenang (`diam`) | 20% sampai 70% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,26 sampai 0,62 |
| bagian gambar yang gelap (`gelap`) | paling banyak 35% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,16 |

## Haru (`haru`)

**Janji genre ini kepada penonton**

- Kebiasaan kecil: ada, terancam, lalu diulang: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Ikatan ditunjukkan lewat kebiasaan kecil sebelum terancam. Kasih sayang dibuktikan dengan tindakan yang ada harganya. | Kebiasaan apa yang diulang tiga kali dengan arti berbeda? |
| Narator dan dialog | Berhenti sebelum puncak. Tokoh membicarakan hal remeh ketika hatinya penuh. | Apa yang tidak sanggup mereka katakan, dan benda apa yang mengatakannya? |
| Blocking dan jarak | Jarak dua orang adalah ceritanya. Siapa yang mendekat dulu, siapa yang membelakangi. | Berapa jarak mereka di awal, di titik terendah, dan di akhir? |
| Akting dan gerak | Menahan, bukan menangis. Gerak pelan yang berhenti sebelum selesai: tangan yang hampir menyentuh. | Tindakan apa yang dibatalkan di tengah? |
| Kamera | Setinggi mata dan sabar. Mendekat hanya bila orangnya membuka diri. | Kapan kamera sebaiknya tidak mendekat, untuk menghormati? |
| Lensa dan fokus | Latar lembut, muka dan tangan tajam. Satu bidikan lebar ketika seseorang sendirian. | Kapan ia harus terlihat kecil di ruangannya? |
| Cahaya dan warna | Lembut dan bersumber: jendela, lampu meja. Kehangatan berkurang ketika ikatan terancam dan kembali sebagian. | Cahaya mana yang menjadi milik kebiasaan mereka? |
| Tempo dan penyuntingan | Tahan muka sampai pikirannya selesai. Jangan memotong tindakan kecil. | Shot mana yang harus dibiarkan sampai ada napas? |
| Bunyi dan hening | Bunyi ruangan dan benda kebiasaan. Musik terlambat atau tidak ada. | Bunyi kebiasaan mana yang hilang ketika orangnya hilang? |
| Teks layar | Tenang, tanpa kata yang ditekan pada puncak. Boleh tanpa teks sama sekali di sana. | Apakah gambarnya cukup kuat bila teksnya dihapus? |
| Bahan, udara, dan benda | Benda yang aus karena dipakai: gagang, cangkir, kain tambalan. | Bekas tangan siapa yang ada di benda itu? |
| Payoff dan penutup | Kebiasaan kecil diulang oleh orang lain. Tahan lama, tanpa penjelasan. | Siapa yang meneruskan kebiasaannya? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 40% sampai 80% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 50% |
| panjang shot tengah (dtk) (`shot`) | 2,2 sampai 5,5 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 1,8 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,5 |
| waktu dengan muka besar di layar (`dekat`) | 25% sampai 75% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 10 |
| waktu dengan kamera bergerak (`kamera`) | 5% sampai 50% |
| waktu badan semua orang tenang (`diam`) | 40% sampai 90% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,16 sampai 0,48 |
| bagian gambar yang gelap (`gelap`) | 5% sampai 55% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,14 |

## Romantis (`romantis`)

**Janji genre ini kepada penonton**

- Jarak keduanya berubah: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Halangannya nyata. Keduanya bertindak. Tiap tindakan dibalas, tetapi tidak persis seperti yang diharapkan. | Apa yang dipertaruhkan masing-masing bila mengaku? |
| Narator dan dialog | Tahu kebiasaan mereka, bukan isi hatinya. Dialog membicarakan benda, bukan perasaan. | Kalimat biasa mana yang sebenarnya pengakuan? |
| Blocking dan jarak | Jarak dan arah badan adalah grafiknya. Ada benda di antara mereka yang lama-lama disingkirkan. | Benda apa yang memisahkan mereka, dan siapa yang memindahkannya? |
| Akting dan gerak | Tatapan bergantian: satu melihat ketika yang lain tidak. Tangan jujur sebelum mulut. | Kapan mata mereka akhirnya bertemu, dan siapa yang mengalihkan lebih dulu? |
| Kamera | Awalnya memisahkan mereka dalam bidikan berbeda, lalu menyatukan. Tenang dan setinggi mata. | Di shot mana mereka pertama kali berbagi bidikan dekat? |
| Lensa dan fokus | Makin sempit seiring kedekatan. Fokus berpindah mengikuti perhatian. | Fokusnya milik siapa ketika keduanya ada di gambar? |
| Cahaya dan warna | Hangat pada kulit kayu, latar lebih sejuk, cahaya tepi yang memisahkan mereka dari dunia. | Cahaya apa yang hanya jatuh pada keduanya? |
| Tempo dan penyuntingan | Jeda sebelum jawaban lebih panjang daripada jawabannya. | Jeda mana yang membuat penonton menahan napas? |
| Bunyi dan hening | Bunyi sekitar mengecil ketika mereka dekat. Bunyi kecil dari tangan dan benda. | Apa yang berhenti terdengar ketika mata mereka bertemu? |
| Teks layar | Kecil dan rapi, tanpa penekanan pada pengakuan. | Apakah teks berdiri di antara muka mereka? |
| Bahan, udara, dan benda | Benda yang berpindah tangan. Kain, kertas, kayu hangus oleh cahaya sore. | Benda mana yang disimpan diam-diam? |
| Payoff dan penutup | Jawabannya sebuah tindakan. Berhenti sebelum semuanya dijelaskan. | Tindakan kecil apa yang berarti ya? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 75% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 40% |
| panjang shot tengah (dtk) (`shot`) | 1,8 sampai 4,6 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 1,8 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 25% sampai 75% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 10 |
| waktu dengan kamera bergerak (`kamera`) | 5% sampai 55% |
| waktu badan semua orang tenang (`diam`) | 35% sampai 85% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,18 sampai 0,5 |
| bagian gambar yang gelap (`gelap`) | 3% sampai 50% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,14 |

## Licik (penipuan, perampokan) (`licik`)

**Janji genre ini kepada penonton**

- Bagian rencana terlihat sebelum dipahami: 2 kali.
- Kegagalan yang ternyata rencana: 1 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Penonton tahu setengah rencana. Rencana tampak gagal, lalu kegagalannya ternyata bagian yang sudah terlihat. | Apa yang diperlihatkan jujur tetapi disalahartikan? |
| Narator dan dialog | Memuji orang yang salah. Dialog sopan yang menutupi permainan. | Pujian mana yang ternyata tentang orang lain? |
| Blocking dan jarak | Benda berpindah tangan di depan mata penonton ketika perhatian ditarik ke tempat lain. | Ke mana mata ditarik ketika benda itu pindah? |
| Akting dan gerak | Tangan cekatan, muka tenang. Korban sibuk merasa pintar. Pelaku tersenyum terlalu cepat sekali saja. | Siapa yang merasa sedang menang, dan apa yang tidak ia sadari? |
| Kamera | Presisi: tangan, benda, lirikan. Gerak kamera berakhir tepat di benda yang penting, atau sengaja melewatinya. | Shot mana yang jujur memperlihatkan triknya tanpa menekankannya? |
| Lensa dan fokus | Dekat pada tangan dan benda, lebar untuk papan permainannya. | Benda penting ada di mana dalam bidikan lebar pertama? |
| Cahaya dan warna | Rapi dan berkilat: kontras sedang, satu warna aksen pada benda yang diincar. | Apa yang paling berkilau, dan apakah itu umpannya? |
| Tempo dan penyuntingan | Ringan dan berirama, tindakan menyambung tindakan. Satu jeda ketika rencana tampak hancur. | Di mana iramanya sengaja tersandung? |
| Bunyi dan hening | Tiap benda punya bunyi yang tepat. Bunyi yang sama mengungkap triknya nanti. | Bunyi klik mana yang kita dengar dua kali? |
| Teks layar | Rapi dan cepat. Tidak menyebut benda yang sedang ditukar. | Apakah teks menarik mata menjauh, atau membocorkannya? |
| Bahan, udara, dan benda | Tiap benda punya fungsi. Dua benda yang kembar bila ada pertukaran, dengan satu beda kecil yang jujur. | Beda kecil apa yang bisa ditemukan saat ditonton ulang? |
| Payoff dan penutup | Pemenang ketahuan dari benda di tangannya. Tanpa kilas balik panjang. | Benda apa, di tangan siapa? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 30% sampai 65% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 50% |
| panjang shot tengah (dtk) (`shot`) | 1,2 sampai 3,2 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 55% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 15% sampai 70% |
| waktu badan semua orang tenang (`diam`) | 20% sampai 70% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,16 sampai 0,45 |
| bagian gambar yang gelap (`gelap`) | 5% sampai 55% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,2 |

## Aksi (`aksi`)

**Janji genre ini kepada penonton**

- Rintangan yang memaksa cara baru: 3 kali.
- Satu tarikan napas sebelum puncak: 1 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Tujuan fisik dan garis akhirnya terlihat dulu. Tiap rintangan mengambil satu alat dari tokoh. | Apa yang hilang di tiap rintangan? |
| Narator dan dialog | Paling sedikit: tujuan dan batasnya. Dialog hanya perintah dan jawaban pendek. | Bisakah tujuannya dipahami tanpa kata? |
| Blocking dan jarak | Satu arah layar yang tetap. Jarak ke tujuan dan ke pengejar selalu terbaca. | Tokoh bergerak ke kiri atau ke kanan, dan kapan arahnya sengaja patah? |
| Akting dan gerak | Ancang, tindakan, akibat. Berat terasa dari kaki. Lelah bertambah di badan. | Apa yang sudah tidak kuat ia lakukan di rintangan ketiga? |
| Kamera | Bergerak karena tokohnya bergerak, sedikit mendahului atau tertinggal. Kena dan akibatnya dalam satu gambar. | Di shot mana kamera harus berhenti supaya pukulannya terasa? |
| Lensa dan fokus | Lebar untuk kecepatan dan letak, sempit untuk satu benturan. | Shot lebar mana yang mengingatkan siapa di mana? |
| Cahaya dan warna | Bentuk badan terbaca dari siluetnya. Tiap tempat punya warna sendiri supaya kemajuannya terasa. | Apakah tindakan masih terbaca bila gambarnya sekecil perangko? |
| Tempo dan penyuntingan | Pendek dan langsung bergerak, potong di tengah gerak. Satu shot panjang sebelum puncak dan setengah detik sesudah benturan besar. | Di mana penonton boleh bernapas? |
| Bunyi dan hening | Benturan berlapis: ancang, kena, sisa. Lapisan lain mengalah saat kena. | Benturan mana yang paling berat, dan apa yang diam sesaat sebelumnya? |
| Teks layar | Hampir tidak ada selama gerak cepat. | Kata mana yang benar-benar perlu dibaca saat orang berlari? |
| Bahan, udara, dan benda | Benda yang bisa patah, licin, atau roboh, dan tetap rusak sesudahnya. | Bekas apa yang tertinggal di tempat yang dilewati? |
| Payoff dan penutup | Menang di badan dan kalah di hal lain, atau sebaliknya. Diam sesudah geraknya selesai. | Apa yang terlihat ketika semuanya berhenti? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 50% sampai 95% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 6 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 60% |
| panjang shot tengah (dtk) (`shot`) | 0,7 sampai 2,2 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2,5 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1 |
| waktu dengan muka besar di layar (`dekat`) | paling banyak 40% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 16 |
| waktu dengan kamera bergerak (`kamera`) | 35% sampai 95% |
| waktu badan semua orang tenang (`diam`) | paling banyak 45% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,12 sampai 0,5 |
| bagian gambar yang gelap (`gelap`) | paling banyak 60% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,2 |

## Panik dan bertahan hidup (`panik`)

**Janji genre ini kepada penonton**

- Persediaan yang berkurang dan terlihat: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Satu ruang, satu masalah, hitungan yang terlihat. Yang paling tidak siap harus memimpin. | Apa yang dihitung, dan di mana hitungannya terlihat? |
| Narator dan dialog | Menyebut apa yang tersisa. Dialog terpotong, tidak menyelesaikan kalimat. | Kalimat mana yang diputus oleh kejadian? |
| Blocking dan jarak | Ruangnya mengecil: orang terdorong ke sudut atau saling berhimpit. Jalan keluar terlihat dan tertutup. | Berapa ruang yang tersisa di awal dan di akhir? |
| Akting dan gerak | Mulai menahan, baru pecah. Gemetar hanya sesudah kejadian. Tangan salah memegang, lalu memaksa pelan. | Kapan ia pertama kali kehilangan kendali atas tangannya? |
| Kamera | Dekat, ikut bernapas, terkurung bersama mereka. Guncang hanya bila ruangnya terguncang. | Kapan kamera menjadi lebih tenang daripada orangnya? |
| Lensa dan fokus | Lebar dari dekat supaya dindingnya terasa menekan; satu detail sempit untuk hitungannya. | Dinding mana yang selalu ada di tepi gambar? |
| Cahaya dan warna | Sumber darurat yang tidak bisa diandalkan. Terangnya ikut habis. | Berapa lama lagi cahayanya bertahan? |
| Tempo dan penyuntingan | Tidak rata: rapat saat mencoba, berhenti saat gagal. Sisakan tangga untuk naik. | Seberapa tenang detik ke-10 dibanding detik ke-45? |
| Bunyi dan hening | Napas dan bunyi benda menggantikan musik. Satu bunyi luar memberi harapan atau ancaman. | Bunyi apa yang mereka tunggu? |
| Teks layar | Pendek. Hitungan tersisa cukup dilihat di benda. | Apakah angkanya sudah terbaca di gambar? |
| Bahan, udara, dan benda | Air, asap, debu, logam yang berderit; semuanya meninggalkan bekas di baju dan kayu. | Permukaan mana yang berubah paling jelas? |
| Payoff dan penutup | Lega pada satu bunyi atau satu napas, lalu hitung siapa yang ada. | Bunyi atau napas siapa yang mengakhirinya? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 80% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 45% |
| panjang shot tengah (dtk) (`shot`) | 1 sampai 3 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2,2 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| bunyi atau suara yang mendahului gambarnya (jumlah) (`mendahului`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 25% sampai 75% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 12 |
| waktu dengan kamera bergerak (`kamera`) | 30% sampai 90% |
| waktu badan semua orang tenang (`diam`) | 10% sampai 60% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,06 sampai 0,32 |
| bagian gambar yang gelap (`gelap`) | 15% sampai 80% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,18 |

## Perang (`perang`)

**Janji genre ini kepada penonton**

- Tugas berbenturan dengan nurani: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Satu orang kecil dengan satu tugas. Musuh terlihat sebagai manusia pada saat paling tidak tepat. | Perintah apa yang harus ia langgar atau jalankan? |
| Narator dan dialog | Menyebut tugasnya, bukan sejarahnya. Perintah lebih pendek daripada keraguannya. | Kata apa yang tidak ada dalam perintah itu? |
| Blocking dan jarak | Orang kecil di tempat yang rusak. Lawan sejajar dan sedekat orang biasa ketika kebenarannya terlihat. | Seberapa dekat ia harus berada untuk melihat muka lawannya? |
| Akting dan gerak | Lelah lebih dulu daripada takut. Pekerjaan tangan yang diulang karena terlatih, lalu gagal sekali. | Gerak terlatih apa yang tidak sanggup ia selesaikan? |
| Kamera | Setinggi orangnya, tidak pernah memamerkan. Akibat lebih lama daripada ledakannya. | Apa yang tidak perlu diperlihatkan? |
| Lensa dan fokus | Lebar untuk kesepian, dekat untuk tangan dan benda kecil. | Benda kecil mana yang lebih berat daripada pemandangannya? |
| Cahaya dan warna | Pudar, berdebu, sumber jauh. Warna hidup hanya pada satu benda pribadi. | Benda apa yang masih berwarna? |
| Tempo dan penyuntingan | Keras dan pendek, lalu sangat panjang. Heningnya yang diingat. | Di detik berapa semuanya berhenti? |
| Bunyi dan hening | Bunyi jauh mendahului akibatnya. Sesudah yang paling keras, hening dan satu bunyi kecil. | Bunyi kecil apa yang tersisa? |
| Teks layar | Polos. Tidak ada kata yang ditekan pada saat kehilangan. | Apakah teks membuatnya terasa seperti pidato? |
| Bahan, udara, dan benda | Lumpur, debu, kain sobek, kayu hangus. Kerusakannya menetap. | Bekas mana yang dibawa sampai gambar terakhir? |
| Payoff dan penutup | Benda biasa yang tertinggal. Tidak ada kemenangan yang dirayakan. | Benda siapa yang tidak diambil lagi? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 40% sampai 85% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 50% |
| panjang shot tengah (dtk) (`shot`) | 1,2 sampai 4 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2,5 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| bunyi atau suara yang mendahului gambarnya (jumlah) (`mendahului`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,5 |
| waktu dengan muka besar di layar (`dekat`) | 15% sampai 60% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 15% sampai 70% |
| waktu badan semua orang tenang (`diam`) | 20% sampai 75% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,1 sampai 0,36 |
| bagian gambar yang gelap (`gelap`) | 10% sampai 70% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,16 |

## Fiksi ilmiah (`scifi`)

**Janji genre ini kepada penonton**

- Aturan alat: dipahami, dipakai, lalu menagih: 3 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Satu alat dengan satu aturan, dipahami dari sekali pemakaian. Dipakai untuk keinginan yang manusiawi, lalu aturannya menagih. | Bisakah aturannya ditunjukkan dalam satu tindakan? |
| Narator dan dialog | Menjelaskan akibat, bukan cara kerja. Tokoh memakai alat itu seperti benda biasa. | Kalimat mana yang terdengar seperti buku petunjuk dan harus dibuang? |
| Blocking dan jarak | Alat ada di antara dua orang dan mengubah jarak mereka. | Bagaimana jarak mereka berubah tiap kali alat dipakai? |
| Akting dan gerak | Kebiasaan memakai alat terlihat: cara menekan, menunggu, menghindar. Keraguan muncul di tangan. | Kapan tangannya berhenti sebelum memakai alat itu lagi? |
| Kamera | Bidikan yang sama setiap kali alat dipakai, dengan satu perbedaan. | Apa yang berbeda pada pemakaian ketiga? |
| Lensa dan fokus | Rapi dan geometris; alatnya selalu berukuran jelas terhadap orangnya. | Seberapa besar alat itu dibanding mukanya di awal dan akhir? |
| Cahaya dan warna | Alat punya warna cahaya sendiri yang mengenai muka. Dunia lain di sekitarnya biasa. | Muka siapa yang diterangi alat itu di akhir? |
| Tempo dan penyuntingan | Tertib, lalu keteraturannya retak. | Di pemakaian keberapa iramanya berubah? |
| Bunyi dan hening | Satu bunyi khas alat, selalu sama, sampai sekali tidak. | Apa arti bunyi itu ketika terakhir terdengar? |
| Teks layar | Bersih. Tidak ada istilah yang perlu dijelaskan. | Kata mana yang tidak dimengerti orang yang baru membuka videonya? |
| Bahan, udara, dan benda | Alat buatan tangan dari dunia yang sama: kayu, kuningan, kaca, bekas pakai. | Bagian mana dari alat itu yang paling sering disentuh? |
| Payoff dan penutup | Alat bekerja persis seperti yang dijanjikan, dan itulah masalahnya. | Gambar mana yang memperlihatkan harganya? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 75% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 50% |
| panjang shot tengah (dtk) (`shot`) | 1,6 sampai 4,2 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 1,8 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 55% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 10% sampai 60% |
| waktu badan semua orang tenang (`diam`) | 30% sampai 80% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,1 sampai 0,45 |
| bagian gambar yang gelap (`gelap`) | 5% sampai 70% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,18 |

## Fantasi dan dongeng (`fantasi`)

**Janji genre ini kepada penonton**

- Saat takjub, cukup sekali: 1 kali.
- Harga keajaiban: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Hanya satu hal yang ajaib. Harganya kecil di awal dan pribadi di akhir. | Apa yang dibayar pertama kali, dan apa yang terakhir? |
| Narator dan dialog | Bercerita seolah ini biasa, dengan irama lisan. Tidak menjelaskan sejarah dunia. | Kalimat mana yang terdengar seperti diceritakan sebelum tidur? |
| Blocking dan jarak | Yang ajaib punya tempatnya sendiri; orang harus melangkah ke sana dan kembali. | Batas apa yang diseberangi, dan apakah ia sadar menyeberang? |
| Akting dan gerak | Takjub dari badan yang lupa bergerak. Makhluk ajaib punya satu kebiasaan yang tetap. | Apa yang lupa ia pegang ketika takjub? |
| Kamera | Sudut rendah seukuran anak untuk takjub, sejajar ketika harganya ditagih. | Dari tinggi siapa cerita ini dilihat? |
| Lensa dan fokus | Lebar dan berlapis depan-tengah-belakang; dekat pada benda ajaibnya. | Lapisan mana yang menyimpan rahasia? |
| Cahaya dan warna | Dunia biasa bersumber biasa. Yang ajaib membawa warna yang tidak dimiliki benda lain. | Warna apa yang hanya muncul bersama keajaiban? |
| Tempo dan penyuntingan | Mengalir seperti bercerita. Dua sampai tiga detik untuk takjub, sekali saja. | Di mana waktu boleh berhenti? |
| Bunyi dan hening | Keajaiban terdengar dari bahan yang nyata: daun, kaca, air. Bukan kilau elektronik. | Bunyi bahan apa yang menjadi suara keajaibannya? |
| Teks layar | Tenang dan kecil saat takjub. | Apakah gambar takjubnya bebas dari teks? |
| Bahan, udara, dan benda | Bahan kerajinan yang jelas asalnya; yang ajaib dari bahan yang berbeda. | Dari bahan apa keajaibannya dibuat? |
| Payoff dan penutup | Pertukaran yang adil tetapi menyakitkan, terlihat pada benda atau orang yang tidak ada lagi. | Apa yang kosong di gambar terakhir? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 30% sampai 70% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 65% |
| panjang shot tengah (dtk) (`shot`) | 1,8 sampai 4,6 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 1,8 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 50% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 15% sampai 70% |
| waktu badan semua orang tenang (`diam`) | 25% sampai 75% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,16 sampai 0,52 |
| bagian gambar yang gelap (`gelap`) | paling banyak 55% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,16 |

## Pertandingan (`pertandingan`)

**Janji genre ini kepada penonton**

- Keunggulan berbalik: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Syarat menang jelas dalam satu tindakan. Keunggulan berbalik dua kali. Alasannya lebih besar daripada pialanya. | Kenapa kalah tidak mungkin baginya? |
| Narator dan dialog | Skor dan taruhannya, singkat. Lawan berbicara lewat permainannya. | Apakah skor bisa dilihat tanpa disebut? |
| Blocking dan jarak | Dua sisi yang tetap, garis di tengah, penonton atau pelatih di satu sisi. | Siapa kiri, siapa kanan, dan kapan garisnya dilanggar? |
| Akting dan gerak | Ritual sebelum mulai, lelah yang bertambah, satu tipuan badan. | Kebiasaan kecil apa yang berubah ketika ia mulai kalah? |
| Kamera | Bidikan lebar yang konsisten untuk keadaan, dekat untuk keputusan. | Bidikan mana yang menjadi papan skornya? |
| Lensa dan fokus | Lebar untuk lapangan, sempit untuk mata dan tangan. | Kapan lapangannya menghilang dan tinggal dua orang? |
| Cahaya dan warna | Terang dan jelas, dua pihak berbeda warna. | Bisakah kedua pihak dibedakan dari siluet dan warnanya saja? |
| Tempo dan penyuntingan | Irama permainan menjadi iramanya, merapat, lalu waktu melebar pada saat penentu. | Pukulan atau langkah mana yang melebarkan waktu? |
| Bunyi dan hening | Bunyi permainan sebagai ketukan, penonton sebagai pasang surut. Hening sebelum penentu. | Bunyi apa yang menggantikan musiknya? |
| Teks layar | Skor hanya bila tidak terlihat di gambar. | Benda apa yang bisa menjadi skor? |
| Bahan, udara, dan benda | Alat pertandingan yang aus di satu sisi, papan bergaris, debu di lantai. | Alat siapa yang lebih tua? |
| Payoff dan penutup | Yang diputuskan bukan hanya siapa menang. | Apa yang dilakukan pemenang sesudah semua orang berhenti melihat? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 80% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 4 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 65% |
| panjang shot tengah (dtk) (`shot`) | 0,9 sampai 2,8 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2,5 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1 |
| waktu dengan muka besar di layar (`dekat`) | 10% sampai 50% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 25% sampai 85% |
| waktu badan semua orang tenang (`diam`) | 5% sampai 55% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,24 sampai 0,6 |
| bagian gambar yang gelap (`gelap`) | paling banyak 40% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,18 |

## Balas dendam dan keadilan (`dendam`)

**Janji genre ini kepada penonton**

- Kesempatan membalas, lalu fakta yang membuatnya mahal: 2 kali.

| Aspek | Prinsip | Pertanyaan untuk naskahmu |
|---|---|---|
| Struktur dan beat | Ketidakadilan dalam satu tindakan. Kesempatan membalas datang, lalu satu fakta membuatnya mahal. | Fakta apa yang membuat penonton berhenti ingin pembalasan? |
| Narator dan dialog | Menyebut kejadian lama dalam satu kalimat. Makin marah tokohnya, makin pelan bicaranya. | Kalimat paling pelan mana yang paling mengancam? |
| Blocking dan jarak | Yang berkuasa duduk atau lebih tinggi; kedudukannya bertukar tanpa seorang pun berteriak. | Kapan tinggi mereka bertukar di layar? |
| Akting dan gerak | Tertahan. Tangan tenang yang terlalu tenang. Lawan mengenalinya terlambat. | Gerak kecil apa yang memperlihatkan bahwa ia sudah lama menunggu? |
| Kamera | Diam menatap. Sudut rendah atau tinggi berpindah bersama kekuasaan. | Siapa yang dilihat dari bawah di awal dan di akhir? |
| Lensa dan fokus | Sempit dan sabar pada muka; satu bidikan lebar yang memperlihatkan jarak di antara keduanya. | Apa yang ada di meja di antara mereka? |
| Cahaya dan warna | Keras dari samping, separuh muka gelap. Sisi yang gelap berpindah orang. | Muka siapa yang makin terang ketika kebenaran keluar? |
| Tempo dan penyuntingan | Panjang dan terukur. Potongan pendek hanya pada saat kejadian lama atau keputusan. | Berapa lama ia boleh menatap sebelum menjawab? |
| Bunyi dan hening | Satu bunyi dari kejadian lama kembali di ruangan sekarang. | Bunyi apa yang membuat lawannya berhenti? |
| Teks layar | Polos, kecil, dingin. | Kata mana yang cukup diucapkan tanpa ditekan? |
| Bahan, udara, dan benda | Benda bukti yang disimpan lama; bekasnya cocok dengan sesuatu di ruangan. | Benda apa yang ia bawa sejak hari itu? |
| Payoff dan penutup | Pilihan yang mengubah arti kemenangan, terlihat pada apa yang ia letakkan atau bawa pergi. | Apa yang ia tinggalkan di meja? |

| Ukuran | Patokan |
|---|---|
| bagian video tanpa ucapan (`hening`) | 35% sampai 75% |
| shot tanpa ucapan per menit (`shotHening`) | sedikitnya 3 |
| bagian ucapan yang dibawa narator (`narator`) | paling banyak 40% |
| panjang shot tengah (dtk) (`shot`) | 1,8 sampai 4,6 |
| shot terpanjang dibagi terpendek (`ragamShot`) | sedikitnya 2 |
| hening yang dirancang (jumlah) (`senyap`) | sedikitnya 1 |
| detik tanpa kata di ujung video (`akhir`) | sedikitnya 1,2 |
| waktu dengan muka besar di layar (`dekat`) | 25% sampai 70% |
| jenis ukuran bidikan (`skala`) | sedikitnya 3 |
| jarak lensa terlebar dan tersempit (derajat) (`lensa`) | sedikitnya 14 |
| waktu dengan kamera bergerak (`kamera`) | 5% sampai 50% |
| waktu badan semua orang tenang (`diam`) | 40% sampai 90% |
| terang rata-rata (0 hitam, 1 putih) (`terang`) | 0,08 sampai 0,32 |
| bagian gambar yang gelap (`gelap`) | 15% sampai 75% |
| beda bagian terang dan gelap (`kontras`) | sedikitnya 0,2 |
