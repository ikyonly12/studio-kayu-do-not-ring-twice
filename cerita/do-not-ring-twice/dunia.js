// Dunia "Do Not Ring Twice": galeri museum malam, satu ruang utuh.
// Denah (meter, kamera umumnya dari +Z): patung raja di tengah [0,0,-0.35],
// pintu keluar + bel di belakang kiri, lemari kaca kosong di kanan,
// lemari tinggi persembunyian di kanan belakang, tirai di kiri depan.
// Cahaya datang dari jendela bulan tinggi di dinding kiri-atas; tepi hangat
// dari lampu dinding galeri di kanan; senter Eli menyorot dari tangan kirinya.
// Semua gerak fungsi murni dari t dan data: { lengan, pintuKaca, pintuLemari, bel, benang, tirai }.

export const BAHU_PATUNG = [0.42, 2.02, -0.35];
// Yaw lengan penunjuk: geometri memanjang +X dari bahu, arah dunia [cos(yaw), 0, -sin(yaw)].
export const ARAH = { pintu: 2.39, belakang: -2.46, kaca: 0.11, lemari: 0.80, keluar: 2.39 };
export const PINTU = [-2.2, 1.05, -3.02];
export const BEL = [-2.2, 2.78, -2.88];
export const LEMARI_KACA = [2.25, 1.15, -0.55];
export const ALAS_KUNCI = [2.25, 1.08, -0.55];
export const LEMARI_TINGGI = [2.35, 1.15, -2.35];
export const TIRAI = [-2.55, 1.45, 1.2];
export const JEJAK = [1.65, 0.02, -1.15];
export const WAJAH_PATUNG = [0, 2.26, -0.13];
export const GAGANG_KACA = [2.62, 1.23, -0.22];
export const GAGANG_LEMARI = [2.28, 1.15, -1.93];
export const TITIK = { BAHU_PATUNG, PINTU, BEL, LEMARI_KACA, ALAS_KUNCI, LEMARI_TINGGI, TIRAI, JEJAK, WAJAH_PATUNG, GAGANG_KACA, GAGANG_LEMARI };

// Pergelangan patung: 0,92 m dari bahu, setinggi bahu, mengikuti yaw lengan.
export function pergelanganPatung(yaw = ARAH.pintu) {
  return [BAHU_PATUNG[0] + 0.92 * Math.cos(yaw), 2.02, BAHU_PATUNG[2] - 0.92 * Math.sin(yaw)];
}

const jepit01 = (x, bawaan = 0) => Math.max(0, Math.min(1, Number.isFinite(x) ? x : bawaan));

export default {
  'galeri-museum': (A) => {
    const { THREE, V, mesh, bahan, kotak, bola, tabung, tulisan, kain } = A;
    const root = new THREE.Group(); root.name = 'galeri-museum';

    // ---------- bahan ----------
    const ruangKotak = [[-3.2, 0, -3.1], [3.2, 3.6, 3.3]];
    const matLantai = bahan('#7d5f42', { axis: 'z', wear: 0.3, rinci: { petak: { ukuran: [0.22, 1.7], arah: 'z', celah: 0.006, beda: 0.22 }, sudut: { kotak: ruangKotak, lebar: 0.55, kuat: 0.5 }, goresan: { kuat: 0.35, panjang: 0.5, rapat: 0.35 } } });
    const matDinding = bahan('#4d5a52', { wear: 0.22, rinci: { sudut: { kotak: ruangKotak, lebar: 0.6, kuat: 0.55 }, noda: { besar: 1.4, kuat: 0.18, alir: true } } });
    const matPanel = bahan('#3e4a43', { wear: 0.3 });
    const matLis = bahan('#5c665c', { wear: 0.25 });
    const matKayuGelap = bahan('#4e3826', { axis: 'y', wear: 0.38 });
    const matKayuSedang = bahan('#6d4e33', { axis: 'y', wear: 0.32 });
    const matKayuDalam = bahan('#3a2f26', { wear: 0.3, emissive: '#171008', glow: 0.5 });
    const matBatu = bahan('#6a675f', { jenis: 'lempung', wear: 0.4 });
    const matKuningan = bahan('#a9823f', { jenis: 'polos', metal: 0.85, rough: 0.38, env: 1.1 });
    const matEmasKusam = bahan('#9a7a38', { jenis: 'polos', metal: 0.75, rough: 0.5, env: 0.9 });
    const matBesi = bahan('#33373d', { jenis: 'polos', metal: 0.7, rough: 0.45 });
    const matPerak = bahan('#d9e0e6', { jenis: 'polos', metal: 0.95, rough: 0.2, env: 1.5 });
    const matBeludru = bahan('#33393b', { jenis: 'kain', tenun: 'polos', benang: 0.004 });
    const matBantal = bahan('#5e3436', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
    const matKulitPatung = bahan('#b08254', { cat: 0, serat: 0.55, wear: 0.35 });
    const matSendi = bahan('#8a6238', { cat: 0, serat: 0.7, wear: 0.4 });
    const matJubah = bahan('#6d3a3c', { wear: 0.48 });
    const matJubahGelap = bahan('#46303e', { wear: 0.5 });
    const matRambutPatung = bahan('#8d7f6e', { wear: 0.45 });
    const matGelap = bahan('#211d1a', { jenis: 'polos', rough: 0.6 });
    const matKaca = new THREE.MeshStandardMaterial({ color: '#b9cdd6', transparent: true, opacity: 0.15, roughness: 0.08, metalness: 0, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.4 });
    const matBasah = new THREE.MeshStandardMaterial({ color: '#1c2025', transparent: true, opacity: 0.9, roughness: 0.1, metalness: 0, envMapIntensity: 1.6 });
    const matBasahTipis = new THREE.MeshStandardMaterial({ color: '#23282e', transparent: true, opacity: 0.4, roughness: 0.14, metalness: 0, envMapIntensity: 1.3, depthWrite: false });

    // ---------- penolong bentuk ----------
    const taruh = (geo, mat, induk, p, rot, skala) => {
      const m = mesh(geo, mat, induk, p);
      if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
      if (skala) m.scale.set(skala[0], skala[1], skala[2]);
      return m;
    };
    const K = (w, h, d, mat, induk, x, y, z, r = 0.012, rot) => taruh(kotak(w, h, d, r), mat, induk, [x, y, z], rot);
    const S = (rx, ry, rz, mat, induk, x, y, z, rot) => taruh(bola(rx, ry, rz), mat, induk, [x, y, z], rot);
    const TB = (titik, jari, mat, induk) => mesh(tabung(titik, jari, 20, 12), mat, induk);
    const silinder = (rAtas, rBawah, h, mat, induk, x, y, z, rot, seg = 24) =>
      taruh(new THREE.CylinderGeometry(rAtas, rBawah, h, seg), mat, induk, [x, y, z], rot);
    const cincin = (r, tube, mat, induk, x, y, z, rot, skala) =>
      taruh(new THREE.TorusGeometry(r, tube, 10, 32), mat, induk, [x, y, z], rot, skala);
    const grup = (induk, x, y, z, nama, rotY = 0) => {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY;
      if (nama) g.name = nama; induk.add(g); return g;
    };
    // Bingkai panel dinding (empat lis tipis) pada bidang lokal XY, menghadap +Z.
    const panelDinding = (induk, cx, cy, w, h, mat = matLis) => {
      const t = 0.035, d = 0.025;
      K(w, t, d, mat, induk, cx, cy + h / 2, 0.012, 0.006);
      K(w, t, d, mat, induk, cx, cy - h / 2, 0.012, 0.006);
      K(t, h, d, mat, induk, cx - w / 2, cy, 0.012, 0.006);
      K(t, h, d, mat, induk, cx + w / 2, cy, 0.012, 0.006);
    };

    // ---------- ruang: lantai, dinding, lis, balok ----------
    const lantai = K(6.4, 0.1, 6.4, matLantai, root, 0, -0.05, 0.1, 0.01); lantai.castShadow = false;
    const dindingBelakang = K(6.4, 3.6, 0.15, matDinding, root, 0, 1.8, -3.175, 0.01); dindingBelakang.castShadow = false;
    for (const sx of [-1, 1]) {
      const d = K(0.15, 3.6, 6.4, matDinding, root, sx * 3.275, 1.8, 0.1, 0.01); d.castShadow = false;
    }
    // Karpet runner kusam di depan patung (jejak basah melintas di lantai bersih di kanannya).
    const karpet = grup(root, 0, 0, 1.45, 'karpet');
    const alasKarpet = K(1.5, 0.016, 1.9, bahan('#59333a', { jenis: 'kain', tenun: 'kepar', benang: 0.005 }), karpet, 0, 0.008, 0, 0.006);
    alasKarpet.castShadow = false;
    for (const sx of [-1, 1]) K(0.05, 0.02, 1.82, matEmasKusam, karpet, sx * 0.68, 0.01, 0, 0.004).castShadow = false;
    for (const sz of [-1, 1]) K(1.42, 0.02, 0.05, matEmasKusam, karpet, 0, 0.01, sz * 0.88, 0.004).castShadow = false;

    // Lapisan bawah dinding (wainscot), rel kursi, lis lantai, cornice: belakang + kedua samping.
    const lapisanBelakang = grup(root, 0, 0, -3.09);
    for (const [cx, w] of [[-2.99, 0.42], [0.79, 4.82]]) K(w, 1.02, 0.04, matPanel, lapisanBelakang, cx, 0.51, 0, 0.008).castShadow = false;
    K(6.4, 0.07, 0.06, matLis, lapisanBelakang, 0, 1.06, 0.01, 0.01).castShadow = false;
    K(6.4, 0.15, 0.05, matKayuGelap, lapisanBelakang, 0, 0.075, 0.005, 0.008).castShadow = false;
    K(6.4, 0.2, 0.1, matLis, lapisanBelakang, 0, 3.42, 0.03, 0.015).castShadow = false;
    panelDinding(lapisanBelakang, -1.18, 2.18, 0.92, 1.55);
    panelDinding(lapisanBelakang, 0.12, 2.18, 0.92, 1.55);
    panelDinding(lapisanBelakang, -0.55, 0.52, 1.5, 0.72, matKayuGelap);
    panelDinding(lapisanBelakang, 1.55, 0.52, 1.5, 0.72, matKayuGelap);
    for (const [sx, rotY] of [[-1, Math.PI / 2], [1, -Math.PI / 2]]) {
      const sisi = grup(root, sx * 3.19, 0, 0.1, null, rotY); // lokal +Z menghadap ke dalam ruang
      K(6.4, 1.02, 0.04, matPanel, sisi, 0, 0.51, 0, 0.008).castShadow = false;
      K(6.4, 0.07, 0.06, matLis, sisi, 0, 1.06, 0.01, 0.01).castShadow = false;
      K(6.4, 0.15, 0.05, matKayuGelap, sisi, 0, 0.075, 0.005, 0.008).castShadow = false;
      K(6.4, 0.2, 0.1, matLis, sisi, 0, 3.42, 0.03, 0.015).castShadow = false;
      panelDinding(sisi, sx < 0 ? -0.5 : 1.9, 2.18, 1.1, 1.55);
      panelDinding(sisi, sx < 0 ? 1.95 : -1.85, 0.52, 1.5, 0.72, matKayuGelap);
    }
    // Balok langit-langit (tanpa plafon penuh supaya cahaya kubah masuk).
    for (const z of [-2.3, -0.7, 0.9, 2.5]) K(6.4, 0.17, 0.24, matKayuGelap, root, 0, 3.52, z, 0.02).castShadow = false;
    // Pilaster sudut depan sebagai lapis bingkai.
    for (const sx of [-1, 1]) {
      K(0.24, 3.6, 0.24, matPanel, root, sx * 3.08, 1.8, 3.18, 0.02).castShadow = false;
      K(0.32, 0.18, 0.32, matLis, root, sx * 3.08, 3.34, 3.18, 0.02).castShadow = false;
    }

    // ---------- jendela tinggi sempit (sumber cahaya bulan) ----------
    const buatJendela = (induk, x, y, z, rotY, w, h, terang, adaBulan) => {
      const g = grup(induk, x, y, z, 'jendela-bulan', rotY);
      const matKacaJendela = bahan('#5d718c', { jenis: 'polos', rough: 0.25, emissive: '#8fa9cf', glow: terang });
      K(w, h, 0.03, matKacaJendela, g, 0, 0, 0, 0.005).castShadow = false;
      const t = 0.07;
      K(w + t, t, 0.07, matKayuGelap, g, 0, h / 2 + t / 2, 0.02, 0.01);
      K(w + t, t, 0.07, matKayuGelap, g, 0, -h / 2 - t / 2, 0.02, 0.01);
      K(t, h, 0.07, matKayuGelap, g, -w / 2 - t / 2, 0, 0.02, 0.01);
      K(t, h, 0.07, matKayuGelap, g, w / 2 + t / 2, 0, 0.02, 0.01);
      K(0.04, h, 0.045, matKayuGelap, g, 0, 0, 0.025, 0.006); // palang tegak
      for (const fy of [-0.25, 0.08, 0.38]) K(w, 0.04, 0.045, matKayuGelap, g, 0, fy * h, 0.025, 0.006);
      K(w + 0.22, 0.06, 0.16, matLis, g, 0, -h / 2 - 0.09, 0.05, 0.012); // ambang
      if (adaBulan) {
        const bulan = taruh(new THREE.CircleGeometry(0.13, 28),
          bahan('#dfe8f4', { jenis: 'polos', emissive: '#cddcf2', glow: 1.6 }), g, [-w * 0.22, h * 0.33, 0.02]);
        bulan.castShadow = false;
      }
      return g;
    };
    buatJendela(root, -3.16, 2.02, -1.25, Math.PI / 2, 0.82, 2.25, 0.85, true);   // dinding kiri: sumber kunci
    buatJendela(root, 1.12, 2.22, -3.13, 0, 0.62, 1.85, 0.45, false);             // dinding belakang, lebih redup

    // ---------- lukisan dan relik sederhana (tidak mencuri fokus) ----------
    const lukisan = (induk, x, y, z, rotY, w, h, langitW, tanahW, siluet) => {
      const g = grup(induk, x, y, z, 'lukisan', rotY);
      K(w + 0.1, h + 0.1, 0.05, matEmasKusam, g, 0, 0, 0, 0.012).castShadow = false;
      K(w, h * 0.62, 0.02, bahan(langitW, { wear: 0.4 }), g, 0, h * 0.19, 0.03, 0.004).castShadow = false;
      K(w, h * 0.38, 0.02, bahan(tanahW, { wear: 0.4 }), g, 0, -h * 0.31, 0.03, 0.004).castShadow = false;
      if (siluet === 'orang') {
        S(w * 0.13, h * 0.15, 0.015, matGelap, g, 0, h * 0.16, 0.045).castShadow = false;
        S(w * 0.24, h * 0.24, 0.015, matGelap, g, 0, -h * 0.22, 0.045).castShadow = false;
      } else {
        S(w * 0.1, w * 0.1, 0.015, bahan('#c9b98a', { wear: 0.4 }), g, w * 0.24, h * 0.3, 0.045).castShadow = false;
        K(w * 0.55, h * 0.3, 0.02, matGelap, g, -w * 0.14, -h * 0.18, 0.045, 0.004, [0, 0, 0.5]).castShadow = false;
      }
      return g;
    };
    lukisan(root, -1.18, 2.18, -3.07, 0, 0.72, 1.05, '#5a6672', '#3d4038', 'orang');
    lukisan(root, 3.16, 2.1, 0.95, -Math.PI / 2, 0.95, 0.72, '#6a6f66', '#43402f', 'bukit');
    lukisan(root, 0.12, 2.18, -3.07, 0, 0.66, 0.92, '#4f5d68', '#383c34', 'bukit');
    // Alas pajang: vas di kiri, kepala patung kecil di kanan depan, bangku galeri.
    const plinthVas = grup(root, -1.95, 0, -1.55, 'alas-vas');
    K(0.44, 0.95, 0.44, matKayuGelap, plinthVas, 0, 0.475, 0, 0.02);
    K(0.54, 0.06, 0.54, matKayuSedang, plinthVas, 0, 0.98, 0, 0.012);
    TB([[0, 1.01, 0], [0, 1.14, 0], [0, 1.32, 0], [0, 1.46, 0]], [0.11, 0.17, 0.12, 0.075], bahan('#54655e', { wear: 0.35 }), plinthVas);
    cincin(0.085, 0.018, matKuningan, plinthVas, 0, 1.47, 0, [Math.PI / 2, 0, 0]);
    const plinthKepala = grup(root, 2.62, 0, 1.5, 'alas-kepala');
    K(0.4, 1.05, 0.4, matKayuGelap, plinthKepala, 0, 0.525, 0, 0.02);
    K(0.5, 0.06, 0.5, matKayuSedang, plinthKepala, 0, 1.08, 0, 0.012);
    silinder(0.05, 0.07, 0.16, matBatu, plinthKepala, 0, 1.19, 0);
    S(0.13, 0.17, 0.14, bahan('#9a8d7a', { jenis: 'lempung', wear: 0.4 }), plinthKepala, 0, 1.44, 0);
    S(0.035, 0.06, 0.05, bahan('#9a8d7a', { jenis: 'lempung', wear: 0.4 }), plinthKepala, 0, 1.42, 0.13);
    const bangku = grup(root, 1.5, 0, 2.15, 'bangku-galeri');
    K(1.25, 0.09, 0.42, matBantal, bangku, 0, 0.46, 0, 0.03);
    K(1.32, 0.05, 0.46, matKayuGelap, bangku, 0, 0.4, 0, 0.012);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) K(0.07, 0.38, 0.07, matKayuGelap, bangku, sx * 0.55, 0.19, sz * 0.15, 0.012);

    // Lampu dinding galeri di kanan (sumber tepi hangat; lampunya di daftar lampu).
    const sconce = grup(root, 3.14, 2.44, 0.15, 'lampu-dinding');
    K(0.05, 0.34, 0.12, matKuningan, sconce, 0, 0, 0, 0.012);
    TB([[0, -0.05, 0], [-0.14, 0.02, 0], [-0.24, 0.1, 0]], 0.016, matKuningan, sconce);
    silinder(0.055, 0.13, 0.14, bahan('#7a5c2e', { jenis: 'polos', metal: 0.7, rough: 0.45, side: THREE.DoubleSide }), sconce, -0.24, 0.12, 0);

    // ---------- pintu keluar + tanda EXIT + bel ----------
    const pintu = grup(root, PINTU[0], 0, PINTU[2], 'pintu-keluar');
    K(1.08, 2.24, 0.1, matKayuGelap, pintu, 0, 1.12, -0.05, 0.015);            // kusen
    K(0.92, 2.1, 0.07, bahan('#43534b', { wear: 0.35 }), pintu, 0, 1.05, 0, 0.012); // daun pintu
    for (const py of [1.58, 0.58]) {
      K(0.62, 0.78, 0.025, matPanel, pintu, 0, py, 0.045, 0.008);
      const sebelum = pintu.children.length;
      panelDinding(pintu, 0, py, 0.7, 0.86, matLis);
      for (let i = sebelum; i < pintu.children.length; i++) pintu.children[i].position.z = 0.055;
    }
    K(0.84, 0.16, 0.02, matKuningan, pintu, 0, 0.12, 0.045, 0.005);          // pelat tendang
    const celahCahaya = K(0.88, 0.018, 0.012, bahan('#ffca7a', { jenis: 'polos', emissive: '#ffb85e', glow: 1.5 }), pintu, 0, 0.012, 0.04, 0.002);
    celahCahaya.castShadow = false;
    S(0.035, 0.035, 0.035, matKuningan, pintu, 0.36, 1.02, 0.07);             // gagang
    TB([[0.36, 1.02, 0.05], [0.36, 1.02, 0.1], [0.24, 1.02, 0.11]], 0.013, matKuningan, pintu);
    K(0.05, 0.14, 0.02, matKuningan, pintu, 0.36, 0.88, 0.045, 0.006);        // lubang kunci
    S(0.012, 0.012, 0.012, matGelap, pintu, 0.36, 0.9, 0.06);
    for (const hy of [0.35, 1.05, 1.75]) K(0.04, 0.14, 0.03, matBesi, pintu, -0.48, hy, 0.03, 0.006); // engsel
    const tandaExit = grup(root, PINTU[0], 2.3, -3.02, 'tanda-exit');
    K(0.52, 0.18, 0.05, bahan('#274435', { jenis: 'polos', emissive: '#1d4d33', glow: 0.7 }), tandaExit, 0, 0, 0, 0.01);
    mesh(tulisan('EXIT', { tinggi: 0.1 }), bahan('#cfe8d4', { jenis: 'polos', emissive: '#9fd8ae', glow: 1.1 }), tandaExit, [0, 0, 0.035]);

    // Bel museum: braket tetap, badan berayun dari poros BEL menurut data.bel.
    const braketBel = grup(root, BEL[0], BEL[1], -3.08, 'braket-bel');
    K(0.16, 0.42, 0.05, matBesi, braketBel, 0, 0.02, 0, 0.01);
    TB([[0, 0.14, 0.02], [0, 0.16, 0.2], [0, 0.05, 0.22]], 0.02, matBesi, braketBel);
    TB([[0, -0.16, 0.02], [0, 0.02, 0.16]], 0.013, matBesi, braketBel);
    const belGrup = grup(root, BEL[0], BEL[1], BEL[2], 'bel-museum');
    K(0.34, 0.055, 0.07, matKayuGelap, belGrup, 0, 0.03, 0, 0.012);           // kuk kayu
    cincin(0.035, 0.011, matBesi, belGrup, 0, -0.02, 0);
    S(0.145, 0.13, 0.145, matKuningan, belGrup, 0, -0.13, 0);
    silinder(0.125, 0.185, 0.15, matKuningan, belGrup, 0, -0.22, 0);
    cincin(0.185, 0.02, matKuningan, belGrup, 0, -0.295, 0, [Math.PI / 2, 0, 0]);
    const bandul = grup(belGrup, 0, -0.24, 0, 'bandul-bel');
    TB([[0, 0, 0], [0, -0.1, 0]], 0.009, matBesi, bandul);
    S(0.032, 0.032, 0.032, matBesi, bandul, 0, -0.12, 0);

    // ---------- patung raja kayu di atas pedestal ----------
    const patung = grup(root, 0, 0, -0.35, 'patung-raja');
    K(1.18, 0.14, 1.18, matBatu, patung, 0, 0.07, 0, 0.02);
    K(0.9, 0.34, 0.9, matKayuGelap, patung, 0, 0.31, 0, 0.02);
    K(1.04, 0.1, 1.04, matBatu, patung, 0, 0.53, 0, 0.015);
    K(0.44, 0.15, 0.025, matKuningan, patung, 0, 0.34, 0.465, 0.006);         // plakat
    // Jubah bawah menjuntai, torso, sabuk, selempang, medali.
    const rok = TB([[0, 0.6, 0], [0, 1.0, 0], [0, 1.52, 0]], [0.37, 0.28, 0.245], matJubah, patung);
    rok.scale.set(1, 1, 0.84);
    cincin(0.365, 0.026, matEmasKusam, patung, 0, 0.67, 0, [Math.PI / 2, 0, 0], [1, 0.84, 1]);
    S(0.34, 0.42, 0.26, matJubah, patung, 0, 1.74, 0);
    S(0.37, 0.78, 0.11, matJubahGelap, patung, 0, 1.42, -0.27);               // jubah belakang
    cincin(0.275, 0.038, matKayuGelap, patung, 0, 1.5, 0, [Math.PI / 2, 0, 0], [1, 0.85, 1]);
    K(0.1, 0.09, 0.03, matKuningan, patung, 0, 1.5, 0.24, 0.008);
    K(0.17, 0.66, 0.035, bahan('#7d6a3d', { wear: 0.45 }), patung, 0.03, 1.78, 0.245, 0.01, [0, 0, 0.62]);
    silinder(0.072, 0.072, 0.028, matKuningan, patung, 0, 1.88, 0.255, [Math.PI / 2, 0, 0]);
    S(0.03, 0.03, 0.02, bahan('#8e2f35', { jenis: 'polos', rough: 0.25, env: 1.2 }), patung, 0, 1.88, 0.275);
    cincin(0.165, 0.04, matJubahGelap, patung, 0, 2.05, 0, [Math.PI / 2, 0, 0], [1, 0.9, 1]); // kerah
    for (const sx of [-1, 1]) { // sepatu bot mengintip dari bawah jubah
      K(0.15, 0.11, 0.3, matKayuGelap, patung, sx * 0.17, 0.635, 0.22, 0.03);
      S(0.075, 0.055, 0.09, matKayuGelap, patung, sx * 0.17, 0.615, 0.38);
    }
    // Kepala pahat: rambut, wajah, alis, mata, hidung, kumis, janggut, mahkota.
    S(0.235, 0.25, 0.235, matRambutPatung, patung, 0, 2.27, -0.045);
    S(0.21, 0.25, 0.215, matKulitPatung, patung, 0, 2.26, 0.01);
    for (const sx of [-1, 1]) {
      S(0.045, 0.07, 0.04, matKulitPatung, patung, sx * 0.21, 2.26, 0);      // telinga
      S(0.075, 0.045, 0.05, matKulitPatung, patung, sx * 0.11, 2.19, 0.16);  // pipi
      K(0.11, 0.028, 0.035, matRambutPatung, patung, sx * 0.082, 2.375, 0.2, 0.01, [0, sx * 0.25, -sx * 0.28]); // alis
      S(0.024, 0.028, 0.016, matGelap, patung, sx * 0.078, 2.325, 0.205);   // mata
      TB([[sx * 0.01, 2.175, 0.215], [sx * 0.09, 2.155, 0.2], [sx * 0.15, 2.11, 0.15]], [0.026, 0.03, 0.016], matRambutPatung, patung); // kumis
    }
    TB([[0, 2.35, 0.2], [0, 2.27, 0.245], [0, 2.22, 0.22]], [0.03, 0.034, 0.026], matKulitPatung, patung); // hidung
    S(0.155, 0.21, 0.11, matRambutPatung, patung, 0, 2.03, 0.13);             // janggut
    TB([[0, 2.12, 0.19], [0, 1.95, 0.17], [0, 1.86, 0.13]], [0.09, 0.065, 0.02], matRambutPatung, patung);
    const mahkota = grup(patung, 0, 2.44, 0, 'mahkota');
    silinder(0.2, 0.228, 0.12, matEmasKusam, mahkota, 0, 0, 0, null, 28);
    cincin(0.222, 0.018, matKuningan, mahkota, 0, -0.055, 0, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, px = Math.sin(a) * 0.195, pz = Math.cos(a) * 0.195;
      taruh(new THREE.ConeGeometry(0.038, 0.1, 10), matEmasKusam, mahkota, [px, 0.085, pz]);
      S(0.018, 0.018, 0.018, i % 2 ? matKuningan : bahan('#8e2f35', { jenis: 'polos', rough: 0.3 }), mahkota, px, 0.14, pz);
    }
    S(0.035, 0.045, 0.02, bahan('#8e2f35', { jenis: 'polos', rough: 0.25, env: 1.2 }), mahkota, 0, 0, 0.225);
    // Lengan kiri diam memegang tongkat kerajaan; sendi bola terlihat.
    S(0.13, 0.1, 0.13, matJubah, patung, -0.37, 2.05, 0);
    S(0.1, 0.1, 0.1, matSendi, patung, -0.42, 2.02, 0);
    TB([[-0.42, 2.02, 0], [-0.56, 1.66, 0.04]], [0.105, 0.08], matJubah, patung);
    S(0.072, 0.072, 0.072, matSendi, patung, -0.56, 1.64, 0.04);
    TB([[-0.56, 1.64, 0.04], [-0.5, 1.3, 0.16]], [0.058, 0.047], matKulitPatung, patung);
    S(0.058, 0.058, 0.058, matSendi, patung, -0.5, 1.28, 0.17);
    S(0.062, 0.075, 0.062, matKulitPatung, patung, -0.5, 1.24, 0.19);
    TB([[-0.5, 1.0, 0.19], [-0.5, 1.56, 0.19]], 0.017, matKuningan, patung); // tongkat
    S(0.055, 0.055, 0.055, matEmasKusam, patung, -0.5, 1.62, 0.19);
    taruh(new THREE.ConeGeometry(0.03, 0.08, 10), matEmasKusam, patung, [-0.5, 1.71, 0.19]);
    // Lengan penunjuk (sisi kanan layar): poros tepat di BAHU_PATUNG, geometri memanjang +X.
    S(0.13, 0.1, 0.13, matJubah, patung, 0.37, 2.05, 0);
    cincin(0.115, 0.028, matSendi, patung, 0.42, 2.02, 0, [0, Math.PI / 2, 0]); // soket bahu
    const lenganGrup = grup(patung, 0.42, 2.02, 0, 'lengan-penunjuk');
    S(0.102, 0.102, 0.102, matSendi, lenganGrup, 0, 0, 0);                    // bola bahu
    TB([[-0.04, 0, 0], [0.4, 0, 0]], [0.118, 0.082], matJubah, lenganGrup);   // lengan atas berselongsong jubah
    cincin(0.088, 0.024, matEmasKusam, lenganGrup, 0.41, 0, 0, [0, Math.PI / 2, 0]); // manset
    S(0.07, 0.07, 0.07, matSendi, lenganGrup, 0.46, 0, 0);                     // bola siku
    TB([[0.46, 0, 0], [0.9, 0, 0]], [0.058, 0.046], matKulitPatung, lenganGrup); // lengan bawah kayu telanjang
    S(0.054, 0.054, 0.054, matSendi, lenganGrup, 0.92, 0, 0);                  // bola pergelangan
    K(0.15, 0.088, 0.04, matKulitPatung, lenganGrup, 1.0, 0, 0, 0.018);        // telapak
    TB([[1.06, 0.018, 0], [1.24, 0.018, 0]], [0.017, 0.013], matKulitPatung, lenganGrup); // telunjuk menunjuk
    for (const [fx, fy] of [[1.055, -0.028], [1.04, -0.052], [1.015, -0.07]]) S(0.026, 0.024, 0.026, matKulitPatung, lenganGrup, fx, fy, 0);
    TB([[0.97, -0.03, 0.02], [1.04, -0.055, 0.045]], [0.016, 0.013], matKulitPatung, lenganGrup); // ibu jari

    // ---------- lemari kaca kosong ----------
    const lemariKaca = grup(root, LEMARI_KACA[0], 0, LEMARI_KACA[2], 'lemari-kaca');
    K(1.06, 0.72, 0.64, matKayuGelap, lemariKaca, 0, 0.4, 0, 0.02);
    K(1.14, 0.07, 0.7, matKayuSedang, lemariKaca, 0, 0.795, 0, 0.012);
    K(1.12, 0.09, 0.68, matKayuGelap, lemariKaca, 0, 0.045, 0, 0.012);
    for (const px of [-0.34, 0.34]) {
      const sebelum = lemariKaca.children.length;
      panelDinding(lemariKaca, px, 0.42, 0.5, 0.52, matKayuSedang);
      for (let i = sebelum; i < lemariKaca.children.length; i++) lemariKaca.children[i].position.z = 0.33;
    }
    K(0.34, 0.09, 0.02, matKuningan, lemariKaca, 0, 0.68, 0.335, 0.005);      // plakat label
    // Ruang kaca: alas beludru, dinding belakang, tiang sudut, tutup.
    K(0.96, 0.05, 0.56, matBeludru, lemariKaca, 0, 0.855, 0, 0.008);
    K(0.96, 0.78, 0.04, matBeludru, lemariKaca, 0, 1.23, -0.27, 0.008);
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      K(0.045, 0.82, 0.045, matKuningan, lemariKaca, sx * 0.485, 1.23, sz * 0.285, 0.008);
    K(1.04, 0.07, 0.64, matKayuGelap, lemariKaca, 0, 1.665, 0, 0.012);
    K(0.9, 0.025, 0.03, bahan('#ffe2b0', { jenis: 'polos', emissive: '#ffd28a', glow: 0.9 }), lemariKaca, 0, 1.615, 0.24, 0.004).castShadow = false; // strip lampu lemari
    const kacaSamping = (sx) => {
      const m = K(0.012, 0.76, 0.54, matKaca, lemariKaca, sx * 0.49, 1.23, 0, 0.002);
      m.castShadow = false; m.receiveShadow = false;
    };
    kacaSamping(-1); kacaSamping(1);
    const kacaAtas = K(0.96, 0.012, 0.56, matKaca, lemariKaca, 0, 1.62, 0, 0.002);
    kacaAtas.castShadow = false; kacaAtas.receiveShadow = false;
    // Alas kunci yang kosong: bantal, dua pasak kuningan, bekas lingkaran.
    K(0.34, 0.07, 0.26, matBantal, lemariKaca, 0, 1.045, 0, 0.03);
    cincin(0.075, 0.008, matGelap, lemariKaca, -0.05, 1.083, 0, [Math.PI / 2, 0, 0]);
    for (const px of [-0.11, 0.12]) {
      silinder(0.011, 0.014, 0.07, matKuningan, lemariKaca, px, 1.1, 0.02);
      S(0.017, 0.017, 0.017, matKuningan, lemariKaca, px, 1.14, 0.02);
    }
    // Pintu kaca berporos di tepi kiri, membuka menurut data.pintuKaca.
    const pintuKacaGrup = grup(lemariKaca, -0.47, 1.23, 0.29, 'pintu-lemari-kaca');
    const daunKaca = K(0.9, 0.74, 0.012, matKaca, pintuKacaGrup, 0.45, 0, 0, 0.002);
    daunKaca.castShadow = false; daunKaca.receiveShadow = false;
    K(0.94, 0.045, 0.035, matKuningan, pintuKacaGrup, 0.45, 0.385, 0, 0.008);
    K(0.94, 0.045, 0.035, matKuningan, pintuKacaGrup, 0.45, -0.385, 0, 0.008);
    K(0.045, 0.8, 0.035, matKuningan, pintuKacaGrup, 0.905, 0, 0, 0.008);
    K(0.045, 0.8, 0.035, matKuningan, pintuKacaGrup, 0, 0, 0, 0.008);
    S(0.028, 0.028, 0.028, matKuningan, pintuKacaGrup, 0.84, 0, 0.045);       // gagang GAGANG_KACA
    silinder(0.011, 0.011, 0.05, matKuningan, pintuKacaGrup, 0.84, 0, 0.02, [Math.PI / 2, 0, 0]);

    // ---------- lemari tinggi persembunyian Mara ----------
    const lemari = grup(root, LEMARI_TINGGI[0], 0, LEMARI_TINGGI[2], 'lemari-tinggi');
    K(1.34, 0.12, 0.8, matKayuGelap, lemari, 0, 2.36, 0, 0.02);               // cornice
    K(1.3, 0.16, 0.76, matKayuGelap, lemari, 0, 0.08, 0, 0.015);              // plinth (lantai dalam y=0,16)
    for (const sx of [-1, 1]) K(0.07, 2.18, 0.72, matKayuSedang, lemari, sx * 0.6, 1.22, 0, 0.012);
    K(1.24, 0.07, 0.72, matKayuSedang, lemari, 0, 2.28, 0, 0.012);
    K(1.16, 2.14, 0.05, matKayuDalam, lemari, 0, 1.22, -0.335, 0.008);        // punggung dalam
    K(1.14, 0.04, 0.6, matKayuDalam, lemari, 0, 1.99, -0.02, 0.008);          // rak atas
    K(0.4, 0.16, 0.42, bahan('#5d5148', { jenis: 'kain', tenun: 'polos' }), lemari, -0.32, 2.09, -0.02, 0.02);
    K(0.34, 0.12, 0.38, bahan('#4c554e', { jenis: 'kain', tenun: 'polos' }), lemari, 0.3, 2.07, -0.02, 0.02);
    silinder(0.014, 0.014, 1.08, matKuningan, lemari, 0, 1.9, -0.05, [0, 0, Math.PI / 2]); // rel gantungan
    for (const [gx, gw, warna] of [[0.34, 0.3, '#4a3d4e'], [0.52, 0.24, '#3f4a44']]) { // pakaian di sisi kanan saja
      TB([[gx, 1.9, -0.05], [gx - gw / 2, 1.78, -0.05], [gx + gw / 2, 1.78, -0.05]], 0.008, matBesi, lemari);
      K(gw, 0.78, 0.09, bahan(warna, { jenis: 'kain', tenun: 'kepar', benang: 0.004 }), lemari, gx, 1.38, -0.05, 0.03);
    }
    // Dua pintu berpanel; pintu kiri (relevan, ada celah benang di tengah) membuka menurut data.pintuLemari.
    const buatPintuLemari = (porosX, arah) => {
      const g = grup(lemari, porosX, 1.22, 0.375, arah < 0 ? 'pintu-lemari-kiri' : 'pintu-lemari-kanan');
      const cx = arah * 0.29;
      K(0.57, 2.12, 0.05, matKayuSedang, g, cx, 0, 0, 0.012);
      for (const py of [0.52, -0.52]) {
        K(0.4, 0.82, 0.025, matKayuGelap, g, cx, py, 0.032, 0.008);
        const sebelum = g.children.length;
        panelDinding(g, cx, py, 0.46, 0.9, matKayuGelap);
        for (let i = sebelum; i < g.children.length; i++) g.children[i].position.z = 0.045;
      }
      S(0.032, 0.032, 0.032, matKuningan, g, arah * 0.5, -0.07, 0.055);       // gagang
      K(0.045, 0.13, 0.02, matKuningan, g, arah * 0.5, -0.22, 0.035, 0.006);
      for (const hy of [-0.85, 0, 0.85]) K(0.035, 0.13, 0.03, matBesi, g, 0, hy, 0.01, 0.006);
      return g;
    };
    const pintuLemariGrup = buatPintuLemari(-0.595, 1);                        // gagang di GAGANG_LEMARI
    buatPintuLemari(0.595, -1);

    // ---------- tirai galeri kiri depan ----------
    const relTirai = grup(root, TIRAI[0], 2.84, TIRAI[2], 'rel-tirai');
    silinder(0.018, 0.018, 1.5, matKuningan, relTirai, 0, 0, 0, [0, 0, Math.PI / 2]);
    for (const sx of [-1, 1]) S(0.035, 0.035, 0.035, matKuningan, relTirai, sx * 0.77, 0, 0);
    TB([[-0.72, 0, 0], [-0.72, 0.1, -0.3], [-0.66, 0.12, -0.55]], 0.012, matBesi, relTirai);
    const tiangTirai = grup(root, -1.82, 0, TIRAI[2], 'tiang-tirai');
    silinder(0.026, 0.032, 2.84, matKayuGelap, tiangTirai, 0, 1.42, 0);
    silinder(0.16, 0.2, 0.05, matKayuGelap, tiangTirai, 0, 0.025, 0);
    S(0.045, 0.045, 0.045, matKuningan, tiangTirai, 0, 2.9, 0);
    const tiraiGrup = grup(root, TIRAI[0], TIRAI[1], TIRAI[2], 'tirai-galeri');
    const lembarTirai = kain({
      warna: '#5c313b', tenun: 'kepar', benang: 0.005, induk: tiraiGrup, kolom: 36, baris: 22, tebal: 0.005, ayun: 1, kaku: 1.6,
      titik: (u, v) => V(-0.62 + u * 1.24, 1.3 - v * 2.6,
        Math.sin(u * Math.PI * 7) * 0.06 * (0.3 + 0.7 * v) + Math.sin(u * Math.PI * 2 + 0.6) * 0.03 * v),
    });
    lembarTirai.name = 'kain-tirai';
    for (let i = 0; i <= 10; i++) cincin(0.032, 0.007, matKuningan, tiraiGrup, -0.6 + i * 0.12, 1.39, 0, [0, Math.PI / 2, 0]);

    // ---------- jejak kaki basah: lemari kaca -> lemari tinggi ----------
    const jejakGrup = grup(root, 0, 0, 0, 'jejak-basah');
    const jalur = [[2.2, 0.08], [1.98, -0.34], [1.74, -0.74], [1.64, -1.14], [1.7, -1.5], [1.94, -1.8], [2.2, -1.9]];
    jalur.forEach(([px, pz], i) => {
      const [nx, nz] = jalur[Math.min(i + 1, jalur.length - 1)];
      const [ox, oz] = jalur[Math.max(i - 1, 0)];
      const yaw = Math.atan2(nx - ox, nz - oz), samping = (i % 2 ? 1 : -1) * 0.095;
      const cx = px + Math.cos(yaw) * samping, cz = pz - Math.sin(yaw) * samping;
      const g = grup(jejakGrup, cx, 0.012, cz, null, yaw);
      S(0.047, 0.007, 0.118, matBasah, g, 0, 0, 0.03).castShadow = false;      // telapak
      S(0.042, 0.007, 0.052, matBasah, g, 0, 0, -0.105).castShadow = false;   // tumit
      S(0.05, 0.005, 0.16, matBasahTipis, g, 0.01, -0.004, -0.01).castShadow = false; // kilap air
      for (const [dx, dz] of [[0.09, 0.14], [-0.08, 0.05], [0.07, -0.16]])
        S(0.014, 0.004, 0.02, matBasah, g, dx, -0.002, dz).castShadow = false; // tetesan
    });

    // ---------- kunci perak (dibawa adegan ke tangan Mara lalu Eli) ----------
    const kunci = grup(root, 2.2, 1.04, -2.26, 'kunci-perak');
    kunci.rotation.set(0.12, -0.2, 0.18);
    cincin(0.078, 0.017, matPerak, kunci, 0, 0.13, 0);
    silinder(0.026, 0.026, 0.045, matPerak, kunci, 0, 0.035, 0);
    TB([[0, 0.03, 0], [0, -0.2, 0]], [0.019, 0.016], matPerak, kunci);
    cincin(0.03, 0.011, matPerak, kunci, 0, -0.06, 0, [Math.PI / 2, 0, 0]);
    K(0.085, 0.045, 0.026, matPerak, kunci, 0.045, -0.175, 0, 0.006);         // gigi besar
    K(0.06, 0.04, 0.026, matPerak, kunci, 0.032, -0.115, 0, 0.006);           // gigi kecil
    S(0.02, 0.02, 0.02, matPerak, kunci, 0, -0.21, 0);

    // ---------- benang hitam: pergelangan patung -> celah lemari tinggi ----------
    const benangGrup = grup(root, 0, 0, 0, 'benang-hitam');
    const matBenang = bahan('#17151a', { jenis: 'polos', rough: 0.42, metal: 0.15, env: 1.3 });
    const N_SEG = 24, segmen = [];
    const geoSegmen = new THREE.CylinderGeometry(0.0038, 0.0038, 1, 6);
    for (let i = 0; i < N_SEG; i++) {
      const m = new THREE.Mesh(geoSegmen, matBenang);
      m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false;
      benangGrup.add(m); segmen.push(m);
    }
    const simpul = S(0.02, 0.017, 0.02, matBenang, benangGrup, 0, 0, 0);
    simpul.castShadow = false;
    const lilitan = cincin(0.052, 0.006, matBenang, benangGrup, 0, 0, 0);
    lilitan.castShadow = false;
    const CELAH = V(2.35, 1.55, -1.96), JANGKAR = V(2.18, 1.55, -2.18);
    const _a = V(), _b = V(), _c = V(), _d = V(), _atas = V(0, 1, 0);
    const titikBenang = (u, awal, kendur, goyang, t, keluar) => {
      if (u > 0.86) { keluar.lerpVectors(CELAH, JANGKAR, (u - 0.86) / 0.14); return keluar; }
      const s = u / 0.86;
      _c.lerpVectors(awal, CELAH, 0.5);
      _c.y -= kendur; _c.z += kendur * 0.35;
      _c.x += Math.sin(t * 7.3 + s * 5.0) * goyang * Math.sin(s * Math.PI);
      _c.y += Math.sin(t * 9.1 + s * 4.0) * goyang * 0.6 * Math.sin(s * Math.PI);
      const w0 = (1 - s) * (1 - s), w1 = 2 * (1 - s) * s, w2 = s * s;
      keluar.set(
        w0 * awal.x + w1 * _c.x + w2 * CELAH.x,
        w0 * awal.y + w1 * _c.y + w2 * CELAH.y,
        w0 * awal.z + w1 * _c.z + w2 * CELAH.z);
      return keluar;
    };

    // ---------- senter Eli (benda menghadap +Z, dipegang tangan kiri) ----------
    const senterBenda = new THREE.Group(); senterBenda.name = 'benda-senter';
    const matLensa = bahan('#ffedb8', { jenis: 'polos', rough: 0.2, emissive: '#ffd98f', glow: 2.4 });
    silinder(0.027, 0.03, 0.16, matBesi, senterBenda, 0, 0, -0.02, [Math.PI / 2, 0, 0]);
    silinder(0.043, 0.03, 0.055, matBesi, senterBenda, 0, 0, 0.085, [Math.PI / 2, 0, 0]);
    cincin(0.044, 0.008, matKuningan, senterBenda, 0, 0, 0.112);
    taruh(new THREE.CircleGeometry(0.036, 24), matLensa, senterBenda, [0, 0, 0.114]);
    for (const gz of [-0.07, -0.035, 0]) cincin(0.031, 0.005, matGelap, senterBenda, 0, 0, gz);
    silinder(0.02, 0.026, 0.03, matGelap, senterBenda, 0, 0, -0.11, [Math.PI / 2, 0, 0]);

    // ---------- gerak dunia ----------
    function set(t, data = {}) {
      const lengan = Number.isFinite(data.lengan) ? data.lengan : ARAH.pintu;
      const pintuKaca = jepit01(data.pintuKaca);
      const pintuLemari = jepit01(data.pintuLemari);
      const bel = Math.max(-1, Math.min(1, Number.isFinite(data.bel) ? data.bel : 0));
      const benang = jepit01(data.benang);
      const tirai = jepit01(data.tirai);

      lenganGrup.rotation.y = lengan;
      pintuKacaGrup.rotation.y = -pintuKaca * 1.85;
      pintuLemariGrup.rotation.y = -pintuLemari * 1.92;
      belGrup.rotation.z = bel * 0.42;
      belGrup.rotation.x = bel * 0.1;
      bandul.rotation.z = -bel * 0.3;

      tiraiGrup.position.x = TIRAI[0] + tirai * 0.24;
      tiraiGrup.rotation.y = -0.07 * tirai + Math.sin(t * 0.5) * 0.004;
      lembarTirai.atur({ ayun: [0.014 * Math.sin(t * 0.62) + 0.055 * tirai, 0, 0.011 * Math.cos(t * 0.47)], t });

      // Benang: kendur saat longgar, lurus dan bergetar halus saat ditarik.
      const pergelangan = pergelanganPatung(lengan);
      _a.set(pergelangan[0], pergelangan[1], pergelangan[2]);
      const kendur = (1 - benang) * 0.17, goyang = benang * 0.012;
      simpul.position.copy(_a);
      lilitan.position.copy(_a);
      lilitan.rotation.set(0, Math.PI / 2 + lengan, 0);
      let sebelum = titikBenang(0, _a, kendur, goyang, t, V());
      for (let i = 0; i < N_SEG; i++) {
        const berikut = titikBenang((i + 1) / N_SEG, _a, kendur, goyang, t, V());
        const m = segmen[i];
        _b.addVectors(sebelum, berikut).multiplyScalar(0.5);
        _d.subVectors(berikut, sebelum);
        m.position.copy(_b);
        m.scale.set(1, Math.max(_d.length(), 1e-4), 1);
        m.quaternion.setFromUnitVectors(_atas, _d.normalize());
        sebelum = berikut;
      }
    }
    set(0, {});

    return {
      root, set,
      langit: { atas: '#1c2534', bawah: '#2a3038', tampak: false },
      cahaya: {
        // Kunci bulan dari jendela kiri-atas, menyamping supaya wajah terbentuk.
        kunci: { pos: [-4.6, 4.4, 0.9], sasar: [0.35, 1.15, -0.7], warna: '#b7cbe8', kuat: 3.4, sudut: 0.65, lembut: 0.06 },
        kubahAtas: '#5d6f88', kubahBawah: '#3d342a', kubah: 0.85, kubahSisi: 0.45,
        tepi: { warna: '#ffd9a8', kuat: 1.5, arah: [3.2, 2.6, -0.2] },
        pantulLantai: { warna: '#5a4a38', kuat: 0.35 },
      },
      lampu: {
        bulan: {
          jenis: 'jendela', di: [-3.1, 2.02, -1.25], hadap: [1, 0, 0], arah: [1, -0.55, 0.2],
          lebar: 0.82, tinggi: 2.25, kisi: [2, 4], palang: 0.04,
          warna: '#a9c2e4', kuat: 1.35, jangkau: 7, berkas: 0.03, pantul: 0.12, bayangan: false,
        },
        galeri: {
          jenis: 'bola', di: [2.9, 2.44, 0.15], warna: '#ffc98a', kuat: 2.6, jangkau: 5.5,
          bolam: 0.045, bayangan: 1, berkas: 0.004, pantul: 0.2, lembut: 0.05,
        },
        senter: {
          jenis: 'sorot', pegang: 'eli.kiri', ke: WAJAH_PATUNG, warna: '#ffe6bd', kuat: 11, jangkau: 8,
          sudut: 0.3, berkas: 0.035, bayangan: 2, benda: senterBenda, berpendar: matLensa,
          dekat: 0.16, pantul: 0.08, lembut: 0.015,
        },
      },
      debu: { jumlah: 700, besar: 0.0028, kuat: 1.1, kotak: [5.6, 3.0, 5.6], pusat: [0, 1.6, -0.2] },
      udara: { warna: '#2c3542', kuat: 0.22, mulai: 1.2, lebar: 5, depan: 0.35 },
      kabut: { jauh: 0.008, rendah: 0, tinggiRendah: 1, warna: '#232b36', warnaJauh: '#1b222d' },
      warna: { exposure: 1.05, bloom: 0.35, sat: 0.92, vignette: 0.32, shadow: [0.92, 0.97, 1.08], light: [1.03, 1.0, 0.94] },
    };
  },
};
