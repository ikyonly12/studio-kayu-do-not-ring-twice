// Elias dan Elias luar: SATU definisi yang sama dipakai dua kali, jadi siluet,
// wajah, dan busananya identik persis — itu inti loop-nya. Jangan dibedakan.
function hiasElias({ THREE, mesh, bahan, kotak, bola, tabung, kepala, badan, kulitKepala, kulitBadan, badanDi, kain, S }) {
  const biruTopi = bahan('#1e3350', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
  const biruGelap = bahan('#16263c', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
  const kuningRompi = bahan('#c9a83a', { jenis: 'kain', tenun: 'polos', benang: 0.0045 });
  const perakReflektif = bahan('#d8dde0', { jenis: 'polos', rough: 0.28, metal: 0.35, emissive: '#9fb4ba', glow: 0.32 });
  const kuningan = bahan('#c08a35', { jenis: 'polos', rough: 0.35, metal: 0.85 });

  // Rambut tipis di sisi dan belakang, di bawah topi (depan terbuka).
  mesh(kulitKepala({ y0: -0.18, y1: 0.44, off: 0.007, a0: 0.85, a1: Math.PI * 2 - 0.85, seg: 40, rows: 12 }),
    bahan('#3a2c22', { jenis: 'kain', tenun: 'rajut', benang: 0.006 }), kepala);
  // Janggut tipis di rahang, di bawah mulut.
  mesh(kulitKepala({ y0: -1, y1: -0.64, off: 0.0035, a0: -0.95, a1: 0.95, seg: 32, rows: 10 }),
    bahan('#4a382a', { jenis: 'polos', rough: 1 }), kepala);

  // Topi petugas biru tua: mahkota, pita, lidah depan, lencana kuningan.
  mesh(kulitKepala({ y0: 0.34, y1: 1, off: 0.017, seg: 48, rows: 16 }), biruTopi, kepala);
  mesh(kulitKepala({ y0: 0.26, y1: 0.4, off: 0.021, seg: 48, rows: 6 }), biruGelap, kepala);
  const lidah = mesh(bola(S.head.hx * 0.92, 0.016, S.head.hz * 0.78), biruGelap, kepala,
    [0, S.head.hy * 0.34, S.head.hz * 0.78]);
  lidah.rotation.x = 0.1;
  const lencana = mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.008, 20), kuningan, kepala,
    [0, S.head.hy * 0.52, S.head.hz * 1.02]);
  lencana.rotation.x = Math.PI / 2 - 0.18;

  // Rompi reflektif kuning pudar, terbuka di depan supaya kemeja abu dan dasi terbaca.
  // Tiga potong: punggung-samping dan dua panel depan; celah tengah untuk dasi.
  const potongRompi = [[0.62, Math.PI * 2 - 0.62], [0.17, 0.68], [-0.68, -0.17]];
  for (const [a0, a1] of potongRompi) {
    mesh(kulitBadan({ y0: -0.62, y1: 0.8, off: 0.024, a0, a1, seg: 40, rows: 18 }), kuningRompi, badan);
    // Dua garis reflektif perak melingkari rompi.
    for (const [y0, y1] of [[0.42, 0.56], [-0.18, -0.04]])
      mesh(kulitBadan({ y0, y1, off: 0.03, a0, a1, seg: 40, rows: 4 }), perakReflektif, badan);
  }
  // Tepi panel depan rompi (ritsleting terbuka).
  for (const sd of [-1, 1]) {
    const p = badanDi(sd * 0.17, 0.08, 0.03);
    const tepi = mesh(kotak(0.016, 0.42, 0.012, 0.004), bahan('#8a742a', { jenis: 'kain' }), badan, [p.x, p.y, p.z]);
    tepi.rotation.y = sd * 0.17;
  }

  // Dasi longgar miring: simpul kendur di kerah, bilah menjuntai agak menyamping.
  const simpul = mesh(kotak(0.045, 0.055, 0.03, 0.008), bahan('#5a2e35', { jenis: 'kain', tenun: 'kepar' }),
    badan, (() => { const p = badanDi(0.06, 0.84, 0.035); return [p.x, p.y, p.z]; })());
  simpul.rotation.z = 0.22;
  kain({
    warna: '#5a2e35', tenun: 'kepar', luar: 0.032, kolom: 8, baris: 16, ayun: 0.7,
    titik: (u, v) => {
      const y = 0.8 - v * 1.05, p = badanDi(0.06 + v * 0.1, y, 0.012);
      const lebar = 0.02 + v * 0.016;
      return new THREE.Vector3(p.x + (u - 0.5) * 2 * lebar, p.y, p.z + 0.004 * Math.sin(v * 5));
    },
  });

  // Kartu tanda pengenal terjepit di panel rompi kiri dada.
  const kartuP = badanDi(0.46, 0.3, 0.038);
  const kartu = mesh(kotak(0.062, 0.09, 0.006, 0.003), bahan('#e8e2d2', { jenis: 'polos', rough: 0.6 }),
    badan, [kartuP.x, kartuP.y, kartuP.z]);
  kartu.rotation.y = 0.46;
  const kartuGaris = mesh(kotak(0.062, 0.02, 0.007, 0.002), bahan('#1e3350', { jenis: 'polos', rough: 0.6 }),
    badan, [kartuP.x, kartuP.y + 0.032, kartuP.z]);
  kartuGaris.rotation.y = 0.46;

  // Senter kecil di pinggang kanan rompi.
  const senterP = badanDi(-0.85, -0.55, 0.04);
  mesh(tabung([[senterP.x, senterP.y + 0.07, senterP.z], [senterP.x, senterP.y - 0.05, senterP.z]], 0.021),
    bahan('#2b2f36', { jenis: 'polos', rough: 0.4, metal: 0.6 }), badan);
  mesh(new THREE.CylinderGeometry(0.026, 0.023, 0.03, 16),
    bahan('#454b54', { jenis: 'polos', rough: 0.35, metal: 0.7 }), badan, [senterP.x, senterP.y + 0.085, senterP.z]);
}

const buatElias = () => ({
  tubuh: 'dewasa',
  tinggi: 1.08,          // kurus tinggi
  lebar: 0.88,
  tenaga: 0.55,          // penjaga malam lelah, gerak hemat
  bentuk: {
    muka: { rahang: -0.25, pipi: -0.5, dahi: 0.2, dagu: 0.5, alis: 0.45, cekung: 0.5 },
    hidung: 'bengkok',
    eye: { r: 0.042, x: 0.068 },
    alisTebal: 1.25,
  },
  warna: {
    kulit: '#c99a68', sendi: '#8c5f3c', rambut: '#3a2c22', iris: '#3d2a1a',
    baju: '#6d7278', lengan: '#6d7278', tepi: '#4c5157',   // kemeja abu
    celana: '#2c3444', sepatu: '#241d18', bibir: '#8a5a44',
  },
  busana: {
    baju: { tenun: 'polos', benang: 0.0034, longgar: 1.05, kerah: 'lipat', manset: 0.026 },
    celana: { panjang: 0.85, longgar: 0.95 },
  },
  hias: hiasElias,
});

export default {
  elias: buatElias(),
  elias_luar: buatElias(),   // orang yang sama persis; jangan pernah dibedakan
};
