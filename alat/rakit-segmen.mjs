// Rakit segmen rentang frame menjadi satu video TANPA re-encode video:
// concat demuxer -c:v copy + mux audio lokal + subtitle soft opsional.
//
// node alat/rakit-segmen.mjs --cerita x --dari folder-segmen --hasil master.mp4
//        [--audio suara.m4a] [--subtitle teks.srt] [--tanpa-suara]
// node alat/rakit-segmen.mjs --cerita x --dari folder-segmen --hasil uji.mp4 --uji-parsial [--audio ...] [--subtitle ...]
//
// Segmen dibuat film.mjs --rentang a:b --segmen berkas.mp4 (manifest
// berkas.mp4.json di sebelahnya). Sebelum concat, alat ini memverifikasi:
// checksum sha256 tiap segmen, rentang berurutan tanpa celah/tumpang,
// cerita/mutu/fps/ukuran/parameter/sidik gambar+teks sama semua, dan
// parameter stream ffprobe identik. Beda parameter = berhenti, bukan
// re-encode diam-diam; perbaiki segmennya.
//
// Gerbang tidak bisa dilewati lewat segmen: rakitan yang menutup film penuh
// [0,totalFrames) melewati cek bukti+periksa+matriks yang sama dengan
// film.mjs --mutu final. --uji-parsial hanya untuk rentang tidak penuh
// (bukti concat/ukur), dan ditolak bila segmennya ternyata film penuh.
// Teks terbakar sudah ada di dalam segmen; --subtitle menambah trek soft
// mov_text. Catatan terukur: muxer MP4 tetap menandai trek subtitle itu
// default, jadi pemain bisa menampilkannya dobel di atas teks terbakar;
// pakai --subtitle hanya bila memang itu yang dimau.
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
import { arg, idCerita, jalan, mati, tulis } from './_umum.mjs'; import { muat } from './_cerita.mjs';
import { cekBukti, cekMatriks, cekPeriksa } from './_bukti.mjs'; import { validasiManifestSegmen } from './_segmen.mjs';

const id = idCerita(), dari = arg('dari'), hasil = arg('hasil');
if (typeof dari !== 'string' || !fs.existsSync(dari)) mati('Isi --dari <folder berisi segmen .mp4 + manifest .mp4.json>');
if (typeof hasil !== 'string') mati('Isi --hasil <berkas.mp4>');
const audio = typeof arg('audio') === 'string' ? arg('audio') : null;
const subtitle = typeof arg('subtitle') === 'string' ? arg('subtitle') : null;
if (audio && !fs.existsSync(audio)) mati(`--audio ${audio} tidak ada`);
if (subtitle && !fs.existsSync(subtitle)) mati(`--subtitle ${subtitle} tidak ada`);

const manifest = [];
const telusur = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) telusur(p); else if (e.name.endsWith('.mp4.json')) { try { const m = JSON.parse(fs.readFileSync(p, 'utf8')); if (m.jenis === 'segmen-rentang') manifest.push({ ...m, jalur: path.join(d, m.berkas) }); } catch {} } } };
telusur(dari);
if (!manifest.length) mati(`Tidak ada manifest segmen-rentang (*.mp4.json) di ${dari}`);
const V = validasiManifestSegmen(manifest);
if (V.galat.length) mati('Segmen tidak bisa di-concat copy:\n' + V.galat.join('\n'));
if (V.urut[0].cerita !== id) mati(`Segmen untuk cerita "${V.urut[0].cerita}", bukan "${id}"`);
for (const m of V.urut) {
  if (!fs.existsSync(m.jalur)) mati(`${m.berkas} tidak ada di sebelah manifestnya`);
  const nyata = crypto.createHash('sha256').update(fs.readFileSync(m.jalur)).digest('hex');
  if (nyata !== m.sha256) mati(`${m.berkas} rusak di jalan: sha256 manifest ${m.sha256.slice(0, 12)}…, berkas ${nyata.slice(0, 12)}…; unduh/render ulang segmen itu saja`);
}
// Parameter stream harus identik persis untuk concat -c copy.
const probe = (f) => { const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,profile,level,width,height,pix_fmt,r_frame_rate,time_base,color_space,color_transfer,color_primaries,color_range,nb_frames', '-of', 'json', f], { encoding: 'utf8' }); if (r.status) mati(`ffprobe gagal untuk ${f}: ${r.stderr}`); return JSON.parse(r.stdout).streams[0]; };
const acuan = probe(V.urut[0].jalur);
for (const m of V.urut) {
  const s = probe(m.jalur);
  if (+s.nb_frames !== m.frames) mati(`${m.berkas}: ffprobe ${s.nb_frames} frame, manifest ${m.frames}`);
  for (const k of ['codec_name', 'profile', 'level', 'width', 'height', 'pix_fmt', 'r_frame_rate', 'time_base', 'color_space', 'color_transfer', 'color_primaries', 'color_range'])
    if (String(s[k]) !== String(acuan[k])) mati(`${m.berkas}: parameter ${k} "${s[k]}" beda dari segmen pertama "${acuan[k]}"; concat copy ditolak, render ulang segmen dengan parameter terkunci yang sama`);
}
if (V.lengkap && arg('uji-parsial')) mati('Segmen menutup film penuh; --uji-parsial tidak boleh dipakai. Jalankan tanpa flag itu supaya gerbang final berlaku.');
if (!V.lengkap && !arg('uji-parsial')) mati(`Segmen baru menutup [${V.mulai},${V.selesai}) dari ${V.urut[0].totalFrames} frame. Lengkapi shard yang hilang, atau tambah --uji-parsial untuk bukti concat rentang sebagian.`);
if (V.lengkap) {
  if (V.urut[0].mutu !== 'final') mati(`Segmen mutu "${V.urut[0].mutu}" menutup film penuh; rakitan final perlu segmen --mutu final`);
  const B = muat(id); if (B.G.length) mati(B.G.join('\n'));
  const x = cekBukti(id, B) ?? cekPeriksa(id, B.J) ?? cekMatriks(id, B);
  if (x) mati(`RAKIT DITAHAN: ${x}.\nLihat tahapnya: node alat/keadaan.mjs --cerita ${id}`);
  if (!audio && !arg('tanpa-suara')) mati('Rakit final perlu --audio <suara lokal> (TTS bawaan, di-mux di sini), atau --tanpa-suara bila pengguna setuju');
}
const fps = V.urut[0].fps, detik = V.frames / fps;
const kerja = fs.mkdtempSync(path.join(path.dirname(path.resolve(hasil)), '.rakit-segmen-'));
try {
  const daftar = `${kerja}/concat.txt`;
  tulis(daftar, V.urut.map((m) => `file '${path.resolve(m.jalur).replaceAll("'", "'\\''")}'`).join('\n') + '\n');
  const a = ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', daftar];
  if (audio) a.push('-i', path.resolve(audio));
  if (subtitle) a.push('-i', path.resolve(subtitle));
  a.push('-map', '0:v', '-c:v', 'copy', '-video_track_timescale', String(fps * 1000));
  let idx = 1;
  if (audio) { a.push('-map', `${idx}:a`, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000'); idx++; }
  if (subtitle) { a.push('-map', `${idx}:s`, '-c:s', 'mov_text', '-metadata:s:s:0', 'language=eng', '-disposition:s:0', '0'); idx++; }
  a.push('-t', String(detik), '-movflags', '+faststart', path.resolve(hasil));
  fs.mkdirSync(path.dirname(path.resolve(hasil)), { recursive: true });
  jalan('ffmpeg', a);
} finally { fs.rmSync(kerja, { recursive: true, force: true }); }
const akhir = probe(path.resolve(hasil));
if (+akhir.nb_frames !== V.frames) mati(`Hasil ${akhir.nb_frames} frame, seharusnya ${V.frames}; concat tidak bersih, jangan dipakai`);
console.log(`RAKIT SEGMEN ${V.lengkap ? 'PENUH' : `PARSIAL UJI [${V.mulai},${V.selesai})`}: ${V.urut.length} segmen, ${V.frames} frame, ${detik.toFixed(3)} dtk, video -c copy${audio ? ' + audio aac' : ''}${subtitle ? ' + subtitle mov_text' : ''} -> ${hasil} ${(fs.statSync(hasil).size / 1e6).toFixed(2)} MB`);
