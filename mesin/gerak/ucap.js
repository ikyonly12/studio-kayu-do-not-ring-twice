// Muka yang ikut berbicara. Mulut saja tidak cukup: di suku kata yang ditekan alis, mata, pipi, dan kepala ikut bergerak.
// Fungsi murni dari t. Mengembalikan P baru; P asli tidak diubah, jadi aman walau pose dihitung berulang.
import { bicara, ucapkan, lantang } from '../suara/jejak.mjs';
const LEBAR = 0.15, jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
// Tekanan ucapan 0..1 pada detik t: bukaan mulut yang dihaluskan, dibanding bukaan terbesar di kalimat itu. Naik sedikit lebih awal daripada mulutnya.
export function tekanan(ucapan, rig, t) {
  let R = 0; for (const U of ucapan ?? []) { if (U.rig !== rig) continue; const d = t + 0.04 - U.mulai / U.fpsAdegan, n = U.frames, iu = U.kunci.indexOf('up'), id = U.kunci.indexOf('dn'); if (d < -LEBAR || d > n / U.fps + LEBAR) continue;
    let puncak = 0.012, s = 0, w = 0; for (const v of U.nilai) puncak = Math.max(puncak, v[iu] + v[id]);
    for (let f = Math.floor((d - LEBAR) * U.fps) - 1; f <= (d + LEBAR) * U.fps + 1; f++) { const x = Math.abs((f + 0.5) / U.fps - d) / LEBAR; if (x >= 1) continue; const g = 0.5 + 0.5 * Math.cos(Math.PI * x); w += g; if (f >= 0 && f < n) s += g * (U.nilai[f][iu] + U.nilai[f][id]); }
    if (w) R = Math.max(R, jepit((s / w / puncak - 0.18) / 0.6)); } return R;
}
// k: lantangnya mulut (1 biasa, 2 berteriak). kepala: 0 bila badan tokoh sedang kaku dan hanya muka yang hidup.
export function berucap(P, ucapan, rig, t, { k = 1.35, kepala = 1 } = {}) {
  const u = lantang(bicara(ucapan, rig, t), k); if (!u) return { P, ucap: null };
  const a = tekanan(ucapan, rig, t), kuat = 0.8 + 0.35 * (k - 1), A = P.alis ?? [[P.browL ?? 0, 0.12 * (P.browL ?? 0)], [P.browR ?? 0, 0.16 * (P.browR ?? 0)]], b = P.buka ?? [P.wide ?? 1, P.wide ?? 1];
  // Alis meneruskan emosi yang sudah ada: yang mengerut makin mengerut, yang lain terangkat
  const alis = A.map(([n, r]) => (r < -0.08 ? [n - 0.45 * a * kuat, r - 0.12 * a * kuat] : [n + 0.6 * a * kuat, r]));
  return { ucap: u, P: { ...P, mulut: ucapkan(P.mulut, P.mouth ?? 0, u), alis, buka: b.map((x) => x + 0.09 * a * kuat), pipi: a, pitch: (P.pitch ?? 0) + 0.018 * a * kuat * kepala } };
}
const hurufKata = (s) => s.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// Perkiraan waktu tiap kata di sebuah ucapan, dibagi menurut panjang hurufnya: [{ kata, a, b }] detik dari awal ucapan
export function waktuKata(teks, detik) { const K = teks.split(/\s+/).filter((k) => hurufKata(k)), B = K.map((k) => hurufKata(k).length + 1.5 + (/[.!?,;:…]["”']?$/.test(k) ? 2 : 0)), s = B.reduce((a, b) => a + b, 0); let p = 0; return K.map((k, i) => { const a = (p / s) * detik; p += B[i]; return { kata: k, a, b: (p / s) * detik }; }); }
// Suku kata yang ditekan: puncak bukaan mulut yang saling berjauhan. `tekan: ["kata"]` di ucapan mengutamakan kata itu. Hasil [{ t, k }] detik shot.
export function ketukan({ di, detik, teks, mulut: M, tekan = [] }) { const iu = M.kunci.indexOf('up'), id = M.kunci.indexOf('dn'), n = M.frames, o = M.nilai.map((v) => v[iu] + v[id]), h = o.map((_, f) => { let s = 0, w = 0; for (let j = -3; j <= 3; j++) if (o[f + j] !== undefined) { const g = 4 - Math.abs(j); s += g * o[f + j]; w += g; } return s / w; }), maks = Math.max(1e-6, ...h), rata = h.reduce((a, b) => a + b, 0) / Math.max(1, n);
  const P = []; for (let f = 1; f < n - 1; f++) if (h[f] >= h[f - 1] && h[f] > h[f + 1] && h[f] > rata) P.push({ t: (f + 0.5) / M.fps, k: h[f] / maks }); const W = tekan.length ? waktuKata(teks, detik) : [], R = [], jauh = (t) => R.every((r) => Math.abs(r.t - t) > 0.5);
  for (const k of tekan) for (const w of W.filter((q) => hurufKata(q.kata) === hurufKata(k))) { const c = (w.a + w.b) / 2, p = P.filter((q) => Math.abs(q.t - c) < 0.28).sort((a, b) => b.k - a.k)[0]; const t = p?.t ?? c; if (jauh(t)) R.push({ t, k: 1.15 }); }
  const batas = Math.max(1, Math.round(detik / 1.1)), biasa = R.length ? 0.45 : 0.85; for (const p of [...P].sort((a, b) => b.k - a.k)) { if (R.length >= batas) break; if (jauh(p.t)) R.push({ t: p.t, k: biasa * p.k }); } return R.map((r) => ({ t: di + r.t, k: r.k })).sort((a, b) => a.t - b.t); }
