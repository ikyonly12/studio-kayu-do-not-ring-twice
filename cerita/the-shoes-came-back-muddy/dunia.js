// Dunia "The Shoes Came Back Muddy": satu bengkel sol sepatu, dibangun dari naskah.
// Denah (meter, y ke atas, kamera tinggal di sisi +Z):
//   dinding belakang z=-2.0, dinding samping x=+-2.2, lantai y=0, sisi kamera terbuka.
//   meja sol tengah-kiri (atas y=0.90), rak sepatu di dinding belakang kiri-tengah,
//   pintu kanan-belakang (x=1.55), kursi Lina kanan-depan (x=1.28, z=0.82),
//   jendela pagi di dinding kiri, lampu kerja hangat menyorot meja dari kiri-atas.
//
// Kontrak data untuk adegan (semua 0..1 kecuali posisi/putaran; semua fungsi murni t+data):
//   dunia: {
//     kotakBuka: 0..1,                 // tutup kotak sepatu: 0 tertutup, 1 terbuka ke belakang
//     kotakPos: [x,y,z], kotakPutar: yaw,          // pindahkan kotak (mis. diserahkan ke Noah)
//     sepatuPos: [x,y,z], sepatuPutar: [rx,ry,rz], // pasangan sepatu cokelat (bawaan: di dalam kotak)
//     sepatuKanan: { pos:[x,y,z], putar:[rx,ry,rz] }, // satu sepatu relatif ke sepatuPos (diangkat/dibalik Bram)
//     sepatuKiri:  { pos:[x,y,z], putar:[rx,ry,rz] },
//     lumpur: 0..1,                    // lumpur segar di kedua ujung sepatu (0 bersih)
//     solMerah: 0..1,                  // cat merah menyapu sol sepatu kanan dari tumit ke ujung
//     sikatPos/sikatPutar, kuasPos/kuasPutar,      // alat di tangan Bram; bawaan tergeletak di meja
//     tutupCat: 0..1,                  // tutup kaleng cat merah terbuka
//     pintuBuka: 0..1,                 // pintu bengkel membuka ke dalam
//     jejakLumpur: 0..1,               // jejak lumpur cokelat pintu -> depan meja (kemajuan kemunculan)
//     jejakMerah: 0..1,                // jejak merah pintu -> melintasi lantai -> berhenti di bawah kursi Lina
//     jejakPulang: 0..1,               // jejak merah kursi Lina -> pintu (pulang)
//   }
// Cahaya dikendalikan lewat cahaya.lampu: { lampuKerja: 0..1, pagi: 0..1 }.

export const MEJA = { tengah: [-0.82, 0.9, -0.52], atas: 0.9, lebar: 1.56, dalam: 0.78 };
export const KOTAK_AWAL = [-1.08, 0.93, -0.55];
export const SEPATU_DI_KOTAK = [-1.08, 0.945, -0.55];
export const SEPATU_DI_MEJA = [-0.4, 0.93, -0.52];
export const SEPATU_DI_RAK = [-0.32, 1.38, -1.84];
export const SIKAT_AWAL = [-0.16, 0.945, -0.8];
export const KUAS_AWAL = [-1.12, 0.94, -0.86];
export const CAT_MERAH = [-0.98, 0.965, -0.82];
export const LAMPU_KERJA = [-1.08, 1.6, -0.68];
export const JENDELA = [-2.14, 1.7, -0.35];
export const PINTU = { tengah: [1.55, 1.0, -1.96], engsel: [1.125, 0, -1.96], lebar: 0.85, tinggi: 2.0 };
export const KURSI_LINA = { dudukDi: [0.95, 0.84], tengah: [1.28, 0.45, 0.82], tinggi: 0.45, hadap: -0.92 };
export const RAK = { tengah: [-1.05, 1.1, -1.86], sepatuPulang: SEPATU_DI_RAK };
export const JEJAK_TERAKHIR = [1.24, 0.012, 0.8]; // tepat di bawah kursi Lina
export const JEJAK_DI_PINTU = [1.52, 0.012, -1.66];
export const DENAH = {
  bramBelakangMeja: [-0.82, -1.3], noahDepanMeja: [-0.18, 0.3],
  linaKursi: KURSI_LINA.dudukDi, linaMasuk: [1.5, -1.45],
};
// Titik sentuh/lihat yang mengikuti keadaan benda (untuk tangan, mata, kamera).
export const titikTutupKotak = (buka = 0, pos = KOTAK_AWAL, putar = 0) => {
  const a = -1.85 * buka, // engsel di tepi belakang atas kotak, tepi depan berjarak 0.4 m
    y = pos[1] + 0.165 - Math.sin(a) * 0.4, z = -0.2 + Math.cos(a) * 0.4;
  return [pos[0] + Math.sin(putar) * z, y, pos[2] + Math.cos(putar) * z];
};
export const titikGagangPintu = (buka = 0) => {
  const a = -1.45 * buka, dx = 0.76;
  return [PINTU.engsel[0] + Math.cos(a) * dx, 1.02, PINTU.engsel[2] - Math.sin(a) * dx];
};
export const titikUjungSepatu = (pos = SEPATU_DI_MEJA) => [pos[0] + 0.07, pos[1] + 0.06, pos[2] + 0.16];
export const titikSolMerah = (pos = SEPATU_DI_MEJA) => [pos[0] + 0.07, pos[1] + 0.005, pos[2]];

const jepit01 = (v) => Math.min(1, Math.max(0, v ?? 0));

export default {
  'bengkel-sepatu': (A) => {
    const { THREE, mesh, bahan, kotak, tabung, bola, jepit } = A;
    const root = new THREE.Group();
    const G = (induk, p, ry = 0) => { const g = new THREE.Group(); if (p) g.position.set(...p); g.rotation.y = ry; induk.add(g); return g; };
    const K = (induk, w, h, d, mat, p, r = 0.012) => mesh(kotak(w, h, d, r), mat, induk, p);
    const E = (induk, rx, ry, rz, mat, p) => mesh(bola(rx, ry, rz), mat, induk, p);

    // ---- bahan ----
    const lantaiMat = bahan('#8a6844', { axis: 'x', wear: 0.3, rinci: { petak: { ukuran: [0.22, 1.5], arah: 'x', celah: 0.006, beda: 0.22 }, sudut: { kotak: [[-2.2, 0, -2], [2.2, 2.9, 2.6]], lebar: 0.55, kuat: 0.55 }, noda: { besar: 0.5, kuat: 0.18, warna: '#5d422a' } } });
    const dindingMat = bahan('#c9b896', { axis: 'y', wear: 0.22, rinci: { noda: { besar: 0.7, kuat: 0.14, warna: '#a68f68', alir: true }, sudut: { kotak: [[-2.2, 0, -2], [2.2, 2.9, 2.6]], lebar: 0.5, kuat: 0.5 } } });
    const lisMat = bahan('#4f6f63', { axis: 'x', wear: 0.35 });
    const kayuTua = bahan('#6e4e30', { axis: 'x', wear: 0.4, serat: 0.8 });
    const kayuGelap = bahan('#54391f', { axis: 'y', wear: 0.45, serat: 0.8 });
    const kayuMuda = bahan('#a97c4e', { axis: 'x', wear: 0.25 });
    const logam = bahan('#3d4148', { jenis: 'polos', metal: 0.75, rough: 0.42 });
    const kuningan = bahan('#b08a3e', { jenis: 'polos', metal: 0.85, rough: 0.35 });
    const kulitCokelat = bahan('#6e4526', { jenis: 'polos', rough: 0.38, wear: 0.15 });
    const solMat = bahan('#4a2f1a', { jenis: 'polos', rough: 0.7 });
    const merahMat = bahan('#c1271d', { jenis: 'polos', rough: 0.32 });
    const lumpurMat = bahan('#46301c', { jenis: 'polos', rough: 0.28 });
    const lumpurKering = bahan('#6b5236', { jenis: 'polos', rough: 0.95 });
    const karton = bahan('#b98d5f', { jenis: 'polos', rough: 0.85 });
    const kainHijau = bahan('#77804f', { jenis: 'kain', tenun: 'kepar' });
    const kainKrem = bahan('#e3d5b8', { jenis: 'kain', tenun: 'polos' });

    // ---- ruang utuh: lantai, dinding belakang + kedua samping, balok langit-langit ----
    K(root, 4.6, 0.1, 4.9, lantaiMat, [0, -0.05, 0.3], 0.01);
    K(root, 4.6, 2.9, 0.12, dindingMat, [0, 1.45, -2.06], 0.01);
    for (const x of [-2.26, 2.26]) K(root, 0.12, 2.9, 4.9, dindingMat, [x, 1.45, 0.3], 0.01);
    // lis kayu bawah (wainscot) di tiga dinding
    K(root, 4.4, 0.92, 0.04, lisMat, [0, 0.46, -1.985]);
    K(root, 4.4, 0.05, 0.06, kayuTua, [0, 0.945, -1.98]);
    for (const x of [-2.185, 2.185]) { K(root, 0.04, 0.92, 4.6, lisMat, [x, 0.46, 0.3]); K(root, 0.06, 0.05, 4.6, kayuTua, [x, 0.945, 0.3]); }
    for (const z of [-1.5, -0.3, 0.9]) K(root, 4.5, 0.14, 0.16, kayuGelap, [0, 2.82, z], 0.02);
    // karpet usang di tengah lantai: jejak merah harus terbaca di atasnya
    const karpet = K(root, 2.1, 0.012, 1.5, bahan('#7d5a4a', { jenis: 'kain', tenun: 'kepar', wear: 0.4 }), [0.42, 0.006, 0.12], 0.005);
    karpet.rotation.y = 0.03;
    K(root, 1.9, 0.014, 1.3, bahan('#8f6a52', { jenis: 'kain', tenun: 'kepar' }), [0.42, 0.007, 0.12], 0.005).rotation.y = 0.03;

    // ---- jendela pagi di dinding kiri ----
    const jendela = G(root, [-2.16, 1.7, -0.35], Math.PI / 2);
    const kacaPagi = bahan('#ffe6bb', { jenis: 'polos', rough: 0.15 });
    K(jendela, 1.16, 1.34, 0.03, kacaPagi, [0, 0, -0.01], 0.005);
    for (const [w, h, x, y] of [[1.28, 0.07, 0, 0.7], [1.28, 0.07, 0, -0.7], [0.07, 1.46, -0.63, 0], [0.07, 1.46, 0.63, 0], [0.045, 1.34, 0, 0], [1.16, 0.045, 0, 0.22], [1.16, 0.045, 0, -0.24]])
      K(jendela, w, h, 0.06, lisMat, [x, y, 0.02]);
    K(jendela, 1.4, 0.05, 0.16, kayuMuda, [0, -0.76, 0.07]); // ambang
    // pot tanaman kecil di ambang: tanda pemilik yang merawat tempatnya
    mesh(tabung([[0.38, -0.74, 0.09], [0.38, -0.62, 0.09]], [0.055, 0.042]), bahan('#9c5638', { jenis: 'lempung' }), jendela);
    for (let i = 0; i < 7; i++) { const a = i * 0.9; const daun = E(jendela, 0.016, 0.07, 0.03, bahan('#5d7a45', { jenis: 'felt' }), [0.38 + Math.sin(a) * 0.045, -0.55, 0.09 + Math.cos(a) * 0.045]); daun.rotation.set(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6); }
    // tirai krem sebelah, bergoyang pelan dari t
    const tirai = G(jendela, [-0.52, 0.68, 0.09]);
    for (let i = 0; i < 5; i++) K(tirai, 0.055, 1.3, 0.02, kainKrem, [i * 0.05, -0.65, (i % 2) * 0.018], 0.008);

    // ---- rak sepatu dinding belakang (kiri-tengah) ----
    const rak = G(root, [-1.05, 0, -1.86]);
    for (const x of [-0.98, 0.98]) K(rak, 0.06, 2.16, 0.32, kayuGelap, [x, 1.08, 0]);
    K(rak, 2.02, 0.07, 0.34, kayuGelap, [0, 2.18, 0]);
    const rakY = [0.32, 0.82, 1.32, 1.82];
    for (const y of rakY) K(rak, 1.94, 0.045, 0.3, kayuTua, [0, y, 0]);
    // sepatu pelanggan di rak: pasangan sederhana, warna tetap (deterministik)
    const warnaRak = ['#5a3a24', '#2f2b28', '#7a4a2c', '#4a3b30', '#63422a', '#38302a', '#845231', '#503626'];
    const sepatuRak = (induk, x, y, warna, miring = 0) => {
      const g = G(induk, [x, y, 0.01], miring), m = bahan(warna, { jenis: 'polos', rough: 0.45 });
      for (const s of [-0.062, 0.062]) {
        K(g, 0.105, 0.025, 0.29, solMat, [s, 0.013, 0], 0.01);
        const atas = E(g, 0.052, 0.052, 0.135, m, [s, 0.055, -0.01]); atas.scale.y = 0.85;
        E(g, 0.045, 0.028, 0.05, bahan('#241a12', { jenis: 'polos', rough: 0.9 }), [s, 0.085, -0.085]);
      }
      return g;
    };
    rakY.forEach((y, ri) => {
      for (let i = 0; i < 3; i++) {
        const x = -0.68 + i * 0.62 + (ri % 2) * 0.08;
        if (ri === 2 && i === 2) continue; // slot kosong: tempat sepatu Noah beristirahat (s17)
        sepatuRak(rak, x, y + 0.023, warnaRak[(ri * 3 + i) % warnaRak.length], ((ri + i) % 3 - 1) * 0.05);
      }
      // label kertas kecil tergantung di tepi rak
      K(rak, 0.07, 0.1, 0.004, kainKrem, [-0.35 + ri * 0.22, y - 0.06, 0.16], 0.002).rotation.x = 0.12;
    });
    // kotak-kotak cadangan di atas rak
    for (let i = 0; i < 3; i++) { const b = K(rak, 0.4, 0.17, 0.3, karton, [-0.62 + i * 0.55, 2.3, 0]); b.rotation.y = (i - 1) * 0.06; K(rak, 0.4, 0.035, 0.3, bahan('#a07a4e', { jenis: 'polos', rough: 0.85 }), [-0.62 + i * 0.55, 2.4, 0]).rotation.y = (i - 1) * 0.06; }

    // ---- pintu kanan-belakang, berengsel di kiri, membuka ke dalam ----
    const kusen = G(root, [PINTU.tengah[0], 0, -1.97]);
    for (const x of [-0.47, 0.47]) K(kusen, 0.09, 2.08, 0.1, lisMat, [x, 1.04, 0]);
    K(kusen, 1.03, 0.09, 0.1, lisMat, [0, 2.06, 0]);
    // lorong hangat di balik pintu (terlihat saat pintu terbuka)
    const lorong = K(root, 0.9, 2.05, 0.04, bahan('#e8c491', { jenis: 'polos', rough: 0.9 }), [PINTU.tengah[0], 1.02, -2.32], 0.005);
    K(root, 0.5, 0.8, 0.03, bahan('#c99e62', { jenis: 'polos', rough: 0.9 }), [PINTU.tengah[0] + 0.1, 1.45, -2.29], 0.005);
    const pintu = G(root, [...PINTU.engsel]);
    const daunPintu = G(pintu, [0.425, 0, 0]);
    K(daunPintu, 0.85, 2.0, 0.05, bahan('#51685c', { axis: 'y', wear: 0.35 }), [0, 1.0, 0], 0.015);
    const kacaPintu = bahan('#f2d9a8', { jenis: 'polos', rough: 0.2 });
    K(daunPintu, 0.56, 0.62, 0.02, kacaPintu, [0, 1.58, 0.02], 0.005);
    for (const [w, h, x, y] of [[0.64, 0.05, 0, 1.92], [0.64, 0.05, 0, 1.24], [0.05, 0.72, -0.315, 1.58], [0.05, 0.72, 0.315, 1.58], [0.04, 0.62, 0, 1.58]])
      K(daunPintu, w, h, 0.03, lisMat, [x, y, 0.03]);
    for (const y of [0.45, 0.92]) { K(daunPintu, 0.58, 0.36, 0.02, bahan('#47604f', { axis: 'y', wear: 0.4 }), [0, y, 0.03], 0.01); }
    E(daunPintu, 0.035, 0.035, 0.035, kuningan, [0.335, 1.02, 0.07]); // gagang
    mesh(tabung([[0.335, 1.02, 0.03], [0.335, 1.02, 0.07]], 0.012), kuningan, daunPintu);
    // gantungan mantel + payung berlumpur di samping pintu
    K(root, 0.5, 0.07, 0.04, kayuTua, [0.62, 1.78, -1.95]);
    for (const x of [0.45, 0.62, 0.79]) mesh(tabung([[x, 1.78, -1.93], [x, 1.72, -1.84]], 0.011), kuningan, root);
    const celemek = G(root, [0.45, 1.74, -1.9]);
    K(celemek, 0.34, 0.72, 0.025, bahan('#7a5233', { jenis: 'kain', tenun: 'kepar' }), [0, -0.4, 0.02], 0.01).rotation.x = 0.06;
    K(celemek, 0.2, 0.16, 0.03, bahan('#68452a', { jenis: 'kain', tenun: 'kepar' }), [0, -0.52, 0.04], 0.008);
    mesh(tabung([[0.79, 1.74, -1.88], [0.79, 1.5, -1.86]], 0.008), logam, root);
    E(root, 0.09, 0.16, 0.09, bahan('#5d6e7a', { jenis: 'kain', tenun: 'polos' }), [0.79, 1.32, -1.86]); // topi
    mesh(tabung([[2.02, 0, -1.72], [2.02, 0.42, -1.72]], [0.11, 0.13]), logam, root); // tempat payung
    mesh(tabung([[2.0, 0.3, -1.7], [1.94, 1.05, -1.78]], 0.014), kayuGelap, root);
    E(root, 0.055, 0.3, 0.055, bahan('#43536b', { jenis: 'kain', tenun: 'polos' }), [1.97, 0.68, -1.74]);
    E(root, 0.09, 0.03, 0.09, lumpurKering, [2.02, 0.015, -1.68]); // genangan lumpur kering

    // jam dinding: jarum bergerak dari t (pagi yang berjalan)
    const jam = G(root, [0.42, 2.28, -1.95]);
    mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.045, 32), kayuGelap, jam).rotation.x = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 32), kainKrem, jam).rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; K(jam, 0.012, 0.035, 0.01, kayuGelap, [Math.sin(a) * 0.14, Math.cos(a) * 0.14, 0.03], 0.002).rotation.z = -a; }
    const jarumJam = G(jam, [0, 0, 0.035]); K(jarumJam, 0.016, 0.09, 0.008, logam, [0, 0.035, 0], 0.003);
    const jarumMenit = G(jam, [0, 0, 0.04]); K(jarumMenit, 0.011, 0.135, 0.008, logam, [0, 0.055, 0], 0.003);
    jarumJam.rotation.z = -((8 + 10 / 60) / 12) * Math.PI * 2; // 08.10 pagi

    // ---- meja sol tengah-kiri ----
    const meja = G(root, [MEJA.tengah[0], 0, MEJA.tengah[2]]);
    K(meja, MEJA.lebar, 0.06, MEJA.dalam, kayuTua, [0, 0.87, 0], 0.02);
    K(meja, MEJA.lebar - 0.1, 0.14, MEJA.dalam - 0.1, kayuGelap, [0, 0.77, 0]);
    for (const x of [-0.68, 0.68]) for (const z of [-0.3, 0.3]) K(meja, 0.08, 0.84, 0.08, kayuGelap, [x, 0.42, z], 0.02);
    K(meja, 1.3, 0.04, 0.6, kayuTua, [0, 0.18, 0]); // rak bawah
    K(meja, 0.52, 0.16, 0.03, kayuMuda, [0.34, 0.76, 0.36], 0.01); // laci depan
    E(meja, 0.022, 0.022, 0.022, kuningan, [0.34, 0.76, 0.39]);
    // kulit sol cadangan + gulungan kulit di rak bawah
    for (let i = 0; i < 3; i++) K(meja, 0.5, 0.02, 0.34, bahan(['#8a5a34', '#6e4526', '#9c6c40'][i], { jenis: 'polos', rough: 0.6 }), [-0.35, 0.21 + i * 0.022, 0], 0.008).rotation.y = (i - 1) * 0.07;
    mesh(tabung([[0.42, 0.26, -0.18], [0.42, 0.26, 0.2]], 0.055), bahan('#7d4f2a', { jenis: 'polos', rough: 0.55 }), meja);
    // bangku Bram di belakang meja
    const bangku = G(root, [-0.82, 0, -1.32]);
    mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.05, 24), kayuMuda, bangku, [0, 0.52, 0]);
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; mesh(tabung([[Math.sin(a) * 0.1, 0.5, Math.cos(a) * 0.1], [Math.sin(a) * 0.16, 0, Math.cos(a) * 0.16]], 0.022), kayuGelap, bangku); }

    // cetakan kaki kayu (last), palu, kaleng paku, cangkir Bram di meja
    const last = G(root, [-1.42, 0.9, -0.28], 0.5);
    E(last, 0.05, 0.055, 0.14, kayuMuda, [0, 0.05, 0]);
    mesh(tabung([[0, 0.08, -0.09], [0, 0.2, -0.12]], [0.035, 0.028]), kayuMuda, last);
    const palu = G(root, [-0.12, 0.925, -0.32], -0.7);
    mesh(tabung([[0, 0, -0.11], [0, 0, 0.1]], 0.014), kayuMuda, palu);
    K(palu, 0.035, 0.035, 0.09, logam, [0, 0.005, 0.12], 0.008);
    mesh(tabung([[-1.5, 0.9, -0.72], [-1.5, 0.97, -0.72]], 0.04), logam, root);
    for (let i = 0; i < 5; i++) mesh(tabung([[-1.5 + Math.sin(i * 2.4) * 0.02, 0.96, -0.72 + Math.cos(i * 2.4) * 0.02], [-1.5 + Math.sin(i * 2.4) * 0.03, 1.0, -0.72 + Math.cos(i * 2.4) * 0.03]], 0.0025), logam, root);
    mesh(tabung([[-0.22, 0.9, -0.62], [-0.22, 0.985, -0.62]], [0.038, 0.044]), bahan('#a34a3a', { jenis: 'lempung' }), root);
    mesh(new THREE.TorusGeometry(0.028, 0.007, 8, 20), bahan('#a34a3a', { jenis: 'lempung' }), root, [-0.175, 0.94, -0.62]);
    // deretan semir di tepi belakang meja
    ['#2f2b28', '#6e4526', '#8a5a34', '#4a3b30'].forEach((w, i) =>
      mesh(tabung([[-0.62 + i * 0.13, 0.9, -0.84], [-0.62 + i * 0.13, 0.945, -0.84]], 0.042), bahan(w, { jenis: 'polos', rough: 0.35, metal: 0.3 }), root));
    // gunting + potongan kulit di atas meja
    K(root, 0.3, 0.012, 0.2, bahan('#8a5a34', { jenis: 'polos', rough: 0.6 }), [-0.72, 0.906, -0.18], 0.005).rotation.y = 0.25;

    // ---- lampu kerja hangat dari samping kiri-atas meja ----
    const lampuGrup = G(root, [-1.48, 0.9, -0.82]);
    mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.04, 24), logam, lampuGrup, [0, 0.02, 0]);
    mesh(tabung([[0, 0.03, 0], [0.1, 0.62, 0.05]], 0.016), logam, lampuGrup);
    mesh(tabung([[0.1, 0.62, 0.05], [0.38, 0.72, 0.14]], 0.014), logam, lampuGrup);
    E(lampuGrup, 0.032, 0.032, 0.032, kuningan, [0.1, 0.62, 0.05]);
    const kapLampu = bahan('#37524a', { jenis: 'polos', metal: 0.4, rough: 0.4, side: 'double' });
    const kap = mesh(new THREE.CylinderGeometry(0.045, 0.13, 0.16, 28, 1, true), kapLampu, lampuGrup, [0.4, 0.7, 0.14]);
    kap.rotation.set(0.7, 0, -0.55);
    const bolamMat = bahan('#ffd9a0', { jenis: 'polos', rough: 0.2 });
    E(lampuGrup, 0.035, 0.045, 0.035, bolamMat, [0.4, 0.68, 0.14]);

    // ---- kotak sepatu di meja, tutup berengsel di tepi belakang ----
    const kotakGrup = G(root, [...KOTAK_AWAL]);
    kotakGrup.name = 'kotak-sepatu';
    K(kotakGrup, 0.36, 0.02, 0.4, karton, [0, 0.01, 0], 0.005);
    for (const x of [-0.17, 0.17]) K(kotakGrup, 0.02, 0.15, 0.4, karton, [x, 0.085, 0], 0.005);
    for (const z of [-0.19, 0.19]) K(kotakGrup, 0.36, 0.15, 0.02, karton, [0, 0.085, z], 0.005);
    K(kotakGrup, 0.365, 0.045, 0.405, merahMat, [0, 0.045, 0], 0.004); // garis merah kotak
    K(kotakGrup, 0.3, 0.012, 0.34, kainKrem, [0, 0.025, 0], 0.004); // kertas alas
    const tutupKotak = G(kotakGrup, [0, 0.165, -0.2]);
    K(tutupKotak, 0.38, 0.025, 0.42, karton, [0, 0.012, 0.2], 0.008);
    K(tutupKotak, 0.38, 0.05, 0.02, karton, [0, -0.012, 0.405], 0.005);
    for (const x of [-0.185, 0.185]) K(tutupKotak, 0.02, 0.05, 0.42, karton, [x, -0.012, 0.2], 0.005);
    K(tutupKotak, 0.2, 0.008, 0.1, merahMat, [0, 0.028, 0.2], 0.003);

    // ---- sepasang sepatu cokelat Noah (benda kunci) ----
    const buatSepatu = (sisi) => {
      const g = new THREE.Group(); g.name = sisi > 0 ? 'sepatu-kanan' : 'sepatu-kiri';
      K(g, 0.11, 0.028, 0.31, solMat, [0, 0.014, 0], 0.012); // sol
      K(g, 0.1, 0.045, 0.07, solMat, [0, 0.022, -0.115], 0.01); // hak
      const badan = E(g, 0.054, 0.052, 0.145, kulitCokelat, [0, 0.062, -0.005]); badan.scale.y = 0.9;
      const ujung = E(g, 0.052, 0.038, 0.07, kulitCokelat, [0, 0.045, 0.105]); ujung.scale.y = 0.85;
      E(g, 0.04, 0.02, 0.055, bahan('#2a1c10', { jenis: 'polos', rough: 0.9 }), [0, 0.102, -0.085]); // lubang kaki
      const lidah = K(g, 0.055, 0.012, 0.11, kulitCokelat, [0, 0.1, -0.01], 0.005); lidah.rotation.x = -0.35;
      for (let i = 0; i < 4; i++) { // tali menyilang
        const z = 0.035 - i * 0.032, y = 0.105 - i * 0.004;
        mesh(tabung([[-0.032, y, z], [0.032, y + 0.004, z - 0.016]], 0.0045), bahan('#3a2817', { jenis: 'kain', tenun: 'polos' }), g);
        mesh(tabung([[0.032, y, z], [-0.032, y + 0.004, z - 0.016]], 0.0045), bahan('#3a2817', { jenis: 'kain', tenun: 'polos' }), g);
      }
      // lumpur segar: gumpalan mengilap di ujung + cipratan sisi, diskalakan oleh data.lumpur
      const lumpur = new THREE.Group(); g.add(lumpur);
      const gumpal = [[0, 0.055, 0.155, 0.05, 0.035, 0.045], [-0.035, 0.04, 0.13, 0.032, 0.028, 0.05], [0.038, 0.035, 0.12, 0.03, 0.026, 0.055],
        [0, 0.085, 0.11, 0.042, 0.024, 0.05], [-0.05, 0.03, 0.05, 0.02, 0.03, 0.06], [0.052, 0.028, 0.02, 0.018, 0.026, 0.05],
        [0.02, 0.02, 0.165, 0.03, 0.02, 0.03], [-0.02, 0.018, -0.14, 0.035, 0.018, 0.03]];
      for (const [x, y, z, rx, ry, rz] of gumpal) E(lumpur, rx, ry, rz, lumpurMat, [x * sisi, y, z]);
      return { g, lumpur };
    };
    const sepatuGrup = G(root, [...SEPATU_DI_KOTAK]);
    const kiri = buatSepatu(-1), kanan = buatSepatu(1);
    kiri.g.position.set(-0.07, 0, 0); kanan.g.position.set(0.07, 0, 0);
    sepatuGrup.add(kiri.g, kanan.g);
    // sol merah sepatu kanan: lapisan tipis di bawah sol, menyapu tumit -> ujung
    const solMerahMesh = K(kanan.g, 0.114, 0.012, 0.314, merahMat, [0, -0.004, 0], 0.01);
    solMerahMesh.visible = true; // selalu ada, tersembunyi di dalam sol sampai dicat

    // ---- sikat, kuas, kaleng cat merah di meja ----
    const sikat = new THREE.Group(); sikat.name = 'sikat'; root.add(sikat);
    K(sikat, 0.045, 0.025, 0.17, kayuMuda, [0, 0.03, 0], 0.01);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++)
      mesh(tabung([[-0.014 + j * 0.014, 0.018, -0.07 + i * 0.023], [-0.014 + j * 0.014, -0.012, -0.07 + i * 0.023]], 0.0035),
        bahan('#c9b083', { jenis: 'felt' }), sikat);
    E(sikat, 0.03, 0.012, 0.05, lumpurKering, [0, 0.005, 0.05]); // sisa lumpur di sikat
    const kuas = new THREE.Group(); kuas.name = 'kuas'; root.add(kuas);
    mesh(tabung([[0, 0, -0.09], [0, 0, 0.05]], [0.011, 0.009]), kayuMuda, kuas);
    mesh(tabung([[0, 0, 0.05], [0, 0, 0.085]], 0.012), logam, kuas);
    const buluKuas = E(kuas, 0.013, 0.01, 0.035, merahMat, [0, 0, 0.11]); // ujung kuas merah
    const kaleng = G(root, [CAT_MERAH[0], 0.9, CAT_MERAH[2]]);
    mesh(tabung([[0, 0, 0], [0, 0.075, 0]], 0.055), logam, kaleng);
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.008, 24), merahMat, kaleng, [0, 0.072, 0]); // permukaan cat
    K(kaleng, 0.112, 0.035, 0.112, merahMat, [0, 0.032, 0], 0.01);
    const tutupCat = G(kaleng, [-0.055, 0.078, 0]);
    mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.012, 24), logam, tutupCat, [0.055, 0, 0]);
    // tetes cat merah di meja dekat kaleng
    E(root, 0.02, 0.004, 0.016, merahMat, [-0.88, 0.902, -0.72]);

    // ---- kursi Lina kanan-depan ----
    const kursi = G(root, [KURSI_LINA.tengah[0], 0, KURSI_LINA.tengah[2]], KURSI_LINA.hadap);
    K(kursi, 0.46, 0.045, 0.44, kayuTua, [0, 0.45, 0], 0.015);
    K(kursi, 0.42, 0.05, 0.4, kainHijau, [0, 0.49, 0], 0.02); // bantal zaitun
    for (const x of [-0.19, 0.19]) for (const z of [-0.18, 0.18]) K(kursi, 0.045, 0.45, 0.045, kayuGelap, [x, 0.225, z], 0.012);
    for (const x of [-0.19, 0.19]) K(kursi, 0.045, 0.55, 0.045, kayuGelap, [x, 0.72, -0.2], 0.012);
    K(kursi, 0.43, 0.09, 0.035, kayuTua, [0, 0.96, -0.2], 0.015);
    K(kursi, 0.43, 0.07, 0.03, kayuTua, [0, 0.78, -0.2], 0.012);
    for (const z of [-0.18, 0.18]) K(kursi, 0.4, 0.03, 0.03, kayuGelap, [0, 0.16, z]);
    // tas kecil Lina tergantung di sandaran kursi
    const tas = G(kursi, [0.14, 0.92, -0.26]);
    mesh(tabung([[0, 0, 0], [0.03, -0.16, -0.02]], 0.008), bahan('#7a4a2c', { jenis: 'polos', rough: 0.5 }), tas);
    K(tas, 0.2, 0.16, 0.06, bahan('#8a5a34', { jenis: 'polos', rough: 0.5 }), [0.03, -0.26, -0.02], 0.02);
    // meja kecil bundar di samping kursi: cangkir teh menunggu
    const mejaKecil = G(root, [1.78, 0, 0.35]);
    mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.035, 28), kayuTua, mejaKecil, [0, 0.62, 0]);
    mesh(tabung([[0, 0, 0], [0, 0.6, 0]], [0.05, 0.03]), kayuGelap, mejaKecil);
    mesh(tabung([[0.08, 0.64, 0.05], [0.08, 0.72, 0.05]], [0.035, 0.042]), bahan('#e3d5b8', { jenis: 'lempung' }), mejaKecil);
    mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.012, 24), kainKrem, mejaKecil, [0.08, 0.642, 0.05]);

    // ---- lapisan depan: peti kotak kiri-depan + gantungan tali sepatu kanan-depan ----
    const peti = G(root, [-1.92, 0, 1.72], 0.35);
    K(peti, 0.62, 0.4, 0.45, kayuTua, [0, 0.2, 0], 0.02);
    for (let i = 0; i < 3; i++) K(peti, 0.4, 0.15, 0.3, karton, [-0.05 + i * 0.04, 0.48 + i * 0.155, 0], 0.01).rotation.y = (i - 1) * 0.12;
    const gantungan = G(root, [2.02, 0, 1.85]);
    mesh(tabung([[0, 0, 0], [0, 1.85, 0]], [0.035, 0.025]), kayuGelap, gantungan);
    for (let i = 0; i < 4; i++) { const a = i * 1.7 + 0.6; mesh(tabung([[0, 1.72, 0], [Math.sin(a) * 0.22, 1.86, Math.cos(a) * 0.22]], 0.013), kayuGelap, gantungan); }
    for (let i = 0; i < 3; i++) { // bundel tali sepatu tergantung
      const a = i * 2.2 + 1.1, x = Math.sin(a) * 0.2, z = Math.cos(a) * 0.2;
      mesh(tabung([[x, 1.84, z], [x + 0.03, 1.45, z], [x, 1.28, z + 0.02]], 0.007),
        bahan(['#3a2817', '#e3d5b8', '#5d3a22'][i], { jenis: 'kain', tenun: 'polos' }), gantungan);
    }
    // sapu di sudut kiri-belakang
    mesh(tabung([[-2.05, 0.25, -1.8], [-1.92, 1.35, -1.9]], 0.016), kayuMuda, root);
    E(root, 0.07, 0.16, 0.05, bahan('#c9b083', { jenis: 'felt' }), [-2.06, 0.14, -1.79]);

    // ---- jejak kaki: cetakan sol datar di lantai, muncul berurutan menurut kemajuan ----
    const buatJejak = (titik, mat, y) => {
      const pts = titik.map(([x, z]) => new THREE.Vector3(x, 0, z));
      const kurva = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const L = kurva.getLength(), n = Math.max(3, Math.round(L / 0.34)), daftar = [];
      for (let i = 0; i < n; i++) {
        const u = n === 1 ? 0 : i / (n - 1), p = kurva.getPointAt(u), d = kurva.getTangentAt(u);
        const sisi = i % 2 ? 1 : -1, tegak = new THREE.Vector3(-d.z, 0, d.x);
        const g = new THREE.Group();
        g.position.set(p.x + tegak.x * 0.085 * sisi, y, p.z + tegak.z * 0.085 * sisi);
        g.rotation.y = Math.atan2(d.x, d.z);
        const telapak = E(g, 0.048, 0.005, 0.115, mat, [0, 0, 0.03]);
        E(g, 0.042, 0.005, 0.045, mat, [0, 0, -0.105]); // tumit
        E(g, 0.03, 0.004, 0.04, mat, [0.02 * sisi, 0, 0.13]); // ujung jari
        telapak.castShadow = false;
        g.visible = false; root.add(g); daftar.push(g);
      }
      return daftar;
    };
    // masuk: pintu -> melintasi lantai -> berhenti di bawah kursi Lina
    const jejakMerahDaftar = buatJejak(
      [[1.52, -1.62], [1.3, -1.02], [0.82, -0.52], [0.42, 0.02], [0.66, 0.5], [1.16, 0.78]], merahMat, 0.016);
    // pulang: kursi Lina -> pintu, jalur bergeser supaya terbaca sebagai perjalanan kedua
    const jejakPulangDaftar = buatJejak(
      [[1.02, 0.98], [0.72, 0.38], [0.92, -0.3], [1.24, -0.95], [1.5, -1.6]], merahMat, 0.017);
    // lumpur cokelat: pintu -> depan meja (jejak sepatu yang "berjalan sendiri")
    const jejakLumpurDaftar = buatJejak(
      [[1.45, -1.6], [0.92, -0.95], [0.28, -0.4], [-0.18, 0.02]], lumpurKering, 0.015);
    const tampilJejak = (daftar, k) => daftar.forEach((g, i) => {
      const s = jepit01(k * daftar.length - i);
      g.visible = s > 0.02; g.scale.set(0.6 + 0.4 * s, 1, 0.6 + 0.4 * s);
    });

    const pasang = (g, pos, putar) => { if (pos) g.position.set(...pos); if (putar) g.rotation.set(putar[0] || 0, putar[1] || 0, putar[2] || 0); };

    return {
      root,
      set(t, data = {}) {
        const d = data;
        // kotak + tutupnya
        pasang(kotakGrup, d.kotakPos || KOTAK_AWAL, [0, d.kotakPutar || 0, 0]);
        tutupKotak.rotation.x = -1.85 * jepit01(d.kotakBuka);
        // sepatu: pasangan, lalu tiap sepatu relatif terhadapnya
        pasang(sepatuGrup, d.sepatuPos || SEPATU_DI_KOTAK, d.sepatuPutar || [0, 0, 0]);
        pasang(kanan.g, d.sepatuKanan?.pos || [0.07, 0, 0], d.sepatuKanan?.putar || [0, 0, 0]);
        pasang(kiri.g, d.sepatuKiri?.pos || [-0.07, 0, 0], d.sepatuKiri?.putar || [0, 0, 0]);
        // lumpur segar menyusut saat dibersihkan
        const lumpur = jepit01(d.lumpur ?? 1);
        for (const s of [kiri, kanan]) { s.lumpur.visible = lumpur > 0.02; s.lumpur.scale.setScalar(0.25 + 0.75 * lumpur); }
        // sol merah menyapu dari tumit (-z) ke ujung (+z)
        const sol = jepit01(d.solMerah);
        solMerahMesh.scale.set(1, 1, Math.max(0.004, sol));
        solMerahMesh.position.z = -0.157 + 0.157 * sol;
        solMerahMesh.position.y = 0.007 - 0.011 * Math.min(1, sol * 3); // turun keluar dari sol seiring sapuan kuas
        // alat di meja / di tangan
        pasang(sikat, d.sikatPos || SIKAT_AWAL, d.sikatPutar || [0, 0.4, 0]);
        pasang(kuas, d.kuasPos || KUAS_AWAL, d.kuasPutar || [0, -0.9, 0]);
        tutupCat.rotation.z = 1.9 * jepit01(d.tutupCat);
        // pintu membuka ke dalam
        pintu.rotation.y = -1.45 * jepit01(d.pintuBuka);
        // jejak muncul berurutan searah perjalanan
        tampilJejak(jejakMerahDaftar, jepit01(d.jejakMerah));
        tampilJejak(jejakPulangDaftar, jepit01(d.jejakPulang));
        tampilJejak(jejakLumpurDaftar, jepit01(d.jejakLumpur));
        // hidup kecil yang berpenyebab: jarum menit, tirai jendela pagi, kap lampu berayun sangat pelan
        jarumMenit.rotation.z = -((10 + t / 60) / 60) * Math.PI * 2;
        tirai.rotation.x = 0.03 * Math.sin(t * 0.55);
        lampuGrup.rotation.z = 0.006 * Math.sin(t * 0.8 + 1.3);
      },
      langit: { atas: '#f2ddba', bawah: '#cbb693', tampak: false },
      cahaya: {
        kunci: { pos: [-3.2, 2.6, 0.9], sasar: [-0.5, 0.9, -0.4], warna: '#ffe3b3', kuat: 3.4, sudut: 0.75, lembut: 0.35 },
        kubahAtas: '#d8c9a8', kubahBawah: '#5d4a36', kubah: 1.0,
        tepi: { warna: '#b9ccff', kuat: 1.1, arah: [2.5, 2.2, -3.5] },
        pantulLantai: { warna: '#a97c4e', kuat: 0.35 },
        sentuh: { jari: 0.12, kuat: 1.4 },
      },
      lampu: {
        lampuKerja: {
          jenis: 'sorot', di: LAMPU_KERJA, ke: [-0.55, 0.9, -0.45], warna: '#ffb066',
          kuat: 7, sudut: 0.62, jangkau: 4.5, berkas: 0.03, bayangan: true, berpendar: bolamMat, listrik: true,
        },
        pagi: {
          jenis: 'jendela', di: JENDELA, hadap: [1, 0, 0.12], arah: [1, -0.5, 0.3],
          lebar: 1.16, tinggi: 1.34, kisi: [2, 3], palang: 0.045, warna: '#ffd9a0',
          kuat: 2.6, jangkau: 6, berkas: 0.035, berpendar: kacaPagi,
        },
      },
      udara: { warna: '#e8d5ae', kuat: 0.14, mulai: 1.1, lebar: 2.2, depan: 0.35 },
      warna: { exposure: 1.02, sat: 1.06, vignette: 0.22 },
    };
  },
};
