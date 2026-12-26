# Membangun adegan yang belum pernah ada

> ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA. BUKAN TEMPLATE SCENE.

Bagian terpenting di paket ini. Setiap cerita mendapat tempat, benda, tokoh, letak, gerak, dan kamera yang dibuat untuk cerita itu. Tidak ada adegan jadi untuk dipilih, dan memang tidak perlu dicari.

**Ujiannya:** ganti naskahnya dengan naskah lain. Bila gambar yang sama masih cocok, adegan itu belum dibangun dari cerita. Ulangi dari langkah 1.

## Urutan

Sebelum langkah 1, `genre` dan `arahan` di `cerita.json` sudah terisi (`11-DIRECTING-PER-GENRE.md`). Tiap langkah di bawah membuka lagi aspek yang bersangkutan: set membaca `bahan`, blocking membaca `blocking`, dan seterusnya.

Kerjakan berurutan, dan pakai urutannya untuk **seluruh film sekaligus**: semua tempat dan tokoh dalam bentuk kasar, lalu semua adegan dan shot, lalu rinciannya. Kamera yang ternyata salah jauh lebih murah diketahui sebelum benda-bendanya diukir. Tiap langkah ada gambar yang harus dibuka sebelum lanjut.

Sesudah menulis berkas mana pun, `node alat/periksa.mjs --cerita <id> --naskah-saja` menyebut semua salah tulis dalam sekitar satu detik. Sesudah semua shot berdiri, pakai `--susunan`.

### 1. Dari kalimat ke kebutuhan

Untuk tiap kalimat naskah tulis lima hal: **siapa berbuat apa** (kata kerja), **benda** yang harus terlihat, **siapa bereaksi**, **dari mana cahayanya**, dan **apa yang berubah** sesudahnya. Daftar benda dan tempat di dunia.js berasal dari sini. Yang tidak muncul di daftar tidak perlu dibuat.

### 2. Denah sebelum bangunan

Gambar ruang dari atas dalam meter: di mana benda yang disentuh, jalur tiap orang, sisi tempat kamera tinggal. Pilih letak benda dari **gerak yang dibutuhkan cerita**: orang yang ragu perlu jarak untuk ditempuh; orang yang bersembunyi perlu benda setinggi badannya. Baru kemudian dindingnya.

### 3. Set: ruang yang utuh

- Lantai, dan dinding di **semua sisi yang bisa terlihat** dari kamera mana pun yang kamu rencanakan, termasuk kamera balik. Yang boleh kosong hanya sisi tempat kamera berdiri dan langit-langit.
- Tiga lapis: sesuatu di depan (0,8 sampai 1,5 m dari kamera, di tepi gambar), tempat kejadian, dan sesuatu di belakang yang memberi tahu dunia berlanjut (pintu ke ruang lain, jendela, jalan).
- Bidang luas diberi `rinci`: petak, noda, sudut gelap. Jangan polos.
- Tanda pemakaian: benda sedikit miring, bekas goresan di dekat gagang, barang milik tokohnya. Pilih tiga yang menceritakan pemiliknya; bukan tiga puluh yang mengisi ruang.
- Ukuran nyata: pintu 2 × 0,85 m, meja 0,74 m, dudukan kursi 0,45 m, meja kerja 0,9 m. Tokoh dewasa 1,73 m.

Lihat: `node alat/lihat.mjs --cerita <id> --tempat <id> --kamera "x,y,z;x,y,z"`, dari depan **dan** dari arah balik.

### 4. Properti

- Susun dari bentuk dasar: `kotak`, `tabung`, `bola`, `Bentuk`, `kain`, dan geometri THREE apa pun. Enam sampai lima belas bagian biasanya cukup supaya bendanya dikenali.
- Sudutnya tumpul (isian terakhir `kotak`), karena kayu yang dipahat tidak pernah setajam pisau.
- Benda yang bergerak dibuat sebagai `Group` yang porosnya tepat di engsel, tuas, atau titik gantungnya. Gerakkan di `set(t, data)`.
- Benda yang disentuh atau dilihat punya titik bernama (`export const`), dipakai bersama oleh dunia, tangan, mata, dan kamera.
- Benda yang dibawa diberi `name` dan dipasang dengan `bawa`. Beri `name` juga pada benda besar dan yang dekat tangan, supaya temuan `periksa` menyebut namanya.

### 5. Tokoh

- Mulai dari siluet, bukan warna: bentuk rahang, tinggi, lebar, rambut atau topi, potongan baju. Lihat sebagai bayangan hitam; dua tokoh harus langsung terbedakan.
- Kerangka `dewasa` dan `anak` hanya titik mulai. Ubah `tinggi`, `lebar`, `bentuk`, `busana`, `warna`, dan `hias()`. Dua cerita tidak memakai orang yang sama, kecuali pengguna meminta sambungannya.
- Hewan, mesin yang berbicara, atau makhluk lain ditulis dengan `buat()`.

Lihat: `node alat/lihat.mjs --cerita <id> --tokoh <id>`.

### 6. Blocking

- Tulis satu berkas `adegan/<id>.js` untuk semua shot di tempat dan waktu yang sama. Letak orang hanya ditulis di sana.
- Layar tegak sempit: susun orang **depan dan belakang**, bukan berjajar. Dua orang berjajar hanya muat bila jaraknya di bawah 0,9 m.
- Jarak adalah cerita: 0,6 m akrab atau mengancam, 1,2 m berbicara, di atas 2,5 m asing. Kepala boneka lebar: dua orang yang berhadapan di bawah 0,55 m kepalanya saling masuk, kecuali yang satu miring atau menunduk.
- Seseorang berpindah tempat karena menginginkan sesuatu. Kalau tidak, biarkan ia diam.

Lihat: `node alat/denah.mjs --cerita <id>`. Kotak cokelat adalah perabot, lingkaran di sekeliling orang adalah ruang badannya (0,28 m). Ia menulis `DEKAT` bila jalurnya masuk atau menyerempet perabot. Sesudah shotnya jadi, `lihat --shot <id> --strip` memperlihatkan geraknya enam gambar per detik; pakai untuk shot yang paling banyak geraknya.

### 7. Akting

Urutannya selalu mata, muka, kepala, badan, tangan. Alat yang tersedia untuk tiap bagian:

| Bagian | Isian |
|---|---|
| Mata | `lihat`: titik, id tokoh, atau urutan. Mata sampai lebih dulu, kepala menyusul sendiri |
| Muka | `muka` untuk dasarnya, `raut` untuk campuran yang tidak bernama |
| Kepala | `miring`, `angguk` |
| Badan | `condong`, `puntir`, `bahu`, `tenaga` |
| Tangan | `kanan` / `kiri`: `ke` (titik di permukaan benda), `jari`, `telapak`, `genggam`, `tebal`, dan `k` untuk perjalanannya |
| Kaki | `berdiri jalan lari duduk jongkok tangga putar lompat`, disambung `rangkai` |
| Mulut | Otomatis dari rekaman; `keras` mengatur lebarnya |
| Pose apa pun | `mentah(P)`: akses langsung ke semua sendi |

Nama ekspresi dan gerak itu **katalog awal, bukan daftar tertutup**. Ekspresi baru dibuat dengan `raut`, gerak baru dengan `mentah(P)` atau fungsi sendiri (lihat `8-MEMPERLUAS-MESIN.md`).

Interaksi dua orang: yang satu bertindak, yang lain menanggapi 0,15 sampai 0,4 detik kemudian dengan cara yang berbeda. Beri `lihat` keduanya; orang yang tidak saling menatap harus punya alasan.

### 8. Kamera

Satu berkas `shot/<id>.js` per shot. Tanyakan: siapa yang memiliki momen ini, dan seberapa dekat penonton boleh berada?

| Yang ingin dirasakan | Titik mulai |
|---|---|
| Kenal tempatnya | `lensa` 42 sampai 50, jarak 3 sampai 5 m, sedikit di atas mata |
| Ikut dalam percakapan | `lensa` 30 sampai 36, 1,6 sampai 2,4 m, setinggi mata |
| Masuk ke pikirannya | `lensa` 24 sampai 28, 1 sampai 1,5 m, setinggi mata atau sedikit di bawah |
| Benda yang menentukan | `lensa` 22 sampai 28, fokus ke bendanya, tangan atau muka tetap ikut terlihat |

Eyeline: tokoh menatap ke dalam ruang kosong bingkai, bukan ke tepi yang dekat. Kamera tetap di satu sisi garis antara dua orang. Benda di depan boleh membingkai tepi, tidak boleh melintang di depan mata, mulut, atau tangan yang bekerja; bila `periksa` memperingatkan, pindahkan kamera atau bendanya.

### 9. Cahaya dari sumbernya

Tulis dulu kalimat ini: "Cahayanya datang dari ___, karena ___." Lalu:

1. Sumber yang terlihat atau bisa dibayangkan (jendela, bohlam, api, matahari) menjadi `lampu` atau `kunci`, dengan arah yang cocok.
2. Kunci datang dari samping muka: `sisi` 0,6 sampai 1,2.
3. Sisi gelap diisi warna yang berbeda (`kubah`), bukan hitam.
4. `tepi` memisahkan tokoh dari latar, searah sumber lain yang masuk akal.
5. Bila cahaya berubah, ada penyebabnya di dalam cerita.

### 10. Dunia yang hidup

Napas, kedip, dan tumpuan sudah otomatis. Tambahkan **satu atau dua** gerak kecil yang punya penyebab: tirai karena jendela terbuka, bayangan orang lewat, uap dari cangkir, jarum jam. Gerakannya fungsi dari `t`, pelan, dan berhenti saat momen terpenting.

## Bila terlihat salah

| Terlihat | Sebab yang biasa | Perbaikan |
|---|---|---|
| Datar | Cahaya dari depan; latar seterang tokohnya | `kunci: { sisi: 0.9 }`, tambah `tepi`, gelapkan latar |
| Kaku | Simetris, menatap lurus, hanya muka yang berubah | Geser tumpuan, `condong` kecil, dua tangan berbeda, mata lebih dulu |
| Melayang | Lantai tidak di y = 0; benda tidak menyentuh alasnya | Samakan tinggi alas; lihat dari rendah |
| Menembus benda | `ke` di dalam benda; duduk dengan `tinggi` salah; pintu mengayun ke arah orangnya | `ke` = titik permukaan, `tebal` = setengah tebal benda; ukur dudukannya; balik arah pintunya. `periksa` menyebut bagian badan, benda, dan titiknya |
| Benda dekapan tertinggal atau masuk badan | Tangan menuju titik dunia, badannya bergerak | `dariBadan(akar, { ke, jari, telapak })` |
| Kaki meluncur | Badan digeser tanpa langkah | `jalan`, `putar`, atau `rangkai`; jangan mengubah `akar` di `mentah` |
| Fasad | Hanya ada satu dinding | Lihat dari kamera balik, lengkapi sisi yang terlihat |
| Kosong | Kurang tindakan atau beda terang | Tambah pekerjaan untuk tangan sebelum menambah barang |
| Tangan tidak sampai | Lebih jauh dari panjang lengan | Dekatkan orangnya; pesan galatnya menyebut angkanya |

## Contoh kode kecil

`REFERENCE ONLY`. Memperlihatkan bagaimana empat berkas saling terhubung untuk satu tempat baru dengan satu benda yang bergerak. Bukan adegan untuk dipakai: nama yang berawalan `contoh_` ditolak pemeriksa bila muncul di cerita sungguhan. Tulis punyamu sendiri dari naskahmu.

`cerita/<id>/dunia.js`: satu tempat, satu properti dengan poros, satu titik sentuh, satu sumber cahaya.

```js
// berkas: dunia.js
export const contoh_poros = [0.66, 0.66, -0.04], contoh_gagang = (k) => { const a = -0.2 + 0.75 * k; return [contoh_poros[0] - 0.3 * Math.sin(a), contoh_poros[1] + 0.3 * Math.cos(a), contoh_poros[2]]; };
export default {
  contoh_ruang: (A) => {
    const { THREE, mesh, bahan, kotak, tabung } = A, root = new THREE.Group();
    const papan = bahan('#5f7468', { axis: 'y', rinci: { petak: { ukuran: [0.3, 1.8], arah: 'y', celah: 0.005, beda: 0.15 }, sudut: { kotak: [[-2, 0, -2], [2, 3, 3]], lebar: 0.5, kuat: 0.6 } } });
    const lantai = bahan('#8a6f55', { axis: 'x', rinci: { petak: { ukuran: [0.2, 1.4], arah: 'x', celah: 0.005, beda: 0.2 } } });
    mesh(kotak(4, 0.1, 5, 0.01), lantai, root, [0, -0.05, 0.5]);
    mesh(kotak(4, 3, 0.1, 0.01), papan, root, [0, 1.5, -2.05]);                                    // dinding belakang
    for (const x of [-2.05, 2.05]) mesh(kotak(0.1, 3, 5, 0.01), papan, root, [x, 1.5, 0.5]);        // dinding samping: ruang utuh, bukan fasad
    mesh(kotak(0.3, 0.66, 0.34, 0.03), bahan('#7a3f32', { wear: 0.35 }), root, [contoh_poros[0], 0.33, contoh_poros[2]]);
    const tuas = new THREE.Group(); tuas.position.set(...contoh_poros); root.add(tuas);             // poros di engselnya
    mesh(tabung([[0, 0, 0], [0, 0.26, 0]], 0.014), bahan('#3b3f45', { jenis: 'polos', metal: 0.7, rough: 0.4 }), tuas);
    mesh(new THREE.SphereGeometry(0.035, 24, 16), bahan('#c79a6b', { cat: 0 }), tuas, [0, 0.3, 0]);
    return {
      root, set(t, { tuas: k = 0 }) { tuas.rotation.z = -0.2 + 0.75 * k; },
      langit: { atas: '#2a3140', bawah: '#3a4048', tampak: false },
      cahaya: { kunci: { pos: [-2.2, 3.2, 2.4], sasar: [0.3, 1, 0], warna: '#ffe2b8', kuat: 1.6, sudut: 0.6 }, kubahAtas: '#6f83a8', kubahBawah: '#4a4038', kubah: 0.7, tepi: { warna: '#b9ccff', kuat: 1.3, arah: [2, 3, -4] } },
      lampu: { contoh_bohlam: { jenis: 'bola', di: [0.9, 2.3, 0.7], warna: '#ffcf8a', kuat: 4, jangkau: 5, bolam: 0.05, bayangan: true } },
    };
  },
};
```

`cerita/<id>/tokoh.js`: kerangka yang sama, orang yang berbeda.

```js
// berkas: tokoh.js
export default {
  contoh_orang: {
    tubuh: 'dewasa', tinggi: 0.95, lebar: 1.15, tenaga: 0.7,
    bentuk: { muka: { rahang: 0.4, dahi: -0.3, cekung: 0.4 }, hidung: 'bengkok', eye: { r: 0.04 } },
    warna: { baju: '#4c5f78', tepi: '#d3c19a', celana: '#4a4038', sepatu: '#3a2c22', rambut: '#6b6258' },
    busana: { baju: { tenun: 'rajut', benang: 0.006, longgar: 1.2, kerah: 'tegak' } },
    hias({ mesh, bahan, kepala, kulitKepala }) { mesh(kulitKepala({ y0: 0.42, y1: 1, off: 0.014 }), bahan('#8c4a35', { jenis: 'kain', tenun: 'rajut', benang: 0.007 }), kepala); },   // topi rajut
  },
};
```

`cerita/<id>/adegan/<id adegan>.js`: siapa berbuat apa, dan kapan. Mata lebih dulu, lalu tangan, lalu akibatnya.

```js
// berkas: adegan/contoh.js
import { contoh_gagang } from '../dunia.js';
export default ({ berdiri, halus }) => {
  const badan = berdiri('contoh_orang', { di: [0.22, -0.3], hadap: 1.3 });
  return (t) => {
    const raih = halus((t - 0.5) / 0.6), tarik = halus((t - 1.4) / 0.5), ke = contoh_gagang(tarik);
    return {
      tokoh: { contoh_orang: {
        tubuh: badan, lihat: [[0, [1.6, 1.5, 1.2]], [0.25, contoh_gagang(0)], [2, [1.1, 2.2, 0.8]]],
        muka: [[0, 'netral'], [0.3, 'curiga', 0.3], [2.1, 'kaget', 0.15]], condong: [0.1 * raih - 0.14 * tarik, 0, 0],
        kanan: { ke, jari: [1, 0.05, -0.15], telapak: [0.1, -1, 0.1], genggam: 0.85, tebal: 0.055, k: raih },
      } },
      dunia: { tuas: tarik }, cahaya: { lampu: { contoh_bohlam: 1 - 0.85 * halus((t - 1.85) / 0.15) } },
    };
  };
};
```

`cerita/<id>/shot/<id shot>.js`: hanya kamera.

```js
// berkas: shot/contoh1.js
export default () => (t, S) => ({ kamera: { pos: [1.85, 1.4, 1.2], lihat: [0.34, 1.12, -0.2], lensa: 40, fokus: 'contoh_orang', bukaan: 0.016 } });
```

Yang perlu ditiru dari contoh ini hanya hubungannya: satu titik `contoh_gagang` dipakai tangan, mata, dan tuasnya, sehingga ketiganya tidak mungkin meleset.
