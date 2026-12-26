// Letak muka, tangan, dan benda penting di layar, tanpa merender. Dipakai untuk menaruh teks dan memilih gambar pratinjau.
import * as THREE from 'three';
const p = new THREE.Vector3(), q = new THREE.Vector3(), kotak3 = new THREE.Box3(), b4 = (x) => +x.toFixed(4);
// Titik-titik dunia -> kotak [x0, y0, x1, y1] dalam bagian layar (0,0 kiri atas), atau null bila di belakang kamera atau di luar layar
function kotak(cam, L) { let a = 9, b = 9, c = -9, d = -9; for (const v of L) { q.copy(v).applyMatrix4(cam.matrixWorldInverse); if (q.z > -cam.near) return null; q.applyMatrix4(cam.projectionMatrix); const x = (q.x + 1) / 2, y = (1 - q.y) / 2; a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return c < 0 || a > 1 || d < 0 || b > 1 ? null : [a, b, c, d].map(b4); }
const sekitar = (cam, v, r) => { const L = []; q.setFromMatrixColumn(cam.matrixWorld, 0); const kx = q.clone().multiplyScalar(r); q.setFromMatrixColumn(cam.matrixWorld, 1); const ky = q.clone().multiplyScalar(r); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) L.push(v.clone().addScaledVector(kx, i).addScaledVector(ky, j)); return L; };
// T: { id: { K? , akar } }, q0: hasil shot(t), Mengembalikan { L: [{ jenis, siapa, k: kotak, minta? }], kamera }
export function letakLayar(cam, T, q0, t) {
  const o = [], taruh = (jenis, siapa, k, x) => { if (k) o.push({ jenis, siapa, k, ...x }); }, titik = (v) => (v?.isVector3 ? v : Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) ? p.set(...v).clone() : null); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  for (const [id, e] of Object.entries(T)) { const x = q0.tokoh[id]; if (!x || !e.akar.visible) continue;
    if (!e.K) { kotak3.setFromObject(e.akar); if (!kotak3.isEmpty()) { const { min: a, max: b } = kotak3; taruh('tokoh', id, kotak(cam, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? b.x : a.x, i & 2 ? b.y : a.y, i & 4 ? b.z : a.z)))); } continue; }
    const hd = e.K.head.children[0], H = e.K.H, m = hd.getWorldPosition(new THREE.Vector3()); taruh('muka', id, kotak(cam, sekitar(cam, m, H.hy * 1.02).map((v, i) => (i < 2 ? v.lerp(m, 1 - H.hx / H.hy) : v))));
    e.K.arms.forEach((A, i) => { const g = A.h.g, s = i ? 'kiri' : 'kanan', L = [[0, 0.02, 0], [0, 0.13, 0]].flatMap((v) => sekitar(cam, new THREE.Vector3(...v).applyMatrix4(g.matrixWorld), 0.05)); taruh('tangan', `${id}.${s}`, kotak(cam, L), { minta: !!x[s] && (x[s].k ?? 1) > 0.3 && !x[s].mentah }); });
    let l = x.lihat; if (Array.isArray(l) && Array.isArray(l[0])) l = l.filter(([w], i) => !i || w <= t).at(-1)[1]; if (typeof l === 'function') l = l(t); const v = titik(l); if (v) taruh('benda', `dilihat ${id}`, kotak(cam, sekitar(cam, v, 0.1))); }
  const f = titik(q0.kamera.fokus); if (f) taruh('benda', 'fokus', kotak(cam, sekitar(cam, f, 0.12))); return { L: o, kamera: [...cam.position.toArray(), ...cam.getWorldDirection(q).toArray(), cam.fov].map(b4) }; }
