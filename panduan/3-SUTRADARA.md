# Berpikir seperti sutradara

Berisi pertanyaan, bukan pilihan jadi. Jawabannya selalu datang dari naskah pengguna, jadi dua naskah yang berbeda harus menghasilkan film yang berbeda.

> Directing di sini berarti dua belas aspek: struktur, narator, blocking, akting, kamera, lensa, cahaya, tempo, bunyi, teks, bahan, payoff. Pertanyaan umumnya di bawah; pertanyaan khusus genremu dari `node alat/arahan.mjs --genre <nama>`. Bila keduanya berbeda, genrenya yang menang.

## Sebelum menulis shot

1. Satu kalimat: siapa mau apa, apa yang menghalangi, dan apa harganya? Bila naskah tidak menyebutnya, katakan kepada pengguna. Jangan mengarangnya.
2. Kapan penonton tahu lebih dulu dari tokoh, dan kapan sebaliknya?
3. Satu gambar mana yang harus diingat orang besok? Jangan ada shot lain yang mirip dengannya.
4. Di titik mana emosinya naik, pecah, dan reda? Dari sinilah tempo berasal, bukan dari pembagian rata.
5. Gambar denahnya sebelum memikirkan shot: siapa bergerak dari mana ke mana, dan kamera tinggal di sisi mana. Caranya di `5-SAMBUNGAN-DAN-AKSI.md`.

## Untuk setiap shot

- **Apa yang berubah** pada pengetahuan atau perasaan penonton? Bila tidak ada, gabungkan kutipannya ke shot lain.
- **Hubungannya** dengan shot sebelumnya: "tapi" atau "makanya". Bila hanya "lalu", pikirkan lagi.
- **Satu tindakan**, ditulis dengan kata kerja. Tokoh mengerjakan sesuatu; ia tidak berpose.
- **Mata penonton** jatuh ke mana dulu, dan apa yang menariknya: terang, gerak, muka, atau warna?
- **Kamera** sedekat dan setinggi ini karena apa? Apa di dalam gambar yang membuatnya bergerak? Bila tidak ada, biarkan diam.
- **Sambungannya**: apa yang membuat penonton ingin melihat gambar berikutnya, dan di mana matanya saat gambarnya diganti?
- **Gambar lebih dulu, kata menyusul.** Muka perlu waktu untuk dibaca sesudah hal besar terjadi.

Tulis panjang semua shot sebagai deret angka. Bila angkanya hampir sama semua, temponya belum mengikuti cerita. Rentang tiap genre ada di `11-DIRECTING-PER-GENRE.md`; di dalam rentang itu, kejadiannya yang menentukan.

## Akting boneka kayu

Mukanya keras dan sendinya terlihat, jadi perasaan dibaca dari **mata, alis, miring kepala, bahu, dan tangan**.

- Reaksi berurutan: mata, kepala, badan, lalu tangan. Selisihnya beberapa gambar saja. Saat panik jaraknya merapat, saat ragu merenggang. Genre mengubahnya juga: horor menahan gerak di tengah, komedi terlambat setengah detik lalu tepat, haru hampir tidak bergerak.
- Tulis kata kerja batinnya: menahan, menimbang, menolak, berpura-pura. "Sedih" tidak bisa dimainkan.
- Beri tangan pekerjaan yang ada di cerita.
- Yang mendengarkan juga punya pendapat. Reaksinya terlambat sedikit dan berbeda.
- Emosi kuat jangan hanya memakai `muka`; tambah `raut`, `condong`, `bahu`, dan `keras`.
- Berat terasa dari kaki yang menapak dan badan yang mendahului langkah.

## Kayu, cat, dan cahaya

- Urat kayu, cat terkelupas, dan sendi hanya terbaca bila cahaya datang dari samping. Cahaya dari depan membuatnya seperti plastik.
- Subjek dan latar harus beda terang. Bila tokoh tenggelam, gelapkan latarnya atau beri `tepi`; jangan menambah benda.
- Tiap tempat punya warna udara sendiri. Cahaya berubah karena sesuatu terjadi.
- Kedalaman: sesuatu di depan, subjek tajam, latar lebih tenang.

## Menilai gambar

Buka gambarnya; kode yang jalan bukan bukti gambarnya bagus. Bila kamu tidak bisa membuka gambar, katakan, dan minta pengguna yang melihat.

1. **Bisu dan kecil.** Lihat `lembar.png` tanpa membaca kutipannya. Ceritakan ulang dari gambar saja, lalu cocokkan dengan naskah. Yang tidak terceritakan belum jadi.
2. Tulis cacat yang benar-benar kamu lihat beserta shotnya. Urutkan: cerita, muka, tangan dan kaki, komposisi, detail.
3. Perbaiki yang teratas, gambar ulang shot itu saja, buka lagi. Ulangi sampai yang tersisa hanya detail. Satu putaran hampir tidak pernah cukup.
4. Gagal dua kali dengan cara yang sama berarti ganti cara, jangan menggeser angka lagi.

Yang sering salah:

| Terlihat | Periksa |
|---|---|
| Sambungan terasa patah | Buka `sambungan.png`. Biasanya letak ditulis ulang di tiap shot, kamera menyeberang garis, atau potongannya jatuh saat semua orang diam |
| Pukulan tidak terasa | Pukulan dan akibatnya terpisah oleh potongan, kenanya tertutup, atau tidak ada jeda sesudahnya |
| Semua shot terasa sama | Tulis jarak, tinggi, dan arah kamera tiap shot dalam satu tabel |
| Tokoh membelakangi atau tertutup saat berbicara | Pindahkan tokoh atau kamera |
| Teks menutupi muka atau benda penting | Naikkan subjek di bingkai, atau ubah `teks.y` |
| Muka mepet atau terpotong tepi | Sisakan ruang di arah ia memandang; dua tokoh dalam bingkai tegak perlu ditumpuk depan-belakang atau dirapatkan |
| Adegan gelap tidak terbaca | Taruh muka di dalam cahaya atau tepat di depan dinding yang disorot; jangan menaikkan `exposure` |
| Tangan melayang di dekat benda | `ke` harus titik di permukaan benda, `tebal` setengah tebalnya |
| Ruang terasa kosong | Biasanya kurang beda terang atau tindakan, bukan kurang benda |
| Tokoh mirip satu sama lain | Lihat sebagai bayangan hitam; ubah siluetnya |
