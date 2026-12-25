# Perbaikan tangan s11 + s17 — Written in Fog

Hanya `adegan/kafe-malam.js` diubah (+ still bukti `still-tangan-s11s17/`
dan laporan ini). Timing tidak digeser sama sekali; jalan/duduk/kursi/vas
dan putar June tidak disentuh. `node --check adegan/kafe-malam.js` lulus.
Checker penuh/preview tidak dijalankan (sesuai tugas); edit ini membatalkan
freeze sidik `213a2f2fea74be9e`, checker diulang koordinator.

## s11 — jari sejajar lewat kaca

Sebab: target lama dari `TITIK.jariJune/jariTheo` x-nya beda 7,6 cm
(June -0,19, Theo -0,114) di y 1,24; telapak June terbaca horizontal
setinggi dada di balik embun/subtitle, ujung jari tidak sejajar.

Perubahan persis:

- Konstanta baru `JARI_S11_J = [-0.15, 1.28, -0.01]` dan
  `JARI_S11_T = [-0.15, 1.28, 0.01]` (x/y sama persis, z berlawanan
  tanda terhadap kaca z=0).
- Entri s11 June: `ke: JARI_S11_J`, tambah `siku: [-0.9, -1, -0.8]`
  (pole yang sama seperti `telapakKaca` June), `genggam 0.15 -> 0.1`.
  Mulai `s11-0.8`, tiba `s11+1.9`, lepas `s12+0.85`, pulang 0,9 tetap.
- Entri s11 Theo: `ke: JARI_S11_T`, `genggam 0.15 -> 0.1`. Mulai
  `s11-0.5`, tiba `s11+1.9`, lepas `s12+1.05`, pulang 0,9 tetap.
- Titik hover s10 dan tatapan ke `TITIK.jari*` tidak diubah; kedua tangan
  berkonvergensi dari hover lama ke titik sejajar selama entri s11.

Model kesejajaran (rumus `pegang()` mesin: pergelangan = ke - jari*0,068k
- telapak*(0,016k+tebal), k June 0,96 / Theo 1,07; FK jari tengah):

| | pusat telapak | ujung jari tengah |
|---|---|---|
| June | [-0,150, 1,259, -0,037] | [-0,141, 1,375, -0,022] |
| Theo | [-0,150, 1,256, +0,039] | [-0,160, 1,386, +0,022] |

Selisih pusat telapak x 0, y 0,3 cm; selisih ujung jari x 1,9 cm,
y 1,1 cm (dalam syarat +-2 cm); z berlawanan tanda; muka telapak
+-0,023 dari kaca, ujung jari 2,2 cm dari kaca — tidak menembus.
Jangkau pergelangan June +-0,42 dari bahu (lengan total 0,47, +-89%),
Theo +-0,21. y target naik 1,24 -> 1,28 supaya telapak lepas dari
area subtitle/torso dan di bawah huruf STAY (dasar huruf +-1,44).

## s17 — tangan menggenggam tuas pintu

Sebab: target lama diam di roset `[1.31, 1.07, 0.10]` lalu
`[1.34, 1.08, -0.15]`, jari searah tuas `[-0.85, -0.15, -0.5]`,
`tebal 0.025`. Model `pegang()`: pusat telapak y 1,115-1,125, bawah
telapak +-4 cm di atas tuas (y 1,05, atas tuas 1,061), ujung jari di
samping tuas — melayang, sesuai preview 59,39.

Perubahan persis (dua entri tangan kiri Theo menjadi satu):

- `ke: gagangTheo`, fungsi waktu yang mengikuti busur tuas persis:
  titik genggam lokal daun `[-0.72, 1.044, 0.072]` (tengah tuas,
  x lokal -0,79..-0,63, y 1,05, z 0,065, jari-jari 0,011), poros
  engsel x=1,95, putaran daun `-1.85 * halus((t-(s17+0.95))/1.1)`,
  jadwal yang sama seperti `pintu` di data dunia.
- `jari: [-0.29, -0.12, -0.92]` (menyerong melintasi tuas, bukan
  searah tuas), `telapak: [0, -1, 0.15]`, `tebal 0.025 -> 0.014`,
  `genggam 0.8` tetap.
- Mulai `s17+0.45`, tiba `s17+0.95`, lepas `s17+1.3`, pulang 0,55 —
  sama persis dengan gabungan dua entri lama; genggam menutup
  0,95-1,04 tepat saat daun mulai membuka, lalu target terus
  mengikuti busur tuas sampai lepas.

Model jarak tangan-gagang pada +0,95 / +1,08 / +1,25 (sudut daun
0 / -0,071 / -0,338 rad): pusat telapak y 1,078 di ketiganya, bawah
telapak 1,062 menempel atas tuas 1,061; ujung jari tengah lokal daun
z 0,058-0,064, y 1,002, x lokal -0,74 — mengait di bawah tuas, dalam
rentang tuas, dan 3,3 cm lepas dari muka daun (z lokal 0,025). Pusat
telapak lokal daun z 0,087-0,090. Tidak menembus daun/gagang; kontak
telapak-tuas memang disengaja (selisih model +-1 mm).

## Bukti still (native 720x1280, satu proses berurutan)

Perintah: `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
written-in-fog --shot s11 --di 1.79,3.20,4.31 --k 1 --s 12`, lalu
`--shot s17 --di 1.08,1.25 --k 1 --s 12`; keluaran disalin segera ke
`still-tangan-s11s17/` (log `s11.log`/`s17.log`, exit 0, semua PNG
terverifikasi `file` 720x1280). Still tanpa subtitle (alat lihat).

- `s11+1.79.png`: dua telapak tegak berhadapan di dua sisi kaca sama
  tinggi, ujung jari sejajar; telapak June pucat di balik embun tetapi
  bentuk tangan tegaknya terbaca, bukan lagi lengan horizontal saja.
- `s11+3.20.png` / `s11+4.31.png`: pasangan telapak/jari jelas
  sejajar ujung-ke-ujung lewat kaca di bawah STAY, muka June bebas,
  tidak ada tembus terlihat. Vonis s11: **lulus still**.
- `s17+1.08.png`: tangan Theo di balik kaca pintu sudah menutup
  (kepalan) turun di atas rel tengah setinggi tuas, jari mengait ke
  bawah; tidak melayang di atas tuas. Tuas emas yang menonjol ke
  kanan adalah tuas sisi dalam kafe (paralaks kamera dalam); yang
  digenggam tuas sisi peron di balik kaca, terlihat kilau emas kecil
  di bawah kepalan.
- `s17+1.25.png`: daun sedang membuka + kamera relay, gambar blur
  gerak; tangan tetap di rel/tuas setinggi gagang mengikuti daun,
  tidak tertinggal melayang di posisi lama. Vonis s17: **lulus still**
  (keterbacaan genggaman paling jelas di +1,08; +1,25 blur gerak).

## Risiko tembus untuk checker ulang

- s11: margin ujung jari ke kaca 2,2 cm, muka telapak 2,3 cm — aman
  model. Yang berubah jalurnya: pole siku June baru selama pendekatan
  `s11-0.8..+1.9` dan pelepasan `s12+0.85..+1.75`; periksa lengan
  bawah/siku June terhadap kaca, badan, dan celemek di rentang itu.
  Jangkau June +-89% lengan: periksa `jangkau` tidak menjepit.
- s17: kontak bawah telapak-tuas disengaja (+-1 mm model) — checker
  mungkin menandai tangan vs `gagang-pintu` sebagai sentuh/tembus
  tipis; itu genggaman, bukan tembus daun. Ujung jari margin 3,3 cm
  dari muka daun. Jalur pendekatan `+0.45..+0.95` kini ke target
  lebih barat/rendah dan pelepasan `+1.3..+1.9` target terus
  mengikuti busur tuas sambil blend ke dasar: periksa tangan vs
  daun/kusen di kedua rentang itu.
- Bunyi: peristiwa sentuh/genggam tangan kiri Theo kini satu entri
  (tiba +0,95, genggam menutup 0,95-1,04), tidak ada lagi entri
  tiba +1,25; periksa tidak ada bunyi sentuh ganda/hilang.
