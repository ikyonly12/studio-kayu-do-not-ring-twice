import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
export const arg = (k, d) => { const i = process.argv.indexOf('--' + k); if (i < 0) return d; const v = process.argv[i + 1]; return v === undefined || v.startsWith('--') ? true : v; };
export const mati = (m) => { console.error(m); process.exit(1); };
export const idCerita = () => { const s = arg('cerita'); if (typeof s !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(s)) mati('Isi --cerita <id>, huruf kecil, angka, dan tanda hubung.'); return s; };
export const jalan = (prog, a, o = {}) => { const r = spawnSync(prog, a, { stdio: 'inherit', ...o }); if (r.error) throw new Error(`${prog} tidak bisa dijalankan: ${r.error.message}`); if (r.status !== 0) throw new Error(`${prog} ${a.slice(0, 3).join(' ')} gagal (kode ${r.status})`); return r.stdout?.toString(); };
let py; export const python = () => (py ??= [process.env.PYTHON, 'python3', 'python'].find((p) => p && spawnSync(p, ['-c', 'import numpy,scipy,soundfile,PIL'], { stdio: 'ignore' }).status === 0) ?? mati('Python dengan numpy, scipy, soundfile, dan pillow tidak ditemukan. Jalankan: pip install -r requirements.txt'));
export const tulis = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, d); };
