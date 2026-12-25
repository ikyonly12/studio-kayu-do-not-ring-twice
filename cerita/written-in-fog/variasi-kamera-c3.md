# Variasi kamera C3 (s14 saja) — Written in Fog

Hanya `shot/s14.js` diubah (+ still bukti `still-variasi-c3/` dan laporan
ini). Durasi shot tetap 4,4 dtk, jalur posisi tetap, konvergensi ke
bingkai lama tetap persis pada 2,5 dtk. Checker penuh tidak dijalankan
(sesuai tugas). Konteks flag8: genre 16/16, dekat 32%; TAHAN s14 muka
Theo mepet tepi 54% waktu terlihat, PERHATIAN muka June mepet 28%.

## Perubahan (lihat/lensa awal saja)

| | C2 (flag8) | C3 |
|---|---|---|
| pos | [2.45, 1.90, 1.60] → [1.92, 1.56, 1.38] pada 2,5 dtk | sama persis |
| lihat awal | [-0.33, 1.10, 0.12] → [-0.26, 1.32, 0.20] | **[-0.45, 1.10, 0.12]** → nilai lama yang sama |
| lensa | 35 → 47,5 (seg 0–2,5 dtk) | **37,5 → 47,5** (seg 0–2,5 dtk) |

Lensa awal dilonggarkan 35→37,5 (mengecilkan kedua muka ke tengah
bingkai) dan bidik awal digeser 0,12 m ke barat (menggeser kedua muka
ke kanan layar, membebaskan Theo yang marginnya jauh lebih buruk;
June membayar sebagian). Sesudah 2,5 dtk pos/lihat/lensa identik
versi lama: still +2,60 identik byte-per-byte dengan
`still-variasi-c2/s14+2.60.png` (md5 sama).

## fh muka dan sumbangan dekat

Model proyeksi (pusat kepala + condong badan; fh = hy/(jarak·tan(lensa/2)),
hy Theo 0,25 / June 0,228):

| t | Theo fh C2 → C3 | June fh C2 → C3 |
|---|---|---|
| 0 | 0,304 → **0,282** | 0,211 → 0,196 |
| +0,60 | 0,298 → 0,281 | 0,206 → 0,193 |
| +1,50 | 0,286 → 0,280 | 0,190 → 0,186 |
| +2,50–akhir | 0,270–0,266 | 0,183 (sama persis) |

fh Theo awal 0,282 ≥ 0,28 sesuai syarat, dan fh Theo tidak pernah
turun di bawah 0,266 sepanjang shot — tetap di atas ambang dekat
genre 0,26, jadi s14 tetap menyumbang waktu muka-dekat penuh 4,4 dtk
dan dekat 32% flag8 tidak dikurangi shot ini.

## Margin tepi: visual tercapai, model checker tidak mungkin 4%

Margin **visual muka** (pipi ke tepi layar, diukur dari still bukti
720×1280) kini di atas 4% untuk kedua muka di semua titik bukti:

- **+0,00** — pipi kiri Theo ±4,4% (topi ±3,9%, utuh tidak terpotong;
  di C2 topi dan pipi terpotong tepi kiri), pipi kanan June ±5,8%.
  STAY utuh terbaca, Y menimpa dahi June seperti sebelumnya.
- **+0,60** — Theo bicara (l15) muka utuh margin ±5%, June ±6%,
  STAY utuh, bohlam dan strip peron kosong terbaca.
- **+1,50** — topi Theo margin ±6,3%, muka June ±6,9%, STAY utuh.
- **+2,60** — identik C2: konvergensi persis, beat telapak/June
  bicara tidak berubah.

Catatan visual: kepang/rambut kanan June menyentuh tepi kanan pada
±0–0,6 dtk (margin rambut ±1%, kepang sedikit terpotong) — harga
geser bidik ke barat untuk membebaskan Theo; mukanya sendiri aman.

Margin **model checker** (pusat muka ± 0,75·fh, mepet bila <2%)
tidak bisa mencapai >4% sepanjang shot di bawah syarat lain tugas
ini, dan ini bisa dibuktikan dari bentangnya: di frame awal C2
bentang kedua muka model = 1,115 lebar layar (margin Theo −9,8%,
June −1,7%); margin 4% di kedua tepi butuh bentang ≤0,92, yaitu
skala 0,825, yaitu lensa awal ±41,8 dengan fh Theo ±0,251 — melanggar
syarat fh awal ≥0,28 (lensa awal maksimum ±37,7). Geser lihat hanya
memindahkan bentang, tidak mengecilkannya. Jadi C3 mengambil titik
terbaik yang diizinkan syarat: lensa awal 37,5 (fh 0,282) dan bidik
digeser sampai margin visual kedua muka >4% dan margin model Theo
nyaris nol di frame pertama.

Margin model C3 (Theo kiri / June kanan): −0,9%/−2,6% di +0,00,
+0,1%/−1,6% di +0,60, +2,6%/+1,2% di +1,50, +7,5%/+2,3% di +2,00,
lalu bingkai konvergensi lama (+26,1%/+2,7%). Durasi mepet model
(<2%, semua frame): Theo 41% → **29%**, June 37% → 42% model —
tetapi model June terbukti pesimistis terhadap flag8 (model C2 37%
vs flag 28% waktu terlihat), sedangkan Theo flag 54% berarti
penyebut waktu-terlihatnya ±3,3 dtk (profil di akhir shot tidak
terhitung terlihat). Dengan kalibrasi itu perkiraan flag berikutnya:
Theo ±38% (TAHAN >40% kemungkinan turun jadi PERHATIAN), June
±32% (PERHATIAN mungkin tersisa). Angka pastinya milik checker penuh.

## Verifikasi

- `node --check shot/s14.js` lulus.
- Proof still native 720×1280 di `still-variasi-c3/`
  (`s14+0.00/+0.60/+1.50/+2.60.png`), dirender dengan
  `PYTHON=$PWD/.venv/bin/python node alat/lihat.mjs --cerita
  written-in-fog --shot s14 --di 0,0.6,1.5,2.6 --k 1 --s 12`,
  dibuka dan dinilai satu per satu di atas. Dua iterasi dipakai:
  lihat −0,39 (topi Theo masih margin ±1,7% di +0,00) ditolak,
  −0,45 yang dipakai.
- Pembicara: muka Theo utuh di dalam bingkai sejak frame pertama
  (sebelumnya terpotong), June bicara di bingkai konvergensi yang
  tidak berubah; jalur posisi tidak disentuh jadi risiko
  tembus/menempel tidak berubah.
- Checker penuh tidak dijalankan.

## Risiko / vonis

1. **TAHAN Theo** diperkirakan turun ke ±38% (PERHATIAN), belum
   tentu hilang: margin model >4% sepanjang shot mustahil pada
   fh awal ≥0,28 + konvergensi 2,5 dtk (bukti bentang di atas).
   Bila checker berikutnya masih menahan, pilihan berikutnya di luar
   syarat tugas ini: longgarkan fh awal ke ±0,25 (lensa ±42, dekat
   turun ±1,7 poin dari 32%, masih di atas target 27–28%) atau
   terima PERHATIAN dengan alasan abaikan.
2. **PERHATIAN June** bisa tersisa ±32%: geser bidik membebaskan
   Theo dengan mengorbankan June; kepangnya menyentuh tepi kanan
   di awal shot.
3. Genre dekat aman dari shot ini (fh Theo ≥0,266 sepanjang shot);
   STAY utuh di semua still; durasi dan sambungan tidak berubah.
