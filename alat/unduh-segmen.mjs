// Unduh artefak shard segmen dari satu run GitHub Actions secara paralel,
// verifikasi tar + sha256 + manifest, dan laporkan rentang yang harus
// di-render ulang (resume hanya shard gagal/rusak/hilang).
//
// node alat/unduh-segmen.mjs --run 123 --mesin 40 --keluar folder-segmen [--paralel 8]
// Keluar: folder-segmen/seg-*.mp4 + .mp4.json (+ .plan.json/.sha256),
// folder-segmen/unduh.json {run, ok:[i], gagal:[{i,sebab}], daftar:[[a,b]]}
// daftar diisi dari plan.json bila ada; tanpa plan, rentang gagal tidak diketahui.
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { arg, mati, tulis } from './_umum.mjs';

const run = String(arg('run') ?? ''), mesin = Math.min(40, Math.max(1, +arg('mesin', 40) || 40));
const keluar = typeof arg('keluar') === 'string' ? arg('keluar') : 'out/segmen';
const paralel = Math.min(16, Math.max(1, +arg('paralel', 8) || 8));
if (!/^\d+$/.test(run)) mati('--run <nomor run GitHub Actions>');
fs.mkdirSync(keluar, { recursive: true });
const t0 = Date.now();
const jalankan = (cmd, args) => new Promise((res) => {
  const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] }); let o = '', e = '';
  p.stdout.on('data', (d) => o += d); p.stderr.on('data', (d) => e += d);
  p.on('error', (err) => res({ ok: false, err: String(err) }));
  p.on('close', (code) => res({ ok: code === 0, out: o, err: e }));
});
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

async function satu(i) {
  const tmp = path.join(keluar, `.unduh-${i}`); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  try {
    let r = null;
    for (let coba = 1; coba <= 3; coba++) {
      r = await jalankan('gh', ['run', 'download', run, '-n', `shard-${i}`, '--dir', tmp]);
      if (r.ok) break;
      if (coba < 3) await new Promise((s) => setTimeout(s, coba * 3000));
    }
    if (!r.ok) return { i, sebab: `unduh gagal: ${(r.err || r.out || '').split('\n')[0]}` };
    const tar = fs.readdirSync(tmp).find((f) => f.endsWith('.tar'));
    if (!tar) return { i, sebab: 'artefak tanpa .tar' };
    const bytes = fs.statSync(path.join(tmp, tar)).size;
    const x = spawnSync('tar', ['-xf', path.join(tmp, tar), '-C', keluar], { encoding: 'utf8' });
    if (x.status) return { i, sebab: `tar rusak: ${x.stderr.split('\n')[0]}` };
    const nama = tar.replace(/\.tar$/, '');
    const cek = spawnSync('sha256sum', ['-c', `${nama}.sha256`], { cwd: keluar, encoding: 'utf8' });
    if (cek.status) return { i, sebab: `sha256 tidak cocok: ${(cek.stdout + cek.stderr).split('\n')[0]}` };
    const m = JSON.parse(fs.readFileSync(path.join(keluar, `${nama}.mp4.json`), 'utf8'));
    if (sha(path.join(keluar, m.berkas)) !== m.sha256) return { i, sebab: 'sha256 manifest tidak cocok' };
    return { i, ok: true, rentang: m.rentang, berkas: m.berkas, bytes };
  } catch (e) { return { i, sebab: e.message.split('\n')[0] }; }
  finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
const hasil = []; let berikut = 0;
await Promise.all(Array.from({ length: Math.min(paralel, mesin) }, async () => {
  while (berikut < mesin) { const i = berikut++; const h = await satu(i); hasil.push(h); console.log(`shard ${i}: ${h.ok ? `ok ${h.berkas} [${h.rentang}]` : `GAGAL ${h.sebab}`}`); }
}));
hasil.sort((a, b) => a.i - b.i);
let plan = null; try { plan = JSON.parse(fs.readFileSync(path.join(keluar, fs.readdirSync(keluar).find((f) => f.endsWith('.plan.json'))), 'utf8')); } catch {}
const gagal = hasil.filter((h) => !h.ok);
const daftar = plan ? gagal.map((h) => { const s = plan.shard[h.i]; return s ? [s.mulai, s.selesai] : null; }).filter(Boolean) : [];
const ringkas = { run: +run, mesin, ok: hasil.filter((h) => h.ok).map((h) => h.i), gagal, daftar, detik: +((Date.now() - t0) / 1000).toFixed(1), bytes: hasil.reduce((n, h) => n + (h.bytes ?? 0), 0) };
tulis(path.join(keluar, 'unduh.json'), JSON.stringify(ringkas, null, 1));
console.log(`UNDUH ${ringkas.ok.length}/${mesin} shard ok, ${(ringkas.bytes / 1e6).toFixed(1)} MB tar, ${ringkas.detik} dtk${gagal.length ? `; resume daftar=${JSON.stringify(daftar)}` : ''}`);
process.exit(gagal.length ? 2 : 0);
