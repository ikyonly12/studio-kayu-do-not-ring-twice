import * as THREE from 'three';
import { V } from '../inti/util.js';
// Gerak susulan: benda yang menggantung atau menempel lentur tertinggal, lewat sedikit, lalu tenang. Selalu fungsi murni dari t.
// Hasilnya simpangan dalam radian: x ke samping, z ke depan, y ke atas; sama artinya untuk rambut, kain, tali, dan lampu gantung.
const G = 9.8, simpan = new Map();
// Bobot tanggapan bandul terhadap letak induknya di masa lalu. Dikoreksi supaya diam = 0 dan laju tetap = hanya hambatan udara.
export function bobotAyun(hz, redam, udara, n) { const kn = `${hz}|${redam}|${udara}|${n}`; if (simpan.has(kn)) return simpan.get(kn);
  const w = 2 * Math.PI * hz, z = Math.min(0.95, Math.max(0.08, redam)), wd = w * Math.sqrt(1 - z * z), T = Math.min(4.2 / (z * w), 3), du = T / n, U = [], C = [], E = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) * du, e = Math.exp(-z * w * u) * du * ((w * w) / wd), g = e * Math.sin(wd * u), dg = e * (wd * Math.cos(wd * u) - z * w * Math.sin(wd * u)); U.push(u); E.push(Math.exp(-z * w * u)); C.push(g + (1 - udara) * ((2 * z) / w) * dg); }
  const s = (f) => U.reduce((a, u, i) => a + f(u, i), 0), a = s((u, i) => E[i]), b = s((u, i) => E[i] * u), c = s((u, i) => E[i] * u * u), r0 = 1 - s((u, i) => C[i]), r1 = (udara * 2 * z) / w - s((u, i) => C[i] * u), D = a * c - b * b, p = (r0 * c - r1 * b) / D, q = (r1 * a - r0 * b) / D;
  const H = { U, C: C.map((x, i) => x + E[i] * (p + q * U[i])), k: (w * w) / G }; simpan.set(kn, H); return H; }
const redakan = (v, maks) => v.multiplyScalar(maks / Math.hypot(maks, v.length())); // makin dekat batas makin berat, tanpa sudut patah
// f(t) -> [x, y, z] atau Vector3: letak titik gantung di dunia. hz: besar = pendek/kaku, kecil = panjang/berat. redam kecil = lama berayun. udara: tertinggal walau lajunya tetap.
// Memanggil f sebanyak n + 1 kali.
export function susul(f, t, { hz = 1.6, redam = 0.3, udara = 0.25, maks = 0.9, n = 24 } = {}) { const { U, C, k } = bobotAyun(hz, redam, udara, n), o = V(0, 0, 0), a = (p) => (p.isVector3 ? p : V(p[0], p[1], p[2])); U.forEach((u, i) => o.addScaledVector(a(f(t - u)), C[i])); return redakan(o.sub(a(f(t))).multiplyScalar(k), maks); }
// Beberapa ruas dari pangkal ke ujung: makin ke ujung makin berat dan terlambat. Untuk tali, kepang, dan syal.
export const rantai = (f, t, ruas = 4, { hz = 1.8, redam = 0.3, ...o } = {}) => Array.from({ length: ruas }, (_, i) => susul(f, t, { hz: hz / (1 + (0.55 * i) / Math.max(1, ruas - 1)), redam, ...o }));
// Putar benda yang porosnya di titik gantung menurut simpangannya
export const miringkan = (benda, a) => { benda.quaternion.setFromUnitVectors(V(0, -1, 0), V(a.x, -1, a.z).normalize()); return benda; };
// Lengkungkan lembaran atau untai tanpa mengubah pangkalnya. pangkal, ujung: tinggi y di ruang geometri. Kembalikan (simpangan) => void.
export function lengkungkan(geo, { pangkal, ujung, kuat = 1, normal = true }) { const P = geo.attributes.position, A = P.array.slice(), L = Math.abs(ujung - pangkal), B = Float32Array.from({ length: P.count }, (_, i) => Math.min(1, Math.max(0, (A[i * 3 + 1] - pangkal) / (ujung - pangkal)))), tanda = ujung < pangkal ? 1 : -1; let lama = '';
  return (a) => { const x = (a.x ?? a[0]) * kuat, z = (a.z ?? a[1]) * kuat, kn = `${x}|${z}`; if (kn === lama) return; lama = kn; const r2 = x * x + z * z; for (let i = 0; i < P.count; i++) { const b = B[i] * B[i], j = i * 3; P.array[j] = A[j] + x * L * b; P.array[j + 1] = A[j + 1] + tanda * 0.5 * r2 * L * b * B[i]; P.array[j + 2] = A[j + 2] + z * L * b; } P.needsUpdate = true; if (normal) geo.computeVertexNormals(); }; }
export const alatSusul = { susul, rantai, miringkan, lengkungkan };

// ---------- Tabel gerak satu shot ----------
export const LAJU = 48;
const sisip = (p, q, r, s, u) => q + 0.5 * u * (r - p + u * (2 * p - 5 * q + 4 * r - s + u * (3 * (q - r) + s - p)));
// T: { kanal: Float64Array(n) }, titik ke-i di detik i / LAJU. lurus: kanal yang diteruskan dengan laju awalnya di luar shot, supaya tokoh yang sudah berjalan tidak tersentak di gambar pertama.
export function baca(T, k, t, lurus = false) { const A = T[k], n = A.length, x = t * LAJU, i = Math.floor(x), g = (j) => (j < 0 ? (lurus ? A[0] + (A[1] - A[0]) * j : A[0]) : j >= n ? (lurus ? A[n - 1] + (A[n - 1] - A[n - 2]) * (j - n + 1) : A[n - 1]) : A[j]); return sisip(g(i - 1), g(i), g(i + 1), g(i + 2), x - i); }
const eul = new THREE.Euler(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), Y = V(0, 1, 0);
// Letak dan arah satu bagian tubuh di dunia, dibaca dari tabel. bagian: 'pinggul' | 'badan' | 'kepala' | 'akar'
export function bagianDi(T, u, bagian, titik, t) { const b = (k, l) => baca(T, k, t, l), yaw = qa.setFromAxisAngle(Y, b('yaw')), o = V(titik[0], titik[1], titik[2]); let q = new THREE.Quaternion();
  if (bagian !== 'akar') { const sw = V(b('sx'), b('sy'), b('sz')), pg = u.pinggang ?? 0.72;
    if (bagian === 'pinggul') { q.setFromAxisAngle(Y, b('hy') * 0.12); o.applyQuaternion(q).add(V(0, pg, 0)).add(sw); }
    else { const c = qb.setFromEuler(eul.set(b('b0'), b('b1'), b('b2'), 'YXZ')); q.copy(c); if (bagian === 'kepala') { q.multiply(new THREE.Quaternion().setFromEuler(eul.set(b('hp'), b('hy'), b('hr'), 'YXZ'))); o.applyQuaternion(q).add(V(0, (u.bahu?.[1] ?? 1.13) + 0.17 * (u.skala ?? 1) - pg, 0).applyQuaternion(c)); } else { q.multiply(new THREE.Quaternion().setFromAxisAngle(Y, b('pu'))); o.add(V(0, 0.2 * (u.skala ?? 1), 0)).applyQuaternion(q); } o.add(V(0, pg, 0)).add(sw); } }
  o.applyQuaternion(yaw).add(V(b('px', true), b('py', true), b('pz', true))); return { p: o, q: q.premultiply(yaw) }; }
// Yang diterima set(P, mulut) sebagai P.ayunan: { kepala, badan, pinggul, akar } = simpangan siap pakai, dan dari(bagian, opsi) untuk hz, redam, atau titik gantung sendiri. Dihitung hanya bila dibaca.
export function ayunanTubuh(T, u, t) { const dari = (bagian, { titik = [0, 0, 0], jatuh = 0, ...o } = {}) => { const { q } = bagianDi(T, u, bagian, titik, t), v = susul((s) => bagianDi(T, u, bagian, titik, s).p, t, o).applyQuaternion(q.clone().invert()); if (jatuh) { const g = V(0, -1, 0).applyQuaternion(q.invert()), k = jatuh / Math.max(0.35, -g.y); v.x += g.x * k; v.z += g.z * k; } return v; }, R = { dari, rantai: (bagian, ruas = 4, { hz = 1.8, ...o } = {}) => Array.from({ length: ruas }, (_, i) => dari(bagian, { hz: hz / (1 + (0.55 * i) / Math.max(1, ruas - 1)), ...o })) };
  const B = { kepala: { titik: [0, 0, -0.14], hz: 2.2 }, badan: { titik: [0, 0, 0.1], hz: 1.7 }, pinggul: { titik: [0, -0.1, 0.12], hz: 1.5 }, akar: {} }; for (const [n, o] of Object.entries(B)) { let c; Object.defineProperty(R, n, { enumerable: true, get: () => (c ??= dari(n, o)) }); } return R; }
