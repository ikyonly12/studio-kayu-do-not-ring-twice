# Panduan menulis satu cerita

Bentuk setiap berkas dan arti setiap isian. Cara berpikir dan urutannya ada di `4-MEMBANGUN-ADEGAN.md`. Semua ditulis dari naskah, di `cerita/<id>/`:

| Berkas | Isi |
|---|---|
| `naskah.txt` | Naskah pengguna, utuh. Dibuat oleh `alat/baru.mjs`; jangan diubah |
| `cerita.json` | Hasil bedah naskah: tokoh, tempat, ucapan, urutan shot |
| `tokoh.js` | Bentuk dan busana setiap tokoh |
| `dunia.js` | Setiap tempat: bangunan, benda, cahaya, langit |
| `adegan/<id>.js` | Siapa di mana dan berbuat apa, untuk semua shot di tempat dan waktu yang sama |
| `shot/<id>.js` | Satu berkas per shot: kamera melihat dari mana |
| `matriks.json` | Bukti gambar tiap baris naskah. Dibuat oleh `alat/matriks.mjs` |
| `penilai.json` | Jawaban penilai yang belum membaca naskah. Pertanyaannya dari `alat/penilai.mjs` |
| `bukti.json`, `bukti/`, `keadaan.json` | Ditulis alat. Jangan diubah dengan tangan |
| `bunyi.py` | Bunyi khas cerita ini (bila perlu) |
| `bunyi-kata.json` | Bunyi setiap kata untuk gerak mulut; tidak perlu untuk bahasa Indonesia |

Satuan meter, detik, dan radian. Y ke atas. `hadap: 0` menghadap +Z, `hadap: Math.PI / 2` menghadap +X. Video 24 gambar per detik, tegak 9:16.

## 1. cerita.json

Shot yang terjadi di tempat dan waktu yang sama dimasukkan ke satu `adegan`. Bentuknya, `sambung`, dan semua gerak aksi ada di `5-SAMBUNGAN-DAN-AKSI.md`; contoh di bawah adalah shot yang berdiri sendiri.

Bentuknya (isi dalam kurung siku diganti):

```json
{
 "judul": "<judul>", "bahasa": "en", "seed": 7,
 "tokoh": [{ "id": "<id>", "bukti": "<kutipan naskah yang menyebut dia>", "gender": "laki-laki | perempuan | tak disebut", "umur": "<umur>", "wujud": "<ciri yang membuat dia dikenali dari siluetnya>" }],
 "tempat": [{ "id": "<id>", "bukti": "<kutipan naskah>" }],
 "suara": { "<id tokoh>": { "gender": "perempuan" } },
 "ucapan": [{ "id": "l01", "siapa": "narator atau id tokoh", "teks": "<kata persis dari naskah>" }],
 "genre": { "utama": "<nama dari alat/arahan.mjs>", "alasan": "<kalimat naskah yang membuatnya genre ini>" },
 "arahan": { "...": "dua belas aspek, janji, tahu, palet: bentuknya di 11-DIRECTING-PER-GENRE.md" },
 "shot": [{ "id": "s01", "peran": ["hook"], "tempat": "<id>", "tokoh": ["<id>"], "kutipan": ["<bagian naskah yang diperlihatkan>"], "sebab": "<kenapa penonton harus melihat ini sekarang>", "ucapan": ["l01"] }]
}
```

- `kutipan`, `bukti`, dan `teks` disalin dari naskah. Tanda baca dan huruf besar tidak dihitung.
- Semua kalimat naskah harus muncul di `kutipan` atau `teks`. Bila ada yang sengaja dibuang: `"dilewati": [{ "kutipan": "...", "alasan": "..." }]`, dan beri tahu pengguna.
- Kalimat yang tidak ada di naskah memerlukan `"tambahan": "<alasan>"`, dan pengguna harus diberi tahu.
- Panjang shot mengikuti ucapannya. Atur dengan `{ "id": "l01", "di": 0.6, "jeda": 0.2 }`, `jedaAwal`, `jedaAkhir`, atau `lama`. Shot tanpa ucapan wajib punya `lama`.
- `genre`, `arahan`, dan `peran` wajib. Isinya di `11-DIRECTING-PER-GENRE.md`.
- Pengecualian pemeriksa, masing-masing berisi alasan: `mukaTertutup`, `gelap`, `diam`, `lompat`. Temuan lain dijawab lewat `abaikan`; caranya di `10-RENDER-DAN-MUTU.md`.
- Hening yang dirancang: `"hening": [{ "shot": "s05", "di": 1.2, "lama": 0.8 }]`. Semua bunyi lain turun, bukan hanya musiknya.
- Bila pengguna menentukan panjang atau detik kejadian: `"panjang": [60, 70]` dan `"saat": [{ "apa": "<kejadian>", "detik": 45, "shot": "s09", "di": 0 }]`. `di` dihitung dari awal shot itu. Yang meleset lebih dari 0,1 detik ditolak. `periksa.mjs --naskah-saja` menampilkan detik mulai setiap shot.
- Ucapan yang terputus oleh kejadian: `"putus": 1.9` (detik di shot itu), nama bunyi, atau id ucapan lain. Mulut dan teksnya ikut berhenti. Bila putusnya di potongan shot, jadikan ucapan terakhir di shotnya, beri `"jedaAkhir": 0`, dan samakan `putus` dengan akhir shot.
- Gema ruangan (`ruang`), keheningan (`hening`), suara lewat radio atau telepon (`saring`), dan bunyi langkah otomatis (`bunyiGerak`): lihat `7-RINCIAN.md`.
- Cerita sambungan yang memang memakai dunia yang sama: `"lanjutanDari": "<id cerita>"`.

- Teks di layar dibuat sendiri dari `ucapan`: dipecah menjadi frasa pendek, tiap kata muncul saat diucapkan, krem untuk narator dan kuning cat untuk tokoh. Letaknya dipilih otomatis, satu tinggi per shot, supaya tidak menutupi muka, tangan yang bekerja, benda yang dilihat atau difokus, dan tombol serta judul YouTube Shorts.

| Isian | Letak | Arti |
|---|---|---|
| `"tekan": ["tomorrow", "tram nine"]` | di satu `ucapan` | Kata yang dibuat lebih besar dan berwarna lain. Tanpa isian ini: angka, HURUF BESAR, dan kata ingkar; pada tokoh juga kata isi terakhir kalimatnya. `[]` = tidak ada |
| `"teks": { "y": 0.42 }` | di satu `shot` | Tinggi teks untuk shot itu, 0 atas sampai 1 bawah. Pakai hanya bila letak otomatisnya kurang pas |
| `"teks": { "y": 0.7 }` | di akar | Tinggi yang sama untuk seluruh video; mematikan letak otomatis. Sebaiknya jangan diisi |
| `"teks": { "tampil": false }` | di akar | Tanpa teks |
| `"teks": { "fon": "huruf.ttf" }` | di akar | Fon lain di folder cerita, untuk huruf yang tidak dimiliki fon paket (misalnya Kiril). Pastikan lisensinya bebas |

Tekankan paling banyak satu kata per kalimat: kata yang mengubah arti cerita, bukan kata yang terdengar keren.

Isian rencana, dibaca `alat/rencana.mjs` dan tidak memengaruhi gambar: `"kamera"` di tiap `shot` (letak, gerak, dan alasannya), `"wujud"` di tiap `tempat` (bangunan, benda penting, sumber cahaya), dan `"bangun": ["<benda, kemampuan, atau bagian sulit yang harus dibuat baru>"]` di akar.

## 2. tokoh.js

`export default { <id>: { ... } }`. Bawaannya boneka kayu gundul tanpa busana. Rincian busana, bentuk muka, dan kain: `7-RINCIAN.md`.

| Isian | Arti |
|---|---|
| `tubuh` | `'dewasa'` (sekitar 1,73 m) atau `'anak'` (sekitar 1,28 m): kerangka awal saja |
| `tinggi`, `lebar` | Pengali tubuh. Yang teruji: tinggi 0,85–1,15 dan lebar 0,85–1,4 |
| `bentuk` | Menimpa proporsi mana pun: `head`, `eye`, `nose`, `ear`, `arm`, `torso`, `panggul`, `alisTebal`, `bulu` (bulu mata). Isi lengkapnya di `mesin/boneka/polos.js` |
| `bentuk.muka`, `bentuk.hidung` | Rahang, pipi, dahi, dagu, alis, cekung, dan bentuk hidung. Beri tiap tokoh kombinasi berbeda |
| `busana` | Potongan baju dan celana: tenunan, longgar, kerah, manset |
| `tenaga` | 0–2, watak geraknya. 0,4 tenang, 1 biasa, 2 panik |
| `lenganPendek`, `celanaPendek` | `true` bila busananya begitu |
| `warna` | `kulit sendi rambut iris baju lengan kain celana betis sepatu tepi bibir` |
| `hias(k)` | Memasang rambut, topi, kerah, kacamata, luka, dan lain-lain |
| `buat(k)` | Pengganti semua di atas untuk hewan, benda yang berbicara, atau makhluk lain |

`hias` menerima semua alat `dunia.js` di bagian 3 (`tabung`, `kotak`, `bola`, dan seterusnya), ditambah: `mesh(geometri, bahan, induk, posisi)`, `bahan(warna, opsi)`, kelompok `kepala`, `badan`, `pinggul`, `kaki[0..1]`, serta alat untuk menempel di permukaan:

- `muka(x, y, naik)` → `{ p, n }`: titik di muka (`p`) dan arah keluarnya (`n`). **Meter** dari tengah kepala: dewasa kira-kira x ±0,18, y ±0,23; mata y 0, hidung y -0,06, mulut y -0,12. Angka persisnya di `S.eye`, `S.noseY`, `S.mouthY`.
- `kepalaDi(sudut, y, naik)`, `badanDi(sudut, y, naik)` → `Vector3` langsung, tanpa `.p`: titik di sekeliling. Sudut 0 di depan, y dari -1 sampai 1 (bukan meter).
- `kulitKepala({ y0, y1, off, a0, a1, seg, rows })`, `kulitBadan(...)`: lembaran yang mengikuti bentuk, untuk rambut, topi, rompi, celemek. `y0`, `y1`, dan `off` boleh berupa fungsi dari sudut.

Kembalikan `{ set(P, mulut) {} }` bila ada bagian yang ikut bergerak; `P.ayunan` memberi ayunan rambut, tali, dan benda gantung. Bedakan tokoh dari siluetnya, bukan hanya warna baju. Gender dan umur harus terbaca tanpa mendengar suaranya.

`buat(k)` mengembalikan `{ root, set(x, { t, ucap, tekan }) }`. `x` adalah isian tokoh itu dari shot. `ucap` berisi bentuk mulut saat ia berbicara, atau `null`; `tekan` 0–1 adalah tekanan ucapannya.

## 3. dunia.js

`export default { <id tempat>: (A) => ({ root, set, langit, cahaya, kabut, warna }) }`

- `root`: `THREE.Group` berisi bangunan dan benda. `set(t, data)` menggerakkannya; `data` berasal dari `dunia` di shot.
- `langit`: `{ atas, bawah, cahaya?, arahCahaya?, bintang?, awan?, cakram?: { arah, besar, warna }, tampak? }`.
- `cahaya`, wajib: `kunci: { pos, sasar, warna, kuat, sudut?, lembut? }`, `kubahAtas`, `kubahBawah`. Pilihan: `kubah`, `kubahSisi`, `tepi: { warna, kuat, arah }`, `pantulLantai: { warna, kuat }`, `pantulLangit`, `luasBayangan`.
- `lampu`: sumber cahaya yang ada di dalam adegan (bohlam, senter, jendela, api) dan bisa dinyalakan, dipadamkan, atau dipegang tokoh. `udara`, `debu`, `sisa` melengkapinya. Lihat `7-RINCIAN.md`.
- `cuaca`: `{ jenis: 'hujan' | 'salju' | 'daun' | 'tidak', jumlah?, angin?: [x, z], basah?: 0..1, warna?, atap?: [{ di: [x, z], ukuran: [lebar, dalam], tinggi, putar? }] }`. Hujan membasahi lantai dengan sendirinya; `jenis: 'tidak'` dengan `basah` untuk jalan sesudah hujan. Di bawah `atap` (paling banyak 4) tetap kering. `dunia: { cuaca: 0..1 }` dari adegan atau shot mengatur derasnya. Bunyinya tulis di `latar`. Tidak ada cipratan di badan tokoh.
- `kabut`: `{ jauh, rendah, tinggiRendah, warna, warnaJauh }`. Kira-kira 0,01 tipis dan 0,05 tebal untuk `jauh`.
- `warna`: `{ exposure, bloom, sat, vignette, shadow: [r,g,b], light: [r,g,b] }`.

Kekuatan awal yang masuk akal: `kunci` 2,5–5, `kubah` 0,8–1,6, `tepi` 1–2. Ruang dalam dibuat tanpa langit-langit dan tanpa dinding di sisi kamera, supaya cahaya kubah masuk. Lampu di dalam adegan: pakai `lampu`, bukan `THREE.PointLight`. Dinding dan lantai luas jangan polos: beri `rinci` (petak papan atau bata, noda, sudut gelap). Benda berulang banyak: `THREE.InstancedMesh`.

Isi `A`: `THREE, V, mesh(geometri, bahan, induk, [x, y, z]), bahan(warna, { jenis, axis, wear, side, metal, rough, pola, a, b, cat, serat, rinci }), kotak(w, h, d, tumpul), tulisan(teks, opsi), bola(x, y, z), tabung([[x, y, z], ...], jari), Bentuk, acak(benih), kain, rinci, halus, lembut, jepit, campur, kunci, saklar, campurWarna, susul, rantai, miringkan, lengkungkan, pegas, hidup`. `jari` pada `tabung` boleh angka, daftar angka sepanjang tabung, atau fungsi 0..1. `jenis` adalah `kayu`, `kain`, `lempung`, `felt`, atau `polos`. `pola` adalah GLSL buatanmu yang mengubah `col`.

Tulisan di dalam adegan (papan, label, tanda): `mesh(A.tulisan('OPEN', { tinggi: 0.08 }), bahan(...), induk, posisi)`. Menghadap +Z dan berpusat di tengah; lebarnya di `geometri.userData.lebar`. Letakkan sedikit di depan permukaannya. Tersedia A–Z, 0–9, dan tanda baca umum. Tulis hanya kata yang ada di naskah.

Simpan letak benda penting sebagai `export const` di sini, lalu impor dari shot, supaya tangan dan kamera menuju tempat yang sama.

## 4. shot/<id>.js

`export default (A) => { persiapan; return (t) => ({ tokoh, dunia, kamera, cahaya, warna }) }`

`A` berisi semua alat di bagian 3, ditambah `lama`, `ucap(id)` → `{ mulai, selesai, detik }`, `ukuran(id)`, dan gerak tubuh. Pakai `ucap` supaya tindakan jatuh tepat di katanya.

Gerak tubuh, disiapkan sekali di luar `(t)`:

| Fungsi | Isian |
|---|---|
| `berdiri(id, {...})` | `di: [x, z], hadap, y` |
| `jalan(id, {...})` | `dari, ke, lewat?: [[x, z]], lama?`. Tokoh sudah melangkah sejak detik 0, lalu berhenti. Jarak dibagi waktu menentukan cepat atau pelannya |
| `duduk(id, {...})` | `di, hadap, tinggi` (dudukan), `mulai?, lama?, bangun?`. Tanpa `mulai`, ia sudah duduk. `di` adalah letak kakinya; dudukan ada di belakangnya |
| `jongkok(id, {...})` | `di, hadap, mulai?, bangun?, dalam?` |
| `tangga(id, {...})` | `di, hadap, anak, naik, lebarAnak, mulai` |
| `rangkai(id, [...])` | Menyambung beberapa gerak menjadi satu tubuh. Ini dan `lari lompat jatuh pukul dorong hindar lempar tangkap putar` dijelaskan di `5-SAMBUNGAN-DAN-AKSI.md` |

Isian `tokoh.<id>` tiap saat:

| Isian | Arti |
|---|---|
| `tubuh` | Hasil fungsi di atas. Wajib |
| `lihat` | Titik `[x, y, z]`, id tokoh lain, atau urutan `[[0, 'a'], [1.2, [x, y, z]]]`. Mata bergerak lebih dulu, kepala menyusul |
| `muka` | Nama ekspresi atau urutan `[[0, 'netral'], [0.8, 'takut', 0.3]]` (waktu, nama, lama peralihan). Nama: `netral senang curiga kaget takut lega tertawa marah sakit` |
| `raut` | Emosi lain, dengan angka sendiri: `alis: [[naik, putar], [naik, putar]]`, `buka: [kanan, kiri]`, `sipit`, `mulut: { c, w, miring, ... }`. `putar` positif cemas, negatif marah; `c` negatif menurunkan ujung bibir |
| `kanan`, `kiri` | Tangan tokoh itu. Beberapa pekerjaan berurutan: `const kanan = jadwalTangan([{ mulai, tiba, lepas?, ke, jari, telapak, genggam? }, ...])` di luar `(t)`, lalu `kanan: kanan(t)`. Memeluk atau mendekap benda ke badan: `dariBadan(akar, { ke, jari, telapak })`, titiknya relatif badan sehingga ikut saat ia berjalan atau berputar. Isi satu sasaran: `{ ke: [x, y, z], jari: arah, telapak: arah, genggam: 0–1, tebal, k: 0–1 }`. `k` memindahkan tangan dari samping badan ke sasaran |
| `tangan: 'paha'` | Tangan di paha saat duduk |
| `condong`, `puntir`, `miring`, `angguk`, `bahu` | Badan `[depan, putar, samping]`, puntiran, miring kepala, angguk, bahu naik |
| `keras` | Lebar mulut: 1,35 biasa, 2 berteriak |
| `tenaga` | 0–2: tenang sampai panik. Boleh berubah menurut `t` |
| `nyawa: 0` | Mati kaku: tidak bernapas, berkedip, atau bergoyang. Untuk patung, manekin, dan boneka mati |
| `mentah(P)` | Mengubah pose akhir langsung, untuk gerak yang tidak ada di sini |

Tokoh buatan `buat()` menerima isian bebas; berikan `di: [x, y, z]`, dan `mata: [x, y, z]` bila tokoh lain harus menatapnya.

`kamera`: `{ pos, lihat, lensa?, fokus?, bukaan?, genggam?, miring? }`. `lensa` sudut pandang tegak dalam derajat (22 rapat, 34 biasa, 50 lebar). `fokus` titik atau id tokoh. `bukaan` 0,005 tajam semua, 0,03 latar kabur. Kamera hanya bergerak bila cerita menyebabkannya; tulis geraknya sendiri dengan `campur`, `halus`, atau `kunci`.

Napas, ancang-ancang, tumpuan, dan sikap mendengarkan dibuat sendiri. Jangan menulis goyangan tambahan; tulis tindakannya.

`cahaya`: `{ kunci: { ... }, tepi, kubah, lampu: { <nama>: 0..1 }, padam: 0..1 }` untuk mengubah cahaya selama shot. Di sini `tepi` dan `kubah` angka kekuatannya saja; warna dan arah tepi lewat `tepiWarna` dan `tepiArah`. `padam` = listrik mati, siluet tetap terbaca. `warna` mengubah warna akhir. Rinciannya di `7-RINCIAN.md`.

Bentuk berkasnya, hanya tata tulis. Isinya bukan contoh untuk ditiru:

```js
import { TITIK } from '../dunia.js';
export default ({ berdiri, ucap, lama, campur, halus }) => {
  const badan = berdiri('<id>', { di: [0, 0], hadap: 0 }), kata = ucap('<id ucapan>');
  return (t) => ({
    tokoh: { '<id>': { tubuh: badan, lihat: TITIK, muka: [[0, 'netral'], [kata.mulai, 'curiga', 0.2]] } },
    kamera: { pos: [0, 1.4, 3], lihat: [0, 1.2, 0], fokus: '<id>' },
  });
};
```

Aturan yang tidak boleh dilanggar: semua dihitung dari `t`. Tanpa `Math.random`, jam, atau nilai yang disimpan antargambar.

## 5. Bunyi

`bunyi.py` berisi satu fungsi per bunyi: `def <nama>(r, n): return <n sampel>`, dengan perkakas dari `from mesin.suara.perkakas import *` (`desis pita rendah tinggi pelan pukul dawai taruh tepi rata waktu`). Dipasang di shot: `"bunyi": [{ "nama": "...", "di": 0.4, "lama": 1, "db": -12, "pan": 0 }]`; sepanjang video: `"latar": [{ "nama": "...", "dari": "s01", "sampai": "s04", "db": -26 }]`. Rekaman WAV: ganti `nama` dengan `"berkas": "bunyi/x.wav"`. Pasang bunyi hanya untuk sesuatu yang terjadi di cerita. Langkah, sentuhan, dan derit sendi sudah berbunyi sendiri; jangan ditulis lagi.

## 6. Suara dan mulut

    python -m mesin.suara.pasang --cerita <id> --ucapan l01 --berkas rekaman.mp3
    python -m mesin.suara.pasang --cerita <id> --berkas dialog.mp3 --batas batas.json

Tambahkan `--asal "<mesin>/<nama suara>/<pengaturan>"`, misalnya `--asal "tts-x/Nora/laju 100"`. Tercatat di `suara/<id>.json`, dan `periksa` menegur bila suara seorang tokoh berganti di tengah episode. Mengganti WAV harus lewat `pasang`.

`batas.json`: `[["l01", 0.0, 3.6], ["l02", 3.6, 5.7]]`. Untuk bahasa selain Indonesia, tulis `bunyi-kata.json` lebih dulu: setiap kata naskah dalam huruf kecil, menurut bunyinya. Contoh bentuk: `{ "why": "WQ AA IY" }`.

| Kelas | Bunyi | Kelas | Bunyi |
|---|---|---|---|
| `AA` | f**a**ther, c**u**p, c**a**t | `SZ` | s, z |
| `EH` | b**e**d, d**a**y | `SH` | sh, ch, j |
| `IY` | s**ee**, s**i**t, y | `TD` | t, d, n, th |
| `OH` | g**o**, l**aw** | `KG` | k, g, ng |
| `UW` | t**oo**, b**oo**k | `L`, `R` | l, r |
| `AX` | **a**bout, h | `WQ` | w |
| `MBP` | m, b, p (bibir rapat) | `FV` | f, v |

Suara Inggris gratis tanpa layanan (perlu `pip install ptts` dan akses ke huggingface.co, cas-server.xethub.hf.co, dan us.aws.cdn.hf.co):

    python -m mesin.suara.phonon --daftar
    python -m mesin.suara.phonon --cerita <id> --suara "narator=<nama>,<id tokoh>=<nama>@8"

Perintah itu langsung memasang suaranya ke mulut, jadi `bunyi-kata.json` harus sudah ada. Angka setelah `@` adalah variasinya.

Suara yang terdengar lewat radio atau telepon: `"saring"` di `cerita.json` (lihat `7-RINCIAN.md`); jangan menyaring rekamannya.

Sebelum ada rekaman, waktu ucapan dikira-kira dari jumlah katanya dan mulut hanya buka-tutup.

## 7. Perintah

    node alat/baru.mjs --cerita <id> --naskah naskah.txt
    node alat/lihat.mjs --cerita <id> --tokoh <id>
    node alat/lihat.mjs --cerita <id> --tempat <id> --kamera "0,1.6,6;0,1,0"
    node alat/lihat.mjs --cerita <id> --shot s01 --di 0,1.2
    node alat/lihat.mjs --cerita <id> --shot s01 --strip [1.5]
    node alat/arahan.mjs --genre <nama>
    node alat/keadaan.mjs --cerita <id>
    node alat/denah.mjs --cerita <id> [--adegan <id>]
    node alat/periksa.mjs --cerita <id> [--naskah-saja] [--shot s01,s02]
    node alat/pratinjau.mjs --cerita <id> [--shot s01,s02] [--tanpa-teks]
    node alat/film.mjs --cerita <id> --mutu draf
    node alat/matriks.mjs --cerita <id>
    node alat/penilai.mjs --cerita <id>
    node alat/setuju.mjs --cerita <id> --kutipan "<kata pengguna>"
    node alat/film.mjs --cerita <id> --mutu final [--menit 4]
    node alat/serah.mjs --cerita <id>

`pratinjau` menahan beberapa gambar kecil per shot sepanjang waktu aslinya, lengkap dengan suara, teks, dan nomor shot. Untuk menilai urutan, tempo, dan teks; geraknya memang patah-patah. `film` memilih sendiri jumlah proses tercepat; `--ukur` mengukur ulang.

Arti pesan pemeriksa ada di pesannya sendiri. `TAHAN` harus dibereskan, `PERHATIAN` diperbaiki atau dijawab. `periksa --shot s03` cepat untuk mencoba, tetapi tidak membuka final; jalankan sekali tanpa `--shot` di akhir. Pemeriksa tidak bisa menilai apakah ceritanya bagus atau gambarnya enak dilihat; itu tugasmu, dengan membuka gambarnya.
