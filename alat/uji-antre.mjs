// Uji antre FIFO, coalescing run identik, stale lock, dan telemetri.
// Jalan dari folder proyek: node alat/uji-antre.mjs
// Semua proses anak memakai STUDIO_KAYU_OUT sementara; out/ produksi tidak disentuh.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import assert from 'node:assert/strict'; import { spawn, spawnSync } from 'node:child_process';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uji-antre-'));
const out = path.join(tmp, 'out');
const env = { ...process.env, STUDIO_KAYU_OUT: out };
const tidur = (ms) => new Promise((y) => setTimeout(y, ms));
let lulus = 0;
const uji = async (nama, fn) => { try { await fn(); lulus++; console.log(`LULUS  ${nama}`); } catch (e) { console.error(`GAGAL  ${nama}\n  ${String(e.message).split('\n').join('\n  ')}\n  sisa uji di ${tmp}`); process.exit(1); } };
// Anak: kode modul dari string, argumen CLI sesudah "--" (mis. --antre, --kunci-run x).
const anak = (kode, args = []) => {
  const p = spawn(process.execPath, ['--input-type=module', '-e', kode, '--', ...args], { env, encoding: 'utf8' });
  let stdout = '', stderr = '';
  p.stdout.on('data', (d) => { stdout += d; }); p.stderr.on('data', (d) => { stderr += d; });
  const selesai = new Promise((y, n) => { const batas = setTimeout(() => { p.kill('SIGKILL'); n(new Error(`anak timeout: ${kode.slice(0, 80)}`)); }, 20000); p.on('close', (status) => { clearTimeout(batas); y({ status, stdout, stderr }); }); });
  return { p, selesai };
};
const impor = `import fs from 'node:fs'; import { giliran, denganGiliran, statusAntre } from './alat/_umum.mjs'; const tidur=(ms)=>new Promise(y=>setTimeout(y,ms));`;

await uji('FIFO: tiga pengantre masuk sesuai urutan datang, status terlihat', async () => {
  const pemegang = anak(`${impor} await giliran('uji', { alat: 'pemegang' }); console.log('PEGANG'); await tidur(1000);`);
  await tidur(250);
  const urutan = path.join(tmp, 'urutan.txt');
  const pengantre = [];
  for (const nama of ['satu', 'dua', 'tiga']) {
    pengantre.push(anak(`${impor} const i = await giliran('uji', { alat: '${nama}' }); fs.appendFileSync(${JSON.stringify(urutan)}, '${nama}:' + i.tungguMs + '\\n'); await tidur(200);`, ['--antre']));
    await tidur(180); // jarak datang jelas, urutan tiket tidak ambigu
  }
  await tidur(250); // semua sudah mengantre, pemegang masih jalan
  const status = JSON.parse(fs.readFileSync(path.join(out, '.antre', 'status.json'), 'utf8'));
  assert.equal(status.pemegang.alat, 'pemegang');
  assert.deepEqual(status.antre.map((x) => [x.posisi, x.alat]), [[1, 'satu'], [2, 'dua'], [3, 'tiga']]);
  const hasil = await Promise.all([pemegang.selesai, ...pengantre.map((x) => x.selesai)]);
  assert.deepEqual(hasil.map((x) => x.status), [0, 0, 0, 0], hasil.map((x) => x.stderr).join('\n'));
  const baris = fs.readFileSync(urutan, 'utf8').trim().split('\n').map((x) => x.split(':'));
  assert.deepEqual(baris.map((x) => x[0]), ['satu', 'dua', 'tiga']);
  assert.ok(baris.every((x) => Number(x[1]) > 0), 'tungguMs tercatat');
  assert.ok(!fs.existsSync(path.join(out, 'berat.json')), 'lock terlepas');
  const tele = fs.readFileSync(path.join(out, 'uji', 'telemetri.jsonl'), 'utf8').trim().split('\n').map((x) => JSON.parse(x));
  assert.ok(tele.some((e) => e.jenis === 'lock' && e.peristiwa === 'antre' && e.posisi === 3), 'telemetri antre+posisi');
  assert.ok(tele.some((e) => e.jenis === 'lock' && e.peristiwa === 'dapat' && e.tungguMs > 0), 'telemetri dapat+tungguMs');
  assert.ok(tele.some((e) => e.jenis === 'lock' && e.peristiwa === 'lepas'), 'telemetri lepas');
});

await uji('tanpa --antre ditolak saat lock dipegang, tiket tidak tertinggal', async () => {
  const pemegang = anak(`${impor} await giliran('uji', { alat: 'pemegang' }); await tidur(800);`);
  await tidur(250);
  const ditolak = await anak(`${impor} await giliran('uji', { alat: 'penyerobot' }); console.log('MASUK');`).selesai;
  assert.equal(ditolak.status, 1); assert.match(ditolak.stderr, /masih berjalan/); assert.doesNotMatch(ditolak.stdout, /MASUK/);
  assert.equal((await pemegang.selesai).status, 0);
  const status = JSON.parse(fs.readFileSync(path.join(out, '.antre', 'status.json'), 'utf8'));
  assert.deepEqual(status.antre, []); assert.equal(status.pemegang, null);
});

await uji('coalescing denganGiliran: run identik kedua tidak menjalankan fn, menerima hasil sama', async () => {
  const hitung = path.join(tmp, 'hitung.txt');
  const kode = `${impor} const r = await denganGiliran('uji', { alat: 'checker', kunci: 'periksa:uji:abc', antre: true }, async () => { fs.appendFileSync(${JSON.stringify(hitung)}, 'jalan\\n'); await tidur(700); return { nilai: 42 }; }); console.log(JSON.stringify({ gabung: r.gabung, hasil: r.hasil }));`;
  const pertama = anak(kode); await tidur(200); const kedua = anak(kode);
  const [a, b] = await Promise.all([pertama.selesai, kedua.selesai]);
  assert.deepEqual([a.status, b.status], [0, 0], a.stderr + b.stderr);
  assert.equal(fs.readFileSync(hitung, 'utf8').trim().split('\n').length, 1, 'fn hanya jalan sekali');
  assert.deepEqual(JSON.parse(a.stdout.trim().split('\n').at(-1)), { gabung: false, hasil: { nilai: 42 } });
  assert.deepEqual(JSON.parse(b.stdout.trim().split('\n').at(-1)), { gabung: true, hasil: { nilai: 42 } });
});

await uji('coalescing --kunci-run: pemanggil CLI lama keluar sesudah run pertama, badan tidak jalan', async () => {
  const tanda = path.join(tmp, 'tanda-cli.txt');
  const kode = `${impor} await giliran('uji', { alat: 'periksa' }); fs.appendFileSync(${JSON.stringify(tanda)}, 'jalan\\n'); await tidur(700);`;
  const pertama = anak(kode, ['--kunci-run', 'periksa:uji:cli']); await tidur(200);
  const kedua = anak(kode, ['--kunci-run', 'periksa:uji:cli']);
  const [a, b] = await Promise.all([pertama.selesai, kedua.selesai]);
  assert.deepEqual([a.status, b.status], [0, 0], a.stderr + b.stderr);
  assert.match(b.stdout, /tidak diulang/);
  assert.equal(fs.readFileSync(tanda, 'utf8').trim().split('\n').length, 1);
});

await uji('coalescing gagal: kode run pertama diteruskan ke penggabung', async () => {
  const kode = (gagal) => `${impor} try { const r = await denganGiliran('uji', { alat: 'checker', kunci: 'periksa:uji:gagal', antre: true }, async () => { await tidur(500); ${gagal ? "throw new Error('checker meledak');" : 'return 1;'} }); console.log('OK ' + JSON.stringify(r)); } catch (e) { console.log('GALAT kode=' + (e.kode ?? '-') + ' ' + e.message); }`;
  const pertama = anak(kode(true)); await tidur(200); const kedua = anak(kode(false));
  const [a, b] = await Promise.all([pertama.selesai, kedua.selesai]);
  assert.match(a.stdout, /GALAT kode=- checker meledak/);
  assert.match(b.stdout, /GALAT kode=1 run identik/);
});

await uji('stale: pemegang mati, berkas rusak tua, dan tiket mati tidak memblokir', async () => {
  fs.mkdirSync(out, { recursive: true });
  const pidMati = spawnSync(process.execPath, ['-e', '']).pid;
  fs.writeFileSync(path.join(out, 'berat.json'), JSON.stringify({ pid: pidMati, alat: 'uji', cerita: 'uji', mulai: 'x' }));
  let r = await anak(`${impor} await giliran('uji', { alat: 'penerus' }); console.log('MASUK');`).selesai;
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /mati tanpa hasil[^]*MASUK/);
  assert.ok(!fs.existsSync(path.join(out, 'berat.json')));
  assert.match(fs.readFileSync(path.join(out, 'uji', 'waktu.jsonl'), 'utf8'), /"putus":true/);

  fs.writeFileSync(path.join(out, 'berat.json'), '{rusak');
  const lama = new Date(Date.now() - 60000); fs.utimesSync(path.join(out, 'berat.json'), lama, lama);
  r = await anak(`${impor} await giliran('uji', { alat: 'penerus' }); console.log('MASUK');`).selesai;
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /MASUK/);

  fs.mkdirSync(path.join(out, '.antre', 'tiket'), { recursive: true });
  fs.writeFileSync(path.join(out, '.antre', 'tiket', '000000000000001-999999-aaaaaa.json'), JSON.stringify({ pid: pidMati, alat: 'hantu', cerita: 'uji', sejak: new Date().toISOString() }));
  r = await anak(`${impor} await giliran('uji', { alat: 'penerus' }); console.log('MASUK ' + JSON.stringify(statusAntre().antre));`, ['--antre']).selesai;
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /MASUK \[\]/);
});

await uji('telemetri: semua jenis, ringkasan, baris rusak, dan saklar mati', async () => {
  process.env.STUDIO_KAYU_OUT = out;
  const T = await import('./_telemetri.mjs');
  T.catatInvocation({ cerita: 'uji', peristiwa: 'mulai' });
  T.catatWorker({ cerita: 'uji', worker: 'w1', peristiwa: 'selesai', durasiMs: 100 });
  T.catatIdle({ cerita: 'uji', worker: 'w1', idleMs: 250, alasan: 'menunggu checker' });
  T.catatChecker({ cerita: 'uji', peristiwa: 'selesai', durasiMs: 300, lulus: false });
  const selesaiRender = T.mulaiTelemetri('render', { cerita: 'uji', shard: 3 }); selesaiRender({ frame: 24 });
  fs.appendFileSync(path.join(out, 'uji', 'telemetri.jsonl'), '{baris rusak\n');
  const ringkas = T.ringkasTelemetri('uji');
  assert.equal(ringkas.perJenis.idle.idleMs, 250);
  assert.equal(ringkas.perJenis.checker.gagal, 1);
  assert.ok(ringkas.perJenis.lock.tungguMs > 0 && ringkas.perJenis.render.kali >= 2);
  assert.equal(T.bacaTelemetri('uji', { jenis: 'worker' }).length, 1);
  assert.equal(T.berkasTelemetri('../../etc'), path.join(out, 'telemetri.jsonl'), 'id tidak aman tidak keluar folder');
  process.env.STUDIO_KAYU_TELEMETRI = '0';
  assert.equal(T.catatIdle({ cerita: 'uji', idleMs: 1 }), false);
  delete process.env.STUDIO_KAYU_TELEMETRI;
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${lulus} uji antre lulus.`);
