// Matriks naskah-visual. node alat/matriks.mjs --cerita x       jalankan berulang; setiap kali ia memberi tahu langkah berikutnya
// 1. membuat cerita/x/matriks.json berisi semua baris narasi, dialog, dan kejadian  2. kamu isi aksi, benda, reaksi  3. ia menggambar buktinya di out/x/matriks/lembar-N.png, dengan angka di pojok tiap gambar
// 4. kamu buka gambarnya, isi kode, tampak, dan cocok  5. ia memeriksa. Render final ditahan sampai ini LULUS.
// Rumusan aksi divalidasi terhadap metadata frame shot sebelum lembar digambar.
// Bila rumusan/frame satu baris berubah (hash per baris), hanya baris itu yang
// digambar ulang dan bukti gambarnya di-reset; baris lain tidak disentuh.
import fs from 'node:fs';
import { giliran, idCerita, jalan, mati, python, tulis } from './_umum.mjs';
import { muat } from './_cerita.mjs';
import { jalankan } from './_render.mjs';
import { bagianBaris, berkas, hashBaris, kunci, periksaMatriks, sidikBaris } from './_matriks.mjs';
import { kodeBaru, kunciDari } from './_kode.mjs';

const id = idCerita();
const B = muat(id);
const out = `out/${id}/matriks`;
if (!B.J) mati(B.G.join('\n'));
let X = periksaMatriks({ id, ...B });
const A = new Map(X.M.map((b) => [b.id, b]));

// Susun ulang mengikuti naskah. Baris yang naskahnya berubah mempertahankan
// rumusan aksi/benda/reaksi dan pilihan shot/detiknya; hash per baris yang
// akan me-reset bukti gambar baris itu saja, bukan mengosongkan semuanya.
const susun = X.W.map((w) => {
  const b = A.get(w.id);
  if (!b) {
    return {
      id: w.id, naskah: w.naskah, siapa: w.siapa, shot: w.shot, detik: w.detik,
      aksi: '', benda: '', reaksi: '', kode: '', tampak: '', cocok: null,
    };
  }
  return { ...b, naskah: w.naskah, siapa: w.siapa };
});
const simpan = (M) => tulis(berkas(id),
  '[\n' + M.map((b) => ' ' + JSON.stringify(b)).join(',\n') + '\n]\n');
if (JSON.stringify(susun) !== JSON.stringify(X.M)) {
  simpan(susun);
  X = periksaMatriks({ id, ...B });
}

// Kunci lama tanpa hash per baris: cap hash-nya sekarang, bukti gambar yang
// sudah ada tidak di-reset. Sesudah ini perubahan rumusan terdeteksi per baris.
if (X.warisan.length) {
  const perId = new Map(susun.map((b) => [b.id, b]));
  for (const barisId of X.warisan) {
    const b = perId.get(barisId);
    if (!b || !X.K[barisId]) continue;
    const sidik = sidikBaris(id, B.J, b);
    X.K[barisId] = { ...X.K[barisId], baris: hashBaris(b, sidik), bagian: bagianBaris(b, sidik) };
  }
  tulis(kunci(id), JSON.stringify(X.K));
  console.log(`${X.warisan.length} baris lama dicap hash per baris (${X.warisan.join(', ')}); ` +
    'bukti gambarnya tidak di-reset.');
}

if (X.catatanAksi.length) {
  for (const c of X.catatanAksi) console.log('CATATAN   ', c);
}
if (X.mismatch.length) {
  for (const m of X.mismatch) console.log('MISMATCH  ', m);
  mati(`\n${X.mismatch.length} rumusan tidak cocok dengan frame shotnya di ${berkas(id)}. ` +
    'Perbaiki aksi/benda/reaksi atau shot/detik baris yang disebut di atas, lalu jalankan lagi. ' +
    'Lembar bukti belum digambar supaya tidak membuang waktu render.');
}
if (X.belum.length) {
  console.log(X.belum.join('\n'));
  mati(`\n${X.belum.length} dari ${X.W.length} baris belum lengkap di ${berkas(id)}.\n` +
    'Untuk tiap baris isi: aksi (siapa berbuat apa, kata kerja), benda (yang harus terlihat, ' +
    'atau "tidak ada"), reaksi (siapa menanggapi dan bagaimana, atau "tidak ada orang lain").\n' +
    'shot dan detik boleh diganti ke saat yang paling membuktikan baris itu. detik dihitung ' +
    'dari awal shot. Lalu jalankan perintah ini lagi.');
}
const kurang = B.G.filter((g) => /belum ditulis/.test(g));
if (kurang.length) {
  console.log(kurang.join('\n'));
  console.log('\nMatriksnya lengkap. Sesudah berkas di atas ditulis, jalankan lagi untuk menggambar buktinya.');
  process.exit(0);
}
if (B.G.length) mati(B.G.join('\n'));

const galat = [];
if (X.gambar.length) {
  console.log(`Gambar ulang hanya ${X.gambar.length} dari ${X.W.length} baris: ` +
    X.reset.map((r) => `${r.id} (shot ${r.shot}; ${r.sebab.join(', ')})`).join('; ') +
    '. Baris lain tidak di-reset.');
  python();
  await giliran(id);
  const tg = new Map();
  for (const b of X.gambar) {
    if (!tg.has(b.shot)) tg.set(b.shot, []);
    tg.get(b.shot).push({ t: b.detik, nama: b.id });
  }
  const T = [...tg].map(([s, gambar]) => ({
    shot: B.J.shot.find((x) => x.id === s), sampel: 6, gambar,
  }));
  const p = Math.min(2, T.length);
  await Promise.all(Array.from({ length: p }, (_, i) => jalankan({
    cerita: id, w: 360, h: 640, seed: B.J.seed,
    tugas: T.filter((_, k) => k % p === i),
    terima: (j, n, d) => {
      if (j === 'gambar') tulis(`${out}/${n}.png`, d);
      else if (j === 'galat') galat.push(`${n}: ${String(d).split('\n')[0]}`);
    },
  })));
  if (galat.length) mati(galat.join('\n'));

  // Lembar hanya berisi baris yang baru digambar. Angkanya tidak disimpan;
  // yang disimpan sidik frame dan hash per barisnya.
  const K = X.K;
  const L = X.gambar.map((b) => {
    const kode = kodeBaru();
    const sidik = sidikBaris(id, B.J, b);
    K[b.id] = {
      sidik, baris: hashBaris(b, sidik), bagian: bagianBaris(b, sidik),
      ...kunciDari(b.id, kode),
    };
    return {
      png: `${out}/${b.id}.png`, kode,
      teks: [
        `${b.id}  ${b.shot} ${b.detik} dtk  ${b.siapa}`,
        `NASKAH: ${b.naskah}`, `AKSI: ${b.aksi}`, `BENDA: ${b.benda}`, `REAKSI: ${b.reaksi}`,
      ],
    };
  });
  for (const f of fs.readdirSync(out)) {
    if (/^lembar-/.test(f)) fs.rmSync(`${out}/${f}`);
  }
  const lembar = [];
  for (let i = 0; i < L.length; i += 8) {
    const f = `${out}/lembar-${i / 8 + 1}.png`;
    jalan(python(), ['alat/kode.py', 'lembar', f, '4'],
      { input: JSON.stringify(L.slice(i, i + 8)), stdio: ['pipe', 'inherit', 'inherit'] });
    lembar.push(f);
  }
  tulis(kunci(id), JSON.stringify(K));
  // Reset bukti gambar hanya baris yang digambar ulang.
  const baru = new Set(X.gambar.map((b) => b.id));
  simpan(susun.map((b) => (baru.has(b.id) ? { ...b, kode: '', tampak: '', cocok: null } : b)));
  console.log(`BUKA ${lembar.join(', ')}\n\nTiap gambar punya angka kuning di pojok. ` +
    `Untuk tiap baris yang baru digambar di ${berkas(id)}, isi dari gambarnya:\n` +
    '  kode    angka itu\n' +
    '  tampak  apa yang benar-benar terlihat, bukan yang kamu rencanakan\n' +
    '  cocok   true hanya bila orang yang belum membaca naskah bisa menangkap barisnya ' +
    'dari gambar ini; selain itu false\nLalu jalankan perintah ini lagi.');
  process.exit(1);
}
if (X.lihat.length) {
  console.log(X.lihat.join('\n'));
  mati(`\nBuka gambar di ${out}/lembar-*.png dan isi dari yang terlihat.`);
}
if (X.salah.length) {
  for (const x of X.salah) console.log('TAHAN     ', x);
  mati('\nPerbaiki shotnya, atau usulkan perubahan naskah kepada pengguna. ' +
    'Jangan mengubah "cocok" tanpa mengubah gambarnya.');
}
console.log(`LULUS. ${X.W.length} baris naskah punya bukti gambar.`);
process.exit(0);
