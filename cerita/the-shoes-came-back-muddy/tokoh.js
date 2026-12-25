// Tokoh "The Shoes Came Back Muddy" — dibangun dari naskah episode ini.
// Siluet dulu, warna kemudian:
//   bram : pendek-lebar, celemek persegi panjang sampai lutut, kacamata bulat, kumis tebal, botak beruban di sisi.
//   noah : tinggi-ramping, jas lurus berkerah lipat, dasi garis tegak, rambut disisir rapi belah samping, mata besar.
//   lina : mungil, rok panjang kerucut A, sanggul rendah di belakang, syal melingkar + ekor menjuntai,
//          lumpur hanya di satu sisi ujung rok (depan-kiri badannya, x positif) supaya shot s07 bisa menujunya.
// Semua ukuran tetap dan deterministik; tidak ada acak, tidak ada jam dinding.

const elips = (k, induk, pos, r, mat, nama) => {
  const m = k.mesh(new k.THREE.SphereGeometry(1, 24, 16), mat, induk, pos);
  m.scale.set(r[0], r[1], r[2]);
  if (nama) m.name = nama;
  return m;
};

const tabung = (k, induk, titik, jari, mat, nama, tutup = false) => {
  const kurva = new k.THREE.CatmullRomCurve3(titik, tutup, 'centripetal');
  const m = k.mesh(new k.THREE.TubeGeometry(kurva, Math.max(12, titik.length * 6), jari, 8, tutup), mat, induk);
  if (nama) m.name = nama;
  return m;
};

const kotak = (k, induk, pos, ukuran, mat, nama, putar) => {
  const m = k.mesh(new k.THREE.BoxGeometry(ukuran[0], ukuran[1], ukuran[2]), mat, induk, pos);
  if (putar) m.rotation.set(putar[0], putar[1], putar[2]);
  if (nama) m.name = nama;
  return m;
};

export default {
  // Bram, 58, tukang sol. Tenang; tangannya yang bercerita, bukan badannya.
  bram: {
    tubuh: 'dewasa', tinggi: 0.9, lebar: 1.34, tenaga: 0.55,
    lenganPendek: true, // lengan digulung: lengan baju pendek longgar, lengan bawah kayu terbuka
    bentuk: {
      muka: { rahang: 0.75, pipi: 0.65, dahi: -0.2, dagu: 0.3, alis: 0.7, cekung: 0.45 },
      hidung: 'bulat', eye: { x: 0.072, r: 0.04 }, alisTebal: 1.5,
      arm: [0.23, 0.22, 0.05], // lengan pendek dan tebal, tangan pekerja
    },
    warna: {
      kulit: '#b97f52', sendi: '#7c4f30', rambut: '#9a938a', iris: '#4a3421',
      baju: '#d8c9a8', lengan: '#d8c9a8', kain: '#d8c9a8', tepi: '#8a6a48',
      celana: '#4c4238', sepatu: '#3a2a1e', bibir: '#8a5638',
    },
    busana: {
      baju: { tenun: 'polos', longgar: 1.25, kerah: 'lipat', manset: 0.045 },
      celana: { tenun: 'kepar', panjang: 0.8, longgar: 1.15 },
      kain: { tenun: 'polos' },
    },
    hias(k) {
      const kulit = k.bahan('#6e4526', { jenis: 'polos', rough: 0.55 }); // celemek kulit cokelat
      const kulitGelap = k.bahan('#54331c', { jenis: 'polos', rough: 0.6 });
      const uban = k.bahan('#9a938a', { jenis: 'kayu', cat: 1, serat: 0.35 });
      const rangka = k.bahan('#2c2622', { jenis: 'polos', metal: 0.35, rough: 0.4 });

      // Rambut hanya di sisi dan belakang; ubun-ubun botak mengilap.
      k.mesh(k.kulitKepala({ y0: -0.18, y1: (a) => 0.34 + 0.3 * Math.max(0, -Math.cos(a)), off: 0.013, a0: 0.95, a1: Math.PI * 2 - 0.95, seg: 48, rows: 14 }), uban, k.kepala);
      for (const sd of [-1, 1]) {
        const p = k.kepalaDi(sd * 1.5, 0.18, 0.012);
        elips(k, k.kepala, p, [0.035, 0.075, 0.085], uban); // jambul uban di atas telinga
      }

      // Kacamata bulat: dua lingkaran penuh di depan mata, jembatan, dan tangkai ke telinga.
      const { x: ex, y: ey, r: er } = k.S.eye;
      for (const sd of [-1, 1]) {
        const f = k.muka(sd * ex, ey, 0.032);
        const lensa = k.mesh(new k.THREE.TorusGeometry(er * 1.42, 0.0062, 8, 36), rangka, k.kepala, f.p);
        lensa.name = 'kacamata-bram';
        lensa.rotation.y = sd * 0.14;
        tabung(k, k.kepala, [
          k.V(sd * (ex + er * 1.4), ey + 0.012, f.p.z - 0.01),
          k.kepalaDi(sd * 1.15, 0.1, 0.02),
          k.kepalaDi(sd * 1.58, 0.04, 0.008),
        ], 0.0045, rangka);
      }
      tabung(k, k.kepala, [k.V(-ex + er * 0.9, ey + 0.014, k.muka(0, ey, 0.045).p.z), k.V(0, ey + 0.02, k.muka(0, ey, 0.052).p.z), k.V(ex - er * 0.9, ey + 0.014, k.muka(0, ey, 0.045).p.z)], 0.0045, rangka);

      // Kumis tebal: dua sayap menurun dari bawah hidung, mulut tetap bebas di bawahnya.
      const my = k.S.mouthY + 0.045;
      for (const sd of [-1, 1]) {
        tabung(k, k.kepala, [
          k.muka(sd * 0.012, my + 0.014, 0.03).p,
          k.muka(sd * 0.055, my + 0.008, 0.036).p,
          k.muka(sd * 0.098, my - 0.014, 0.026).p,
          k.muka(sd * 0.122, my - 0.042, 0.012).p,
        ], 0.021, uban, 'kumis-bram');
      }
      elips(k, k.kepala, k.muka(0, my + 0.012, 0.032).p, [0.038, 0.02, 0.024], uban);

      // Celemek kulit: dada (bib) menyempit ke atas, panel bawah persegi sampai lutut.
      const bib = k.mesh(k.kulitBadan({
        y0: -0.99, y1: (a) => 0.6 - 0.38 * Math.abs(Math.sin(a)), off: 0.021, a0: -1.02, a1: 1.02, seg: 40, rows: 20,
      }), kulit, k.badan);
      bib.name = 'celemek-bram';
      const panel = k.kain({
        induk: k.pinggul, warna: '#6e4526', tenun: 'polos', ayun: 0.12, kaku: 2.6, tebal: 0.006,
        titik: (u, v) => {
          const lebar = 0.19 + 0.045 * v;
          return k.V((u * 2 - 1) * lebar, 0.07 - 0.42 * v, 0.205 + 0.02 * v - 0.055 * (u * 2 - 1) ** 2);
        },
      });
      panel.name = 'celemek-bawah-bram';
      // Tali leher dan tali pinggang celemek.
      for (const sd of [-1, 1]) {
        tabung(k, k.badan, [k.badanDi(sd * 0.42, 0.52, 0.026), k.badanDi(sd * 0.3, 0.82, 0.03), k.badanDi(sd * 0.62, 0.97, 0.012)], 0.011, kulitGelap);
      }
      const ikat = [];
      for (let i = 0; i < 20; i++) ikat.push(k.badanDi((i / 20) * Math.PI * 2, -0.52, 0.03));
      tabung(k, k.badan, ikat, 0.012, kulitGelap, 'tali-celemek-bram', true);
      // Kantong celemek dengan gagang penusuk sol menyembul — pegangan khas tukang sol.
      const kantong = kotak(k, k.badan, k.badanDi(0.38, -0.62, 0.032), [0.11, 0.1, 0.018], kulitGelap, 'kantong-celemek-bram', [0, 0.38, 0]);
      const gagang = k.mesh(new k.THREE.CylinderGeometry(0.013, 0.016, 0.07, 12), k.bahan('#a9743f', { jenis: 'kayu', cat: 0, serat: 0.5 }), k.badan,
        k.badanDi(0.38, -0.62, 0.045).add(k.V(0.012, 0.062, 0.008)));
      gagang.rotation.z = -0.18;
      gagang.name = 'penusuk-di-kantong-bram';
      return { kantong };
    },
  },

  // Noah, 34, suami yang mudah panik. Garis tegak panjang; tenaga tinggi membuatnya gelisah sendiri.
  noah: {
    tubuh: 'dewasa', tinggi: 1.1, lebar: 0.87, tenaga: 1.35,
    bentuk: {
      muka: { rahang: -0.55, pipi: -0.6, dahi: 0.35, dagu: -0.2, alis: -0.3, cekung: 0.15 },
      hidung: 'mancung', eye: { x: 0.066, r: 0.052 }, alisTebal: 0.75,
      arm: [0.29, 0.28, 0.034], // lengan panjang ramping
    },
    warna: {
      kulit: '#d2a06e', sendi: '#96683f', rambut: '#2e2622', iris: '#3c2a1c',
      baju: '#6d7278', lengan: '#6d7278', kain: '#6d7278', tepi: '#3f444a',
      celana: '#565b61', sepatu: '#26201c', bibir: '#96543e',
    },
    busana: {
      baju: { tenun: 'kepar', longgar: 0.82, kerah: 'lipat', manset: 0.02 },
      celana: { tenun: 'kepar', panjang: 0.88, longgar: 0.85 },
      kain: { tenun: 'kepar' },
    },
    hias(k) {
      const rambut = k.bahan('#2e2622', { jenis: 'kayu', cat: 1, serat: 0.3 });
      const jasGelap = k.bahan('#4c5157', { jenis: 'kain', tenun: 'kepar' });
      const kemeja = k.bahan('#ece5d4', { jenis: 'kain', tenun: 'polos' });
      const dasiMat = k.bahan('#2e4057', { jenis: 'kain', tenun: 'polos' });

      // Rambut disisir rapi: garis rambut miring belah samping + sapuan rata di dahi.
      k.mesh(k.kulitKepala({
        y0: (a) => -0.28 + 0.72 * Math.max(0, Math.cos(a - 0.55)) ** 1.4, y1: 1, off: 0.012, seg: 56, rows: 18,
      }), rambut, k.kepala);
      const sapuan = elips(k, k.kepala, k.muka(0.028, 0.148, 0.004).p, [0.128, 0.038, 0.04], rambut, 'rambut-noah');
      sapuan.rotation.set(-0.22, 0.1, -0.13);

      // Dada kemeja putih berbentuk V sempit di antara dua lapel jas.
      k.mesh(k.kulitBadan({ y0: 0.18, y1: 0.96, off: 0.011, a0: -0.3, a1: 0.3, seg: 16, rows: 14 }), kemeja, k.badan);
      for (const sd of [-1, 1]) {
        const lapel = k.mesh(k.kulitBadan({
          y0: (a) => 0.05 + 0.5 * Math.abs(Math.sin(a)), y1: 0.94, off: 0.017,
          a0: sd > 0 ? 0.16 : -0.78, a1: sd > 0 ? 0.78 : -0.16, seg: 14, rows: 14,
        }), jasGelap, k.badan);
        lapel.name = 'lapel-noah';
      }
      // Dasi: simpul kecil di leher, bilah tegak menurun ke perut — garis paniknya.
      kotak(k, k.badan, k.badanDi(0, 0.88, 0.02), [0.038, 0.045, 0.02], dasiMat, 'simpul-dasi-noah', [0.15, 0, 0]);
      const bilah = kotak(k, k.badan, k.badanDi(0, 0.42, 0.022), [0.042, 0.3, 0.012], dasiMat, 'dasi-noah', [0.06, 0, 0]);
      kotak(k, k.badan, k.badanDi(0, 0.13, 0.022), [0.03, 0.055, 0.012], dasiMat, null, [0.06, 0, Math.PI / 4]);
      // Satu kancing jas dan saputangan saku putih kecil.
      elips(k, k.badan, k.badanDi(0.34, -0.18, 0.012), [0.013, 0.013, 0.008], k.bahan('#26201c', { jenis: 'polos', rough: 0.35 }), 'kancing-jas-noah');
      kotak(k, k.badan, k.badanDi(-0.62, 0.52, 0.014), [0.045, 0.028, 0.01], kemeja, 'saputangan-noah', [0, -0.62, 0.12]);
      return { bilah };
    },
  },

  // Lina, 32, istri mungil. Segitiga rok panjang + sanggul rendah + syal; lumpur di satu ujung rok.
  lina: {
    tubuh: 'dewasa', tinggi: 0.93, lebar: 0.92, tenaga: 0.95,
    bentuk: {
      muka: { rahang: -0.35, pipi: 0.35, dahi: 0.15, dagu: -0.45, alis: -0.5, cekung: -0.1 },
      hidung: 'kancing', eye: { x: 0.068, r: 0.05 }, alisTebal: 0.65,
      bulu: [[0.35, 0.02], [0.8, 0.026], [1.25, 0.02]],
      arm: [0.225, 0.215, 0.032],
    },
    warna: {
      kulit: '#d9a877', sendi: '#a06c42', rambut: '#4a2e20', iris: '#402a1a',
      baju: '#6b7245', lengan: '#6b7245', kain: '#5f683e', tepi: '#55603a',
      betis: '#e6d7bd', sepatu: '#5a3d2a', bibir: '#a85a4e',
    },
    busana: {
      baju: { tenun: 'polos', longgar: 0.95, kerah: 'bulat', manset: 0.018 },
      kain: { tenun: 'kepar' },
    },
    hias(k) {
      const rambut = k.bahan('#4a2e20', { jenis: 'kayu', cat: 1, serat: 0.3 });
      const syalMat = k.bahan('#e8d98f', { jenis: 'kain', tenun: 'rajut', benang: 0.005 });
      const lumpur = k.bahan('#4a3520', { jenis: 'lempung', rough: 0.95 });

      // Rambut menutup kepala sampai tengkuk, lalu sanggul rendah besar di belakang.
      k.mesh(k.kulitKepala({
        y0: (a) => -0.34 + 0.78 * Math.max(0, Math.cos(a)) ** 1.5, y1: 1, off: 0.013, seg: 56, rows: 18,
      }), rambut, k.kepala);
      const sanggul = elips(k, k.kepala, k.kepalaDi(Math.PI, -0.52, 0.035), [0.088, 0.078, 0.072], rambut, 'sanggul-lina');
      const ikat = k.mesh(new k.THREE.TorusGeometry(0.052, 0.011, 8, 28), syalMat, k.kepala, k.kepalaDi(Math.PI, -0.42, 0.028));
      ikat.rotation.x = 1.15;

      // Syal kuning pucat: lilitan di leher + satu ekor menjuntai di dada kanan (x negatif).
      const lilit = k.mesh(new k.THREE.TorusGeometry(0.118, 0.034, 12, 36), syalMat, k.badan, k.V(0, k.S.torso.hy * 0.9, 0.012));
      lilit.rotation.x = Math.PI / 2 - 0.14;
      lilit.scale.set(1, 0.86, 1);
      lilit.name = 'syal-lina';
      const ekor = k.kain({
        induk: k.badan, warna: '#e8d98f', tenun: 'rajut', benang: 0.005, ayun: 0.8, kaku: 1.4,
        titik: (u, v) => k.V(-0.085 + (u - 0.5) * 0.085, k.S.torso.hy * 0.86 - 0.34 * v, 0.138 + 0.012 * Math.sin(v * Math.PI) - 0.028 * v),
      });
      ekor.name = 'ekor-syal-lina';

      // Rok panjang kerucut A dari pinggang sampai dekat mata kaki; lipatan tetap, bukan acak.
      const titikRok = (a, v, naik = 0) => {
        const rx = 0.152 + 0.126 * v + naik, rz = 0.132 + 0.11 * v + naik;
        const lipat = 1 + 0.045 * Math.sin(a * 7 + v * 1.6) * v;
        return k.V(Math.sin(a) * rx * lipat, 0.1 - 0.58 * v, Math.cos(a) * rz * lipat);
      };
      const rok = k.kain({
        induk: k.pinggul, warna: '#5f683e', tenun: 'kepar', tutup: true, ayun: 0.5, kaku: 2.2, kolom: 40, baris: 18,
        titik: (u, v) => titikRok(u * Math.PI * 2, v),
      });
      rok.name = 'rok-lina';

      // Satu ujung rok berlumpur: pita lumpur tak rata + percikan, hanya busur depan-kiri (a 0..1,45).
      const pita = k.kain({
        induk: k.pinggul, warna: '#4a3520', tenun: 'kepar', ayun: 0.5, kaku: 2.2, kolom: 28, baris: 6,
        titik: (u, v) => {
          const a = -0.12 + u * 1.57;
          const atas = 0.86 + 0.05 * Math.sin(u * 9.4) + 0.03 * Math.sin(u * 23);
          return titikRok(a, atas + (1 - atas) * v, 0.0045);
        },
      });
      pita.name = 'ujung-rok-berlumpur-lina';
      const percik = [[0.12, 0.93, 0.03], [0.34, 0.97, 0.042], [0.55, 0.9, 0.026], [0.78, 0.96, 0.038], [1.02, 0.92, 0.03], [1.26, 0.98, 0.034], [0.45, 0.82, 0.018]];
      for (const [a, v, r] of percik) {
        const p = titikRok(a, v, 0.006);
        const m = elips(k, k.pinggul, p, [r, r * 0.55, r * 0.4], lumpur, 'lumpur-ujung-rok-lina');
        m.rotation.y = a;
      }
      return { rok, sanggul };
    },
  },
};
