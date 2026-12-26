# Adegan, sambungan, dan aksi

Baca sebelum menulis shot. Berkas ini menjelaskan apa yang alatnya bisa lakukan; tempat, jalur, dan kejadiannya tetap dari naskah.

## Satu adegan, satu waktu

Penonton merasa gambarnya patah bila orang, benda, atau pintu berubah tepat di potongan. Itu terjadi kalau letaknya ditulis ulang di tiap shot. Karena itu semua shot yang terjadi di tempat dan waktu yang sama masuk ke **satu adegan**:

- `adegan/<id>.js` menulis apa yang terjadi, dari awal sampai akhir: siapa di mana, bergerak ke mana, memegang apa, pintu dan lampu bagaimana.
- `shot/<id>.js` hanya memilih dari mana kita melihat.

```json
"adegan": [{ "id": "<id>", "tempat": "<id tempat>", "tokoh": ["<id>"], "denah": "<siapa di mana, bergerak ke mana, kamera di sisi mana>" }],
"shot": [{ "id": "s02", "adegan": "<id>", "sambung": "<kenapa potongannya jatuh di sini>", "kutipan": ["..."], "sebab": "..." }]
```

Shot beradegan tidak perlu `tempat` dan `tokoh`. Waktunya melanjutkan shot sebelumnya di adegan itu dengan sendirinya. Yang boleh diatur:

| Isian shot | Arti |
|---|---|
| `sambung` | Wajib sejak shot kedua. Satu kalimat alasan, atau `{ "alasan": "...", "tersembunyi": true, "cocok": ["a", "b"], "mencolok": true }` |
| `waktu` | Detik adegan saat shot mulai. Hanya bila memang melompat atau mengulang |
| `loncat` | Bagaimana penonton tahu waktunya melompat. Wajib bila `waktu` meloncat |
| `laju` | 0,1–3. Di bawah 1 = gerak lambat. Tidak bisa bila tokohnya sedang berbicara |

```js
// adegan/<id>.js : detik di sini adalah detik adegan
export default ({ berdiri, jalan, rangkai, ucap, mulai }) => {
  const kata = ucap('<id ucapan>'), masuk = mulai('<id shot>');
  const badan = rangkai('<id>', [
    { mulai: 0, gerak: berdiri('<id>', { di: [0, 0] }) },
    { mulai: kata.selesai, gerak: (akhir) => jalan('<id>', { dari: akhir.di, ke: [1, 0.5] }) }]);
  return (t) => ({ tokoh: { '<id>': { tubuh: badan } }, dunia: { pintu: 0 } });
};
// shot/<id>.js : detik di sini adalah detik shot
export default ({ lama }) => (t, S) => ({ kamera: { pos: [0, 1.4, 3], lihat: S.mata('<id>'), fokus: '<id>' } });
```

`ucap` dan `mulai` di adegan memberi detik adegan, jadi gerak tetap tepat bila panjang shot berubah. `rangkai` menyambung beberapa gerak menjadi satu tubuh; `akhir` berisi `di`, `hadap`, dan `y` tempat gerak sebelumnya berhenti. Ia menolak tubuh yang berpindah atau berputar sendiri. `S` membaca keadaan adegan: `S.di`, `S.mata`, `S.dada`, `S.hadap` (id, lalu geser detik), `S.dunia`, `S.w`. Contoh `S.di('<id>', -0.15)` membuat kamera tertinggal sedikit di belakang geraknya.

Benda yang dibawa: beri nama di `dunia.js` (`benda.name = '<nama>'`), lalu `bawa: { benda: '<nama>', tangan: 'kanan', di: [x, y, z], putar: [x, y, z] }` pada tokohnya. `di` dihitung dari pergelangan: y ke arah jari, z ke arah telapak.

## Rencanakan dulu, baru tulis

1. Gambar denahnya: ruang, jalur tiap orang, dan sisi tempat kamera tinggal.
2. Tulis kejadian adegan sebagai deret detik.
3. Untuk tiap potongan jawab: apa yang membuat penonton **ingin** melihat gambar berikutnya? Isinya masuk ke `sambung`.
4. Untuk tiap potongan jawab: di titik mana mata penonton saat gambarnya diganti, dan ada apa di titik itu pada gambar berikutnya?
5. `node alat/denah.mjs --cerita <id>` memperlihatkan jalur dan kamera dari atas, tanpa menggambar 3D. Buka gambarnya. Perbaiki di sini; jauh lebih murah.

## Menyambung dua gambar

Potongan biasa tetap yang utama. Yang membuatnya halus:

- **Potong di tengah gerakan.** Tangan mulai terangkat di satu gambar dan sampai di gambar berikutnya. Karena waktunya satu, geraknya otomatis nyambung; kamu hanya memilih detiknya.
- **Beri alasan.** Orang menoleh, lalu kita melihat yang ia lihat. Bunyi datang, lalu sumbernya terlihat.
- **Perpindahan harus terlihat.** Orang tidak boleh sampai di tempat lain tanpa berjalan. Bila perjalanannya membosankan, sembunyikan di belakang orang lain atau di luar gambar, tetapi tetap berlangsung.
- **Tetap di satu sisi.** Tarik garis antara dua orang; kamera yang menyeberang membuat kiri dan kanan tertukar.
- **Ubah dengan jelas.** Dua gambar yang hampir sama terasa seperti kaset rusak. Ubah sudut lebih dari 30 derajat atau besar bidikannya.

Penghubung lain, dipakai hanya bila ceritanya meminta. Yang mencolok paling banyak tiga dalam satu video:

| Penghubung | Caranya | Tanda |
|---|---|---|
| Kamera menerus | Satu shot, kamera berjalan lewat beberapa titik dengan `jalurKamera([[detik, { pos, lihat, lensa }], ...])` | tidak ada potongan |
| Potongan tersembunyi | Layar tertutup benda dekat, gelap, atau gerak sangat cepat di akhir shot dan awal shot berikutnya | `tersembunyi: true` |
| Sambungan bentuk | Benda berbeda atau sama, di titik layar dan ukuran yang sama. `bidik({ pada, tinggi, besar, di: [x, y], arah, naik, lensa })` menghitung kameranya: `besar` bagian tinggi layar, `di` titik layar | `cocok: ["benda lama", "benda baru"]` |
| Dunia berubah sendiri | Dinding bergeser, lantai berputar, latar turun, seperti panggung kayu | `tempatLain`, di bawah |
| Suara menyeberang | Suara berikutnya masuk sebelum gambarnya, atau suara lama terus di gambar baru | `di` negatif atau `lewat` |

**Dunia berubah.** Adegan boleh memuat tempat kedua: `"tempatLain": ["<id tempat>"]`. Dari adegan, kembalikan `panggung: { '<id tempat>': { di: [x, y, z], putar, miring, skala, tampak } }` untuk menggesernya, dan `menuju: { tempat: '<id>', k: 0..1 }` untuk memindahkan cahayanya. Kedua tempat digambar sekaligus, jadi rendernya lebih lama; pakai seperlunya.

**Suara menyeberang.** `"ucapan": [{ "id": "l02", "di": -0.4 }]` mulai 0,4 detik sebelum shotnya. `"ucapan": [{ "id": "l02", "lewat": 0.5 }]` terus 0,5 detik ke shot berikutnya. `bunyi` juga boleh ber-`di` negatif, dan `latar` menerima `"geser": [maju, mundur]`. Mulut tokoh tetap cocok di kedua shot.

## Aksi

Tulis **kapan dan di mana kejadiannya**; ancang-ancang, tumpuan, dan pulihnya dihitung dari situ. Semua dipakai di dalam `rangkai`, dan `kena` serta `mulai` di dalamnya dihitung dari awal gerak itu.

| Fungsi | Isian |
|---|---|
| `lari(id, {...})` | `dari, ke, lewat?, lama?, awal?, akhir?`. `awal`/`akhir: 'lari'` bila sudah atau masih berlari |
| `putar(id, {...})` | `di, hadap: [dari, ke], lama?, y?`. Berputar dengan melangkah. Setengah putaran wajar 0,9 sampai 1,3 detik; di bawah itu ditandai |
| `langkah(id, {...})` | `dari, ke, hadap?, mulai?, lama?`. Satu dua langkah kecil: mundur, menepi, mendekat. Badannya tetap menghadap `hadap` |
| `lompat(id, {...})` | `dari, ke, tinggi?, y?, yKe?, laju?`. `laju` diisi bila ia datang sambil berlari. Hasilnya punya `tolak` dan `mendarat` |
| `jatuh(id, {...})` | `di, hadap, kena, arah?, lama?, lanjut?`. Roboh seperti papan; `arah` 0 ke depan, 3,14 ke belakang. `lanjut: true` bila ia sudah kehilangan imbang |
| `pukul(id, {...})` | `di, hadap, kena, sasaran: [x, y, z] atau fungsi, tangan?, maju?` |
| `dorong(id, {...})` | sama, dua telapak |
| `terhuyung(id, {...})` | `di, hadap, kena, arah: [x, z], kuat?, roboh?`. `roboh: true` bila ia tidak akan pulih: badannya terus condong sampai `jatuh` dengan `lanjut: true` mengambil alih sekitar 0,2 detik sesudah kena, `lebur: 0.14`. Tanpa itu ia tegak lagi dulu, dan pukulannya terasa lemah |
| `hindar(id, {...})` | `di, hadap, kena, arah?, turun?: 0..1` |
| `lemparan({...})` | `dari, ke, lepas, tiba, simpan?` → lintasan `L`; letak bendanya `L.at(t)` |
| `lempar`, `tangkap` | `di, hadap, lemparan: L, tangan?` |

`lepas` dan `tiba` harus memakai waktu yang sama dengan geraknya. Bila `L` ditulis dalam detik adegan, mulai geraknya dari 0 atau geser `at`-nya.

Gerak yang tidak ada di sini tetap bisa ditulis sendiri. Bila sasaran di luar jangkauan atau jaraknya mustahil, pesan galatnya menyebut angkanya.

**Benturan.** Kembalikan `{ at, benturan: [...] }` dari adegan:

`{ di, pada: [x, y, z], arah: [x, y, z], kuat, serpih, debu, bunyi, tahan, guncang }`

Badan tertahan sesaat, kamera terguncang, serpihan dan debu terlempar lalu tetap tergeletak, dan bunyinya jatuh di detik yang sama. `kuat` 0,4 pendaratan ringan, 1 dorongan keras, 1,7 roboh. `serpih: false` atau `debu: false` mematikannya; warna dan jumlah diisi `{ warna, jumlah }`. Hanya untuk yang benar-benar kena. Bila semuanya keras, tidak ada yang terasa keras.

**Tempo aksi.**

1. Perlihatkan ruangnya lebih dulu: siapa di mana, dan bahayanya di sebelah mana.
2. Pukulan dan akibatnya dalam satu gambar. Potong sebelum ancang-ancang atau sesudah pulih, bukan tepat di kenanya.
3. Shot boleh makin pendek menuju puncak, asal mata tidak harus mencari. Taruh hal penting berikutnya di titik layar yang sama.
4. Sesudah benturan terbesar, diam sekitar setengah detik.
5. Di layar tegak, arahkan geraknya mendekat atau menjauh dari kamera. Gerak menyamping cepat keluar bingkai.

## Memeriksa sambungan

`node alat/periksa.mjs` menulis `out/<id>/periksa/sambungan.png`: gambar terakhir dan pertama tiap potongan, berdampingan. **Buka dan lihat setiap pasang sebelum merender.** Tanyakan: orangnya masih orang yang sama di tempat yang sama? Mata harus lari ke mana?

`TAHAN` untuk orang yang berpindah sendiri, benda hilang, pintu berubah, dan waktu yang melompat tanpa alasan. `PERHATIAN` untuk garis yang diseberangi, arah gerak terbalik, gambar kembar, bentuk yang meleset, dan benturan yang tertutup atau di luar gambar. Pemeriksa juga memberi tahu bila benda melintang di depan mulut atau mata, dan bila teks menimpa muka siapa pun. `PERHATIAN` yang disengaja dijawab lewat `abaikan` (`10-RENDER-DAN-MUTU.md`).
