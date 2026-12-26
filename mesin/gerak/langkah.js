import * as THREE from 'three';
// Siklus jalan sebagai fungsi murni dari waktu: tidak ada state antar-frame, jadi aman untuk render acak dan shard.
// Tiap tapak dikunci di satu titik lintasan; badan yang bergerak melewatinya. Telapak berguling di tumit, rata, lalu ujung.
const V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (x) => Math.min(1, Math.max(0, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
export const ALAS = 0.098, TUMIT = -0.037, UJUNG = 0.11; // mata kaki ke lantai; tepi alas terhadap mata kaki
// ukuran: keluaran ukuran() dari mesin/boneka/rig.js.
export const irama = (u) => ({ H: 0.48 * Math.sqrt(u.skala), tapak: 0.25 * u.skala * 1.08, lebar: u.hip[0] + 0.004, angkat: 0.05 * u.skala });
export function langkah({ ukuran: U, H = U ? irama(U).H : 0.48, tapak = U ? irama(U).tapak : 0.25, henti = 1.92, rem = 0.55, awal = 0, lebar = U ? irama(U).lebar : 0.086, buka = 0.1, angkat = U ? irama(U).angkat : 0.05 } = {}) {
  const alas = U?.ankle ?? ALAS, tumit = U?.tumit ?? TUMIT, ujung = U?.ujung ?? UJUNG, q0 = U?.skala ?? 1;
  const v = tapak / H, D = 1.24 * H; // D = lama kaki menapak
  // awal > 0: mulai dari diam. Badan mencondong dan bobot pindah dulu, kecepatannya naik selama `awal` detik, dan kedua kaki berangkat dari pijakan berdiri
  const S = (t) => { if (awal && t < awal) return t <= 0 ? 0 : (v * t * t) / (2 * awal); if (t <= henti) return v * (t - awal / 2); const u = Math.min(1, (t - henti) / rem); return v * (henti - awal / 2) + v * rem * (u - u ** 3 + u ** 4 / 2); };
  const laju = (t) => { if (awal && t < awal) return Math.max(0, t / awal); if (t <= henti) return 1; const u = Math.min(1, (t - henti) / rem); return 1 - 3 * u * u + 2 * u ** 3; };
  const akhir = S(1e3), N = Math.ceil((henti + rem * 0.35) / H); // langkah N dan N-1 menjadi tapak berdiri
  const tapakan = (k) => { const c = k * H, last = k >= N - 1; if (awal && k <= 0) return { c: k === 0 ? -1e6 : c - 1e6, l: c + D, p: 0 }; return { c, l: last ? Infinity : c + D, p: k === N ? akhir + 0.015 : k === N - 1 ? akhir - 0.02 : S(c + D / 2) + 0.012 }; };
  const pose = (p, x, yaw, pitch) => { const pv = pitch < 0 ? tumit : ujung, e = V(0, alas, -pv).applyEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ')), q = V(0, 0, pv).applyAxisAngle(V(0, 1, 0), yaw); return { x: x + q.x + e.x, y: e.y - alas, s: p + q.z + e.z, yaw, pitch }; };
  const diam = (K, t, x, yaw) => { const a = 0.24 * sm(1 - (t - K.c) / (0.16 * D)), b = K.l === Infinity ? 0 : 0.46 * sm((t - (K.l - 0.42 * D)) / (0.42 * D)); return pose(K.p, x, yaw, b - a); };
  const kaki = (i, t) => { const sd = i ? 1 : -1, x = sd * lebar, yaw = sd * buka; let k = Math.floor(t / H); if (((k % 2) + 2) % 2 !== i) k--; k = Math.min(k, (N % 2) === i ? N : N - 1);
    const A = tapakan(k); if (t <= A.l) return { ...diam(A, t, x, yaw), tapak: true, k };
    const B = tapakan(k + 2), w = (t - A.l) / (B.c - A.l), a = diam(A, A.l, x, yaw), b = diam(B, B.c, x, yaw), e = sm(w), pitch = w < 0.5 ? mix(a.pitch, 0.1, sm(w * 2)) : mix(0.1, b.pitch, sm(w * 2 - 1));
    return { x: mix(a.x, b.x, e), s: mix(a.s, b.s, e), y: mix(a.y, b.y, e) + angkat * Math.sin(Math.PI * w) ** 1.5, yaw, pitch, tapak: false, k }; };
  const ayunan = (t) => laju(t) * Math.cos((Math.PI * (t - 0.07)) / H);
  return { S, laju, ayunan, akhir, kaki, N, D, H, tapakan, lebar, buka, at(t) { const m = laju(t), q = (2 * Math.PI * (t - 0.12 * H)) / H, ph = (Math.PI * (t - 0.62 * H)) / H; // kaki 0 menapak di t = 0
    return { s: S(t), m, feet: [0, 1].map((i) => kaki(i, t)), turun: (-0.004 - m * (0.013 + 0.012 * Math.cos(q))) * q0, geser: -0.017 * q0 * m * Math.cos(ph), pinggul: 0.1 * m * Math.cos((Math.PI * t) / H), ayun: ayunan(t), angguk: 0.022 * m * Math.cos(q - 0.9) }; } };
}
