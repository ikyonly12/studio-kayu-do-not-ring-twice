// Trek suara film penuh untuk rakit segmen: TTS bawaan yang sudah terpasang
// di cerita/<id>/suara + bunyi.py + latar, dicampur mesin.suara.campur
// (normalisasi -14 LUFS), plus subtitle SRT dari jadwal ucapan.
// node alat/suara-film.mjs --cerita x [--keluar folder]
// Keluaran: <keluar>/suara.m4a, <keluar>/suara.json, <keluar>/teks.srt
import fs from 'node:fs'; import path from 'node:path';
import { arg, idCerita, jalan, mati, python, tulis } from './_umum.mjs'; import { muat } from './_cerita.mjs';

const id = idCerita(), keluar = typeof arg('keluar') === 'string' ? arg('keluar') : `out/${id}/suara-film`;
const B = muat(id); if (B.G.length || !B.J) mati(B.G.join('\n') || 'jadwal tidak ada');
if (B.J.sementara) mati(`${B.J.sementara} ucapan belum punya rekaman TTS`);
fs.mkdirSync(keluar, { recursive: true });
const jadwal = path.join(keluar, 'jadwal.json'); tulis(jadwal, JSON.stringify(B.J));
jalan(python(), ['-m', 'mesin.suara.campur', id, jadwal, keluar]);
const jam = (s) => { const ms = Math.round(s * 1000), p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const cue = [];
for (const s of B.J.shot) for (const u of s.ucapan) {
  const a = s.dari / B.J.fps + (u.di ?? 0), b = a + (u.detik ?? 1);
  cue.push([a, b, u.teks]);
}
cue.sort((x, y) => x[0] - y[0]);
tulis(path.join(keluar, 'teks.srt'), cue.map(([a, b, t], i) => `${i + 1}\n${jam(a)} --> ${jam(b)}\n${t}\n`).join('\n'));
const info = JSON.parse(fs.readFileSync(path.join(keluar, 'suara.json'), 'utf8'));
console.log(`SUARA ${path.join(keluar, 'suara.m4a')} ${(B.J.totalFrames / B.J.fps).toFixed(2)} dtk, ${cue.length} cue SRT, ${JSON.stringify(info)}`);
