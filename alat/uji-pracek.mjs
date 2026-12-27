// Uji pra-cek denah/blocking dan sidik dependency per shot.
// node alat/uji-pracek.mjs
import assert from 'node:assert'; import fs from 'node:fs'; import path from 'node:path';
import { AMBANG, buatKotak, celahBadanKotak, denahDariDunia, pracekBlocking, pracekKoordinat, pracekCerita, segmenBadan } from './_pracek.mjs';
import { sidikShot, sidikSemua, dependensiShot, irisAdegan, irisEkspor } from './_teks.mjs';

let n = 0; const uji = (nama, f) => { f(); n++; console.log(`ok ${n} - ${nama}`); };
const urutan = [{ id: 's01', mulai: 0, lama: 4 }, { id: 's02', mulai: 4, lama: 4 }];

uji('koordinat: mismatch xz besar berat, sedang perhatian, beda y saja lolos', () => {
  const dunia = { meja: [-0.85, 0.76, -1.15], pintu: [1.15, 1.05, 0], catatan: [-0.45, 0.77, -0.95] };
  const t = pracekKoordinat({ titikDunia: dunia, titikAdegan: {
    meja: [-0.85, 0.92, -0.35],      // selisih z 0,80 m: denah lama vs baru
    pintu: [0.85, 1.05, 0],          // selisih x 0,30 m
    catatan: [-0.45, 0.92, -0.95],   // hanya y (sasaran tangan di atas kertas)
  } });
  assert.equal(t.length, 2);
  assert.equal(t[0].objek, 'meja'); assert.equal(t[0].berat, true); assert.equal(t[0].jenis, 'pracek-koordinat');
  assert.match(t[0].teks, /selisih xz 80 cm/);
  assert.equal(t[1].objek, 'pintu'); assert.equal(t[1].berat, false);
});

uji('tembus 3 cm ketahuan berat, celah 1 cm hanya perhatian, jauh bersih', () => {
  const meja = buatKotak('meja', [0, 0.38, -0.25], [1.0, 0.76, 0.5]); // muka depan z=0
  const seg = (z) => [{ tokoh: 'ana', gerak: 'berdiri', shot: 's01', geser: 0, jalur: [[0, z]], lama: 0 }];
  // pusat badan z=0,14, jari 0,17 -> penetrasi tepat 0,03 m
  assert.ok(Math.abs(celahBadanKotak([0, 0.14], AMBANG.jariBadan, [0, 1.75], meja) + 0.03) < 1e-9);
  const tembus = pracekBlocking({ segmen: seg(0.14), benda: [meja], ruang: null, pintu: null, urutanShot: urutan });
  assert.equal(tembus.length, 1); assert.equal(tembus[0].jenis, 'pracek-tembus'); assert.equal(tembus[0].berat, true);
  assert.equal(tembus[0].jarak, -0.03); assert.match(tembus[0].teks, /shot s01: badan ana .* menembus meja sedalam 3 cm/);
  const mepet = pracekBlocking({ segmen: seg(0.18), benda: [meja], ruang: null, pintu: null, urutanShot: urutan });
  assert.equal(mepet.length, 1); assert.equal(mepet[0].jenis, 'pracek-mepet'); assert.equal(mepet[0].berat, false);
  assert.equal(pracekBlocking({ segmen: seg(0.60), benda: [meja], ruang: null, pintu: null, urutanShot: urutan }).length, 0);
});

uji('ruang sempit: menyeberang dinding di luar pintu berat, lewat pintu bersih, keluar ruang berat', () => {
  const pintu = { z: 0, x: [0.68, 1.62] }, ruang = { min: [-2.3, -2.6], max: [2.3, 2.3] };
  const jalan = (jalur) => [{ tokoh: 'ana', gerak: 'jalan', shot: 's01', geser: 0, jalur, lama: 2 }];
  const salah = pracekBlocking({ segmen: jalan([[0, -0.8], [0, 0.8]]), benda: [], ruang, pintu, urutanShot: urutan });
  assert.equal(salah.length, 1); assert.equal(salah[0].jenis, 'pracek-pintu'); assert.equal(salah[0].berat, true);
  assert.match(salah[0].teks, /di luar lubang pintu x 0\.68\.\.1\.62/);
  assert.equal(pracekBlocking({ segmen: jalan([[1.15, -0.8], [1.15, 0.8]]), benda: [], ruang, pintu, urutanShot: urutan }).length, 0);
  const keluar = pracekBlocking({ segmen: jalan([[1.8, 1.45], [2.6, 1.45]]), benda: [], ruang, pintu, urutanShot: urutan });
  assert.equal(keluar[0].jenis, 'pracek-keluar-ruang'); assert.equal(keluar[0].berat, true);
});

uji('denah diturunkan dari dinding dunia.js: ruang, lubang pintu, perabot TITIK', () => {
  const teks = `export const TITIK = { meja: [-0.85, 0.76, -1.15], kursi: [-0.91, 0.425, -0.46] };
export default { 'ruang': (A) => { const dinding = () => {};
  dinding(4.84, 2.6, 0.12, m, [0, 1.3, -2.66], 'dinding-belakang');
  dinding(4.84, 2.6, 0.12, m, [0, 1.3, 2.36], 'dinding-ujung');
  dinding(0.12, 2.6, 5.14, m, [-2.36, 1.3, -0.15], 'dinding-barat');
  dinding(0.12, 2.6, 5.14, m, [2.36, 1.3, -0.15], 'dinding-timur');
  dinding(2.98, 2.6, 0.04, m, [-0.81, 1.3, 0], 'dinding-pemisah-barat');
  dinding(0.68, 2.6, 0.04, m, [1.96, 1.3, 0], 'dinding-pemisah-timur');
  dinding(0.94, 0.54, 0.04, m, [1.15, 2.33, 0], 'dinding-pemisah-atas'); } };`;
  const d = denahDariDunia(teks);
  assert.deepEqual(d.ruang, { min: [-2.3, -2.6], max: [2.3, 2.3] });
  assert.equal(d.pintu.z, 0); assert.ok(Math.abs(d.pintu.x[0] - 0.68) < 0.01 && Math.abs(d.pintu.x[1] - 1.62) < 0.01);
  assert.ok(d.benda.some((b) => b.nama === 'meja-1') && d.benda.some((b) => b.nama === 'kursi') && d.benda.some((b) => b.nama === 'pintu'));
  assert.deepEqual(d.batas, []);
});

uji('segmen badan terbaca dari teks adegan', () => {
  const s = segmenBadan(`const badan = rangkai('ana', [
    { mulai: 0, gerak: duduk('ana', { di: [-0.85, -0.70], hadap: 3.1, lama: 0.9 }) },
    { mulai: S.s03 + 1.25, gerak: jalan('ana', { dari: [-0.45, -0.48], lewat: [[0.4, -0.75]], ke: [1.30, -0.44], lama: 1.95 }) },
  ]);`);
  assert.equal(s.length, 2);
  assert.deepEqual(s[1].jalur, [[-0.45, -0.48], [0.4, -0.75], [1.3, -0.44]]);
  assert.equal(s[1].shot, 's03'); assert.equal(s[1].geser, 1.25);
});

uji('iris ekspor: entri tempat/tokoh lain tidak ikut, bentuk tak terbaca fallback utuh', () => {
  const teks = `const bersama = 1;\nexport default {\n  'ruang-a': () => 'A',\n  'ruang-b': () => 'B',\n};\n`;
  const a = irisEkspor(teks, new Set(['ruang-a']));
  assert.match(a, /bersama/); assert.match(a, /'A'/); assert.doesNotMatch(a, /'B'/);
  assert.equal(irisEkspor('export default buatDunia();', new Set(['ruang-a'])), null);
  assert.equal(irisEkspor(teks, new Set(['ruang-c'])), null);
});

// Episode sintetis untuk sidik dependency: 4 shot, satu adegan bersama.
const idUji = 'uji-pracek-sementara', dUji = path.join('cerita', idUji);
assert.ok(!fs.existsSync(dUji), `${dUji} sudah ada`);
try {
  for (const x of ['shot', 'adegan']) fs.mkdirSync(path.join(dUji, x), { recursive: true });
  const tulis = (f, isi) => fs.writeFileSync(path.join(dUji, f), isi);
  tulis('cerita.json', JSON.stringify({ judul: 'Uji', shot: ['s01', 's02', 's03', 's04'].map((id) => ({ id, lama: 4 })) }));
  tulis('dunia.js', `export const TITIK = { meja: [0, 0.76, 0] };\nexport default {\n  'ruang-a': () => 'A1',\n  'ruang-b': () => 'B1',\n};\n`);
  tulis('tokoh.js', `const bersama = 1;\nexport default {\n  ana: { warna: 'merah' },\n  ben: { warna: 'biru' },\n};\n`);
  const adegan = (barisS03, bersama = 'const P = { meja: [0, 0.9, 0] };') => `import { TITIK } from '../dunia.js';\n${bersama}\nexport default (A) => {\n  const badan = A.rangkai('ana', [\n    { mulai: S.s01 + 0, gerak: A.berdiri('ana', { di: [0, -0.5] }) },\n    { mulai: S.s02 + 0, gerak: A.jalan('ana', { dari: [0, -0.5], ke: [0.5, -0.5], lama: 1 }) },\n    { mulai: S.s03 + 0, gerak: A.jalan('ana', { dari: [0.5, -0.5], ke: [${barisS03}, -0.5], lama: 1 }) },\n    { mulai: S.s04 + 0, gerak: A.berdiri('ana', { di: [1, -0.5] }) },\n  ]);\n  return { at: (t) => ({ tokoh: {}, dunia: {} }) };\n};\n`;
  tulis('adegan/bersama.js', adegan('1'));
  for (const id of ['s01', 's02', 's03', 's04']) tulis(`shot/${id}.js`, `export default () => () => ({ kamera: { pos: [0, 1, 2], lihat: [0, 1, 0] } }); // ${id}\n`);
  const shot = (id, i) => ({ id, tempat: 'ruang-a', tokoh: ['ana'], frame: 96, lama: 4, ucapan: [],
    adegan: { id: 'bersama', waktu: i * 4, laju: 1, lama: 16, shot: { s01: 0, s02: 4, s03: 8, s04: 12 }, ucapan: [] } });
  const S = ['s01', 's02', 's03', 's04'].map(shot);
  const sidik = () => S.map((s) => sidikShot(idUji, s));

  uji('cache dependency: ubah baris adegan s03 tidak mengubah sidik s01/s02', () => {
    const a = sidik(), semuaA = sidikSemua(idUji, { shot: S });
    tulis('adegan/bersama.js', adegan('1.2'));
    const b = sidik();
    assert.equal(b[0], a[0], 's01 tidak memakai baris s03');
    assert.equal(b[1], a[1], 's02 tidak memakai baris s03');
    assert.notEqual(b[2], a[2], 's03 berubah');
    assert.notEqual(sidikSemua(idUji, { shot: S }), semuaA, 'sidikSemua tetap peka perubahan adegan');
    tulis('adegan/bersama.js', adegan('1'));
    assert.deepEqual(sidik(), a);
  });
  uji('cache dependency: baris bersama adegan mengubah semua sidik', () => {
    const a = sidik();
    tulis('adegan/bersama.js', adegan('1', 'const P = { meja: [0.1, 0.9, 0] };'));
    assert.ok(sidik().every((x, i) => x !== a[i]));
    tulis('adegan/bersama.js', adegan('1'));
  });
  uji('cache dependency: tempat dan tokoh lain di dunia.js/tokoh.js tidak mengikat shot ini', () => {
    const a = sidik();
    tulis('dunia.js', `export const TITIK = { meja: [0, 0.76, 0] };\nexport default {\n  'ruang-a': () => 'A1',\n  'ruang-b': () => 'B2',\n};\n`);
    tulis('tokoh.js', `const bersama = 1;\nexport default {\n  ana: { warna: 'merah' },\n  ben: { warna: 'hijau' },\n};\n`);
    assert.deepEqual(sidik(), a);
    tulis('tokoh.js', `const bersama = 1;\nexport default {\n  ana: { warna: 'kuning' },\n  ben: { warna: 'hijau' },\n};\n`);
    assert.ok(sidik().every((x, i) => x !== a[i]), 'tokoh yang dipakai berubah -> sidik berubah');
    assert.deepEqual(dependensiShot(idUji, S[0]).fallback, []);
  });
  uji('cache dependency: ucapan adegan jauh di luar jendela shot tidak mengikat', () => {
    const jauh = { ...S[0], adegan: { ...S[0].adegan, ucapan: [{ id: 'l9', siapa: 'ana', teks: 'jauh', di: 12.5, detik: 1 }] } };
    const dekat = { ...S[0], adegan: { ...S[0].adegan, ucapan: [{ id: 'l1', siapa: 'ana', teks: 'dekat', di: 1, detik: 1 }] } };
    assert.equal(sidikShot(idUji, jauh), sidikShot(idUji, S[0]));
    assert.notEqual(sidikShot(idUji, dekat), sidikShot(idUji, S[0]));
  });
} finally { fs.rmSync(dUji, { recursive: true, force: true }); }

uji('Warning final: pra-cek bersih tanpa positif palsu massal dan cepat', () => {
  const t0 = Date.now();
  const r = pracekCerita('the-warning-he-wrote-himself');
  const ms = Date.now() - t0;
  assert.equal(r.ringkas.shot, 16);
  assert.equal(r.ringkas.segmen['loop-keamanan'], 51);
  assert.equal(r.ringkas.berat, 0, JSON.stringify(r.temuan, null, 1));
  assert.ok(r.ringkas.perhatian <= 2, `perhatian ${r.ringkas.perhatian}: ${JSON.stringify(r.temuan)}`);
  assert.ok(Math.abs(r.denah.pintu.x[0] - 0.68) < 0.01 && Math.abs(r.denah.pintu.x[1] - 1.62) < 0.01);
  assert.ok(ms < 1000, `pra-cek ${ms} ms`);
  console.log(`   Warning: ${ms} ms, berat ${r.ringkas.berat}, perhatian ${r.ringkas.perhatian}, benda ${r.ringkas.benda.length}`);
});

uji('iris adegan Warning: ubah baris s14 tidak menyentuh irisan s01/s16', () => {
  const teks = fs.readFileSync('cerita/the-warning-he-wrote-himself/adegan/loop-keamanan.js', 'utf8');
  const urutan16 = Array.from({ length: 16 }, (_, i) => 's' + String(i + 1).padStart(2, '0'));
  const ubah = teks.replace('ke: [1.15, 0.80], hadap: -3.05, lama: 0.6', 'ke: [1.20, 0.80], hadap: -3.05, lama: 0.6');
  assert.notEqual(ubah, teks);
  assert.equal(irisAdegan(ubah, urutan16, 's01'), irisAdegan(teks, urutan16, 's01'));
  assert.equal(irisAdegan(ubah, urutan16, 's16'), irisAdegan(teks, urutan16, 's16'));
  assert.notEqual(irisAdegan(ubah, urutan16, 's14'), irisAdegan(teks, urutan16, 's14'));
});

console.log(`\n${n} lulus, 0 gagal`);
