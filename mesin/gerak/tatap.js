import { V } from '../inti/util.js';
import { halus, jepit, campur, keRig } from './tapak.js';
// Tatapan ke titik dunia. Mata sampai lebih dulu, kepala menyusul; keduanya fungsi murni dari t.
// porsi/porsiYaw: bagian sudut yang ditanggung kepala; sisanya mata. porsiYaw kecil menjaga muka tetap terbuka ke kamera.
// daftar: [[waktu, (t) => Vector3 dunia], ...] berurutan. kepala: titik mata di ruang rig.
export const LIRIK = 0.27, LIRIK_Y = 0.3;
export function tatap(akar, kepala, daftar, t, { porsi = 0.78, porsiYaw = porsi, mata = 0.05, leher = 0.36, tunda = 0.08, susul = 0.12, maksYaw = 1.05 } = {}) {
  const c = Math.cos(akar.yaw), s = Math.sin(akar.yaw), sudut = (f) => { const v = f(t); if (akar.rebah) { const p = keRig(akar, v).sub(kepala); return [jepit(Math.atan2(p.x, p.z), -1.5, 1.5), Math.atan2(-p.y, Math.hypot(p.x, p.z))]; } const dx = v.x - akar.x, dz = v.z - akar.z, x = dx * c - dz * s - kepala.x, z = dx * s + dz * c - 0.4 - kepala.z, y = v.y - (akar.y ?? 0) - kepala.y; return [jepit(Math.atan2(x, z), -1.5, 1.5), Math.atan2(-y, Math.hypot(x, z))]; };
  let M = sudut(daftar[0][1]), L = M; for (const [w, f] of daftar.slice(1)) { if (t < w) break; const a = sudut(f), b = sudut((x) => f(Math.max(w, x - susul))), km = halus((t - w) / mata), kl = halus((t - w - tunda) / leher); M = M.map((x, i) => campur(x, a[i], km)); L = L.map((x, i) => campur(x, b[i], kl)); } // mata melompat, kepala tertinggal di belakang sasaran yang bergerak
  // Lirikan dibatasi supaya iris tidak hilang di sudut mata; sisa sudutnya dikejar kepala.
  const kejar = (x, d, b) => x + (d - x - jepit(d - x, -b, b)) * 0.8, yaw = jepit(kejar(L[0] * porsiYaw, L[0], LIRIK), -maksYaw, maksYaw), pitch = jepit(L[1] * porsi, -0.5, 0.55); return { yaw, pitch, gazeX: jepit(M[0] - yaw, -LIRIK, LIRIK), gazeY: jepit(-(M[1] - pitch), -LIRIK_Y, LIRIK_Y) }; }
export const kedip = (t, daftar) => Math.max(0, ...daftar.map((k) => (t < k ? 1 - (k - t) / 0.07 : 1 - (t - k) / 0.12)));
const pecah = (s) => { const x = Math.sin(s * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };
// Kedip sepanjang film: fungsi murni waktu, jaraknya tidak rata, sesekali ganda. rapat: jarak rata-rata (dtk). lebar: 0..1 seberapa terbelalak; mata yang terbelalak menahan kedip lebih lama
export function kedipAlami(t, benih = 0, { rapat = 3.3, lebar = 0 } = {}) { let k = 0; const j = Math.floor(t / rapat); for (let i = j - 1; i <= j + 1; i++) { if (i < 0 || (lebar > 0.6 && ((i % 2) + 2) % 2)) continue; const d = (i + 0.2 + 0.6 * pecah(benih + i * 7.13)) * rapat; k = Math.max(k, kedip(t, pecah(benih + i * 3.7) > 0.84 ? [d, d + 0.27] : [d])); } return k; }
// Napas: tarik lebih cepat daripada lepas, iramanya berbeda tiap orang dan tidak persis berulang
export function napas(t, benih = 0, laju = 1) { const p = (2.7 + 1.1 * pecah(benih + 17)) / laju, f = (2 * Math.PI * t) / p + 6.28 * pecah(benih + 5) + 0.55 * Math.sin((2 * Math.PI * t) / (p * 3.7) + benih); return Math.sin(f + 0.45 * Math.cos(f)); }
export const titik = (x, y, z) => { const v = V(x, y, z); return () => v; };
