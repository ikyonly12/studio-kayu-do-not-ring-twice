import * as THREE from 'three';
import { V } from '../inti/util.js';
import { Lampu, LAMPU, BERKAS } from './lampu.js';
import { pasangSemua } from './atmosfer.js';
// Suasana yang boleh berubah menurut t: arah kunci terhadap kamera, listrik padam, warna akhir, kabut, dan udara menurut jarak dari fokus.
const vek = (p) => (p?.isVector3 ? p : V(...p)), ANGKA = ['exposure', 'bloom', 'bloomAt', 'sat', 'vignette', 'grain'], WARNA = ['shadow', 'light'];
const SISA = { kuat: 0.16, warna: '#6d8dc8', tepi: 0.8 };
export function buatSuasana({ scene, dunia, T, U, tinggi, lampu: { key, dome, rim, hemi, lights }, grade }) {
  const C = dunia.cahaya, dasar = { ...grade }, hemi0 = hemi.intensity, sisa0 = { ...SISA, ...(dunia.sisa ?? {}) }, ws = new THREE.Color(), k0 = dunia.kabut ?? {}, w = new THREE.Color(), kabutW = [U.uKbW.value.clone(), U.uKbN.value.clone()], bayKunci = key.shadow.autoUpdate;
  const ud = dunia.udara === false ? { kuat: 0, depan: 0 } : { mulai: 0.9, lebar: 5, kuat: 0.16, depan: 0, warna: k0.warnaJauh ?? k0.warna ?? dunia.langit.bawah, ...(dunia.udara ?? {}) };
  const L = dunia.lampu ? new Lampu(dunia, U, scene, T, tinggi) : null, nyala = []; for (const e of Object.values(T)) e.akar.traverse((m) => { for (const x of m.isMesh ? [m.material].flat() : []) { x.userData.diri = 1; if (x.isMeshBasicMaterial && !nyala.some(([y]) => y === x)) nyala.push([x, x.color.clone()]); } });
  if (L) { const g = scene.getObjectByName('langit')?.material; if (g) { Object.assign(g.uniforms, U); g.fragmentShader = g.fragmentShader.replace('void main(){', LAMPU + BERKAS + '\nvoid main(){').replace(/cameraPosition\+d\*70\.\),1\.\);\}$/, 'cameraPosition+d*70.)+prUdara(cameraPosition+d*70.),1.);}'); g.needsUpdate = true; } }
  pasangSemua(scene, U);
  // Dipanggil di pose(t) sesudah lampu dasar diisi. mata: letak mata tiap tokoh
  return (t, q, mata) => { const c = q.cahaya ?? {}, sisa = { ...sisa0, ...(c.sisa ?? {}) }, k = q.kamera, padam = Math.min(1, Math.max(0, c.padam ?? 0)), f = typeof k?.fokus === 'string' ? mata[k.fokus]?.mata : k?.fokus ? vek(k.fokus) : k?.lihat && vek(k.lihat), kam = k?.pos && vek(k.pos);
    ws.set(sisa.warna); if (c.lampu && !L) throw new Error('cahaya.lampu dipakai, tetapi tempat ini tidak mengembalikan `lampu` di dunia.js');
    for (const [n, o] of [['kubahAtas', lights.high], ['kubahBawah', lights.low], ['kubahSisi', lights.warm]]) o.set(c[n] ?? C[n] ?? C.kubahBawah); if (c.tepiArah) { rim.position.set(...c.tepiArah); } else if (C.tepi) rim.position.set(...(C.tepi.arah ?? [0, 3, -4])); U.uTepi.value.copy(rim.position).normalize();
    // kunci.sisi: letak kunci dihitung dari garis kamera ke fokus (0 dari depan, positif dari kanan layar), supaya mukanya terbentuk di arah kamera mana pun
    const s = c.kunci; if (s?.sisi !== undefined && f && kam) { const d = kam.clone().sub(f), a = Math.atan2(d.x, d.z) + s.sisi, n = s.naik ?? 0.6, r = s.jauh ?? 3.5; key.position.set(f.x + r * Math.cos(n) * Math.sin(a), f.y + r * Math.sin(n), f.z + r * Math.cos(n) * Math.cos(a)); key.target.position.copy(f); }
    const m = 1 - padam, x = 1 - padam * (1 - sisa.kuat); key.intensity *= m; dome.intensity *= x; scene.environmentIntensity *= x; hemi.intensity = hemi0 * x; rim.intensity *= 1 - padam * (1 - sisa.kuat * 1.5); for (const o of [lights.high, lights.low, lights.warm]) o.lerp(ws, 0.6 * padam); U.uSisa.value.copy(ws).multiplyScalar(sisa.tepi * padam); U.uSisaD.value.copy(ws).multiplyScalar(sisa.kuat * padam); key.shadow.autoUpdate = key.intensity > 0.002 ? bayKunci : false; for (const [y, a] of nyala) y.color.copy(a).multiplyScalar(1 - 0.8 * padam);
    const kb = { ...k0, ...(c.kabut ?? {}) }; U.uKb.value.set(kb.rendah ?? 0, kb.tinggiRendah ?? 1, 0, kb.jauh ?? 0); U.uKbW.value.copy(c.kabut?.warna ? w.set(c.kabut.warna) : kabutW[0]); U.uKbN.value.copy(c.kabut?.warnaJauh ?? c.kabut?.warna ? w.set(c.kabut.warnaJauh ?? c.kabut.warna) : kabutW[1]).multiplyScalar(1 - 0.85 * padam); U.uKbW.value.multiplyScalar(1 - 0.85 * padam);
    const u = { ...ud, ...(c.udara ?? {}) }, jf = f && kam ? kam.distanceTo(f) : 3; U.uUd.value.set(jf + (u.mulai ?? 0), u.lebar ?? 5, u.kuat ?? 0, u.depan ?? 0); U.uUdJ.value = jf * 0.8; U.uUdW.value.set(u.warna).multiplyScalar(1 - 0.8 * padam);
    L?.terap(t, c.lampu, padam, f && kam ? f.clone().lerp(kam, 0.25) : undefined);
    const g = { ...dasar, ...(q.warna ?? {}) }; for (const n of Object.keys(q.warna ?? {})) if (!ANGKA.includes(n) && !WARNA.includes(n) && n !== 'suhu') throw new Error(`warna: "${n}" tidak ada. Pilih ${[...ANGKA, ...WARNA, 'suhu'].join(', ')}`); const h = g.suhu ?? 0; for (const n of ANGKA) { if (!Number.isFinite(g[n])) throw new Error(`warna.${n} bukan angka`); grade[n] = g[n]; } for (const n of WARNA) grade[n] = [g[n][0] * (1 + 0.2 * h), g[n][1] * (1 + 0.02 * h), g[n][2] * (1 - 0.2 * h)]; };
}
// Mencampur dua suasana warna (angka dan daftar angka), untuk isian `warna` di shot
export const campurWarna = (a, b, k) => { const o = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[n] ?? b[n], y = b[n] ?? a[n]; o[n] = Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * k) : x + (y - x) * k; } return o; };
