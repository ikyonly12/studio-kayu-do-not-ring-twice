import * as THREE from 'three';
import { V } from '../inti/util.js';
import { surface } from '../gambar/bahan.js';
import { rig, mesh, ell, ukuran } from './rig.js';
import { bahanKain, lembaran, luarBentuk } from './busana.js';
// Boneka POLOS: kayu gundul tanpa rambut, busana, atau peran. Siapa dia ditentukan cerita, lewat tokoh.js.
// Semua ukuran dalam meter. Bidang yang sama dipakai rig.js; tokoh.js boleh menimpa apa saja lewat `bentuk`.
const DEWASA = {
  head: { prof: [[-1, 0], [-0.97, 0.36], [-0.86, 0.6], [-0.58, 0.83], [-0.2, 0.97], [0.2, 1], [0.55, 0.9], [0.82, 0.64], [0.95, 0.34], [1, 0]], hx: 0.182, hy: 0.232, hz: 0.182, n: 2.3 }, headY: 1.5,
  torso: { prof: [[-1, 0], [-0.97, 0.7], [-0.5, 0.8], [0, 0.88], [0.45, 1], [0.7, 0.96], [0.85, 0.74], [0.94, 0.48], [0.98, 0.34], [1, 0]], hx: 0.19, hy: 0.31, hz: 0.135, n: 2.4 }, torsoY: 0.93, sh: [0.186, 1.13], arm: [0.25, 0.24, 0.04],
  eye: { x: 0.07, y: 0.0, r: 0.045 }, alisTebal: 1, nose: [0.02, 0.036, 0.034], noseY: -0.062, mouthY: -0.125, ear: [0.02, 0.052, 0.036], neck: 0.056 };
const ANAK = {
  head: { prof: [[-1, 0], [-0.97, 0.36], [-0.86, 0.66], [-0.6, 0.91], [-0.25, 1], [0.15, 0.96], [0.5, 0.84], [0.8, 0.6], [0.95, 0.32], [1, 0]], hx: 0.202, hy: 0.198, hz: 0.182, n: 2.3 }, headY: 1.085,
  torso: { prof: [[-1, 0], [-0.985, 0.9], [-0.9, 0.99], [-0.66, 1.03], [-0.32, 1.02], [0.08, 0.95], [0.45, 0.78], [0.72, 0.66], [0.88, 0.47], [0.97, 0.3], [1, 0]], hx: 0.15, hy: 0.21, hz: 0.136, n: 2.25 }, torsoY: 0.675, sh: [0.122, 0.8], arm: [0.186, 0.18, 0.034],
  eye: { x: 0.074, y: -0.012, r: 0.044 }, alisTebal: 0.9, nose: [0.021, 0.018, 0.024], noseY: -0.062, mouthY: -0.112, mulutK: 0.86, ear: [0.02, 0.046, 0.034], neck: 0.052,
  tangan: 0.92, sisi: [0.182, 0.452, 0.03], dudukCondong: 0.32, siku: [2, -0.3, 0], sikuDepan: [1.5, -0.9, 0.1], sikuSisi: [0.45, -0.5, -1], ulur: 0.96, dekap: [0.635, 0.272], lututDuduk: 0.8, pahaSamping: 0.04, pinggang: 0.49, pinggulY: 0.44, kainR: 0.066, duduk: 0.074, kelim: 0.005,
  kaki: { hip: [0.064, 0.43], L: [0.188, 0.194], ankle: 0.056, tumit: -0.043, ujung: 0.108, belakang: -0.048, depan: 0.113, lebar: 0.037, berdiri: 0.078 },
  panggul: { prof: [[-1, 1.05], [-0.4, 1.02], [0.3, 0.99], [1, 0.9]], hx: 0.148, hy: 0.066, hz: 0.135, n: 2.4 }, dasar: [0.122, 0.075, 0.098, -0.045], tungkai: { paha: [0.05, 0.043], lutut: 0.043, betis: [0.041, 0.034], tulang: [0.024, 0.021], mata: 0.028 } };
const KAKI = { hip: [0.082, 0.66], L: [0.286, 0.293], ankle: 0.07, tumit: -0.05, ujung: 0.12, belakang: -0.058, depan: 0.13, lebar: 0.042 };
export const TUBUH = { dewasa: { ...DEWASA, kaki: KAKI }, anak: ANAK };
const salin = (o) => JSON.parse(JSON.stringify(o)), timpa = (a, b) => { for (const [k, v] of Object.entries(b ?? {})) a[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && !Array.isArray(a[k]) ? timpa(a[k], v) : v; return a; };
// Perbesar semua panjang; bilangan tanpa satuan (n, prof, pengali, arah siku) dibiarkan.
function skala(S, k) { const m = (v) => (Array.isArray(v) ? v.map(m) : v * k); for (const n of ['headY', 'torsoY', 'sh', 'arm', 'nose', 'noseY', 'mouthY', 'ear', 'neck', 'sisi', 'pinggang', 'pinggulY', 'kainR', 'duduk', 'kelim', 'dasar']) if (S[n] !== undefined) S[n] = m(S[n]);
  for (const n of ['head', 'torso', 'panggul']) if (S[n]) for (const h of ['hx', 'hy', 'hz']) S[n][h] *= k; for (const h of ['x', 'y', 'r']) S.eye[h] *= k; for (const n of ['kaki', 'tungkai']) if (S[n]) for (const h of Object.keys(S[n])) S[n][h] = m(S[n][h]); S.tangan = (S.tangan ?? 1.12) * k; S.mulutK = (S.mulutK ?? 1) * k; return S; }
const PENUH = { sikuSisi: [0.45, -0.5, -1], pinggang: 0.72, pinggulY: 0.665, kainR: 0.082, duduk: 0.1, tangan: 1.0, mulutK: 0.95, panggul: { prof: [[-1, 0.98], [-0.4, 0.95], [0.3, 0.84], [1, 0.78]], hx: 0.182, hy: 0.11, hz: 0.155, n: 2.6 }, dasar: [0.146, 0.1, 0.112, -0.06], tungkai: { paha: [0.066, 0.058], lutut: 0.058, betis: [0.056, 0.046], tulang: [0.031, 0.027], mata: 0.034 } };
// d: isi satu tokoh di tokoh.js (lihat panduan/6-TEKNIS.md bagian tokoh)
export function bentukTokoh(d) { const t = d.tubuh ?? 'dewasa'; if (!TUBUH[t]) throw new Error(`tubuh "${t}" tidak ada. Pakai "dewasa" atau "anak", lalu ubah lewat tinggi, lebar, dan bentuk; atau tulis buat() untuk makhluk lain.`);
  const S = salin({ ...(t === 'dewasa' ? PENUH : {}), ...TUBUH[t] }), L = d.lebar ?? 1; S.torso.hx *= L; S.torso.hz *= 1 + (L - 1) * 1.3; S.panggul.hx *= 1 + (L - 1) * 0.8; S.panggul.hz *= 1 + (L - 1) * 1.1; S.sh[0] *= 1 + (L - 1) * 0.6; S.arm[2] *= 1 + (L - 1) * 0.5; if (S.sisi) S.sisi[0] *= 1 + (L - 1) * 0.8; else S.sisi = [S.sh[0] + 0.05 + 0.12 * Math.max(0, L - 1), 0.662, 0.05];
  S.muka = { rahang: Math.min(0.7, Math.max(-0.5, (L - 1) * 1.3)), pipi: Math.min(0.6, Math.max(-0.5, (L - 1) * 1.1)) }; // badan lebar berwajah lebar, kecuali diisi sendiri
  skala(S, d.tinggi ?? 1); timpa(S, d.bentuk); if (d.lenganPendek) S.lenganPendek = true; if (d.celanaPendek) { const k = (S.kaki.L[0] + S.kaki.L[1]) / 0.579, p = S.tungkai.paha; S.celanaPendek = { potong: 0.86, r: [p[0] * 1.15 + 0.004 * k, p[1] * 1.3 + 0.004 * k] }; } return S; }
const KAYU = '#c79a6b', TUA = '#8c5f3c';
export function warnaTokoh(w = {}) { const k = w.kulit ?? KAYU, b = w.baju ?? k; return { bare: '#c99258', skin: k, skinDark: w.sendi ?? TUA, hair: w.rambut ?? TUA, iris: w.iris ?? '#5d3f26', baju: b, lengan: w.lengan ?? b, kain: w.kain ?? b, celana: w.celana ?? k, sepatu: w.sepatu ?? k, tepi: w.tepi ?? b, bibir: w.bibir ?? TUA, betis: w.betis ?? k, ada: { baju: !!w.baju, kain: !!(w.kain ?? w.baju), celana: !!w.celana, betis: !!w.betis } }; }
// Warna busana yang diisi menjadi kain sungguhan; yang kosong tetap kayu badannya. busana: { baju: { tenun, benang, longgar, kerah, manset, jahit, belang }, celana: {...}, kain: {...} }
const bahan = (s, p, B = {}) => { const bj = B.baju ?? {}, cl = B.celana ?? {}, kn = B.kain ?? bj, A = p.ada, kain = (w, o, x = {}) => bahanKain(w, { tenun: o.tenun, benang: o.benang, belang: o.belang, ...x, ...(o.jahit && { jahit: o.jahit }) }), kayu = (w) => s(w, { wear: 0.06, cat: 0, serat: 0.7 }), m = bj.manset ?? 0.026;
  const shirt = A.baju ? kain(p.baju, bj, { jahit: [] }) : kayu(p.baju), pants = A.celana ? kain(p.celana, { tenun: 'kepar', ...cl }) : kayu(p.celana);
  return { shirt, sleeve: A.baju ? kain(p.lengan, bj, { jahit: [0.009], b: p.tepi, tepi: p.tepi !== p.baju ? m : 0 }) : shirt, kerah: A.baju ? kain(p.tepi, bj, { jahit: [0.006] }) : shirt, cloth: kain(p.kain, kn), trim: s(p.tepi, { wear: 0.05 }), vtrim: bahanKain(p.tepi, { uvMeter: false, jahit: [] }), pants, pantsTrim: A.celana ? bahanKain(p.celana, { uvMeter: false, jahit: [], tenun: cl.tenun ?? 'kepar' }) : pants, stoking: A.betis ? s(p.betis, { wear: 0.05 }) : undefined, sepatu: s(p.sepatu, { wear: 0.12 }), sol: s(p.sendi ?? p.skinDark, { axis: 'z', wear: 0.1 }), bibir: s(p.bibir, { wear: 0, cat: 1, serat: 0.2 }) }; };
// Telapak polos: alas rata tepat di lantai supaya kaki tidak melayang. Sepatu lain dipasang di hias({ kaki }).
const telapak = (S, K) => ({ foot, M, y0 }) => { const k = S.tangan ?? 1, l = K.lebar, pj = K.depan - K.belakang, z = (K.depan + K.belakang) / 2, a = -y0;
  const sol = mesh(new THREE.CylinderGeometry(1, 1, a * 0.24, 28).scale(l, 1, pj / 2), M.sol, foot, V(0, y0 + a * 0.12, z)); sol.userData.sol = true;
  mesh(ell(l * 0.92, a * 0.5, pj * 0.3, 20, 12), M.sepatu, foot, V(0, y0 + a * 0.5, z + pj * 0.17)); mesh(ell(l * 0.86, a * 0.62, pj * 0.3, 20, 12), M.sepatu, foot, V(0, y0 + a * 0.62, z - pj * 0.17)); };
// Hasil: rig siap pakai + tinggi mata. hias(ctx) dari cerita memasang rambut, busana, dan perlengkapan.
export function boneka(d, { kind = 'kayu' } = {}) { const S = bentukTokoh(d), pal = warnaTokoh(d.warna), u = ukuran(S), kaki = [], alas = telapak(S, S.kaki), juntai = []; let naikan = null; S.busana = d.busana ?? {};
  const K = rig({ S, kind, pal, pakai: { bahan: (s, p) => bahan(s, p, S.busana), telapak: (o) => { kaki.push(o.foot); alas(o); }, hias: (o) => { const r = d.hias?.({ THREE, V, bahan: (w, x) => { const m = surface(x?.jenis ?? kind, w, { bare: pal.bare, wear: 0.08, ...x }); if (!x?.jenis && !x?.pola) m.userData.warna = w; return m; },
    // Lembaran badan (rompi, celemek) yang bahannya tidak ditentukan menjadi kain
    mesh: (g, m, i, p) => mesh(g, g.userData.lembar && m.userData?.warna ? bahanKain(m.userData.warna, { uvMeter: false, jahit: [] }) : m, i, p),
    kain: ({ warna = pal.kain, titik, induk = o.body, luar, kolom, baris, tebal, ayun, kaku, tutup, ...x }) => { const f = luar === true ? luarBentuk(o.T, 0.006) : typeof luar === 'number' ? luarBentuk(o.T, luar) : luar, L = lembaran({ titik, bahan: bahanKain(warna, x), induk, kolom, baris, tebal, ayun, kaku, tutup, luar: f }); if (ayun !== 0) juntai.push(L); return L.mesh; }, kepala: o.hd, badan: o.body, pinggul: o.hip, kaki, leher: o.neck, muka: (x, y, naik = 0) => o.H.face(x, y, naik), kepalaDi: (a, y, naik = 0) => o.H.at(a, y, naik), badanDi: (a, y, naik = 0) => o.T.at(a, y, naik), kulitKepala: (x) => o.H.geo(x), kulitBadan: (x) => Object.assign(o.T.geo(x), { userData: { lembar: true } }), S: o.S, M: o.M }); naikan = r?.set; return { ayun: (a) => { for (const L of juntai) L.atur({ ayun: a }); }, set: (P, ml) => naikan?.(P, ml) }; } } });
  K.mataY = S.headY + S.eye.y; K.S = S; K.u = u; return K; }
