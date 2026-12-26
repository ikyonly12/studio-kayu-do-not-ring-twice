// node mesin/suara/kejadian.mjs <cerita> <jadwal.json>   daftar kejadian berbunyi seluruh film (JSON), dalam detik film. Dipanggil campur.py.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
globalThis.self ??= globalThis; const [, , id, berkas] = process.argv, J = JSON.parse(fs.readFileSync(berkas, 'utf8')), { kejadian } = await import('../gerak/kejadian.js'), buka = async (f) => (await import(pathToFileURL(path.resolve('cerita', id, f)))).default;
const dunia = await buka('dunia.js'), tokoh = await buka('tokoh.js'), hasil = [], catatan = [], simpan = new Map();
for (const s of J.shot) try { const shot = await buka(`shot/${s.id}.js`); for (const k of kejadian({ dunia, tokoh, shot, adegan: s.adegan && await buka(`adegan/${s.adegan.id}.js`) }, s, simpan)) hasil.push({ ...k, di: k.t, t: +(k.t + s.dari / J.fps).toFixed(3) }); } catch (e) { catatan.push(`${s.id}: ${String(e.message).split('\n')[0]}`); }
process.stdout.write(JSON.stringify({ kejadian: hasil, catatan }));
