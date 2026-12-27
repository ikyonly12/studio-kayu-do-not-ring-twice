import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { nilaiPipeline, klasterApplyEarly, jalanCepat, sidikScope } from './_pipeline.mjs';

let n = 0; const ok = (nama, f) => { f(); n++; console.log('ok', nama); };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kayu-pipe-'));
for (let i = 0; i < 16; i++) fs.writeFileSync(`${tmp}/x${i}.md`, 'x');
const C = { judul: 'x', genre: { utama: 'misteri' }, shot: Array.from({ length: 9 }, (_, i) => ({ id: `s0${i + 1}` })), ucapan: [] };

ok('klaster apply-early 4-4-1', () => assert.deepEqual(klasterApplyEarly(C.shot).map((k) => k.length), [4, 4, 1]));
ok('md >15 terdeteksi lewat', () => assert.equal(nilaiPipeline({ folder: tmp, C }).poin[6].status, 'lewat'));
ok('checker penuh >2 terdeteksi', () => assert.equal(nilaiPipeline({ C, telemetri: [{ jenis: 'checker', penuh: 1 }, { jenis: 'checker', penuh: 1 }, { jenis: 'checker', penuh: 1 }] }).poin[2].status, 'lewat'));
ok('draft >2 shot terdeteksi', () => assert.equal(nilaiPipeline({ C, draftShot: 5 }).poin[5].status, 'lewat'));
ok('stop90 memilih jalan cepat potong non-P0', () => assert.match(jalanCepat({ menit: 120 }), /STOP90/));
ok('sidik scope stabil dan berubah bila shot berubah', () => {
  assert.equal(sidikScope(C), sidikScope(structuredClone(C)));
  const D = structuredClone(C); D.shot[0].kutipan = ['baru'];
  assert.notEqual(sidikScope(C), sidikScope(D));
});
ok('10 poin lengkap', () => assert.equal(nilaiPipeline({ C }).poin.length, 10));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`SEMUA LULUS ${n}/${n}`);
