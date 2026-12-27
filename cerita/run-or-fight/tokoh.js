// Milo kurir kurus, Bram perampok lebar, Lina anak di jendela.
// Siluet dibedakan bentuk: topi oranye Milo, bahu-syal Bram, kepang Lina.
export default {
  milo: {
    tubuh: 'dewasa', tinggi: 1.02, lebar: 0.88, tenaga: 1.25,
    bentuk: { muka: { rahang: -0.2, dahi: 0.25, cekung: 0.35 }, hidung: 'mancung', eye: { r: 0.042 } },
    warna: { baju: '#1f6f6b', tepi: '#e8873a', celana: '#33414f', sepatu: '#7a4a2a', rambut: '#2c2018' },
    busana: { baju: { tenun: 'kepar', benang: 0.004, longgar: 1.05, kerah: 'tegak' } },
    hias({ mesh, bahan, kotak, bola, kepala, badan, kulitKepala, badanDi }) {
      // Topi kurir oranye: mahkota + lidah depan.
      mesh(kulitKepala({ y0: 0.36, y1: 1, off: 0.018, seg: 40, rows: 12 }),
        bahan('#e8873a', { jenis: 'kain', tenun: 'kepar', benang: 0.004 }), kepala);
      const lidah = mesh(bola(0.15, 0.014, 0.13), bahan('#c96a28', { jenis: 'kain' }), kepala, [0, 0.075, 0.19]);
      lidah.rotation.x = 0.12;
      // Tali tas selempang diagonal di dada.
      const p = badanDi(0, 0.15, 0.035);
      const tali = mesh(kotak(0.055, 0.62, 0.012, 0.004), bahan('#8a5a33', { jenis: 'kain' }), badan, [p.x, p.y, p.z]);
      tali.rotation.z = 0.62;
    },
  },
  bram: {
    tubuh: 'dewasa', tinggi: 1.06, lebar: 1.2, tenaga: 1.1,
    bentuk: { muka: { rahang: 0.75, dahi: -0.35, cekung: -0.2 }, hidung: 'bengkok', eye: { r: 0.036 } },
    warna: { baju: '#4a3423', tepi: '#a83226', celana: '#2e2a26', sepatu: '#241a12', rambut: '#17120e' },
    busana: { baju: { tenun: 'kepar', benang: 0.005, longgar: 1.12, kerah: 'tegak' } },
    hias({ mesh, bahan, kotak, kepala, badan, kulitKepala, kulitBadan, badanDi }) {
      // Rambut pendek gelap + janggut rahang.
      mesh(kulitKepala({ y0: 0.42, y1: 1, off: 0.012, seg: 40, rows: 10 }),
        bahan('#17120e', { jenis: 'polos', rough: 1 }), kepala);
      mesh(kulitKepala({ y0: -1, y1: -0.55, off: 0.008, a0: -1.1, a1: 1.1, seg: 32, rows: 8 }),
        bahan('#241a12', { jenis: 'polos', rough: 1 }), kepala);
      // Syal merah melingkari leher-dada atas.
      mesh(kulitBadan({ y0: 0.55, y1: 0.92, off: 0.03, seg: 40, rows: 8 }),
        bahan('#a83226', { jenis: 'kain', tenun: 'rajut', benang: 0.006 }), badan);
      const p = badanDi(0.35, 0.25, 0.04);
      const ekor = mesh(kotak(0.09, 0.34, 0.014, 0.005), bahan('#8c2a20', { jenis: 'kain', tenun: 'rajut' }), badan, [p.x, p.y, p.z]);
      ekor.rotation.z = -0.18;
    },
  },
  lina: {
    tubuh: 'anak', tinggi: 0.92, lebar: 0.9, tenaga: 0.7,
    bentuk: { muka: { rahang: -0.5, dahi: 0.4, cekung: -0.3 }, hidung: 'kancing', eye: { r: 0.05 } },
    warna: { baju: '#e8c84a', tepi: '#fff3d6', celana: '#e8c84a', sepatu: '#a86a4a', rambut: '#3a2618' },
    busana: { baju: { tenun: 'rajut', benang: 0.005, longgar: 1.15 } },
    hias({ mesh, bahan, bola, tabung, kepala, kulitKepala }) {
      mesh(kulitKepala({ y0: 0.3, y1: 1, off: 0.014, a0: 0.7, a1: Math.PI * 2 - 0.7, seg: 40, rows: 12 }),
        bahan('#3a2618', { jenis: 'kain', tenun: 'rajut', benang: 0.006 }), kepala);
      // Kepang dua di sisi kepala + pita merah.
      for (const sd of [-1, 1]) {
        mesh(tabung([[sd * 0.15, 0.08, 0.02], [sd * 0.19, -0.08, 0.05], [sd * 0.17, -0.24, 0.08]], 0.032),
          bahan('#3a2618', { jenis: 'kain', tenun: 'rajut', benang: 0.006 }), kepala);
        mesh(bola(0.035, 0.028, 0.035), bahan('#c23b2e', { jenis: 'kain' }), kepala, [sd * 0.17, -0.26, 0.08]);
      }
    },
  },
};
