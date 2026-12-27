// Render final di GitHub Actions, dari pengiriman sampai video jadi. Untuk cerita apa pun; tidak perlu menulis skrip sendiri per episode.
// node alat/github.mjs --cerita x --periksa                     hanya memeriksa kesiapan; tidak mengirim apa pun
// node alat/github.mjs --cerita x --izin "<pesan pengguna yang mengizinkan repo dan kuotanya>" [--mesin 20] [--shot s01,s02] [--menit 4] [--unduh-paralel 4] [--unduh-coba 4]
// Unduhan artefak per artefak: retry dengan jeda membesar, paralel terbatas, yang sudah valid dilewati (resume), checksum klip diverifikasi. Satu artefak gagal tidak menggagalkan yang lain; ulangi perintah yang sama untuk melanjutkan yang gagal saja.
// Boleh dihentikan. Ulangi perintah yang SAMA: ia melanjutkan dari run yang sudah dikirim (out/x/github.json), tidak mengirim dua kali. --baru mengirim run baru.
// Urutannya: gerbang, git bersih dan sudah terkirim, salinan bersih dari commit itu diuji di sini, kirim, tunggu, unduh, gabung, rakit, serah. Alat ini tidak membuat commit dan tidak melakukan push.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn, spawnSync } from 'node:child_process'; import { arg, idCerita, mati, python, tulis } from './_umum.mjs'; import { rata } from './_cerita.mjs'; import { ringkasGagalUnduhan, unduhArtefak } from './_klip.mjs';
const id = idCerita(), shot = typeof arg('shot') === 'string' ? arg('shot') : '', mesin = String(Math.min(40, Math.max(1, +arg('mesin', 12) || 12))), cat = `out/${id}/github.json`, unduhan = `out/${id}/unduhan`, akhir = arg('menit') ? Date.now() + Math.max(0.5, +arg('menit') - 0.5) * 60000 : Infinity, tidur = (d) => new Promise((y) => setTimeout(y, d * 1000)), jeda = +(process.env.KAYU_JEDA ?? 20);
const lari = (p, a, o = {}) => { const r = spawnSync(p, a, { encoding: 'utf8', maxBuffer: 2 ** 28, ...o }); if (r.error) mati(`${p} tidak ditemukan.`); return { ok: r.status === 0, out: (r.stdout ?? '').trim(), err: (r.stderr ?? '').trim() }; }, git = (...a) => lari('git', a), gh = (...a) => lari('gh', a), alat = (n, ...a) => { const r = spawnSync(process.execPath, [`alat/${n}.mjs`, '--cerita', id, ...a], { stdio: 'inherit' }); if (r.status) mati(`Berhenti di alat/${n}.mjs. Perbaiki yang disebut di atas, lalu ulangi perintah ini.`); };
const simpan = (x) => tulis(cat, JSON.stringify(x, null, 1)); let K = null; try { K = JSON.parse(fs.readFileSync(cat)); } catch {}
python(); const akar = git('rev-parse', '--show-toplevel'); if (!akar.ok) mati('Folder ini belum berupa repo git.'); if (fs.realpathSync(akar.out) !== fs.realpathSync('.')) mati(`Akar repo ada di ${akar.out}. Alur .github/workflows/render.yml hanya terbaca bila folder studio-kayu adalah akar repo.`); if (!gh('auth', 'status').ok) mati('gh belum masuk ke akun GitHub. Pengguna yang harus masuk; jangan meminta token lewat percakapan.');
const commit = git('rev-parse', 'HEAD').out, cabang = git('rev-parse', '--abbrev-ref', 'HEAD').out;
if (K && (K.commit !== commit || K.shot !== shot || arg('baru')) && !arg('periksa')) { if (!arg('baru') && K.tahap !== 'selesai') mati(`Run ${K.run} dikirim dari ${K.commit !== commit ? `commit ${K.commit.slice(0, 7)}, sekarang ${commit.slice(0, 7)}` : `shot "${K.shot || 'semua'}"`}. Kembali ke sana, atau kirim run baru dengan --baru.`); K = null; }
if (!K || arg('periksa')) {
  alat('film', '--mutu', 'final', '--cek-gerbang'); alat('serah', '--cek-saja');
  const kotor = git('status', '--porcelain').out; if (kotor) mati(`Ada perubahan yang belum di-commit; GitHub akan merender versi lama:\n${kotor.split('\n').slice(0, 12).join('\n')}`);
  git('fetch', '-q', 'origin', cabang); if (git('rev-parse', `origin/${cabang}`).out !== commit) mati(`Commit ${commit.slice(0, 7)} belum ada di origin/${cabang}. Kirim (push) dulu dengan izin pengguna.`);
  // Salinan yang persis dilihat GitHub: tanpa out/, tanpa rekaman WAV
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'kayu-ci-')); try { const tar = path.join(t, 'a.tar'); if (!git('archive', '-o', tar, commit).ok || !lari('tar', ['-xf', tar, '-C', t]).ok) mati('Salinan bersih tidak bisa dibuat.'); fs.symlinkSync(path.resolve('node_modules'), path.join(t, 'node_modules'), 'junction'); const x = (cwd) => lari(process.execPath, ['alat/film.mjs', '--cerita', id, '--mutu', 'final', '--tanpa-suara', '--cek-gerbang'], { cwd }), a = x('.'), b = x(t), s = (r) => r.out.match(/Sidik \S+/)?.[0]; if (!b.ok) mati(`Di salinan bersih gerbangnya tertutup:\n${b.err || b.out}\nBiasanya ada berkas di cerita/${id}/ yang belum masuk git.`); if (s(a) !== s(b)) mati(`Sidik salinan bersih berbeda (${s(b)}, di sini ${s(a)}). Ada berkas yang diabaikan git atau berubah saat commit.`); console.log(`Salinan bersih dari ${commit.slice(0, 7)} lolos gerbang. ${s(b)}`); } finally { fs.rmSync(t, { recursive: true, force: true }); }
  const v = gh('repo', 'view', '--json', 'visibility', '--jq', '.visibility').out; console.log(`Repo ${v || '?'}: ${/public/i.test(v) ? 'naskah dan gambarnya bisa dilihat siapa saja; menit tidak memakai kuota' : 'memakai menit dari kuota akun pengguna'}.`); if (arg('periksa')) { console.log('SIAP DIKIRIM. Belum ada yang dikirim.'); process.exit(0); }
  const izin = arg('izin'); if (typeof izin !== 'string' || rata(izin).split(' ').filter(Boolean).length < 3) mati('--izin: salin pesan pengguna yang mengizinkan memakai GitHub untuk render ini.');
  const lama = new Set(JSON.parse(gh('run', 'list', '--workflow', 'render.yml', '--limit', '30', '--json', 'databaseId').out || '[]').map((r) => r.databaseId)), r = gh('workflow', 'run', 'render.yml', '--ref', cabang, '-f', `cerita=${id}`, '-f', `mesin=${mesin}`, ...(shot ? ['-f', `shot=${shot}`] : [])); if (!r.ok) mati(`GitHub menolak: ${r.err}`);
  let run = null; for (let i = 0; i < 20 && !run; i++) { await tidur(Math.min(3, jeda)); run = JSON.parse(gh('run', 'list', '--workflow', 'render.yml', '--limit', '30', '--json', 'databaseId,headSha,displayTitle').out || '[]').find((q) => !lama.has(q.databaseId) && q.headSha === commit && q.displayTitle.startsWith(`${id} `)); } if (!run) mati('Sudah dikirim, tetapi nomor run-nya belum terlihat. Lihat dengan: gh run list. Jangan mengirim lagi.');
  K = { run: run.databaseId, commit, shot, mesin, izin, dikirim: new Date().toISOString(), tahap: 'berjalan' }; simpan(K); console.log(`Run ${K.run} dikirim: ${mesin} mesin.`); }
if (K.tahap === 'berjalan') { let akhirnya = null, terakhir = ''; while (!akhirnya) { const r = gh('run', 'view', String(K.run), '--json', 'status,conclusion,jobs'); if (r.ok) { const x = JSON.parse(r.out), J = x.jobs.filter((j) => j.name.startsWith('gambar')), n = J.filter((j) => j.conclusion === 'success').length, g = J.filter((j) => ['failure', 'timed_out', 'cancelled'].includes(j.conclusion)), b = `${n} dari ${J.length || '?'} bagian selesai${g.length ? `, ${g.length} gagal` : ''}`; if (b !== terakhir) console.log(`${new Date().toISOString().slice(11, 16)}  ${b}`); terakhir = b; if (x.status === 'completed') { akhirnya = x.conclusion; if (x.conclusion !== 'success') mati(`Run ${K.run} berakhir ${x.conclusion}: ${g.map((j) => j.name).join(', ') || 'gagal sebelum menggambar'}.\nLihat sebabnya: gh run view ${K.run} --log-failed\nUlangi yang gagal saja: gh run rerun ${K.run} --failed   lalu perintah ini lagi.`); break; } } if (Date.now() > akhir) { console.log('BELUM SELESAI. Jalankan perintah yang sama lagi.'); process.exit(0); } await tidur(jeda); } K.tahap = 'unduh'; K.gambarSelesai = new Date().toISOString(); simpan(K); }
if (K.tahap === 'unduh') {
  // Daftar artefak dari API supaya jumlahnya bisa diverifikasi dan tiap
  // artefak diunduh sendiri. Bila API tidak terbaca, pakai nama yang
  // diharapkan dari jumlah mesin run ini (gambar-0 .. gambar-(mesin-1)).
  const mesinRun = Math.min(40, Math.max(1, +K.mesin || +mesin || 12));
  const diharapkan = Array.from({ length: mesinRun }, (_, i) => `gambar-${i}`);
  let daftar = null, kedaluwarsa = [];
  const api = gh('api', `repos/{owner}/{repo}/actions/runs/${K.run}/artifacts?per_page=100`, '--paginate', '--jq', '.artifacts[] | select(.name | startswith("gambar-")) | [.name, (.size_in_bytes | tostring), (.expired | tostring), (.digest // "")] | @tsv');
  if (api.ok) {
    // Nama sama bisa muncul dua kali sesudah rerun; yang terakhir yang dipakai.
    const perNama = new Map(api.out.split('\n').filter(Boolean).map((baris) => { const [nama, ukuran, exp, digest] = baris.split('\t'); return [nama, { nama, ukuran: +ukuran || null, kedaluwarsa: exp === 'true', digest: digest || null }]; }));
    daftar = [...perNama.values()].sort((a, b) => (+a.nama.slice(7) || 0) - (+b.nama.slice(7) || 0));
    kedaluwarsa = daftar.filter((a) => a.kedaluwarsa);
    daftar = daftar.filter((a) => !a.kedaluwarsa);
  }
  if (!daftar) { console.log('Daftar artefak dari API tidak terbaca; memakai nama yang diharapkan dari jumlah mesin.'); daftar = diharapkan.map((nama) => ({ nama })); }
  const namaAda = new Set(daftar.map((a) => a.nama));
  const hilang = diharapkan.filter((n) => !namaAda.has(n) && !kedaluwarsa.some((a) => a.nama === n));
  const ekstra = daftar.map((a) => a.nama).filter((n) => !diharapkan.includes(n));
  console.log(`Artefak run ${K.run}: ${daftar.length} akan diperiksa/diunduh dari ${mesinRun} yang diharapkan${ekstra.length ? `, ekstra di luar jumlah mesin: ${ekstra.join(', ')}` : ''}${hilang.length ? `, TIDAK ADA di run: ${hilang.join(', ')}` : ''}${kedaluwarsa.length ? `, kedaluwarsa: ${kedaluwarsa.map((a) => a.nama).join(', ')}` : ''}.`);
  // Folder unduhan adalah cache run ini: jangan hapus yang sudah valid.
  // Hanya buang sisa run lain dan folder sementara percobaan yang terputus.
  const berkasStatus = `${unduhan}/.unduhan.json`;
  let statusLama = {}; try { statusLama = JSON.parse(fs.readFileSync(berkasStatus)); } catch {}
  if (statusLama.run && statusLama.run !== K.run) { console.log(`Folder unduhan berisi run lama ${statusLama.run}; dibersihkan untuk run ${K.run}.`); fs.rmSync(unduhan, { recursive: true, force: true }); statusLama = {}; }
  fs.mkdirSync(unduhan, { recursive: true });
  for (const e of fs.readdirSync(unduhan)) if (e.startsWith('.tmp-') || (/^gambar-\d+$/.test(e) && !namaAda.has(e))) fs.rmSync(`${unduhan}/${e}`, { recursive: true, force: true });
  const ghAsync = (a, timeoutMs) => new Promise((selesai) => { const anak = spawn('gh', a, { stdio: ['ignore', 'pipe', 'pipe'] }); let out = '', err = '', habis = false; const jam = setTimeout(() => { habis = true; anak.kill('SIGTERM'); setTimeout(() => anak.kill('SIGKILL'), 5000).unref(); }, timeoutMs); anak.stdout.on('data', (d) => { out += d; }); anak.stderr.on('data', (d) => { err += d; }); anak.on('error', (e) => { clearTimeout(jam); selesai({ ok: false, out: out.trim(), err: `gh tidak bisa dijalankan: ${e.message}` }); }); anak.on('close', (kode) => { clearTimeout(jam); selesai({ ok: kode === 0 && !habis, out: out.trim(), err: habis ? `gh ${a.slice(0, 2).join(' ')} melewati batas ${Math.round(timeoutMs / 1000)} detik` : err.trim() }); }); });
  const hasil = await unduhArtefak({
    daftar, tujuan: unduhan,
    paralel: Math.min(8, Math.max(1, +arg('unduh-paralel', 4) || 4)),
    percobaan: Math.min(8, Math.max(1, +arg('unduh-coba', 4) || 4)),
    jedaDasarMs: Math.max(100, +process.env.KAYU_UNDUH_JEDA_MS || 1500),
    batasWaktu: akhir,
    berkasStatus, statusAwal: { run: K.run, commit: K.commit },
    catat: (e) => { if (e.jenis === 'lewati') console.log(`${e.nama}: sudah ada dan valid (${e.klip} klip, ${e.gambar} gambar), dilewati.`); else if (e.jenis === 'berhasil') console.log(`${e.nama}: valid pada percobaan ${e.percobaan} (${e.klip} klip, ${e.gambar} gambar).`); else if (e.jenis === 'ulang') console.log(`${e.nama}: percobaan ${e.percobaan} gagal, ulang dalam ${Math.round(e.jedaMs / 100) / 10} dtk. ${e.galat[0]}`); },
    // Digest API adalah sha256 ZIP-nya, sedangkan gh langsung mengekstrak;
    // checksum yang diverifikasi adalah sha256/sha1 klip di isi-*.json.
    // Satu artefak saja per panggilan gh; --dir adalah folder sementara,
    // hasil diverifikasi checksum-nya sebelum diterima sebagai folder final.
    unduhSatu: async (a, tmp) => { const sisa = Number.isFinite(akhir) ? akhir - Date.now() : Infinity; const timeoutMs = Math.max(5000, Math.min((+process.env.KAYU_UNDUH_TIMEOUT_DETIK || 900) * 1000, sisa)); const r = await ghAsync(['run', 'download', String(K.run), '-n', a.nama, '--dir', tmp], timeoutMs); return r.ok ? { ok: true } : { ok: false, err: r.err || r.out || 'gh run download gagal tanpa pesan' }; },
  });
  const gagalLain = [
    ...hilang.map((nama) => ({ nama, status: 'gagal', percobaan: 0, galat: [`${nama}: artefak tidak ada di run ${K.run} (diharapkan dari ${mesinRun} mesin); jalankan ulang bagian yang gagal di GitHub`] })),
    ...kedaluwarsa.map((a) => ({ nama: a.nama, status: 'gagal', percobaan: 0, galat: [`${a.nama}: artefak sudah kedaluwarsa di run ${K.run}; render ulang diperlukan`] })),
  ];
  console.log(`Unduhan: ${hasil.jumlah.berhasil + hasil.jumlah.dilewati}/${hasil.jumlah.diminta} artefak valid (${hasil.jumlah.berhasil} baru, ${hasil.jumlah.dilewati} dilewati karena sudah valid, ${hasil.jumlah.klip} klip, ${hasil.jumlah.gambar} gambar)${hasil.jumlah.gagal ? `, ${hasil.jumlah.gagal} gagal` : ''}${hasil.jumlah.tertunda ? `, ${hasil.jumlah.tertunda} tertunda` : ''}.`);
  if (hasil.tertunda.length && !hasil.gagal.length && !gagalLain.length) { console.log(`BELUM SELESAI mengunduh:\n${ringkasGagalUnduhan(hasil)}\nJalankan perintah yang sama lagi; artefak yang sudah valid tidak diunduh ulang.`); process.exit(0); }
  if (!hasil.lengkap || gagalLain.length) mati(`Unduhan belum lengkap; artefak yang valid tetap disimpan di ${unduhan} dan tidak diunduh ulang.\n${ringkasGagalUnduhan({ gagal: [...hasil.gagal, ...gagalLain], tertunda: hasil.tertunda })}\nUlangi perintah yang sama untuk mencoba lagi yang gagal saja.`);
  alat('gabung', '--dari', unduhan, ...(shot ? ['--shot', shot] : [])); fs.rmSync(unduhan, { recursive: true, force: true }); K.tahap = 'rakit'; simpan(K);
}
if (K.tahap === 'rakit') { alat('film', '--mutu', 'final', '--rakit-saja'); K.tahap = 'serah'; simpan(K); }
if (K.tahap === 'serah') { alat('serah'); K.tahap = 'selesai'; K.selesai = new Date().toISOString(); simpan(K); }
console.log(`Run ${K.run}: dikirim ${K.dikirim}, gambar selesai ${K.gambarSelesai}, semuanya selesai ${K.selesai}.`); process.exit(0);
