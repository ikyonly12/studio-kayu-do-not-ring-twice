// Rencana render segmen 40 shard: susunan teks film penuh SEKALI + rentang
// frame berurutan seimbang. Dipakai plan job GitHub Actions; shard hanya
// mengiris teks.json ini (lihat alat/_segmen.mjs teksRentang).
//
// node alat/rencana-segmen.mjs --cerita x --mesin 40 --keluar folder
// node alat/rencana-segmen.mjs --cerita x --keluar folder --daftar '[[0,38],[76,114]]'
//   --daftar = resume: hanya rentang itu yang dirender ulang, teks tetap penuh.
// Keluaran: <keluar>/teks.json, <keluar>/plan.json; stdout satu baris JSON
// {totalFrames, fps, shard:[{i,mulai,selesai}]} untuk matrix workflow.
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
import { arg, idCerita, mati, tulis } from './_umum.mjs'; import { muat } from './_cerita.mjs';
import { susunTeks, sidikSemua } from './_teks.mjs'; import { sidikGambar } from './_bukti.mjs'; import { SEGMEN, sidikParams } from './_segmen.mjs';

const id = idCerita(), keluar = typeof arg('keluar') === 'string' ? arg('keluar') : 'out/rencana-segmen';
const B = muat(id); if (B.G.length || !B.J) mati(B.G.join('\n') || 'jadwal tidak ada');
const J = B.J, total = J.totalFrames;
let rentang;
if (typeof arg('daftar') === 'string' && arg('daftar').trim()) {
  try { rentang = JSON.parse(arg('daftar')); } catch { mati('--daftar harus JSON [[mulai,selesai],...]'); }
  if (!Array.isArray(rentang) || !rentang.length || rentang.some((r) => !Array.isArray(r) || !(0 <= r[0] && r[0] < r[1] && r[1] <= total)))
    mati(`--daftar rentang tidak sah untuk total ${total} frame`);
  rentang = rentang.map(([a, b]) => [a | 0, b | 0]).sort((x, y) => x[0] - y[0]);
} else {
  const mesin = Math.min(40, Math.max(1, +arg('mesin', 40) || 40));
  const dasar = Math.floor(total / mesin), sisa = total - dasar * mesin;
  rentang = []; let a = 0;
  for (let i = 0; i < mesin; i++) { const n = dasar + (i < sisa ? 1 : 0); rentang.push([a, a + n]); a += n; }
}
const X = J.teks ? await susunTeks({ id, J }) : null;
for (const g of X?.galat ?? []) console.error('PERHATIAN letak teks:', g);
fs.mkdirSync(keluar, { recursive: true });
const isiTeks = JSON.stringify({ totalFrames: total, teks: X?.teks ?? [], teksY: J.teksY });
tulis(path.join(keluar, 'teks.json'), isiTeks);
const plan = {
  jenis: 'rencana-segmen', versi: 1, cerita: id, totalFrames: total, fps: J.fps,
  detik: +(total / J.fps).toFixed(3), sidikGambar: sidikGambar(id, J), sidikSemua: sidikSemua(id, J),
  sidikTeks: crypto.createHash('sha256').update(isiTeks).digest('hex').slice(0, 16),
  params: SEGMEN, sidikParams: sidikParams(),
  shard: rentang.map(([mulai, selesai], i) => ({ i, mulai, selesai, frames: selesai - mulai })),
};
plan.inputSha256 = crypto.createHash('sha256').update(JSON.stringify({ ...plan, inputSha256: undefined })).digest('hex');
tulis(path.join(keluar, 'plan.json'), JSON.stringify(plan, null, 1));
console.log(JSON.stringify({ totalFrames: total, fps: J.fps, inputSha256: plan.inputSha256, shard: plan.shard }));
