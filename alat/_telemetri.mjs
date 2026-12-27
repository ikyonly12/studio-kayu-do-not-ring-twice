// Telemetri produksi: satu baris JSON per peristiwa di out/<id>/telemetri.jsonl
// (tanpa id cerita: out/telemetri.jsonl). Terpisah dari waktu.jsonl supaya
// ringkasWaktu/serah/keadaan tidak berubah. Semua fungsi di sini tidak pernah
// melempar galat: telemetri gagal tidak boleh menggagalkan produksi.
// Matikan dengan STUDIO_KAYU_TELEMETRI=0. Folder out bisa digeser dengan
// STUDIO_KAYU_OUT=<folder> (untuk uji terisolasi; bawaan tetap "out").
import fs from 'node:fs'; import path from 'node:path';

export const folderOut = () => process.env.STUDIO_KAYU_OUT || 'out';
const idAman = (id) => (typeof id === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(id) ? id : null);
export const berkasTelemetri = (id) => { const s = idAman(id); return s ? `${folderOut()}/${s}/telemetri.jsonl` : `${folderOut()}/telemetri.jsonl`; };

const folderSiap = new Set(); // mkdir sekali per folder per proses, bukan per peristiwa
const append = (f, baris) => {
  const d = path.dirname(f);
  if (!folderSiap.has(d)) { fs.mkdirSync(d, { recursive: true }); folderSiap.add(d); }
  try { fs.appendFileSync(f, baris); } // satu write O_APPEND per baris: aman dari proses paralel
  catch (e) { if (e.code !== 'ENOENT') throw e; folderSiap.delete(d); fs.mkdirSync(d, { recursive: true }); folderSiap.add(d); fs.appendFileSync(f, baris); }
};

// Catat satu peristiwa. jenis: invocation|worker|idle|lock|checker|render|<bebas>.
// data bebas, lazimnya { cerita, alat, peristiwa, durasiMs, tungguMs, idleMs, kode, ... }.
// Mengembalikan true bila tertulis. Nilai undefined dibuang supaya baris tetap ringkas.
export function catatTelemetri(jenis, data = {}) {
  if (process.env.STUDIO_KAYU_TELEMETRI === '0') return false;
  try {
    const { cerita, ...sisa } = data ?? {};
    const e = { t: new Date().toISOString(), jenis: String(jenis), pid: process.pid, alat: path.basename(process.argv[1] ?? '', '.mjs') || undefined, ...(idAman(cerita) ? { cerita } : {}), ...sisa };
    for (const k of Object.keys(e)) if (e[k] === undefined) delete e[k];
    append(berkasTelemetri(cerita), JSON.stringify(e) + '\n');
    return true;
  } catch { return false; }
}

// Pintasan per jenis, supaya pemanggil tidak mengarang nama jenis sendiri-sendiri.
export const catatInvocation = (data) => catatTelemetri('invocation', data);
export const catatWorker = (data) => catatTelemetri('worker', data); // { worker, peristiwa: 'mulai'|'selesai'|'gagal', tugas, durasiMs }
export const catatIdle = (data) => catatTelemetri('idle', data); // { worker, idleMs, alasan } — worker menganggur menunggu apa
export const catatLock = (data) => catatTelemetri('lock', data); // { peristiwa: 'antre'|'dapat'|'gabung'|'ditolak'|'stale'|'lepas', tungguMs, posisi, kunci }
export const catatChecker = (data) => catatTelemetri('checker', data); // { peristiwa, durasiMs, lulus, tahan, perhatian }
export const catatRender = (data) => catatTelemetri('render', data); // { peristiwa, durasiMs, frame, shard }

// Ukur satu pekerjaan: const selesai = mulaiTelemetri('checker', { cerita }); ... selesai({ lulus: true });
export function mulaiTelemetri(jenis, data = {}) {
  const t0 = Date.now();
  catatTelemetri(jenis, { ...data, peristiwa: data.peristiwa ?? 'mulai' });
  let sudah = false;
  return (akhir = {}) => { if (sudah) return false; sudah = true; return catatTelemetri(jenis, { ...data, ...akhir, peristiwa: akhir.peristiwa ?? 'selesai', durasiMs: Date.now() - t0 }); };
}

// Baca peristiwa terakhir (baris rusak dilewati). batas: jumlah baris terakhir yang dikembalikan.
export function bacaTelemetri(id, { jenis, batas = 1000 } = {}) {
  let L = [];
  try { L = fs.readFileSync(berkasTelemetri(id), 'utf8').split('\n').filter(Boolean); } catch { return []; }
  const hasil = [];
  for (const x of L) { try { const e = JSON.parse(x); if (!jenis || e.jenis === jenis) hasil.push(e); } catch {} }
  return hasil.slice(-Math.max(0, batas));
}

// Ringkasan per jenis: berapa kali, total durasi/tunggu/idle, berapa gagal (kode != 0 atau lulus === false).
export function ringkasTelemetri(id) {
  const L = bacaTelemetri(id, { batas: Infinity });
  if (!L.length) return null;
  const per = {};
  for (const e of L) {
    const q = per[e.jenis] ??= { kali: 0, gagal: 0, durasiMs: 0, tungguMs: 0, idleMs: 0 };
    q.kali++; if ((e.kode ?? 0) !== 0 || e.lulus === false) q.gagal++;
    q.durasiMs += e.durasiMs ?? 0; q.tungguMs += e.tungguMs ?? 0; q.idleMs += e.idleMs ?? (e.jenis === 'idle' ? e.durasiMs ?? 0 : 0);
  }
  const t0 = Date.parse(L[0].t), t1 = Date.parse(L.at(-1).t);
  return { total: L.length, perJenis: per, rentangMs: Number.isFinite(t0) && Number.isFinite(t1) ? t1 - t0 : null, berkas: berkasTelemetri(id) };
}
