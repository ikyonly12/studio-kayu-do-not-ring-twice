// Menjalankan proses penggambar dan meneruskan hasilnya. Tidak memerlukan browser.
import { fork, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
// Linux tanpa layar: jalankan ulang lewat xvfb-run bila ada, karena perender Mesa jauh lebih cepat daripada SwiftShader. Tanpa xvfb-run tetap jalan, hanya lebih lambat.
if (process.platform === 'linux' && !process.env.DISPLAY && !process.env.KAYU_X && spawnSync('xvfb-run', ['--help']).status === 0) { const r = spawnSync('xvfb-run', ['-a', '-s', '-screen 0 64x64x24', process.execPath, ...process.execArgv, ...process.argv.slice(1)], { stdio: 'inherit', env: { ...process.env, KAYU_X: '1' } }); process.exit(r.status ?? 1); }
// tugas: [{ shot: jadwalShot, meja, periksa: [t], gambar: [{ t, nama }], sampel, cek }]; terima(jenis, nama, data, ms); berhenti() benar = selesai lebih awal setelah gambar itu. utas: banyak utas perender per proses
export const jalankan = ({ cerita, w, h, seed, tugas, terima, batas = 3600, berhenti, utas }) => new Promise((ya, tidak) => {
  let usai = false; const anak = fork(fileURLToPath(new URL('./_gambar.mjs', import.meta.url)), { ...(utas && !process.env.LP_NUM_THREADS && { env: { ...process.env, LP_NUM_THREADS: String(utas) } }), serialization: 'advanced', stdio: ['ignore', 'ignore', 'pipe', 'ipc'] }); let akhir = ''; anak.stderr.on('data', (d) => { akhir = (akhir + d).slice(-1500); });
  const tutup = (e) => { if (usai) return; usai = true; clearTimeout(jam); if (e) { anak.kill(); tidak(e); } else ya(); }, jam = setTimeout(() => tutup(new Error(`Penggambar melewati batas ${batas} detik`)), batas * 1000);
  anak.on('message', ({ j, n, b, ms }) => { try { if (j === 'selesai') tutup(); else if (j === 'batal') tutup(new Error(b)); else terima(j, n, j === 'gambar' ? Buffer.from(b) : b, ms); if (j === 'gambar' && berhenti?.()) { usai = true; clearTimeout(jam); anak.kill(); ya(); } } catch (e) { tutup(e); } });
  anak.on('error', tutup); anak.on('exit', (k) => tutup(new Error(`Penggambar berhenti sebelum selesai (kode ${k}).\n${akhir}`))); anak.send({ cerita, w, h, seed, tugas });
});
