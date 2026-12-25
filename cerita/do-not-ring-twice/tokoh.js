// Do Not Ring Twice — tokoh dibangun dari naskah terkunci.
// Eli: penjaga museum 62 th, ramping, topi datar, janggut abu pendek, mantel panjang.
// Mara: pencuri 29 th, kecil, kepang ketat, syal merah bata menjuntai, tas selempang sempit.
// Siluet dibedakan dari bentuk (topi+janggut+mantel vs kepang+syal+tas), bukan hanya warna.
// Senter dan kunci perak TIDAK dibuat di sini: dunia menyediakan lampu pegang eli.kiri
// dan benda bernama kunci-perak.

const ell = (THREE, x, y, z, a = 24, b = 16) => new THREE.SphereGeometry(1, a, b).scale(x, y, z);
const jepit = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export default {
  eli: {
    tubuh: 'dewasa', tinggi: 0.94, lebar: 0.90, tenaga: 0.65,
    bentuk: {
      head: { hx: 0.163, hy: 0.236, hz: 0.172 },
      muka: { rahang: 0.6, pipi: -0.55, dahi: 0.45, dagu: 0.5, alis: 0.6, cekung: 0.55 },
      hidung: 'bengkok', nose: [0.024, 0.042, 0.04], eye: { x: 0.068, y: 0.0, r: 0.048 },
      alisTebal: 1.25, ear: [0.02, 0.055, 0.036],
    },
    warna: {
      kulit: '#c99a68', sendi: '#8c5f3c', rambut: '#8a857c', iris: '#4a3626',
      baju: '#33404f', lengan: '#33404f', kain: '#2e3a47', tepi: '#26313d',
      celana: '#3d3128', sepatu: '#1d1a17', bibir: '#8a5a44',
    },
    busana: {
      baju: { tenun: 'kepar', benang: 0.004, longgar: 1.15, kerah: 'lipat', manset: 0.03 },
      celana: { tenun: 'kepar', panjang: 0.88, longgar: 0.95 },
      kain: { tenun: 'kepar', benang: 0.004 },
    },
    hias({ THREE, V, mesh, bahan, kepala, badan, pinggul, kain, kulitKepala, kulitBadan, badanDi }) {
      const abu = bahan('#8a857c', { serat: 0.45, wear: 0.05 });
      const topiKain = bahan('#3a4149', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
      const mantelGelap = bahan('#2a3541');
      const kuningan = bahan('#c9a24a', { cat: 1, wear: 0.15, serat: 0.2 });

      // Rambut abu di sisi dan belakang, di bawah topi (depan terbuka)
      mesh(kulitKepala({ y0: -0.3, y1: 0.34, off: 0.008, a0: 0.95, a1: Math.PI * 2 - 0.95, seg: 40, rows: 12 }), abu, kepala);
      // Janggut pendek: rendah di depan (di bawah mulut), naik ke rahang di sisi
      mesh(kulitKepala({
        y0: -1, off: 0.015, a0: -1.18, a1: 1.18, seg: 36, rows: 16,
        y1: (a) => -0.7 + 0.38 * Math.pow(Math.abs(a) / 1.18, 1.5),
      }), abu, kepala);
      // Volume janggut di dagu, tetap di bawah mulut (mulut di y -0.118)
      mesh(ell(THREE, 0.088, 0.062, 0.068), abu, kepala, V(0, -0.212, 0.082));

      // Topi datar: kulit topi mengikuti kepala, mahkota pipih, lidah pendek di depan
      mesh(kulitKepala({ y0: (a) => 0.34 + 0.1 * Math.cos(a), y1: 1, off: 0.016, seg: 48, rows: 14 }), topiKain, kepala);
      const mahkota = mesh(ell(THREE, 0.188, 0.052, 0.196), topiKain, kepala, V(0, 0.178, -0.012));
      mahkota.rotation.x = 0.06;
      const lidah = mesh(ell(THREE, 0.128, 0.016, 0.105), topiKain, kepala, V(0, 0.108, 0.185));
      lidah.rotation.x = 0.2;
      // Kancing kecil di puncak topi
      mesh(ell(THREE, 0.02, 0.012, 0.02, 14, 10), mantelGelap, kepala, V(0, 0.228, -0.012));

      // Kemeja krem di celah mantel, dibingkai dua lapel mantel gelap
      mesh(kulitBadan({ y0: -0.62, y1: 0.9, off: 0.011, a0: -0.4, a1: 0.4, seg: 20, rows: 20 }), bahan('#e8dcc0'), badan);
      mesh(kulitBadan({ y0: -0.1, y1: 0.9, off: 0.015, a0: 0.4, a1: 0.66, seg: 10, rows: 20 }), mantelGelap, badan);
      mesh(kulitBadan({ y0: -0.1, y1: 0.9, off: 0.015, a0: -0.66, a1: -0.4, seg: 10, rows: 20 }), mantelGelap, badan);
      // Kancing mantel di sepanjang lapel
      for (const sd of [-1, 1]) for (const y of [0.35, 0.02, -0.31])
        mesh(ell(THREE, 0.011, 0.011, 0.007, 12, 8), kuningan, badan, badanDi(sd * 0.54, y, 0.02));
      // Lencana penjaga kecil di dada kiri
      const lencana = mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.006, 20), kuningan, badan, badanDi(0.82, 0.55, 0.018));
      lencana.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.sin(0.82), 0, Math.cos(0.82)).normalize());
      mesh(ell(THREE, 0.008, 0.008, 0.005, 12, 8), mantelGelap, badan, badanDi(0.82, 0.55, 0.024));

      // Ikat pinggang dan gesper (tanpa kunci: kunci perak milik dunia)
      mesh(kulitBadan({ y0: -0.8, y1: -0.64, off: 0.013, seg: 48, rows: 4 }), bahan('#2c2119'), badan);
      mesh(new THREE.BoxGeometry(0.046, 0.03, 0.009), kuningan, badan, badanDi(0, -0.72, 0.02));

      // Rok mantel panjang menjuntai sampai bawah lutut, terbuka di depan
      kain({
        warna: '#2e3a47', tenun: 'kepar', benang: 0.004, induk: pinggul,
        kolom: 40, baris: 14, tebal: 0.005, ayun: 0.55, kaku: 1.9,
        titik: (u, v) => {
          const a = 0.38 + u * (Math.PI * 2 - 0.76);
          return V(
            Math.sin(a) * (0.185 + 0.055 * v),
            0.07 - 0.3 * v + 0.008 * Math.sin(a * 3) * v,
            Math.cos(a) * (0.15 + 0.05 * v),
          );
        },
      });
    },
  },

  mara: {
    tubuh: 'dewasa', tinggi: 0.90, lebar: 0.86, tenaga: 1.15,
    bentuk: {
      head: { hx: 0.176, hy: 0.214, hz: 0.172 },
      muka: { rahang: -0.45, pipi: 0.75, dahi: 0.15, dagu: -0.3, alis: -0.2, cekung: -0.25 },
      hidung: 'kancing', nose: [0.018, 0.03, 0.028], eye: { x: 0.072, y: 0.0, r: 0.052 },
      alisTebal: 0.7, bulu: [[0.35, 0.018], [0.85, 0.025], [1.35, 0.018]],
      ear: [0.018, 0.046, 0.032],
    },
    warna: {
      kulit: '#d2a878', sendi: '#96683f', rambut: '#2b2019', iris: '#3a2a1c',
      baju: '#2f4038', lengan: '#2f4038', kain: '#2f4038', tepi: '#24332c',
      celana: '#26262b', sepatu: '#191b1d', bibir: '#9a5a4a',
    },
    busana: {
      baju: { tenun: 'kepar', benang: 0.0038, longgar: 0.9, kerah: 'tegak', manset: 0.022 },
      celana: { tenun: 'kepar', panjang: 0.9, longgar: 0.9 },
      kain: { tenun: 'kepar', benang: 0.0038 },
    },
    hias({ THREE, V, mesh, bahan, kepala, badan, kain, kulitKepala, kulitBadan }) {
      const rambut = bahan('#2b2019', { serat: 0.4, wear: 0 });
      const jaketGelap = bahan('#24332c');
      const kulitTas = bahan('#5a4030', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
      const taliTas = bahan('#4a3423', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
      const kuningan = bahan('#c9a24a', { cat: 1, wear: 0.15, serat: 0.2 });

      // Rambut ketat: garis rambut tinggi di depan, turun menutup belakang
      mesh(kulitKepala({ y0: (a) => 0.01 + 0.51 * Math.cos(a), y1: 1, off: 0.012, seg: 48, rows: 18 }), rambut, kepala);

      // Kepang ketat di sisi kiri belakang, menjuntai ke bahu; berayun susulan
      const kepang = new THREE.Group();
      kepang.position.set(-0.125, 0.13, -0.115);
      kepala.add(kepang);
      const jalur = [
        [0, 0, 0], [-0.04, -0.15, -0.025], [-0.05, -0.31, -0.015],
        [-0.045, -0.47, 0.015], [-0.035, -0.61, 0.055],
      ];
      const kurva = new THREE.CatmullRomCurve3(jalur.map((p) => V(...p)));
      for (let i = 0; i < 10; i++) {
        const t = i / 9, p = kurva.getPoint(t), r = 0.034 - 0.013 * t, s = i % 2 ? 1 : -1;
        const ruas = mesh(ell(THREE, r, r * 0.82, r, 16, 12), rambut, kepang,
          V(p.x + s * 0.013, p.y, p.z + s * 0.008));
        ruas.rotation.z = s * 0.5;
      }
      // Ikat kepang merah bata dan ujung rambut
      mesh(ell(THREE, 0.026, 0.018, 0.026, 14, 10), bahan('#a63d2a', { jenis: 'kain', tenun: 'rajut', benang: 0.005 }),
        kepang, V(-0.035, -0.63, 0.058));
      const ujung = mesh(new THREE.ConeGeometry(0.018, 0.07, 12), rambut, kepang, V(-0.033, -0.685, 0.062));
      ujung.rotation.x = Math.PI;

      // Garis ritsleting jaket dan dua saku tempel
      mesh(kulitBadan({ y0: -0.72, y1: 0.82, off: 0.012, a0: -0.055, a1: 0.055, seg: 4, rows: 20 }), jaketGelap, badan);
      mesh(kulitBadan({ y0: -0.66, y1: -0.36, off: 0.01, a0: 0.52, a1: 0.95, seg: 12, rows: 8 }), jaketGelap, badan);
      mesh(kulitBadan({ y0: -0.66, y1: -0.36, off: 0.01, a0: -0.95, a1: -0.52, seg: 12, rows: 8 }), jaketGelap, badan);

      // Syal merah bata: lilitan di leher (di bawah dagu) + ujung menjuntai di dada kiri
      const lilit = mesh(new THREE.TorusGeometry(0.104, 0.03, 12, 32),
        bahan('#a63d2a', { jenis: 'kain', tenun: 'rajut', benang: 0.0055 }), badan, V(0, 0.255, 0.005));
      lilit.rotation.x = Math.PI / 2;
      lilit.scale.set(1, 0.88, 1);
      kain({
        warna: '#a63d2a', tenun: 'rajut', benang: 0.0055, induk: badan, luar: true,
        kolom: 10, baris: 18, tebal: 0.006, ayun: 1, kaku: 1.6,
        titik: (u, v) => V(
          -0.13 + u * 0.088 - 0.018 * v + 0.012 * Math.sin(v * 5 + u * 2),
          0.245 - 0.5 * v,
          0.118 + 0.028 * Math.sin(v * Math.PI) - 0.01 * v,
        ),
      });
      // Ujung syal pendek di punggung, terbaca dari belakang
      kain({
        warna: '#9c3826', tenun: 'rajut', benang: 0.0055, induk: badan, luar: true,
        kolom: 10, baris: 12, tebal: 0.006, ayun: 0.9, kaku: 1.6,
        titik: (u, v) => V(
          0.028 + u * 0.08 + 0.014 * v,
          0.24 - 0.34 * v,
          -0.112 - 0.024 * Math.sin(v * Math.PI),
        ),
      });

      // Tali tas selempang sempit menyilang dada, tas kecil di pinggul kanan
      const tali = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        V(-0.11, 0.22, 0.15), V(-0.04, 0.06, 0.23), V(0.04, -0.06, 0.24),
        V(0.12, -0.16, 0.2), V(0.15, -0.22, 0.16),
      ]), 24, 0.015, 8);
      tali.scale(1, 1, 0.5);
      mesh(tali, taliTas, badan);
      const tas = new THREE.Group();
      tas.position.set(0.163, -0.315, 0.085);
      tas.rotation.y = 0.55;
      badan.add(tas);
      mesh(ell(THREE, 0.076, 0.088, 0.036), kulitTas, tas, V(0, 0, 0));
      mesh(ell(THREE, 0.078, 0.045, 0.038), taliTas, tas, V(0, 0.048, 0.004));
      mesh(ell(THREE, 0.011, 0.011, 0.007, 12, 8), kuningan, tas, V(0, 0.012, 0.04));

      return {
        set(P) {
          const a = P?.ayunan?.kepala;
          if (!a) return;
          kepang.rotation.z = jepit(-a.x * 0.7, -0.18, 0.18);
          kepang.rotation.x = jepit(a.z * 0.7, -0.14, 0.18);
        },
      };
    },
  },
};
