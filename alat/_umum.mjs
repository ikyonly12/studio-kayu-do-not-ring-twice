import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import crypto from 'node:crypto'; import { spawnSync } from 'node:child_process';
import { folderOut, catatTelemetri, catatLock } from './_telemetri.mjs';
export { catatTelemetri, catatInvocation, catatWorker, catatIdle, catatLock, catatChecker, catatRender, mulaiTelemetri, bacaTelemetri, ringkasTelemetri, berkasTelemetri } from './_telemetri.mjs';
export const arg = (k, d) => { const i = process.argv.indexOf('--' + k); if (i < 0) return d; const v = process.argv[i + 1]; return v === undefined || v.startsWith('--') ? true : v; };
export const mati = (m) => { console.error(m); process.exit(1); };
export const idCerita = () => { const s = arg('cerita'); if (typeof s !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(s)) mati('Isi --cerita <id>, huruf kecil, angka, dan tanda hubung.'); catat(s); return s; };
// Waktu kerja tiap perintah, supaya bisa dilihat habisnya di mana: out/<id>/waktu.jsonl, diringkas oleh alat/serah.mjs dan alat/keadaan.mjs
// Telemetri invocation (mulai/selesai) ikut dicatat ke out/<id>/telemetri.jsonl; lihat _telemetri.mjs.
let dicatat = false; const catat = (id) => { const alat = path.basename(process.argv[1] ?? '', '.mjs'), mulai = Date.now(); if (dicatat || alat.startsWith('_') || !fs.existsSync(`cerita/${id}`)) return; dicatat = true; for (const [s, n] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) process.on(s, () => process.exit(n)); catatTelemetri('invocation', { cerita: id, alat, peristiwa: 'mulai' }); process.on('exit', (kode) => { try { fs.mkdirSync(`${folderOut()}/${id}`, { recursive: true }); fs.appendFileSync(`${folderOut()}/${id}/waktu.jsonl`, JSON.stringify({ alat, mulai: new Date(mulai).toISOString(), detik: +((Date.now() - mulai) / 1000).toFixed(1), kode: kode ?? 0 }) + '\n'); } catch {} catatTelemetri('invocation', { cerita: id, alat, peristiwa: 'selesai', durasiMs: Date.now() - mulai, kode: kode ?? 0 }); }); };
export const ringkasWaktu = (id) => { let L = []; try { L = fs.readFileSync(`${folderOut()}/${id}/waktu.jsonl`, 'utf8').trim().split('\n').map((x) => JSON.parse(x)); } catch { return null; } const m = new Map(); for (const x of L) { const q = m.get(x.alat) ?? { alat: x.alat, kali: 0, gagal: 0, menit: 0 }; q.kali++; if (x.kode) q.gagal++; q.menit += (x.detik ?? 0) / 60; m.set(x.alat, q); } return { alat: [...m.values()].map((q) => ({ ...q, menit: +q.menit.toFixed(1) })).sort((a, b) => b.menit - a.menit), rentang: +((Date.parse(L.at(-1).mulai) + (L.at(-1).detik ?? 0) * 1000 - Date.parse(L[0].mulai)) / 60000).toFixed(1) }; };
export const barisWaktu = (id) => { const w = ringkasWaktu(id); return w ? `Waktu alat: ${w.alat.map((x) => `${x.alat} ${x.menit} menit (${x.kali} kali${x.gagal ? `, ${x.gagal} belum lulus` : ''})`).join(', ')}. Dari perintah pertama sampai terakhir ${w.rentang} menit; selisihnya menulis, melihat gambar, dan menunggu.` : ''; };
export const jalan = (prog, a, o = {}) => { const r = spawnSync(prog, a, { stdio: 'inherit', ...o }); if (r.error) throw new Error(`${prog} tidak bisa dijalankan: ${r.error.message}`); if (r.status !== 0) throw new Error(`${prog} ${a.slice(0, 3).join(' ')} gagal (kode ${r.status})`); return r.stdout?.toString(); };
// Python dicari sendiri: variabel PYTHON, lalu .venv di folder ini, lalu milik sistem. Alat yang berat memanggil python() sebelum mulai menggambar, jadi gagalnya dalam hitungan detik
export const cariPython = () => [process.env.PYTHON, '.venv/bin/python', '.venv/Scripts/python.exe', 'venv/bin/python', 'python3', 'python'].map((p) => (p && /^\.?venv/.test(p) ? path.resolve(p) : p)).find((p) => p && spawnSync(p, ['-c', 'import sys;assert sys.version_info>=(3,10);import numpy,scipy,soundfile,PIL'], { stdio: 'ignore' }).status === 0);
let py; export const python = () => (py ??= cariPython() ?? mati('Python 3.10+ dengan numpy, scipy, soundfile, dan pillow tidak ditemukan. Jalankan sekali di folder ini:\n  python3 -m venv .venv\n  .venv/bin/python -m pip install -r requirements.txt\nSesudah itu semua alat menemukannya sendiri.'));

// ---------------------------------------------------------------------------
// Satu pekerjaan berat pada satu waktu per mesin. Dua yang bersamaan saling
// memperlambat. --antre menunggu giliran.
//
// Keadaan di disk (semua di bawah folderOut(), bawaan "out"):
//   out/berat.json            pemegang lock sekarang { pid, alat, cerita, mulai, kunci?, tiket? }
//   out/.antre/tiket/*.json   tiket antre FIFO, nama berkas = urutan datang
//   out/.antre/status.json    potret pemegang + antre (ditulis tiap perubahan; statusAntre() menghitung ulang dari sumbernya)
//   out/.antre/hasil/<hash>.json  hasil run berkunci terakhir, untuk coalescing
//
// giliran(id, opsi?) — pemanggil lama `await giliran(id)` tidak berubah:
//   opsi.antre       true/false; bawaan dari --antre. Tanpa antre: ditolak bila lock dipegang atau ada yang mengantre di depan.
//   opsi.kunci       kunci run identik (atau --kunci-run <kunci>). Bila run berkunci sama sedang
//                    berjalan/mengantre, pemanggil kedua TIDAK ikut antre dan tidak menjalankan ulang:
//                    ia menunggu run itu selesai lalu menerima hasil/status yang sama.
//   opsi.saatGabung  'kembali' (bawaan untuk kunci dari opsi): giliran mengembalikan
//                    { gabung: true, kode, hasil, ... } dan pemanggil WAJIB memeriksa gabung
//                    sebelum bekerja. 'keluar': proses keluar dengan kode run pertama sesudah
//                    ia selesai (bawaan untuk --kunci-run, karena pemanggil CLI lama tidak
//                    memeriksa nilai kembali; badan program sesudah giliran tidak jalan).
//                    Pakai denganGiliran() supaya tidak bisa lupa memeriksa.
//   opsi.batasMs     batas menunggu; lewat -> galat (atau mati bila dari CLI tanpa opsi).
//   opsi.alat        nama alat untuk status/telemetri; bawaan nama berkas argv[1].
// Mengembalikan { gabung: false, pid, alat, cerita, kunci, tungguMs, posisi } saat lock didapat.
// Lock dilepas otomatis saat proses keluar, atau eksplisit lewat lepasGiliran(hasil?).
// Stale hanya bila pid pemegang/tiket sudah mati (pid hidup tidak pernah direbut,
// walau lama: pekerjaan berat bisa memblokir event loop lewat spawnSync).
const hidup = (p) => { if (!Number.isInteger(p) || p <= 0) return false; try { process.kill(p, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const tidur = (ms) => new Promise((y) => setTimeout(y, ms));
const bacaJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const dirAntre = () => `${folderOut()}/.antre`;
const berkasBerat = () => `${folderOut()}/berat.json`;
const berkasHasil = (kunci) => `${dirAntre()}/hasil/${crypto.createHash('sha256').update(String(kunci)).digest('hex').slice(0, 32)}.json`;
let pegang = null; // { id, alat, kunci, tiket, sejakMs } bila proses ini memegang lock
let tiketKu = null; // nama berkas tiket proses ini selagi mengantre

// Tiket antre yang masih hidup, urut datang. Tiket pid mati dibersihkan di sini.
function daftarTiket() {
  const d = `${dirAntre()}/tiket`; let nama = [];
  try { nama = fs.readdirSync(d).filter((n) => n.endsWith('.json')).sort(); } catch { return []; }
  const hasil = [];
  for (const n of nama) {
    const x = bacaJson(`${d}/${n}`);
    if (x && hidup(x.pid)) { hasil.push({ ...x, tiket: n }); continue; }
    if (x) { try { fs.rmSync(`${d}/${n}`, { force: true }); } catch {} continue; } // pemilik mati: buang, jangan blokir antrean
    // Rusak/belum terbaca: yang muda mungkin sedang ditulis, tetap dihitung mengantre
    // supaya urutan FIFO tidak diserobot; yang tua dibuang.
    let muda = false; try { muda = Date.now() - fs.statSync(`${d}/${n}`).mtimeMs <= 10000; } catch {}
    if (muda) hasil.push({ pid: null, alat: '?', cerita: '?', tiket: n });
    else try { fs.rmSync(`${d}/${n}`, { force: true }); } catch {}
  }
  return hasil;
}
// Potret antre untuk manusia/alat lain. Menghitung ulang dari berat.json + tiket
// (sumber kebenaran), lalu menyegarkan status.json. Tidak pernah melempar.
export function statusAntre() {
  const pemegang = bacaJson(berkasBerat());
  const antre = daftarTiket().map((x, i) => ({ posisi: i + 1, pid: x.pid, alat: x.alat, cerita: x.cerita, kunci: x.kunci, sejak: x.sejak, tungguMs: x.sejak ? Date.now() - Date.parse(x.sejak) : null }));
  const s = { diperbarui: new Date().toISOString(), pemegang: pemegang ? { ...pemegang, hidup: hidup(pemegang.pid) } : null, antre };
  try { fs.mkdirSync(dirAntre(), { recursive: true }); const tmp = `${dirAntre()}/status.${process.pid}.tmp`; fs.writeFileSync(tmp, JSON.stringify(s, null, 1)); fs.renameSync(tmp, `${dirAntre()}/status.json`); } catch {}
  return s;
}
const segarkanStatus = () => { try { statusAntre(); } catch {} };

// Ambil berkas lock basi secara atomik: rename dulu (hanya satu proses menang),
// periksa isinya memang yang tadi dibaca; bila ternyata lock segar orang lain,
// kembalikan. Mengembalikan true bila berkas lama sudah disingkirkan.
function singkirkanBasi(f, pidHarap) {
  const tmp = `${f}.basi.${process.pid}.${crypto.randomBytes(3).toString('hex')}`;
  try { fs.renameSync(f, tmp); } catch { return false; }
  const x = bacaJson(tmp);
  if (x && pidHarap !== undefined && x.pid !== pidHarap) { try { fs.linkSync(tmp, f); } catch {} fs.rmSync(tmp, { force: true }); return false; }
  fs.rmSync(tmp, { force: true }); return true;
}

function tulisHasil(p, kode, hasil) {
  if (!p?.kunci) return;
  try {
    fs.mkdirSync(`${dirAntre()}/hasil`, { recursive: true });
    let h = hasil; try { if (JSON.stringify(h ?? null).length > 65536) h = { terpotong: true }; } catch { h = { tidakBisaDisimpan: true }; }
    const tmp = `${berkasHasil(p.kunci)}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify({ kunci: p.kunci, pid: process.pid, alat: p.alat, cerita: p.id, mulai: new Date(p.sejakMs).toISOString(), selesai: new Date().toISOString(), kode: kode ?? 0, hasil: h ?? null }));
    fs.renameSync(tmp, berkasHasil(p.kunci));
  } catch {}
}
// Lepas lock + tiket proses ini. Aman dipanggil berkali-kali dan dari handler exit.
export function lepasGiliran(hasil, kode = 0) {
  if (tiketKu) { try { fs.rmSync(`${dirAntre()}/tiket/${tiketKu}`, { force: true }); } catch {} tiketKu = null; segarkanStatus(); }
  if (!pegang) return false;
  const p = pegang; pegang = null;
  tulisHasil(p, kode, hasil);
  try { if (bacaJson(berkasBerat())?.pid === process.pid) fs.rmSync(berkasBerat(), { force: true }); } catch {}
  catatLock({ cerita: p.id, alat: p.alat, peristiwa: 'lepas', kunci: p.kunci, durasiMs: Date.now() - p.sejakMs, kode });
  segarkanStatus();
  return true;
}
let handlerSiap = false;
function pasangHandler() {
  if (handlerSiap) return; handlerSiap = true;
  process.on('exit', (kode) => { try { lepasGiliran(undefined, kode ?? 0); } catch {} });
  for (const [s, n] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) if (!process.listenerCount(s)) process.on(s, () => process.exit(n));
}

export async function giliran(id, opsi = {}) {
  if (pegang) return { gabung: false, pid: process.pid, alat: pegang.alat, cerita: pegang.id, kunci: pegang.kunci, tungguMs: 0, posisi: 0, sudahPegang: true };
  const alat = opsi.alat ?? (path.basename(process.argv[1] ?? '', '.mjs') || 'alat');
  const kunciCli = typeof arg('kunci-run') === 'string' ? arg('kunci-run') : undefined;
  const kunci = opsi.kunci ?? kunciCli;
  const saatGabung = opsi.saatGabung ?? (opsi.kunci === undefined && kunciCli !== undefined ? 'keluar' : 'kembali');
  const mauAntre = opsi.antre ?? !!arg('antre');
  const batasCli = typeof arg('antre-batas-detik') === 'string' ? Number(arg('antre-batas-detik')) : NaN;
  const batasMs = opsi.batasMs ?? (batasCli > 0 ? batasCli * 1000 : undefined);
  const pollMs = opsi.pollMs ?? 250;
  const t0 = Date.now();
  fs.mkdirSync(`${dirAntre()}/tiket`, { recursive: true });
  pasangHandler();
  const lewatBatas = () => batasMs !== undefined && Date.now() - t0 > batasMs;

  // --- Coalescing: run berkunci sama yang sedang memegang/mengantre diikuti, bukan diulang.
  if (kunci !== undefined) {
    let pidDitunggu = null; // run sama yang pernah kita tunggu; hasilnya tetap diambil walau ia selesai di antara dua poll
    for (;;) {
      const pemegang = bacaJson(berkasBerat());
      const target = (pemegang && pemegang.kunci === kunci && pemegang.pid !== process.pid && hidup(pemegang.pid)) ? pemegang
        : daftarTiket().find((x) => x.kunci === kunci && x.pid !== process.pid);
      if (target) pidDitunggu = target.pid;
      const h = bacaJson(berkasHasil(kunci));
      // Hasil harus milik run yang ditunggu dan baru selesai (bukan sisa run lama berkunci sama).
      const hasilSiap = h && h.pid === pidDitunggu && h.kunci === kunci && Date.parse(h.selesai) >= t0 - 10000;
      if (!target && !hasilSiap) break; // tidak ada run sama, atau yang ditunggu mati tanpa hasil: jalan normal (promosi)
      if (hasilSiap) {
        const tungguMs = Date.now() - t0;
        catatLock({ cerita: id, alat, peristiwa: 'gabung', kunci, tungguMs, kode: h.kode, pemegangPid: pidDitunggu });
        if (saatGabung === 'keluar') { console.log(`CATATAN    run identik (${kunci}) sudah dijalankan ${h.alat} untuk ${h.cerita}; tidak diulang. Hasil: ${berkasHasil(kunci)}`); process.exit(h.kode ?? 0); }
        return { gabung: true, pid: pidDitunggu, alat: h.alat, cerita: h.cerita, kunci, kode: h.kode ?? 0, hasil: h.hasil ?? null, tungguMs, berkasHasil: berkasHasil(kunci) };
      }
      if (lewatBatas()) { catatLock({ cerita: id, alat, peristiwa: 'timeout', kunci, tungguMs: Date.now() - t0 }); throw new Error(`menunggu run identik (${kunci}) lewat batas ${batasMs}ms`); }
      await tidur(pollMs);
    }
  }

  // --- Ambil tiket FIFO. Tanpa --antre pun tiket dibuat sebentar supaya urutan adil
  // terhadap yang sudah mengantre; ditolak -> tiket dibuang lagi.
  const namaTiket = `${String(Date.now()).padStart(15, '0')}-${process.pid}-${crypto.randomBytes(3).toString('hex')}.json`;
  fs.writeFileSync(`${dirAntre()}/tiket/${namaTiket}`, JSON.stringify({ pid: process.pid, alat, cerita: id, kunci, sejak: new Date().toISOString() }), { flag: 'wx' });
  tiketKu = namaTiket;
  segarkanStatus();
  let posisiTerakhir = null, logTerakhir = 0, dicatatAntre = false;
  try {
    for (;;) {
      const antre = daftarTiket();
      const posisi = antre.findIndex((x) => x.tiket === namaTiket) + 1; // 1 = paling depan
      const pemegang = bacaJson(berkasBerat());
      const dipegangLain = pemegang && pemegang.pid !== process.pid && hidup(pemegang.pid);
      const adaDiDepan = posisi > 1;

      if (!dipegangLain && !adaDiDepan) {
        if (pemegang?.pid === process.pid) { // lock atas nama proses ini (mis. giliran dipanggil ulang): pakai saja
          pegang = { id, alat, kunci, tiket: namaTiket, sejakMs: Date.parse(pemegang.mulai) || Date.now() };
          try { fs.rmSync(`${dirAntre()}/tiket/${namaTiket}`, { force: true }); } catch {}
          tiketKu = null; segarkanStatus();
          return { gabung: false, pid: process.pid, alat, cerita: id, kunci, tungguMs: Date.now() - t0, posisi: 1, sudahPegang: true };
        }
        if (pemegang && pemegang.pid !== process.pid) { // basi: pid mati atau berkas rusak tua
          const rusak = !Number.isInteger(pemegang.pid);
          let tua = true; try { tua = Date.now() - fs.statSync(berkasBerat()).mtimeMs > 2000; } catch {}
          if (!rusak || tua) {
            if (singkirkanBasi(berkasBerat(), pemegang.pid)) {
              if (!rusak) { console.log(`CATATAN    ${pemegang.alat} untuk ${pemegang.cerita} (mulai ${pemegang.mulai}) mati tanpa hasil; dicatat di waktu.jsonl.`); try { fs.mkdirSync(`${folderOut()}/${pemegang.cerita}`, { recursive: true }); fs.appendFileSync(`${folderOut()}/${pemegang.cerita}/waktu.jsonl`, JSON.stringify({ alat: pemegang.alat, mulai: pemegang.mulai, detik: null, kode: 137, putus: true }) + '\n'); } catch {} }
              catatLock({ cerita: id, alat, peristiwa: 'stale', kunci, pemegangPid: pemegang.pid, pemegangAlat: pemegang.alat });
              continue;
            }
          }
        } else if (!pemegang && fs.existsSync(berkasBerat())) { // rusak total / sedang ditulis
          let tua = false; try { tua = Date.now() - fs.statSync(berkasBerat()).mtimeMs > 2000; } catch {}
          if (tua && singkirkanBasi(berkasBerat(), undefined)) { catatLock({ cerita: id, alat, peristiwa: 'stale', kunci }); continue; }
        }
        try {
          fs.writeFileSync(berkasBerat(), JSON.stringify({ pid: process.pid, alat, cerita: id, mulai: new Date().toISOString(), kunci, tiket: namaTiket }), { flag: 'wx' });
        } catch (e) { if (e.code !== 'EEXIST') throw e; await tidur(pollMs); continue; }
        // Dapat lock: tiket selesai tugasnya.
        pegang = { id, alat, kunci, tiket: namaTiket, sejakMs: Date.now() };
        try { fs.rmSync(`${dirAntre()}/tiket/${namaTiket}`, { force: true }); } catch {}
        tiketKu = null;
        const tungguMs = Date.now() - t0;
        if (dicatatAntre || tungguMs > pollMs) catatLock({ cerita: id, alat, peristiwa: 'dapat', kunci, tungguMs, posisi: posisiTerakhir ?? 1 });
        segarkanStatus();
        const beban = os.loadavg()[0], inti = os.availableParallelism();
        if (beban > inti * 1.3) console.log(`CATATAN    mesin ini sedang sibuk (beban ${beban.toFixed(1)} di ${inti} inti); waktunya akan lebih lama dari biasanya.`);
        return { gabung: false, pid: process.pid, alat, cerita: id, kunci, tungguMs, posisi: posisiTerakhir ?? 1 };
      }

      if (!mauAntre) {
        catatLock({ cerita: id, alat, peristiwa: 'ditolak', kunci, posisi, pemegangPid: pemegang?.pid, pemegangAlat: pemegang?.alat });
        const siapa = dipegangLain ? `${pemegang.alat} untuk cerita ${pemegang.cerita} masih berjalan sejak ${pemegang.mulai} (proses ${pemegang.pid})` : `${antre[0].alat} untuk cerita ${antre[0].cerita} mengantre di depan (proses ${antre[0].pid})`;
        mati(`${siapa}. Dua pekerjaan berat bersamaan justru lebih lama. Tunggu, atau tambahkan --antre.`);
      }
      if (!dicatatAntre) { dicatatAntre = true; catatLock({ cerita: id, alat, peristiwa: 'antre', kunci, posisi, pemegangPid: pemegang?.pid, pemegangAlat: pemegang?.alat }); }
      if (posisi !== posisiTerakhir) { posisiTerakhir = posisi; segarkanStatus(); }
      if (lewatBatas()) { catatLock({ cerita: id, alat, peristiwa: 'timeout', kunci, posisi, tungguMs: Date.now() - t0 }); throw new Error(`menunggu giliran pekerjaan berat lewat batas ${batasMs}ms (posisi ${posisi})`); }
      if (Date.now() - logTerakhir > 30000 || logTerakhir === 0) { logTerakhir = Date.now(); console.log(`menunggu ${pemegang?.alat ?? antre[0]?.alat} (${pemegang?.cerita ?? antre[0]?.cerita}) selesai; posisi antre ${posisi} dari ${antre.length}`); }
      try { const s = new Date(); fs.utimesSync(`${dirAntre()}/tiket/${namaTiket}`, s, s); } catch {} // tanda hidup tiket
      await tidur(pollMs);
    }
  } finally {
    if (tiketKu === namaTiket && !pegang) { try { fs.rmSync(`${dirAntre()}/tiket/${namaTiket}`, { force: true }); } catch {} tiketKu = null; segarkanStatus(); }
  }
}

// Cara aman memakai kunci coalescing: fn hanya jalan di run pertama; run identik
// berikutnya menunggu lalu menerima { gabung: true, hasil } tanpa menjalankan fn.
// Bila run pertama gagal (kode != 0), pemanggil gabungan melempar galat berkode sama.
export async function denganGiliran(id, opsi, fn) {
  if (typeof opsi === 'function') { fn = opsi; opsi = {}; }
  const info = await giliran(id, { ...opsi, saatGabung: 'kembali' });
  if (info.gabung) {
    if (info.kode) { const e = new Error(`run identik (${info.kunci}) gagal di proses ${info.pid} (kode ${info.kode})`); e.kode = info.kode; e.hasil = info.hasil; throw e; }
    return info;
  }
  try { const hasil = await fn(info); if (!info.sudahPegang) lepasGiliran(hasil, 0); return { ...info, hasil }; }
  catch (e) { if (!info.sudahPegang) lepasGiliran({ galat: String(e?.message ?? e) }, 1); throw e; }
}
export const tulis = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, d); };
