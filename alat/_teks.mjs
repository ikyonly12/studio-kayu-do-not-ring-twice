// Teks layar: memecah ucapan menjadi frasa, menandai kata penting, dan menaruhnya di tempat yang kosong. Dipakai film, pratinjau, dan periksa.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { jalan, python, tulis } from './_umum.mjs'; import { folder, rata } from './_cerita.mjs'; import { jalankan } from './_render.mjs';
// Daerah yang tidak tertutup tombol, judul, dan bilah YouTube Shorts, dalam bagian layar
export const AMAN = { kiri: 0.06, kanan: 0.86, atas: 0.11, bawah: 0.79 };
const RASIO = 9 / 16, CPS = 21, BOBOT = { muka: 11, bicara: 14, tangan: 5, tanganDiam: 0.6, tokoh: 4, benda: 3 }, SUKA = 0.68, KISI = Array.from({ length: 57 }, (_, i) => 0.16 + i * 0.01);
// Kata tugas: tidak ditekankan, dan frasa sebaiknya tidak putus sesudahnya
const TUGAS = new Set('a an the of to in on at by for from with and or but as if is are was were be am do does did has have had will would can could should may might must that this these those my your his her its our their i you he she it we they me him them us so than then there which who what when where how why just very into onto over under yang dan di ke dari untuk dengan atau tapi tetapi pada oleh sebagai adalah itu ini aku kamu dia ia kami kita mereka saya akan sudah telah sedang masih juga saja pun lagi para si sang seorang sebuah karena agar supaya kalau jika saat ketika seperti dalam apa siapa mana kapan'.split(' '));
const TIDAK = new Set("not never no nothing nobody none can't cannot won't don't didn't isn't wasn't tidak bukan jangan tak belum nggak gak takkan".split(' ')), ANGKA = new Set('two three four five six seven eight nine ten eleven twelve hundred thousand dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas seratus seribu'.split(' '));
const polos = (k) => rata(k), akhirKal = (k) => /[.!?…]["”'’)]*$/.test(k), koma = (k) => /[,;:–—]["”'’)]*$/.test(k);
// Mulai dan akhir tiap kata. Hening di jejak mulut dipakai sebagai jeda; di antaranya waktu dibagi menurut panjang kata.
export function waktuKata(u, fps) { const K = u.teks.split(/\s+/).filter(Boolean), B = K.map((k) => 1.2 + rata(k).length), M = u.mulut; let R = [[0, u.detik]];
  if (M?.mutu !== 'sementara' && M?.nilai?.length) { const i = Object.fromEntries(M.kunci.map((k, n) => [k, n])), F = M.fps ?? fps, diam = M.nilai.map((v) => { const b = v[i.up] + v[i.dn]; return b > 0.0055 && b < 0.0085 && v[i.gigi] < 0.05 && v[i.lidah] < 0.05; }); R = []; let a = 0; while (a < diam.length && diam[a]) a++; let z = diam.length; while (z > a && diam[z - 1]) z--; let m = a, h = 0; for (let f = a; f <= z; f++) { if (f < z && diam[f]) { h++; continue; } if (h >= 4 && f < z) { R.push([m / F, (f - h) / F]); m = f; } h = 0; } R.push([m / F, z / F]); if (!(z > a)) R = [[0, u.detik]]; }
  while (R.length > K.length) { let i = 0; for (let j = 1; j < R.length - 1; j++) if (R[j + 1][0] - R[j][1] < R[i + 1][0] - R[i][1]) i = j; R.splice(i, 2, [R[i][0], R[i + 1][1]]); }
  // Kata berurutan dibagi ke bagian berbunyi: lamanya sepadan, dan jeda sebaiknya jatuh sesudah tanda baca
  const n = K.length, m = R.length, c = [0]; for (const b of B) c.push(c.at(-1) + b); const l = R.map(([a, b]) => b - a), lt = l.reduce((a, b) => a + b, 0), D = Array.from({ length: m + 1 }, () => Array(n + 1).fill(Infinity)), A = D.map((x) => x.map(() => 0)); D[0][0] = 0;
  for (let g = 1; g <= m; g++) for (let z = g; z <= n - (m - g); z++) for (let a = g - 1; a < z; a++) { const v = D[g - 1][a] + ((c[z] - c[a]) / c[n] - l[g - 1] / lt) ** 2 + (z < n && !akhirKal(K[z - 1]) && !koma(K[z - 1]) ? 0.03 : 0); if (v < D[g][z]) { D[g][z] = v; A[g][z] = a; } }
  const o = Array(n); for (let g = m, z = n; g > 0; g--) { const a = A[g][z], [p, q] = R[g - 1]; for (let i = a; i < z; i++) o[i] = { t: K[i], mulai: p + ((q - p) * (c[i] - c[a])) / (c[z] - c[a]), akhir: p + ((q - p) * (c[i + 1] - c[a])) / (c[z] - c[a]) }; z = a; } return o; }
// Frasa 1-5 kata yang enak dibaca sekali lihat
export function frasa(K) { const n = K.length, D = [0], A = [0]; for (let z = 1; z <= n; z++) { D[z] = Infinity; for (let a = Math.max(0, z - 6); a < z; a++) { const S = K.slice(a, z), p = S.map((k) => k.t).join(' ').length, d = (K[z]?.mulai ?? S.at(-1).akhir + 0.3) - S[0].mulai, k = S.at(-1).t; let v = 0.6 + ((p - 15) / 9) ** 2 * (p > 15 ? 1 : 0.35) + Math.max(0, 0.6 - d) * 4; if (p > 26 && S.length > 1) v += 6; for (let i = 0; i < S.length - 1; i++) { v += akhirKal(S[i].t) ? 3 : koma(S[i].t) ? 0.8 : 0; if (S[i + 1].mulai - S[i].akhir > 0.2) v += 2; } if (z < n && !akhirKal(k) && !koma(k)) v += TUGAS.has(polos(k)) || TIDAK.has(polos(k)) ? 1.1 : 0.25; if (D[a] + v < D[z]) { D[z] = D[a] + v; A[z] = a; } } } const L = []; for (let z = n; z > 0; z = A[z]) L.unshift(K.slice(A[z], z)); return L; }
// Kata yang ditekankan: isian "tekan" di ucapan, atau satu per kalimat: angka, HURUF BESAR, atau ingkar; pada tokoh juga kata isi terakhir
export function tandai(K, tekan, narator) { if (Array.isArray(tekan)) { for (const x of tekan) { const q = polos(x).split(' '); for (let i = 0; i + q.length <= K.length; i++) if (q.every((w, j) => polos(K[i + j].t) === w)) for (let j = 0; j < q.length; j++) K[i + j].tekan = true; } return K; }
  let a = 0; K.forEach((k, z) => { if (!akhirKal(k.t) && z < K.length - 1) return; const S = K.slice(a, z + 1); a = z + 1; let b = null, m = 0; S.forEach((x, i) => { const w = polos(x.t); let v = /\d/.test(w) || ANGKA.has(w) ? 4 : /^[^\p{Ll}]*\p{Lu}{2}[^\p{Ll}]*$/u.test(x.t) ? 4 : TIDAK.has(w) ? 3 : TUGAS.has(w) || w.length < 3 ? 0 : 1 + w.length / 20 + (i === S.length - 1 ? 0.6 : 0); if ((narator || S.length === 1) && v < 3) v = 0; if (v > m) { m = v; b = x; } }); if (b) b.tekan = true; }); return K; }
// Semua frasa satu shot, dalam frame dari awal shot. tahan: paling lama tertinggal sesudah kata terakhir
export function frasaShot(s, C, fps, tahan = 0.35) { const batas = s.frame + Math.ceil(Math.max(0, ...s.ucapan.map((u) => u.di + u.detik - s.lama)) * fps), o = s.ucapan.flatMap((u) => { const x = C?.ucapan?.find((q) => q.id === u.id); return frasa(tandai(waktuKata(u, fps), x?.tekan, u.siapa === 'narator')).map((K) => ({ ucapan: u.id, siapa: u.siapa, suara: u.siapa === 'narator' ? 'narator' : 'tokoh', text: K.map((k) => k.t).join(' '), kata: K.map((k) => ({ t: k.t, in: Math.max(-s.dari, Math.round((u.di + k.mulai) * fps) - 1), ...(k.tekan && { tekan: true }) })), out: Math.round((u.di + K.at(-1).akhir) * fps) })); }).sort((a, b) => a.kata[0].in - b.kata[0].in);
  o.forEach((x, i) => { x.in = x.kata[0].in; x.out = Math.max(x.in + 1, Math.min(o[i + 1]?.kata[0].in ?? batas, x.out + Math.round(tahan * fps), batas)); }); return o; }
// Letak muka, tangan, dan benda tiap 1/8 detik. Disimpan di out/<id>/letak, dihitung ulang hanya bila shotnya berubah.
// Sidik satu shot: hanya dependency yang benar-benar dipakai shot itu.
// - mesin dan berkas bersama episode (selain di bawah) mengikat semua shot.
// - dunia.js/tokoh.js diiris per kunci ekspor: pembuka berkas (TITIK, fungsi
//   pembantu bersama) mengikat semua, entri tempat/tokoh hanya shot yang
//   memakai tempat (termasuk tempatLain) atau tokoh itu. Bila bentuk ekspornya
//   tidak terbaca, seluruh berkas mengikat semua (fallback aman).
// - adegan bersama diiris per baris: baris tanpa rujukan S.<shot> (pembantu,
//   tabel titik, struktur return) mengikat semua; baris berujukan S.sXX
//   mengikat sXX sampai satu shot sesudah rujukan berikutnya dalam blok yang
//   sama, karena keadaan (tangan, tatapan, segmen) terbawa maju sampai entri
//   berikutnya menimpanya. Baris deklarasi (const/let/var/function) yang
//   berujukan shot mengikat semua, sebab nilainya bisa dipakai blok lain.
//   Mengubah baris shot akhir karena itu tidak lagi membatalkan cache shot
//   awal; mengubah baris bersama tetap membatalkan semuanya.
// - objek adegan di jadwal dipersempit: ucapan adegan lain yang tidak
//   tumpang-tindih jendela shot ini dan awal shot lain tidak ikut sidik.
//   Panjang total adegan tetap ikut (A.lama dipakai garis waktu adegan).
// Fallback selalu ke arah mengikat lebih banyak, tidak pernah lebih sedikit:
// irisan yang gagal dibaca = berkas utuh untuk semua shot.
const isi = (h, p) => { if (!fs.existsSync(p)) return; if (fs.statSync(p).isDirectory()) { for (const e of fs.readdirSync(p).sort()) if (p !== 'mesin' || e !== 'suara') isi(h, path.join(p, e)); } else if (/\.(m?js|json)$/.test(p)) h.update(fs.readFileSync(p, 'utf8').replaceAll('\r\n', '\n')); }, dasar = new Map();
const bacaTeks = (p) => { try { return fs.readFileSync(p, 'utf8').replaceAll('\r\n', '\n'); } catch { return null; } };
// Pindai kurung dengan melewati string, template, dan komentar.
function pindaiKurung(teks, mulai) { let dalam = 0;
  for (let i = mulai; i < teks.length; i++) { const c = teks[i], n = teks[i + 1];
    if (c === '/' && n === '/') { i = teks.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && n === '*') { i = teks.indexOf('*/', i + 2) + 1; continue; }
    if (c === "'" || c === '"' || c === '`') { for (i++; i < teks.length && teks[i] !== c; i++) if (teks[i] === '\\') i++; continue; }
    if (c === '{' || c === '[' || c === '(') dalam++;
    else if (c === '}' || c === ']' || c === ')') { dalam--; if (!dalam) return i; } }
  return -1; }
// Iris "export default { kunci: nilai, ... }": pembuka+penutup berkas selalu
// ikut, entri hanya yang kuncinya dipakai. null bila tidak terbaca.
export function irisEkspor(teks, kunciDipakai) { if (teks === null) return null;
  const m = teks.match(/export\s+default\s*\{/); if (!m) return null;
  const awal = m.index + m[0].length - 1, akhir = pindaiKurung(teks, awal); if (akhir < 0) return null;
  const entri = new Map(); let i = awal + 1;
  while (i < akhir) { while (i < akhir && /[\s,]/.test(teks[i])) i++;
    if (teks[i] === '/' && teks[i + 1] === '/') { i = teks.indexOf('\n', i); if (i < 0) break; continue; }
    if (teks[i] === '/' && teks[i + 1] === '*') { i = teks.indexOf('*/', i + 2) + 2; continue; }
    if (i >= akhir) break;
    const km = teks.slice(i, akhir).match(/^(?:'([^']+)'|"([^"]+)"|(\w+))\s*:/); if (!km) return null;
    const kunci = km[1] ?? km[2] ?? km[3]; let j = i + km[0].length, dalam = 0;
    for (; j < akhir; j++) { const c = teks[j];
      if (c === "'" || c === '"' || c === '`') { for (j++; j < akhir && teks[j] !== c; j++) if (teks[j] === '\\') j++; continue; }
      if (c === '/' && teks[j + 1] === '/') { j = teks.indexOf('\n', j); continue; }
      if (c === '/' && teks[j + 1] === '*') { j = teks.indexOf('*/', j + 2) + 1; continue; }
      if ('{[('.includes(c)) dalam++;
      else if ('}])'.includes(c)) dalam--;
      else if (c === ',' && !dalam) break; }
    entri.set(kunci, teks.slice(i, j)); i = j + 1; }
  if ([...kunciDipakai].some((k) => !entri.has(k))) return null;
  return [teks.slice(0, awal), ...[...kunciDipakai].sort().map((k) => entri.get(k)), teks.slice(akhir)].join('\n'); }
// Iris berkas adegan untuk satu shot (lihat aturan di kepala bagian ini).
export function irisAdegan(teks, urutanShot, shotId) { if (teks === null) return null;
  const idx = new Map(urutanShot.map((id, i) => [id, i])), saya = idx.get(shotId);
  if (saya === undefined) return teks;
  const rujukan = (baris) => [...baris.matchAll(/\bS\.(\w+)/g), ...baris.matchAll(/'(\w+)'/g)]
    .map((m) => idx.get(m[1])).filter((v) => v !== undefined);
  const keluar = [];
  for (const blok of teks.split(/\n\s*\n/)) { const baris = blok.split('\n'), ref = baris.map(rujukan);
    baris.forEach((b, i) => { const r = ref[i];
      if (!r.length || /^\s*(const|let|var|function)\b/.test(b)) { keluar.push(b); return; }
      const dari = Math.min(...r);
      let berikut = urutanShot.length - 1;
      for (let j = i + 1; j < baris.length; j++) if (ref[j].length) { berikut = Math.min(urutanShot.length - 1, Math.min(...ref[j]) + 1); break; }
      if (saya >= dari && saya <= Math.max(berikut, Math.max(...r))) keluar.push(b); }); }
  return keluar.join('\n'); }
// Tokoh dan tempat yang dipecah menjadi tokoh/<id>.js dan dunia/<id>.js hanya mengikat shot yang memakainya. Berkas lain di folder itu, dan semuanya bila adegannya mengambil dari tokoh.js atau dunia.js, mengikat semua shot
const pecahan = (d, s) => { const L = []; for (const [f, pakai] of [['tokoh', s.tokoh], ['dunia', [s.tempat]]]) { const dir = path.join(d, f); if (!fs.existsSync(dir)) continue; const B = fs.readdirSync(dir).filter((e) => /\.m?js$/.test(e)).sort(), nama = (e) => e.replace(/\.m?js$/, ''), teks = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }, induk = teks(path.join(d, `${f}.js`)), kode = [path.join(d, 'shot', s.id + '.js'), ...(s.adegan ? [path.join(d, 'adegan', s.adegan.id + '.js')] : [])].map(teks).join('\n'), semua = new RegExp(`['"]\\.\\./${f}\\.js['"]`).test(kode) || s.adegan?.tempatLain, ambil = new Set(semua ? B : B.filter((e) => pakai.includes(nama(e)) || !new RegExp(`\\./${f}/${e.replaceAll('.', '\\.')}['"]`).test(induk) || new RegExp(`${f}/${e.replaceAll('.', '\\.')}['"]`).test(kode))); for (let n = -1; n !== ambil.size; ) { n = ambil.size; for (const e of [...ambil]) for (const x of B) if (!ambil.has(x) && new RegExp(`\\./${x.replaceAll('.', '\\.')}['"]`).test(teks(path.join(dir, e)))) ambil.add(x); } L.push(...[...ambil].sort().map((e) => path.join(dir, e))); for (const e of fs.readdirSync(dir)) if (!B.includes(e)) L.push(path.join(dir, e)); } return L; };
// Dependency satu shot, untuk integrator dan uji: berkas utuh yang mengikat,
// irisan yang dipakai, dan fallback yang terjadi.
export function dependensiShot(id, s) { const d = folder(id), fallback = [];
  let urutan = s.adegan?.shot ? Object.keys(s.adegan.shot) : null;
  if (!urutan) { try { urutan = JSON.parse(fs.readFileSync(path.join(d, 'cerita.json'), 'utf8')).shot.map((x) => x.id); } catch { urutan = [s.id]; } }
  const iris = (berkas, kunci) => { const teks = bacaTeks(path.join(d, berkas));
    if (teks === null) { fallback.push(`${berkas} tidak ada`); return null; }
    const hasil = irisEkspor(teks, new Set(kunci));
    if (hasil === null) fallback.push(`${berkas}: ekspor tidak terbaca per kunci, berkas utuh mengikat semua shot`);
    return hasil ?? teks; };
  const dunia = iris('dunia.js', [s.tempat, ...(s.adegan?.tempatLain ?? [])]);
  const tokoh = iris('tokoh.js', s.tokoh ?? []);
  let adegan = null;
  if (s.adegan) { const teks = bacaTeks(path.join(d, 'adegan', s.adegan.id + '.js'));
    if (teks === null) fallback.push(`adegan/${s.adegan.id}.js tidak ada`);
    else adegan = irisAdegan(teks, urutan, s.id); }
  return { berkas: [path.join(d, 'shot', s.id + '.js'), ...pecahan(d, s)],
    irisan: { dunia: [s.tempat, ...(s.adegan?.tempatLain ?? [])], tokoh: s.tokoh ?? [], adegan: s.adegan?.id ?? null },
    teks: { dunia, tokoh, adegan }, fallback }; }
export function sidikShot(id, s, lain) { const d = folder(id); if (!dasar.has(id)) { const h = crypto.createHash('sha1'); isi(h, 'mesin'); isi(h, 'mesin/suara/jejak.mjs'); for (const e of fs.readdirSync(d).sort()) if (!['shot', 'adegan', 'suara', 'bunyi', 'cerita.json', 'bunyi-kata.json', 'matriks.json', 'bukti.json', 'penilai.json', 'keadaan.json', 'bukti', 'naskah.txt', 'tokoh', 'dunia', 'dunia.js', 'tokoh.js'].includes(e)) isi(h, path.join(d, e)); dasar.set(id, h); } const h = dasar.get(id).copy(), dep = dependensiShot(id, s);
  for (const f of dep.berkas) { h.update(path.basename(f)); isi(h, f); }
  for (const [nama, teks] of Object.entries(dep.teks)) if (teks !== null) h.update(nama).update(teks);
  const a = s.adegan, lamaShot = s.lama ?? (s.frame ? s.frame / 24 : 0);
  const adeganRingkas = a && { id: a.id, waktu: a.waktu, laju: a.laju, sambung: a.sambung, lama: a.lama, tempatLain: a.tempatLain,
    ucapan: (a.ucapan ?? []).filter((u) => u.di + u.detik > a.waktu - 0.5 && u.di < a.waktu + lamaShot * (a.laju ?? 1) + 0.5) };
  return h.update(JSON.stringify([s.tempat, s.tokoh, s.frame, s.ucapan, adeganRingkas, s.serta, lain])).digest('hex').slice(0, 12); }
// Ukuran dan mutu gambar; ikut sidik gambar, jadi film.mjs dan gabung.mjs harus memakai yang sama
export const UKURAN = (nama, sampel) => ({ draf: { w: 360, h: 640, s: 4 }, final: { w: 720, h: 1280, s: sampel } })[nama];
// Sidik seluruh video: gambar, suara, dan isian cerita. Rekaman suara/*.wav tidak ikut ke GitHub, jadi yang dihitung keterangannya (suara/*.json, yang memuat sidik rekamannya). Hasilnya sama di salinan bersih
export function sidikSemua(id, J) { const h = crypto.createHash('sha1'), d = folder(id); for (const s of J.shot) h.update(sidikShot(id, s)); const semua = (p) => { if (!fs.existsSync(p)) return; if (fs.statSync(p).isDirectory()) { for (const e of fs.readdirSync(p).sort()) if (e !== '__pycache__') semua(path.join(p, e)); } else if (/\.(json|py|txt)$/.test(p)) h.update(fs.readFileSync(p, 'utf8').replaceAll('\r\n', '\n')); else if (!/[\\/]suara[\\/][^\\/]+\.wav$/.test(p)) h.update(fs.readFileSync(p)); }; for (const e of ['cerita.json', 'bunyi.py', 'bunyi', 'suara']) semua(path.join(d, e)); return h.digest('hex').slice(0, 16); }
export async function letakShot({ id, S, seed, proses = 2 }) { const R = {}, tugas = [], jalur = {}, galat = [];
  for (const s of S) { jalur[s.id] = `out/${id}/letak/${s.id}-${sidikShot(id, s)}.json`; try { R[s.id] = JSON.parse(fs.readFileSync(jalur[s.id])); } catch { tugas.push({ shot: s, cek: true, letak: Array.from({ length: Math.ceil(s.lama * 8) }, (_, i) => i / 8) }); } }
  const terima = (j, n, d) => { if (j === 'letak') { R[n] = d; tulis(jalur[n], JSON.stringify(d)); } else if (j === 'galat') galat.push(`${n}: ${String(d).split('\n')[0]}`); }; if (tugas.length) await Promise.all(Array.from({ length: Math.min(proses, tugas.length) }, (_, i) => jalankan({ cerita: id, w: 90, h: 160, seed, tugas: tugas.filter((_, k) => k % proses === i), terima }))); return { R, galat }; }
const iris = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), luas = (a) => Math.max(1e-6, (a[2] - a[0]) * (a[3] - a[1]));
export const kotakTeks = (x) => [0.5 - x.lebar / 2, x.y - x.tinggi / 2, 0.5 + x.lebar / 2, x.y + x.tinggi / 2];
// Seberapa besar bagian teks x menimpa satu kotak, rata-rata selama ia tampil
export function tindih(x, letak, fps, saring) { const L = letak.filter((q) => q.t * fps >= x.in - 1.5 && q.t * fps <= x.out + 1.5); if (!L.length) return 0; const T = kotakTeks(x); return L.reduce((s, q) => s + Math.max(0, ...q.L.filter(saring).map((b) => iris(T, b.k) / Math.min(luas(T), luas(b.k)))), 0) / L.length; }
// Satu tinggi untuk satu shot: paling sedikit menutupi hal penting, dekat tempat biasa, dan tidak jauh dari shot sebelumnya
export function pilihY(F, letak, fps, lalu) { let b = null; const nilai = (y) => { let v = 0, w = 0; for (const x0 of F) { const x = { ...x0, y }, [, a, , d] = kotakTeks(x), n = x.out - x.in; w += n; v += n * ((Math.max(0, AMAN.atas - a) + Math.max(0, d - AMAN.bawah)) * 200); if (letak) for (const [saring, k] of [[(q) => q.jenis === 'muka' && q.siapa === x.siapa, BOBOT.bicara], [(q) => q.jenis === 'muka' && q.siapa !== x.siapa, BOBOT.muka], [(q) => q.jenis === 'tangan' && q.minta, BOBOT.tangan], [(q) => q.jenis === 'tangan' && !q.minta, BOBOT.tanganDiam], [(q) => q.jenis === 'tokoh', BOBOT.tokoh], [(q) => q.jenis === 'benda', BOBOT.benda]]) v += n * k * tindih(x, letak, fps, saring); } return v / Math.max(1, w) + 1.6 * Math.abs(y - SUKA) + (lalu === undefined ? 0 : 0.8 * Math.min(0.25, Math.abs(y - lalu))); }; for (const y of KISI) { const v = nilai(y); if (!b || v < b.v - 1e-9) b = { y: +y.toFixed(3), v }; } return b.y; }
// Pintu masuk. J: jadwal (shot[].dari sudah benar). Mengembalikan isian teks.py, atau null bila teksnya dimatikan.
export async function susunTeks({ id, J, tahan }) { const C = JSON.parse(fs.readFileSync(path.join(folder(id), 'cerita.json'), 'utf8')); if (C.teks?.tampil === false) return null; const S = J.shot, P = S.map((s) => ({ s, F: frasaShot(s, C, J.fps, tahan) })); let galat = [], R = {}; const tetap = (s) => C.shot.find((x) => x.id === s.id)?.teks?.y ?? C.teks?.y;
  const sm = P.flatMap((p) => p.F), ju = `out/${id}/letak/ukur-${process.pid}.json`, fon = C.teks?.fon && { fon: path.join(folder(id), C.teks.fon) }; tulis(ju, JSON.stringify({ teks: sm.map((x) => ({ ...x, ...fon })) })); const U = JSON.parse(jalan(python(), ['alat/teks.py', ju, '--ukur'], { stdio: ['ignore', 'pipe', 'inherit'] })); fs.rmSync(ju); sm.forEach((x, i) => { x.lebar = U.ukuran[i][0]; x.tinggi = +(U.ukuran[i][1] * RASIO).toFixed(4); });
  try { ({ R, galat } = await letakShot({ id, S: S.filter((s) => s.ucapan.length), seed: J.seed })); } catch (e) { galat.push(e.message.split('\n')[0]); }
  let lalu; for (const { s, F } of P) { if (!F.length) continue; const y = tetap(s) ?? pilihY(F, R[s.id], J.fps, lalu); lalu = y; for (const x of F) Object.assign(x, { shot: s.id, y, tetap: tetap(s) !== undefined }); }
  { const F = P.flatMap(({ s, F }) => F.map((x) => ({ x, d: s.dari }))).sort((a, b) => a.d + a.x.in - b.d - b.x.in); F.forEach((a, i) => { const b = F[i + 1]; if (b && a.d + a.x.out > b.d + b.x.in) a.x.out = Math.max(a.x.in + 1, b.d + b.x.in - a.d); }); }
  return { fonDipakai: U.fon, galat, letak: R, frasa: P.flatMap(({ s, F }) => F.map((x) => ({ ...x, s }))), teks: P.flatMap(({ s, F }) => F.map((x) => ({ text: x.text, suara: x.suara, ...fon, y: x.y, in: s.dari + x.in, out: s.dari + x.out, kata: x.kata.map((k) => ({ ...k, in: s.dari + k.in })) }))) }; }
// Keluhan untuk periksa.mjs
export function periksaTeks(X, fps) { const P = [], sudah = new Set(), sekali = (k, m, jenis = 'teks', berat = false) => { if (!sudah.has(k)) { sudah.add(k); P.push({ jenis, berat, shot: m.match(/^shot ([^\s:]+)/)?.[1] ?? '*', teks: m }); } }; for (const x of X.frasa) { const n = x.s.id, [a, b, c, d] = kotakTeks(x), L = X.letak[n], q = `"${x.text}"`, caraY = x.tetap ? 'Hapus atau ubah "teks.y".' : `Geser kamera, atau isi "teks": { "y": ... } di shot itu.`;
  if (a < AMAN.kiri - 0.01 || c > AMAN.kanan + 0.01 || b < AMAN.atas - 0.01 || d > AMAN.bawah + 0.01) sekali(`${n}a`, `shot ${n}: teks ${q} keluar dari daerah aman (${d > AMAN.bawah ? 'tertutup judul Shorts di bawah' : b < AMAN.atas ? 'tertutup bilah atas' : 'terlalu lebar'}). ${caraY}`, 'teks-aman');
  if (L && x.siapa !== 'narator') { const v = tindih(x, L, fps, (z) => z.jenis === 'muka' && z.siapa === x.siapa); if (v > 0.12) sekali(`${n}m`, `shot ${n}: teks ${q} menutupi muka ${x.siapa} yang sedang berbicara (${Math.round(v * 100)}%). ${caraY}`, 'teks-muka', v > 0.3); }
  if (L) for (const o of new Set(L.flatMap((q) => q.L.filter((z) => z.jenis === 'muka' && z.siapa !== x.siapa).map((z) => z.siapa)))) { const v = tindih(x, L, fps, (z) => z.jenis === 'muka' && z.siapa === o); if (v > 0.25) sekali(`${n}o${o}`, `shot ${n}: teks ${q} menutupi muka ${o} (${Math.round(v * 100)}%). ${caraY}`, 'teks-muka'); }
  const dt = (x.out - x.in) / fps, k = x.text.length / dt; if (x.text.length > 8 && k > CPS) sekali(`${n}c${x.in}`, `shot ${n}: teks ${q} hanya tampil ${dt.toFixed(1)} dtk (${Math.round(k)} huruf per detik, batas ${CPS}). Beri "jeda" sesudah ucapannya atau perlambat rekamannya.`, 'teks-cepat', k > CPS * 1.3); }
  for (const g of X.galat) P.push(`letak teks tidak bisa dihitung, dipakai tempat biasa: ${g}`); if (X.fonDipakai === 'bawaan') P.push('teks layar: ada huruf yang tidak dimiliki fon paket, jadi dipakai huruf bawaan. Lihat hasilnya; bila tampil kotak, taruh fon berlisensi bebas di folder cerita dan isi "teks": { "fon": "<berkas>.ttf" }.'); return P; }
