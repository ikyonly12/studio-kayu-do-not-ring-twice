// Written in Fog — tokoh.
// June (34): ramping, celemek kafe krem di atas lengan panjang hijau tua,
// rambut cokelat dikepang ke samping depan bahu, syal kecil merah bata,
// rok panjang (kelim ~13 cm di atas lantai, aman berdiri/jalan), sepatu datar.
// Theo (36): tinggi bahu lebar, mantel panjang biru malam, topi datar abu,
// tas selempang sempit, celana dan sepatu cokelat.
// Siluet, muka, hidung, alis, rambut, dan warna dibuat berbeda jelas.
import { taper, rbox } from '../../mesin/inti/util.js';

const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
const elips = (THREE, rx, ry, rz) => new THREE.SphereGeometry(1, 24, 18).scale(rx, ry, rz);

export default {
  june: {
    tubuh: 'dewasa', tinggi: 0.96, lebar: 0.88, tenaga: 0.55,
    akting: { dengar: 1.1 },
    bentuk: {
      head: { hx: 0.17, hy: 0.228, hz: 0.176 },
      muka: { rahang: -0.55, pipi: 0.25, dahi: 0.35, dagu: -0.25, alis: -0.35, cekung: -0.2 },
      hidung: 'kancing', nose: [0.017, 0.03, 0.028], ear: [0.016, 0.044, 0.03],
      eye: { r: 0.048, x: 0.067 }, alisTebal: 0.55,
      bulu: [[0.55, 0.013], [1.0, 0.016], [1.45, 0.017], [1.9, 0.016], [2.35, 0.013]],
    },
    warna: {
      kulit: '#d9a878', sendi: '#a9744c', rambut: '#5a3a24', iris: '#46543a',
      baju: '#274d3d', lengan: '#274d3d', kain: '#3d3436', betis: '#57453d',
      sepatu: '#38281f', tepi: '#e8dcc4', bibir: '#8f4438',
    },
    busana: {
      baju: { tenun: 'rajut', benang: 0.005, longgar: 0.85, kerah: 'bulat', manset: 0.03 },
      // Rok panjang dari kain pinggang mesin: terdorong paha/betis saat jalan,
      // kelim berhenti jauh di atas lantai dan di atas sepatu datar.
      kain: { tenun: 'kepar', benang: 0.0034, panjang: 0.88, mekar: 0.2 },
    },
    hias({ THREE, V, mesh, bahan, kain, kepala, badan, kaki, kulitKepala }) {
      // Rambut: garis rambut depan tinggi, samping menutup atas telinga, belakang sampai tengkuk.
      const rambut = bahan('#5a3a24', { cat: 1, wear: 0.04, serat: 0.45 });
      mesh(kulitKepala({
        y0: (a) => -0.05 + 0.5 * Math.max(0, Math.cos(a)) ** 1.5 - 0.5 * Math.max(0, -Math.cos(a)) ** 1.2,
        y1: 1, off: 0.016, seg: 56, rows: 28,
      }), rambut, kepala);
      // Juntai sisi kiri kepala menuju kepang; sisi kanan lebih pendek.
      const juntaiKiri = mesh(elips(THREE, 0.045, 0.115, 0.062), rambut, kepala, V(0.152, -0.1, 0.01));
      juntaiKiri.rotation.z = 0.22;
      const juntaiKanan = mesh(elips(THREE, 0.04, 0.085, 0.058), rambut, kepala, V(-0.155, -0.06, 0));
      juntaiKanan.rotation.z = -0.18;

      // Kepang samping: menempel badan (bukan kepala) dan menggantung di depan
      // bahu, di luar permukaan dada/celemek, supaya tidak menembus bahu saat menoleh.
      const kepang = new THREE.Group();
      kepang.position.set(0.135, 0.295, 0.055);
      badan.add(kepang);
      const jalur = new THREE.CatmullRomCurve3([
        V(0, 0, 0), V(0.03, -0.095, 0.04), V(0.035, -0.195, 0.07),
        V(0.025, -0.295, 0.085), V(0.015, -0.405, 0.09), V(0.007, -0.515, 0.085),
      ]);
      for (let i = 0; i < 10; i++) {
        const t = i / 9, p = jalur.getPoint(t), r = 0.033 - 0.014 * t;
        const ruas = mesh(elips(THREE, r, r * 1.28, r * 0.92), rambut, kepang,
          V(p.x + (i % 2 ? 0.01 : -0.01), p.y, p.z));
        ruas.rotation.z = (i % 2 ? 1 : -1) * 0.55;
        ruas.rotation.x = 0.12;
      }
      const ikat = mesh(new THREE.TorusGeometry(0.02, 0.0075, 8, 20),
        bahan('#b3553f', { jenis: 'kain', tenun: 'rajut', benang: 0.005 }), kepang, V(0.007, -0.535, 0.085));
      ikat.rotation.x = 1.25;
      mesh(new THREE.CylinderGeometry(0.003, 0.015, 0.075, 12), rambut, kepang, V(0.007, -0.575, 0.085));

      // Celemek kafe krem: bidang depan dari dada sampai bawah pinggul,
      // melengkung mengikuti dada lalu berdiri di luar rok yang mekar.
      const celemek = (u, v) => {
        const s = u * 2 - 1;
        return V(s * (0.104 + 0.038 * v), 0.205 - 0.545 * v,
          0.126 + 0.034 * v * v - 0.03 * s * s * (0.5 + 0.5 * v));
      };
      kain({
        warna: '#eadfc6', titik: celemek, luar: 0.012, ayun: 0.08, tebal: 0.004,
        tenun: 'polos', benang: 0.003, kolom: 24, baris: 24,
      });
      // Ban pinggang dan kantong celemek, sedikit di depan bidang celemek.
      kain({
        warna: '#d8c8a8', luar: 0.012, ayun: 0,
        titik: (u, v) => { const p = celemek(u, 0.52 + 0.07 * v); p.z += 0.007; return p; },
        tenun: 'polos', benang: 0.003, kolom: 24, baris: 4,
      });
      kain({
        warna: '#e2d3b4', luar: 0.012, ayun: 0,
        titik: (u, v) => { const p = celemek(0.6 + 0.27 * u, 0.66 + 0.2 * v); p.z += 0.008; return p; },
        tenun: 'polos', benang: 0.003, kolom: 12, baris: 10,
      });
      // Tali leher celemek dari sudut dada ke belakang leher (di bawah syal).
      for (const sd of [-1, 1]) {
        mesh(taper([V(sd * 0.095, 0.2, 0.112), V(sd * 0.062, 0.285, 0.05), V(sd * 0.032, 0.312, -0.05)],
          0.009, 20, 8), bahan('#d8c8a8', { jenis: 'kain', tenun: 'polos', benang: 0.003 }), badan);
      }

      // Syal kecil merah bata: lingkaran leher, simpul, dan satu ujung pendek.
      const syal = bahan('#b3553f', { jenis: 'kain', tenun: 'rajut', benang: 0.0055 });
      const lingkaran = mesh(new THREE.TorusGeometry(0.098, 0.025, 12, 36), syal, badan, V(0, 0.272, 0.004));
      lingkaran.rotation.x = 1.42;
      lingkaran.scale.set(1, 0.88, 1);
      mesh(elips(THREE, 0.032, 0.026, 0.024), bahan('#a34a36', { jenis: 'kain', tenun: 'rajut', benang: 0.0055 }),
        badan, V(0.052, 0.252, 0.118));
      kain({
        warna: '#b3553f', luar: 0.014, ayun: 0.55, kaku: 1.4, tebal: 0.004,
        titik: (u, v) => V(0.018 + u * 0.068 + 0.01 * v, 0.255 - 0.24 * v,
          0.112 + 0.042 * Math.sin(v * 1.25) - 0.008 * Math.abs(u - 0.5)),
        tenun: 'rajut', benang: 0.0055, kolom: 12, baris: 16,
      });

      // Anting stud kuningan dan tali sepatu datar.
      const kuningan = bahan('#c08a35', { jenis: 'polos', metal: 0.85, rough: 0.35 });
      for (const sd of [-1, 1]) mesh(new THREE.SphereGeometry(0.008, 12, 10), kuningan, kepala, V(sd * 0.172, -0.055, 0.012));
      for (const f of kaki) {
        const tali = mesh(rbox(0.075, 0.011, 0.03, 0.005),
          bahan('#2c1e16', { cat: 1, wear: 0.15, serat: 0.3 }), f, V(0, -0.018, 0.045));
        tali.rotation.x = -0.3;
      }

      return {
        set(P) {
          const a = P.ayunan?.badan;
          if (!a) return;
          kepang.rotation.z = jepit(a.x * 0.35, -0.06, 0.06);
          kepang.rotation.x = jepit(-a.z * 0.3, -0.05, 0.05);
        },
      };
    },
  },

  theo: {
    tubuh: 'dewasa', tinggi: 1.07, lebar: 1.18, tenaga: 0.45,
    akting: { ancang: 0.85 },
    bentuk: {
      head: { hx: 0.2, hy: 0.25, hz: 0.2 },
      muka: { rahang: 0.65, pipi: -0.15, dahi: -0.2, dagu: 0.55, alis: 0.6, cekung: 0.35 },
      hidung: 'mancung', nose: [0.022, 0.04, 0.04], ear: [0.021, 0.055, 0.038],
      eye: { r: 0.04, x: 0.073 }, alisTebal: 1.45,
      pahaSamping: 0.08, siku: [1.4, 0.6, -0.2],
    },
    warna: {
      kulit: '#b97f52', sendi: '#8a5a38', rambut: '#2e2723', iris: '#2b2320',
      baju: '#22364f', lengan: '#22364f', kain: '#22364f', celana: '#5d4632',
      betis: '#37302e', sepatu: '#5a3d28', tepi: '#31496a', bibir: '#7c4a38',
    },
    busana: {
      baju: { tenun: 'kepar', benang: 0.0038, longgar: 1.15, kerah: 'lipat', manset: 0.034 },
      // Mantel panjang: kain pinggang mesin yang sama, kelim di bawah lutut.
      kain: { tenun: 'kepar', benang: 0.0038, panjang: 0.78, mekar: 0.16 },
      celana: { tenun: 'kepar', benang: 0.0034, panjang: 0.86, longgar: 1.0 },
    },
    hias({ THREE, V, mesh, bahan, kain, kepala, badan, kaki, kulitKepala, badanDi }) {
      // Rambut pendek: dahi terbuka di bawah topi, samping/belakang pendek.
      mesh(kulitKepala({
        y0: (a) => -0.28 + 0.83 * Math.max(0, Math.cos(a)) ** 2 - 0.22 * Math.max(0, -Math.cos(a)),
        y1: 1, off: 0.012, seg: 56, rows: 28,
      }), bahan('#2e2723', { cat: 1, wear: 0.04, serat: 0.45 }), kepala);

      // Topi datar abu: mahkota lembaran mengikuti kepala dengan jarak aman
      // di atas rambut, sedikit miring ke depan; lidah di atas alis, tidak menyentuhnya.
      const topi = new THREE.Group();
      topi.position.y = 0.012;
      topi.rotation.x = 0.09;
      kepala.add(topi);
      const abu = bahan('#6b6f72', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
      mesh(kulitKepala({ y0: 0.3, y1: 1, off: 0.03, seg: 56, rows: 24 }), abu, topi);
      mesh(elips(THREE, 0.02, 0.01, 0.02), bahan('#585c5f', { jenis: 'kain', tenun: 'kepar', benang: 0.004 }),
        topi, V(0, 0.278, -0.01));
      const lidah = mesh(elips(THREE, 0.108, 0.015, 0.088), abu, topi, V(0, 0.082, 0.205));
      lidah.rotation.x = 0.1;

      // Kancing mantel satu kolom bergeser dari garis tali tas, dan tutup kantong.
      const kancing = bahan('#141a24', { jenis: 'polos', rough: 0.4 });
      for (const y of [0.58, 0.3, 0.02]) {
        const p = badanDi(0.22, y, 0.014);
        const k = mesh(elips(THREE, 0.014, 0.014, 0.007), kancing, badan, p);
        k.rotation.y = 0.22;
      }
      for (const sd of [-1, 1]) {
        const p = badanDi(sd * 0.85, -0.48, 0.006);
        const tutup = mesh(rbox(0.11, 0.035, 0.012, 0.005),
          bahan('#1b2c42', { jenis: 'kain', tenun: 'kepar', benang: 0.0038 }), badan, p);
        tutup.rotation.y = sd * 0.85;
        tutup.rotation.x = -0.08;
      }

      // Tiket kereta tak terpakai menyembul dari saku kanan: bukti s12,
      // terlihat samar sepanjang film sebagai foreshadow.
      const tiket = new THREE.Group();
      tiket.position.copy(badanDi(-0.85, -0.38, 0.016));
      tiket.rotation.y = -0.85; tiket.rotation.x = -0.08;
      badan.add(tiket);
      const kartu = bahan('#e8dcc4', { jenis: 'polos', rough: 0.55 });
      const cetak = bahan('#33424f', { jenis: 'polos', rough: 0.5 });
      mesh(rbox(0.12, 0.085, 0.006, 0.004), kartu, tiket, V(0, 0, 0));
      mesh(rbox(0.12, 0.018, 0.003, 0.002), bahan('#d96b4f', { jenis: 'polos', rough: 0.5 }), tiket, V(0, 0.03, 0.004));
      mesh(rbox(0.085, 0.008, 0.003, 0.002), cetak, tiket, V(-0.008, 0.008, 0.004));
      mesh(rbox(0.065, 0.008, 0.003, 0.002), cetak, tiket, V(-0.018, -0.01, 0.004));
      mesh(rbox(0.008, 0.07, 0.003, 0.002), cetak, tiket, V(0.045, -0.002, 0.004));
      // Tali selempang sempit: pita mengikuti permukaan mantel dari bahu kanan
      // (lewat di atas bahu, bukan menembus lengan) ke tas di pinggul kiri.
      const jalurTali = new THREE.CatmullRomCurve3([
        V(-0.19, 0.24, -0.14), V(-0.215, 0.29, -0.01),
        badanDi(-0.72, 0.55, 0.02), badanDi(-0.35, 0.18, 0.02),
        badanDi(0, -0.18, 0.02), badanDi(0.38, -0.5, 0.02),
        badanDi(0.78, -0.75, 0.02), V(0.29, -0.26, -0.03),
      ]);
      kain({
        warna: '#4e3b2a', luar: 0.012, ayun: 0, tebal: 0.004,
        titik: (u, v) => {
          const c = jalurTali.getPoint(v), t = jalurTali.getTangent(v);
          const keluar = V(c.x, Math.max(0.12, c.y * 0.55), c.z).normalize();
          const lebarArah = new THREE.Vector3().crossVectors(t, keluar);
          if (lebarArah.lengthSq() < 1e-6) lebarArah.set(1, 0, 0);
          return c.addScaledVector(lebarArah.normalize(), (u - 0.5) * 0.04);
        },
        tenun: 'kepar', benang: 0.0034, kolom: 6, baris: 40,
      });

      // Tas selempang di pinggul kiri agak ke belakang, supaya lengan yang
      // menggantung tidak masuk ke dalamnya; berayun kecil dari titik gantungnya.
      const tas = new THREE.Group();
      tas.position.set(0.32, -0.26, -0.04);
      tas.rotation.y = -0.18;
      badan.add(tas);
      const kanvas = bahan('#71563c', { jenis: 'kain', tenun: 'kepar', benang: 0.004 });
      mesh(rbox(0.17, 0.22, 0.072, 0.02), kanvas, tas, V(0, -0.115, 0));
      mesh(rbox(0.176, 0.095, 0.078, 0.018),
        bahan('#59422e', { jenis: 'kain', tenun: 'kepar', benang: 0.004 }), tas, V(0, -0.055, 0.004));
      mesh(rbox(0.035, 0.045, 0.014, 0.004),
        bahan('#c08a35', { jenis: 'polos', metal: 0.85, rough: 0.35 }), tas, V(0, -0.105, 0.045));

      // Sepatu cokelat berleher pendek; alas bawaan rig tetap menapak lantai.
      for (const f of kaki) {
        mesh(new THREE.CylinderGeometry(0.047, 0.054, 0.11, 20),
          bahan('#54382a', { cat: 1, wear: 0.18, serat: 0.3 }), f, V(0, -0.0195, -0.005));
      }

      return {
        set(P) {
          const a = P.ayunan?.badan;
          if (!a) return;
          tas.rotation.z = jepit(a.x * 0.35, -0.05, 0.05);
          tas.rotation.x = jepit(-a.z * 0.3, -0.04, 0.06);
        },
      };
    },
  },
};
