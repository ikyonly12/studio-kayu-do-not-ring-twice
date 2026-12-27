// Uji workflow lokal: override teks (SKILL/PROMPT/panduan) + pemilihan shot P0 sintetis.
// node alat/uji-workflow.mjs   — tanpa render, tanpa jaringan. Keluar 1 bila ada yang gagal.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { pilihP0, checklistP0, ukuranPng, KATEGORI_P0 } from './lihat.mjs';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let gagal = 0, total = 0;
const cek = (nama, ok, detail = '') => { total++; if (!ok) { gagal++; console.log(`GAGAL ${nama}${detail ? ' — ' + detail : ''}`); } else console.log(`ok    ${nama}`); };
const baca = (f) => fs.readFileSync(path.join(akar, f), 'utf8');

// --- 1. Override workflow ada di keempat berkas ---
const WAJIB = ['OVERRIDE LOKAL', 'hanya TTS bawaan Muse', 'Phonon dan ElevenLabs **dilarang**',
  'tanpa STOP still sheet dan tanpa STOP animatic', 'Tidak ada worker idle', 'dialihkan',
  'Still P0 awal', 'lihat.mjs --cerita <id> --p0', 'Checker penuh maks 2 kali',
  '40 shard', '--mesin 40', 'lintas-produksi', 'Bypass final dikunci prosedural', '--cicil',
  'Stop 90 menit', 'Jalan cepat alternatif'];
for (const f of ['SKILL.md', 'PROMPT-MUSE.md', 'panduan/9-SUARA-DAN-TEKS.md', 'panduan/10-RENDER-DAN-MUTU.md']) {
  const s = baca(f);
  for (const w of WAJIB) cek(`${f} memuat "${w}"`, s.includes(w));
  cek(`${f} tanpa mesin.suara.phonon`, !s.includes('mesin.suara.phonon'));
}
cek('panduan/10 tanpa --mesin 20', !baca('panduan/10-RENDER-DAN-MUTU.md').includes('--mesin 20'));
cek('pratinjau.mjs mendukung --p0', baca('alat/pratinjau.mjs').includes("arg('p0')") && baca('alat/pratinjau.mjs').includes('pilihP0'));
cek('lihat.mjs mendukung --p0 + checklist', baca('alat/lihat.mjs').includes("arg('p0')") && baca('alat/lihat.mjs').includes('p0.md'));

// --- 2. Pemilihan P0 sintetis: semua kategori terwakili, shot aman tersisih ---
const sintetis = [
  { id: 's01', peran: ['hook'], sebab: 'Wajah kaget menatap kamera', lama: 3 },
  { id: 's02', peran: ['reaksi'], sebab: 'Ia tersenyum kecil', lama: 2.5 },
  { id: 's03', peran: ['usaha'], sebab: 'Ia membuka pintu dan memegang gagang pintu', lama: 4 },
  { id: 's04', peran: ['petunjuk'], sebab: 'Ia membaca catatan tulisan tangan di kertas', lama: 3, teks: { y: 0.7 } },
  { id: 's05', peran: ['petunjuk'], sebab: 'Monitor cctv menunjukkan koridor kosong', lama: 3 },
  { id: 's06', peran: ['usaha'], sebab: 'Tangannya menekan tombol dan mengangkat telepon', lama: 2 },
  { id: 's07', peran: ['reaksi'], sebab: 'Ia mengangguk pelan', lama: 2 },
  { id: 's08', peran: ['payoff', 'penutup'], sebab: 'Pintu terkunci di belakangnya, catatan sama di meja', lama: 4 },
];
const p = pilihP0(sintetis, 6);
const ids = p.map((x) => x.id), kat = new Set(p.flatMap((x) => x.kategori));
cek('P0 memilih <=6 shot', p.length <= 6, ids.join(','));
cek('hook s01 terpilih', ids.includes('s01'));
cek('payoff s08 terpilih', ids.includes('s08'));
for (const k of KATEGORI_P0) cek(`kategori ${k.id} terwakili`, kat.has(k.id), [...kat].join(','));
cek('shot aman s02/s07 tersisih', !ids.includes('s02') && !ids.includes('s07'), ids.join(','));
cek('urutan cerita dipertahankan', JSON.stringify(ids) === JSON.stringify([...ids].sort()));
cek('tiap shot 3 saat di dalam lama', p.every((x) => x.saat.length === 3 && x.saat[0] > 0 && x.saat[2] < sintetis.find((s) => s.id === x.id).lama));
cek('metadata teks s04 dilaporkan', p.find((x) => x.id === 's04')?.metadata.some((m) => m.includes('y=0.7')) ?? false);
cek('kuota kecil tetap hook+payoff', (() => { const q = pilihP0(sintetis, 2).map((x) => x.id); return q.includes('s01') && q.includes('s08'); })());
cek('tanpa risiko = kosong', pilihP0([{ id: 's01', peran: ['reaksi'], sebab: 'Ia tersenyum', lama: 2 }]).length === 0);

// --- 3. Checklist spesifik, tanpa klaim vision ---
const md = checklistP0('uji', p, [{ shot: 's05', berkas: 'p0/s05-1.50.png', png: { lebar: 270, tinggi: 480, byte: 5000 } }]);
for (const w of ['Engsel dan gagang', 'TIDAK terbalik (mirror)', 'Monitor cukup BESAR', 'tidak tembus', 'Terbaca dalam 1 detik',
  'Perubahan terbesar', 'tidak menilai isi gambar', 'SANGAT KECIL, dugaan gambar kosong'])
  cek(`checklist memuat "${w}"`, md.includes(w));

// --- 4. Ukuran PNG dari header ---
const png = Buffer.alloc(24); png.write('PNG', 1, 'ascii'); png.writeUInt32BE(270, 16); png.writeUInt32BE(480, 20);
cek('ukuranPng membaca IHDR', JSON.stringify(ukuranPng(png)) === JSON.stringify({ lebar: 270, tinggi: 480, byte: 24 }));
cek('ukuranPng menolak bukan PNG', ukuranPng(Buffer.from('bukan png sama sekali......')) === null);

// --- 5. Override sutradara: ZIP lantai, bukan langit-langit ---
for (const f of ['SKILL.md','PROMPT-MUSE.md','panduan/10-RENDER-DAN-MUTU.md']) { const t=fs.readFileSync(f,'utf8'); for (const w of ['LANTAI, BUKAN LANGIT-LANGIT','loop sutradara','rasa genre','Shot alternatif','checker lulus']) cek(`${f} sutradara: ${w}`, t.toLowerCase().includes(w.toLowerCase())); }
console.log(gagal ? `\n${gagal}/${total} GAGAL` : `\nSEMUA LULUS ${total}/${total}`);
process.exit(gagal ? 1 : 0);
