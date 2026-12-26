# Panduan gaya: bahan, busana, muka, cahaya, gerak, dan suara

Rincian isian yang disebut singkat di `6-TEKNIS.md`. Semuanya alat, bukan contoh cerita: pilih hanya yang dibutuhkan naskah. Buka bagian yang sedang kamu kerjakan saja.

| Sedang mengerjakan | Bagian |
|---|---|
| `tokoh.js` | Bahan; Busana dan bentuk muka; Kain menjuntai; Gerak susulan |
| `dunia.js` | Bahan; Cahaya di dalam adegan; `rinci`; Bayangan sentuh |
| `shot/` | Cahaya yang berubah; Akting otomatis; Kabur |
| `cerita.json` | Bunyi gerak; Ruang, hening, saringan; Ucapan yang diputus |

## Bahan (`bahan(warna, {...})`)

`jenis: 'kayu'` memilih sendiri: warna cokelat-kuning yang tidak mencolok menjadi **kayu telanjang** (lingkar tahun, kusam), warna lain menjadi **cat tangan** (sapuan kuas, lebih mengilap, terkelupas terutama di sudut tumpul).

| Isian | Arti |
|---|---|
| `cat` | `0` kayu telanjang, `1` dicat. Isi bila tebakan otomatisnya salah |
| `wear` | 0–1, banyaknya cat yang terkelupas. 0,1 terawat, 0,5 tua |
| `serat` | Kuat garis tahun, 1 biasa. 0,3–0,5 untuk benda dekat muka |
| `lingkar` | Jarak garis tahun dalam meter, bawaan 0,0125 |
| `empulur` | `[x, z]` pusat lingkar tahun; mengubah arah lengkung garis |
| `axis` | Arah serat: `x`, `y` (bawaan), `z`. Papan panjang harus diisi searah panjangnya |

`jenis: 'kain'`: tenunan. `tenun: 'polos' | 'kepar' | 'rajut'`, `benang` (lebar benang, bawaan 0,0034 m; rajutan tebal 0,006), `belang` (0 rata). Benang memudar sendiri dari jauh, jadi tidak berkelip.

## Busana dan bentuk muka (tokoh.js)

`warna.baju`, `kain`, dan `celana` yang diisi menjadi kain sungguhan: lengan menekuk dan berkerut di siku, manset dan keliman punya tebal dan jahitan. Yang tidak diisi tetap badan kayu bersendi bola. `tepi` mewarnai kerah dan manset.

```js
busana: { baju: { tenun: 'rajut', benang: 0.006, longgar: 1.2, kerah: 'lipat', manset: 0.026 }, celana: { panjang: 0.72, longgar: 1 }, kain: { tenun: 'kepar' } }
```

- `kerah`: `bulat` (bawaan), `tegak`, `lipat`, `tanpa`. `manset: 0` tanpa manset. `longgar` 0 licin, 1 biasa, 1,5 kebesaran.
- `celana.panjang`: bagian betis yang tertutup, 0,5–0,9.
- `kain: { panjang, mekar }`: rok, gaun, sarung, atau mantel panjang. `panjang` 0 hanya pinggang (bawaan), 0,5 kira-kira selutut, 1 dekat mata kaki. `mekar` 0 lurus, 0,45 lebar. Kainnya terdorong paha dan betis saat berjalan dan jatuh dari lutut saat duduk. Pakai ini, bukan rok dari `hias`, karena yang di `hias` tidak tahu letak kaki. Mantel terbuka di depan belum ada; bangun sendiri bila perlu.

Bentuk muka, di dalam `bentuk`. Beri tiap tokoh kombinasi berbeda supaya dikenali dari siluetnya:

| Isian | Arti |
|---|---|
| `muka: { rahang, pipi, dahi, dagu, alis, cekung }` | Masing-masing -1 sampai 1; 0 biasa. Rahang/pipi/dahi mengubah siluet depan; dagu dan tulang alis mengubah siluet samping; cekung = dalamnya rongga mata. Tanpa diisi, rahang dan pipi mengikuti `lebar` |
| `hidung` | `pahat` (bawaan), `mancung`, `bengkok`, `pesek`, `kancing`, `bulat` |
| `eye: { r, x }` | Besar dan jarak mata. 0,036 kecil, 0,052 besar |
| `rahang: false` | Menghilangkan garis rahang boneka |

## Kain menjuntai

Di `hias`: `kain({ titik, warna, ... })`; di `dunia.js` dan shot: `A.kain({ titik, warna, induk, ... })`. `titik(u, v)` mengembalikan `V(x, y, z)`; `u` 0–1 ke samping, `v` 0 di pangkal sampai 1 di ujung bebas. Untuk syal, jubah, selempang, tirai, taplak, bendera.

| Isian | Arti |
|---|---|
| `kolom`, `baris` | Kerapatan, bawaan 24 dan 20 |
| `tebal` | Tebal kain, bawaan 0,004 |
| `ayun` | Seberapa ikut ayunan, 1 penuh, 0 diam |
| `kaku` | Bawaan 1,7; makin besar, hanya ujungnya yang bergerak |
| `tutup` | `true` untuk kain melingkar (rok, sarung) |
| `luar` | Di `hias`: `true` atau jarak meter supaya kain tidak menembus badan |

Bila kain tampak dari sisi dalamnya saja, balik arah `u`. Kain di `hias` dan keliman baju ikut gerak tubuh dengan sendirinya, ditambah isian `angin` tokoh. Untuk mengaturnya sendiri: `mentah: (P) => ({ ...P, ayunKain: [x, y, z] })`, geseran ujung kain dalam meter di ruang tokoh (0,05 pelan, 0,15 angin kencang). Kain di dunia: `tirai.atur({ ayun: [x, y, z], t })` di dalam `set(t)`.

`luar` hanya menghindari badan dan bukan lengan, kaki, atau benda lain. Syal, kerah, rompi, dan celemek wajib memakainya. Sesudah dipasang, lihat dari depan, samping, dan sambil membungkuk; pemeriksa tembus **tidak** menghitung hiasan.

## Ukuran benda genggam

Kepala boneka besar, tangannya kecil. Ukuran nyata biasanya sudah pas; yang dibesarkan harus punya alasan dari cerita dan tetap di bawah setengah tinggi kepala pemiliknya.

| Benda | Kira-kira |
|---|---|
| Kunci | 6 sampai 9 cm |
| Cangkir, gelas | 8 sampai 11 cm |
| Buku, bingkai foto | 15 sampai 24 cm |
| Senter, botol, palu | 18 sampai 28 cm |
| Sepatu | 26 sampai 30 cm |

Benda kecil yang menentukan cerita dibuat terbaca dengan **mendekatkan kamera**, bukan membesarkan bendanya.

## Jejak, noda, dan gambar tempel

Buat sebagai bidang tipis 2 sampai 3 mm di atas permukaannya, bukan gumpalan. Bahannya kusam (`rough` 0,9 ke atas). Bila berkedip atau belang karena sebidang dengan lantai: `m.polygonOffset = true; m.polygonOffsetFactor = -2;` pada bahannya. Noda yang luas lebih baik lewat `rinci`.

## Cahaya di dalam adegan (dunia.js)

Isian pilihan yang boleh dikembalikan tempat: `lampu`, `debu`, `udara`, `sisa`.

### `lampu`: sumber cahaya yang ada di dalam adegan

`lampu: { <nama>: { jenis, di, ... } }`. Lampu menerangi semua permukaan dan tokoh, bendanya ikut berpendar, dan shot menyalakan, mematikan, atau memindahkannya lewat `cahaya.lampu`.

| `jenis` | Wajib | Untuk |
|---|---|---|
| `bola` | `di` | Bohlam, lampu meja, layar, papan menyala |
| `sorot` | `di` (atau `pegang`), `ke` | Senter, lampu jalan, lampu panggung, lampu depan mobil. `sudut` = setengah lebar kerucut dalam radian (0,3) |
| `jendela` | `di` (tengah), `hadap` (arah ke dalam ruangan), `arah` (arah jalannya cahaya), `lebar`, `tinggi` | Cahaya bulan, matahari, atau jalan yang masuk dan membentuk petak di lantai. `kisi: [kolom, baris]`, `palang` tebal kisinya |
| `api` | `di` | Lilin, obor, tungku: lidah api setinggi kira-kira `besar` (0,06 m) dan cahaya berkedip |

| Isian | Arti |
|---|---|
| `warna`, `kuat`, `jangkau` | `kuat` 1–2 lampu kecil, 4–6 lampu utama ruangan, 8–15 senter. `jangkau` meter sampai cahayanya habis |
| `nyala` | Keadaan awal, 0–1. Bawaannya 1 |
| `bayangan` | `true` atau angka prioritas. Hanya satu yang berbayangan pada satu saat: lampu menyala dengan angka terbesar, jadi senter `2` mengambil alih saat lampu ruangan `1` padam. `bola` melemparkan bayangan ke arah `sasar` (bawaan: lantai di bawahnya) |
| `berkas` | Tebal cahaya di udara. 0 mati, 0,03 tipis, 0,05 jelas, 0,12 berasap. Terpotong benda dan bayangan |
| `pantul` | Cahaya pantulan dari permukaan yang disorot, atau dari ruangan |
| `lembut` | Besar sumbernya (m): makin besar makin lembut bayangannya |
| `benda` | `Group` yang ikut `di` dan mengarah ke `ke`. Buat badannya menghadap +Z |
| `berpendar` | Bahan atau mesh yang terangnya ikut lampu (kaca, bohlam). Pakai bahan tersendiri, jangan dipakai benda lain |
| `bolam` | Jari-jari bohlam bulat bila tidak membuat sendiri |
| `pegang: '<id>.kanan'` | Lampu menempel di genggaman tokoh. Arahkan jarinya kira-kira tegak lurus arah cahaya. Naikkan `dekat` (0,16) bila tangannya sendiri membayangi |
| `ikut` | Lampu menempel pada `Object3D` yang bergerak; `di` dan `ke` dalam ukuran benda itu |
| `kedip` | `'api'`, `'neon'`, `'rusak'`, atau fungsi `(t) => 0..1` |
| `listrik` | Ikut mati saat `cahaya.padam`. Bawaannya `true` untuk `bola`, `false` untuk yang lain |

Paling banyak 12; `sorot` dan `jendela` dihitung dua. Lampu padam hampir tidak menambah waktu.

- `debu`: butir halus yang tampak di dalam berkas `sorot` dan `jendela`. Bawaannya aktif bila ada berkas. `false` mematikan; atau `{ jumlah, besar, kuat, warna, kotak: [x, y, z], pusat }`.
- `udara`: memisahkan depan, tengah, belakang menurut jarak dari fokus kamera. `{ warna, kuat, mulai, lebar, depan }`. Bawaannya tipis (`kuat` 0,16, `mulai` 0,9 m di belakang fokus). `kuat` 0,25–0,35 untuk ruang besar atau luar (0,5 sudah seperti kabut); `depan` 0,3–0,6 menggelapkan benda bingkai di dekat kamera. `false` mematikan.
- `sisa`: cahaya saat `padam`. `{ kuat: 0.16, warna, tepi: 0.8 }`. `tepi` menebalkan garis siluet tokoh, `kuat` sebaran samarnya.

### `rinci`: latar yang tidak kosong dan tidak berulang

`A.bahan(warna, { rinci: { ... } })`, atau `A.rinci(bahanMana pun, { ... })` untuk `MeshStandardMaterial`. Hanya untuk benda DIAM, karena polanya menempel pada letak dunia.

| Bagian | Isian |
|---|---|
| `petak` | Papan, bata, ubin pada satu bidang atau banyak papan: `ukuran: [lebar, panjang]`, `arah` panjangnya `'x' 'y' 'z'`, `celah` (0 bila papannya memang terpisah), `beda` (beda warna tiap petak), `geser` (0,5 bata, 0 ubin, kosong = acak), `mulai: [sepanjang, melintang]` |
| `noda` | `besar`, `kuat`, `warna`, `alir: true` untuk noda yang meleleh di dinding |
| `goresan` | `kuat`, `panjang`, `rapat` 0–1, `warna` |
| `debu` | Debu di permukaan yang menghadap atas: `kuat`, `warna` |
| `sudut` | Gelap dan debu di pertemuan dinding dan lantai: `kotak: [[x0, y0, z0], [x1, y1, z1]]` ruangannya, `lebar`, `kuat` |
| `pudar` | Kusam menurut tinggi: `dari`, `ke`, `kuat`, `warna` |

Pakai seperlunya: `sudut` dan `petak` paling terasa. Gabungan bagian yang berbeda menambah waktu persiapan, jadi pakai gabungan yang sama untuk banyak benda.

## Cahaya yang berubah selama shot

Isian `cahaya` di shot:

| Isian | Arti |
|---|---|
| `lampu: { <nama>: 0..1 }` | Nyala lampu itu. Atau objek yang menimpa isiannya: `{ nyala, di, ke, kuat, warna, sudut, ... }` |
| `padam: 0..1` | Listrik mati: kunci, kubah, dan lampu `listrik` padam; yang tersisa cahaya tepi siluet dan sebaran biru samar. Senter, api, dan jendela tetap |
| `kunci: { sisi, naik, jauh }` | Letak kunci dihitung dari garis kamera ke fokus. `sisi` 0 dari depan (datar), 0,8 biasa, 1,5 dari samping, 2,5 dari belakang; negatif dari kiri. Pakai supaya tiap shot punya bentuk cahaya sendiri |
| `kubahAtas`, `kubahBawah`, `kubahSisi`, `tepiArah`, `kabut`, `udara`, `sisa` | Menimpa isian tempatnya selama shot |

`warna` di samping `kamera` mengubah warna akhir menurut `t`: `exposure bloom bloomAt sat vignette grain shadow light`, dan `suhu` (-1 dingin, 1 hangat). Peralihannya: `warna: A.campurWarna({ suhu: 0.2, sat: 1.08 }, { suhu: -0.6, sat: 0.7 }, halus((t - 2) / 1.5))`.

`A.saklar(t, [[0, 1], [2.1, 0], [4, 1]])` menghasilkan nyala dengan ekor pijar yang wajar; `{ jenis: 'neon' }` berkedip dulu saat menyala.

Listrik mati, lalu satu senter (tata tulis saja):

```js
const listrik = saklar(t, [[0, 1], [mati, 0]]), senter = saklar(t, [[0, 0], [mati + 1, 1]]);
cahaya: { padam: 1 - listrik, lampu: { senter: { nyala: senter, ke: titik } } }
```

Yang membuatnya terbaca di HP: sesudah padam beri 0,7–1,2 detik gelap, jangan lebih; taruh muka di dalam cahaya atau tepat di depan dinding yang disorot supaya siluetnya jelas; jangan menaikkan `exposure` untuk seluruh gambar. Cahaya dari bawah atau samping satu lampu lebih kuat daripada tiga lampu sekaligus.

## Akting otomatis (shot dan tokoh.js)

Tokoh punya ancang-ancang, berhenti dengan sedikit lewat lalu tenang, tumpuan yang berpindah sesekali, badan yang menyusul mata dan kepala, tekanan pada kata, dan sikap mendengarkan. Semua aktif sendiri. Tangan yang sudah sampai di bendanya dan telapak kaki tidak pernah digeser.

| Isian | Di mana | Arti |
|---|---|---|
| `tenaga` | shot `tokoh.<id>` atau `tokoh.js` | 0–2, bawaan 1. Kira-kira 0,4 tenang atau sedih, 1 biasa, 1,5 gelisah, 2 panik (di atas 1,25 mulai gemetar dan napas memburu). Boleh berubah menurut `t`. Isian shot mengalahkan `tokoh.js` |
| `nyawa: 0` | shot | Mati kaku: tanpa napas, kedip, atau lapisan akting. Yang bergerak hanya yang kamu tulis. Bila `lihat` menuju tokoh yang bergerak, kepalanya tetap ikut; arahkan `lihat` ke titik tetap |
| `akting` | shot atau `tokoh.js` | Pengali per lapisan, bawaan 1: `{ ancang, lewat, bobot, dengar, tekan, putar, tangan }`. `false` mematikan semuanya. Dibaca sekali di awal shot |
| `tekan: ["kata"]` | `ucapan` di cerita.json | Kata yang ditekan kepala dan badan. Tanpa ini, puncak bukaan mulut yang dipakai. Letak katanya perkiraan dari panjang huruf |

Jangan menulis goyangan sendiri untuk membuat tokoh "hidup". Tulis tindakannya saja, lalu atur `tenaga`. `kedip` yang diisi sendiri tidak ditambahi kedipan otomatis waktu menoleh.

## Gerak susulan: rambut, topi, syal, tali, benda gantung

`set(P, mulut)` di `hias` menerima `P.ayunan`: simpangan dalam radian terhadap arah tokoh itu sendiri, `x` ke samping dan `z` ke depan.

- `P.ayunan.kepala`, `.badan`, `.pinggul`, `.akar`: siap pakai.
- `P.ayunan.dari('kepala', { titik: [x, y, z], hz, redam, udara, jatuh, maks })`: untuk titik gantung sendiri. `hz` 2,5 pendek dan kaku, 1 panjang dan berat. `redam` kecil lama berayun. `udara` 0–1 tertinggal walau lajunya tetap. `jatuh: 1` membuat tali tetap tegak lurus ke lantai saat kepala menunduk.
- `P.ayunan.rantai('badan', 5, opsi)`: satu simpangan per ruas, ujungnya paling terlambat.

Tokoh `buat()` menerima `x.ayunan` = `[x, y, z]` dari gerak `di`.

Alat di `A` dan `buat(k)`: `susul((t) => [x, y, z], t, opsi)` untuk benda apa pun yang letak titik gantungnya fungsi dari `t`; `rantai(...)`; `miringkan(benda, simpangan)` memutar benda yang porosnya di titik gantung; `lengkungkan(geometri, { pangkal, ujung })` mengembalikan fungsi yang melengkungkan untai atau kain dari pangkal ke ujung. Di `hias`, impor dari `../../mesin/gerak/susulan.js`.

```js
const g = new THREE.CapsuleGeometry(0.03, 0.34, 8, 16, 24); mesh(g, bahan('<warna>'), kepala, V(0, -0.02, -0.21));
const lentur = lengkungkan(g, { pangkal: 0.2, ujung: -0.2 }); return { set(P) { lentur(P.ayunan.kepala); } };
```

Batasi arah yang menembus tubuh sendiri, misalnya `{ x: a.x, z: Math.min(0.1, a.z) }` untuk rambut di belakang kepala.

## Bunyi gerak

Langkah, sentuhan, sendi yang berputar cepat, dan duduk/bangun berbunyi sendiri, pelan di bawah dialog, dengan keras dan arah menurut kamera. Bunyi yang kamu tulis di `bunyi` tetap utama; bunyi gerak di dekatnya turun 9 dB. Jangan menulis bunyi langkah sendiri kecuali bunyi gerak dimatikan.

- Seluruh cerita: `"bunyiGerak": false`, atau `{ "db": -4, "tanpa": ["<id tokoh>", "derit"] }`. Jenisnya `langkah sentuh sendi derit duduk`.
- Satu shot: isian yang sama di shot itu.
- Tangan: sasaran dengan `genggam` 0,4 ke atas atau berisi `tebal` dianggap menyentuh benda. Paksa dengan `bunyi: true` atau `bunyi: false` di `kanan`/`kiri`.

## Ruang, hening, saringan (cerita.json)

```json
"tempat": [{ "id": "<id>", "bukti": "...", "ruang": { "ukuran": [5, 4, 2.7], "bahan": { "dinding": "tembok", "lantai": "kayu", "atap": "kayu" }, "isi": 0.4 } }],
"suara": { "<id>": { "saring": "telepon" } },
"hening": [{ "shot": "s05", "di": 1.2, "lama": 1.5, "masuk": 0, "keluar": 0.8 }]
```

- `ruang`: tanpa isian ini tidak ada gema. `ukuran` panjang, lebar, tinggi dalam meter. `bahan` satu nama atau per bidang: `kayu batu tembok kaca logam kain tanah terbuka`. `isi` 0–1 banyaknya perabot. `basah` menambah atau mengurangi gema dalam dB. Di luar ruang pakai `"bahan": "terbuka", "lantai": "tanah"`. Narator dan `latar` tidak pernah bergema; satu bunyi dikecualikan dengan `"ruang": false`, satu tokoh dengan `suara.<id>.ruang: false`.
- `hening`: semua latar, bunyi, dan gema turun (bawaan -60 dB), ucapan tetap. `masuk`/`keluar` detik; 0 berarti putus mendadak. Tanpa `lama`, sampai akhir shot; `lama` boleh melewati shot berikutnya. Satu bunyi yang harus tetap terdengar: `"tembus": true`. Pakai sekali atau dua kali saja, tepat sebelum atau sesudah kejadian terpenting.
- `saring`: `"radio"`, `"telepon"`, atau `{ "dari": 400, "sampai": 3000, "kotor": 0.2, "desis": -40 }`. Bisa juga di satu ucapan, dan `false` di ucapan membatalkan saringan tokohnya. Pasang rekaman yang belum disaring.

## Ucapan yang diputus

`"ucapan": [{ "id": "l05", "di": 0.4, "putus": 1.9 }]`: berhenti tepat di detik 1,9 shot itu. `putus` juga boleh nama bunyi di shot itu (misalnya `"pintu"`) atau id ucapan lain yang punya `di`. Mulut ikut berhenti dan teks layar berakhir dengan "-" (kata terakhirnya perkiraan; lihat hasilnya). Bila ucapannya selesai utuh dan hanya potongan shot-nya yang rapat, cukup `jedaAkhir: 0`.

## Kabur, bayangan sentuh, dan jumlah gambar

- `kamera.bukaan` 0,02 sampai 0,03 aman untuk latar yang lembut; lampu di latar menjadi cakram bulat. Kabur gerak dibuat sendiri.
- `cahaya.sentuh: { jari: 0.12, kuat: 1.6 }` di dunia.js (pilihan): bayangan di celah tempat benda bersentuhan. `jari` dalam meter; `kuat: 0` mematikan. Besarkan `jari` untuk tempat yang serba besar, kecilkan untuk benda mungil.
- Mutu dan jumlah lintasan gambar dipilih mesin per shot. Tidak perlu diatur.
- Shot yang benar-benar diam (benda tanpa tokoh, kamera tidak bergeser) hampir gratis. Tokoh yang bernapas, hujan, awan, bintang, atau kamera genggam membuatnya digambar lagi, dan itu benar.
