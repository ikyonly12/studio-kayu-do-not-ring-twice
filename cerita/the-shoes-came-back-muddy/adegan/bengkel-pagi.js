// Adegan bersama "bengkel-pagi" — The Shoes Came Back Muddy.
// Satu bengkel, satu waktu adegan yang menerus; lompatan hari ditandai cahaya
// (pagi turun, lampu kerja mengambil alih, pagi kembali) di tengah shot narator,
// bukan di potongan. Kamera semua shot tinggal di sisi depan (+Z) bengkel.
//
// Kontrak dunia.js yang dipakai (sudah ada, bukan asumsi):
//   dunia: kotakBuka, kotakPos, kotakPutar, sepatuPos, sepatuPutar,
//          sepatuKanan{pos,putar} relatif ke sepatuPos, sepatuKiri{pos,putar},
//          lumpur, solMerah, sikatPos/Putar, kuasPos/Putar, tutupCat,
//          pintuBuka, jejakLumpur, jejakMerah, jejakPulang
//   cahaya.lampu: { lampuKerja, pagi }
// Denah nyata: meja tengah [-0.82,0.9,-0.52] (x -1.6..-0.04, z -0.91..-0.13),
// rak belakang kiri-tengah (sepatu pulang [-0.32,1.38,-1.84]), pintu x=1.55 z=-1.96,
// kursi Lina dudukDi [1.01,0.88] hadap -1.35, kaleng cat [-0.3,0.965,-0.24],
// lampu kerja [-0.95,1.6,-0.62]. Bram bekerja di belakang meja (z=-1.06),
// Noah di depan/ujung timur meja, Lina pintu -> samping Noah -> kursi.
// Semua gerak fungsi murni dari t (detik adegan), dijangkar ke ucap()/mulai()
// supaya tetap tepat bila panjang ucapan berubah sesudah suara dipasang.
import { KURSI_LINA, SEPATU_DI_RAK, JEJAK_TERAKHIR, CAT_MERAH, LAMPU_KERJA, titikUjungSepatu } from '../dunia.js';

export default ({ berdiri, jalan, duduk, putar, rangkai, ucap, mulai, halus, jepit }) => {
  const m = {}, u = {};
  for (let i = 1; i <= 18; i++) { const id = 's' + String(i).padStart(2, '0'); m[id] = mulai(id); }
  for (let i = 1; i <= 18; i++) { const id = 'l' + String(i).padStart(2, '0'); u[id] = ucap(id); }

  // ---- perkakas waktu murni ----
  const seg = (t, a, b) => halus((t - a) / (b - a));                    // 0 -> 1 antara a..b
  const denyut = (t, a, b, c) => seg(t, a, b) * (1 - seg(t, b, c));     // naik, lalu turun
  const jepit01 = (v) => Math.min(1, Math.max(0, v));
  // Jalur kunci: [[detik, nilai|[x,y,z]], ...], dihaluskan tiap ruas, diam di ujung.
  const jalur = (t, K) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i][0]) {
        const k = halus((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1];
        return Array.isArray(a) ? a.map((v, j) => v + (b[j] - v) * k) : a + (b - a) * k;
      }
    }
    return K[K.length - 1][1];
  };
  // Tangan dari jalur kunci: [[detik, [x,y,z] titik sentuh, k angkat, genggam], ...]
  const tanganDari = (t, K, jari, telapak, tebal = 0.03) => {
    // k/genggam hanya berubah 0,45 dtk sebelum kunci berikutnya, supaya tangan
    // tidak merayap naik sepanjang jeda panjang antar-aksi.
    const jaga = (ambil) => K.flatMap((key, i) => {
      const v = ambil(key);
      return i && key[0] - K[i - 1][0] > 0.55 ? [[key[0] - 0.45, ambil(K[i - 1])], [key[0], v]] : [[key[0], v]];
    });
    return {
      ke: jalur(t, K.map(([w, p]) => [w, p])),
      k: jalur(t, jaga(([, , k]) => k ?? 1)),
      genggam: jalur(t, jaga(([, , , g]) => g ?? 0.4)),
      jari, telapak, tebal,
    };
  };

  // ---- titik tetap denah ----
  const BRAM_W = [-0.88, -0.99], BRAM_E = [-0.45, -0.99], BRAM_RAK = [-0.3, -1.62];
  const NOAH_HOME = [0.38, 0.3], NOAH_MEJA = [0.24, -0.26], NOAH_LINA = [0.52, 0.5];
  const LINA_SAMPING = [0.9, 0.16], KURSI = KURSI_LINA.dudukDi, HADAP_KURSI = KURSI_LINA.hadap;
  const PINTU_DALAM = [1.52, -1.62], PINTU_LUAR = [1.55, -2.16];
  const KOTAK_W = [-0.9, 0.93, -0.7], KOTAK_E = [-0.34, 0.93, -0.66];
  const SEPATU_MEJA = [-0.76, 0.93, -0.78], SEPATU_CAT = [-0.76, 0.93, -0.76], SEPATU_E = [-0.52, 0.93, -0.72];
  const diKotak = (p) => [p[0], p[1] + 0.015, p[2]];

  // Perkiraan letak badan (untuk kotak yang dibawa & genggaman tangan s18);
  // mengikuti ruas jalan yang sama dengan rangkai di bawah.
  const noahDi = (t) => jalur(t, [
    [0, NOAH_HOME], [m.s08 + 0.55, NOAH_HOME], [m.s08 + 1.35, NOAH_MEJA],
    [m.s08 + 1.7, NOAH_MEJA], [m.s09 + 2.9, PINTU_LUAR], [m.s09 + 4.8, PINTU_LUAR],
    [m.s10 + 1.25, NOAH_MEJA], [m.s11 + 1.65, NOAH_MEJA], [m.s12 + 1.95, PINTU_LUAR],
    [m.s12 + 3.85, PINTU_LUAR], [m.s13 + 0.2, NOAH_MEJA], [m.s13 + 0.9, NOAH_MEJA],
    [m.s14 + 0.45, NOAH_LINA], [m.s18 + 2.85, NOAH_LINA], [m.s18 + 5.6, [1.02, -0.72]],
    [m.s18 + 7.05, PINTU_LUAR],
  ]);
  const linaDi = (t) => jalur(t, [
    [0, PINTU_LUAR], [m.s05 + 0.9, PINTU_LUAR], [m.s06 + 1.15, LINA_SAMPING],
    [m.s07 + 1.2, LINA_SAMPING], [m.s07 + 2.6, KURSI], [m.s08 + 1.15, KURSI],
    [m.s09 + 2.85, PINTU_LUAR], [m.s12 + 2.55, PINTU_LUAR], [m.s12 + 4.9, KURSI],
    [m.s18 + 3.25, KURSI], [m.s18 + 3.7, [0.92, 0.62]], [m.s18 + 5.9, [1.28, -0.82]],
    [m.s18 + 7.25, PINTU_LUAR],
  ]);
  const genggamDi = (t) => { const a = noahDi(t), b = linaDi(t); return [(a[0] + b[0]) / 2, 0.94, (a[1] + b[1]) / 2 + 0.04]; };

  // ---- tubuh: letak hanya ditulis di sini, shot tidak mengulanginya ----
  const bram = rangkai('bram', [
    { mulai: 0, gerak: berdiri('bram', { di: BRAM_W, hadap: 0.32 }) },
    { mulai: m.s07 + 3.75, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 1.35], lama: 0.7 }) },
    { mulai: m.s07 + 4.5, gerak: (a) => jalan('bram', { dari: a.di, ke: BRAM_E, lama: 1.05 }) },
    { mulai: m.s08 + 0.02, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 0.55], lama: 0.5 }) },
    { mulai: m.s09 + 1.15, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, -1.35], lama: 0.75 }) },
    { mulai: m.s09 + 1.95, gerak: (a) => jalan('bram', { dari: a.di, ke: BRAM_W, lama: 1.05 }) },
    { mulai: m.s09 + 3.05, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 0.3], lama: 0.65 }) },
    { mulai: m.s10 + 0.3, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 0.5], lama: 0.55 }) },
    { mulai: m.s12 + 2.9, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 1.35], lama: 0.6 }) },
    { mulai: m.s12 + 3.55, gerak: (a) => jalan('bram', { dari: a.di, ke: BRAM_E, lama: 1.05 }) },
    { mulai: m.s12 + 4.7, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 0.35], lama: 0.6 }) },
    { mulai: m.s17 + 1.75, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, 2.85], lama: 1.0 }) },
    { mulai: m.s17 + 2.8, gerak: (a) => jalan('bram', { dari: a.di, ke: BRAM_RAK, lama: 1.0 }) },
    { mulai: m.s18 + 1.35, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, a.hadap + 0.42], lama: 0.6 }) },
    { mulai: m.s18 + 2.95, gerak: (a) => putar('bram', { di: a.di, hadap: [a.hadap, a.hadap - 2.82], lama: 1.05 }) },
  ]);
  const noah = rangkai('noah', [
    { mulai: 0, gerak: berdiri('noah', { di: NOAH_HOME, hadap: -2.28 }) },
    { mulai: m.s08 + 0.55, gerak: (a) => jalan('noah', { dari: a.di, ke: NOAH_MEJA, lewat: [[0.18, 0.02]], lama: 0.85 }) },
    { mulai: m.s08 + 1.9, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, 2.3], lama: 0.65 }) },
    { mulai: m.s08 + 2.6, gerak: (a) => jalan('noah', { dari: a.di, ke: PINTU_LUAR, lewat: [[0.88, -0.92], PINTU_DALAM], lama: 2.35 }) },
    { mulai: m.s09 + 3.95, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, -0.1], lama: 0.85 }) },
    { mulai: m.s09 + 4.8, gerak: (a) => jalan('noah', { dari: a.di, ke: NOAH_MEJA, lewat: [PINTU_DALAM, [0.88, -0.92]], lama: 2.35 }) },
    { mulai: m.s10 + 1.4, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, -1.82], lama: 0.5 }) },
    { mulai: m.s11 + 0.95, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, -3.98], lama: 0.8 }) },
    { mulai: m.s11 + 1.8, gerak: (a) => jalan('noah', { dari: a.di, ke: PINTU_LUAR, lewat: [[0.88, -0.92], PINTU_DALAM], lama: 2.35 }) },
    { mulai: m.s12 + 3.05, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, -0.1], lama: 0.85 }) },
    { mulai: m.s12 + 3.85, gerak: (a) => jalan('noah', { dari: a.di, ke: NOAH_MEJA, lewat: [PINTU_DALAM, [0.88, -0.92]], lama: 2.35 }) },
    { mulai: m.s13 + 0.3, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, 0.3], lama: 0.55 }) },
    { mulai: m.s13 + 0.9, gerak: (a) => jalan('noah', { dari: a.di, ke: NOAH_LINA, lewat: [[0.44, 0.14]], lama: 1.4 }) },
    { mulai: m.s14 + 0.55, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, 0.28], lama: 0.7 }) },
    { mulai: m.s18 + 2.75, gerak: (a) => putar('noah', { di: a.di, hadap: [a.hadap, 2.5], lama: 0.5 }) },
    { mulai: m.s18 + 3.15, gerak: (a) => jalan('noah', { dari: a.di, ke: PINTU_LUAR, lewat: [[0.78, 0.05], [1.08, -0.85], PINTU_DALAM], lama: 4.2 }) },
  ]);
  const lina = rangkai('lina', [
    { mulai: 0, gerak: berdiri('lina', { di: PINTU_LUAR, hadap: -0.1 }) },
    { mulai: m.s05 + 0.9, gerak: (a) => jalan('lina', { dari: a.di, ke: LINA_SAMPING, lewat: [PINTU_DALAM, [1.05, -0.85]], lama: 2.3 }) },
    { mulai: m.s06 + 1.3, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, -2.02], lama: 0.5 }) },
    { mulai: m.s07 + 0.45, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, 0.37], lama: 0.7 }) },
    { mulai: m.s07 + 1.2, gerak: (a) => jalan('lina', { dari: a.di, ke: KURSI, lewat: [[0.92, 0.42]], lama: 1.4 }) },
    { mulai: m.s07 + 2.7, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, HADAP_KURSI], lama: 0.8 }) },
    { mulai: m.s07 + 3.55, gerak: duduk('lina', { di: KURSI, hadap: HADAP_KURSI, tinggi: KURSI_LINA.tinggi, mulai: 0.12, lama: 0.95, bangun: (m.s08 - m.s07) + 0.35 }) },
    { mulai: m.s08 + 1.15, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, 2.85], lama: 0.8 }) },
    { mulai: m.s08 + 2.0, gerak: (a) => jalan('lina', { dari: a.di, ke: PINTU_LUAR, lewat: [[1.28, -0.35], PINTU_DALAM], lama: 2.45 }) },
    { mulai: m.s12 + 1.95, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, a.hadap + 3.2], lama: 0.8 }) },
    { mulai: m.s12 + 2.55, gerak: (a) => jalan('lina', { dari: a.di, ke: KURSI, lewat: [PINTU_DALAM, [1.3, -0.4], [1.18, 0.42]], lama: 2.35 }) },
    { mulai: m.s12 + 4.95, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, HADAP_KURSI], lama: 0.7 }) },
    { mulai: m.s12 + 5.7, gerak: duduk('lina', { di: KURSI, hadap: HADAP_KURSI, tinggi: KURSI_LINA.tinggi, mulai: 0.12, lama: 0.95, bangun: (m.s18 - m.s12) - 5.7 + 1.55 }) },
    { mulai: m.s18 + 1.95, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, -2.0], lama: 0.6 }) },
    { mulai: m.s18 + 2.6, gerak: (a) => putar('lina', { di: a.di, hadap: [a.hadap, -3.1], lama: 0.6 }) },
    { mulai: m.s18 + 3.25, gerak: (a) => jalan('lina', { dari: a.di, ke: PINTU_LUAR, lewat: [[1.02, 0.12], [1.3, -0.85], PINTU_DALAM], lama: 4.0 }) },
  ]);

  // ---- benda kunci: satu jalur untuk tiap benda, tangan menempel di titik yang sama ----
  const kotakPos = (t) => jalur(t, [
    [0, KOTAK_W], [m.s07 + 4.55, KOTAK_W], [m.s08 + 0.35, KOTAK_E],
    [m.s08 + 1.35, [-0.3, 1.06, -0.52]], [m.s08 + 1.8, KOTAK_E],       // Noah mengangkat, lalu meletakkan kembali
    [m.s09 + 1.7, KOTAK_E], [m.s09 + 2.6, KOTAK_W],                     // Bram menariknya kembali ke barat
    [m.s11 + 1.05, KOTAK_W], [m.s11 + 1.45, [-0.16, 1.02, -0.48]],
    [m.s11 + 2.35, [0.62, 0.94, -0.78]], [m.s12 + 1.95, [1.55, 0.94, -2.05]],
    [m.s12 + 3.85, [1.55, 0.94, -2.05]], [m.s12 + 5.35, [0.6, 0.94, -0.8]],
    [m.s13 + 0.15, KOTAK_E], [m.s14 + 0.8, KOTAK_E], [m.s14 + 1.7, [-0.72, 0.93, -0.7]],
  ]);
  const sepatuPos = (t) => {
    const kp = kotakPos(t);
    return jalur(t, [
      [0, diKotak(KOTAK_W)], [m.s03 + 1.55, diKotak(KOTAK_W)],
      [m.s04 + 0.35, SEPATU_MEJA], [m.s07 + 4.2, SEPATU_MEJA],
      [m.s07 + 4.75, diKotak(KOTAK_W)],
      [m.s09 + 2.6, diKotak(KOTAK_W)], [m.s09 + 3.25, SEPATU_MEJA],
      [m.s09 + 4.35, SEPATU_CAT], [m.s11 + 0.95, SEPATU_CAT],
    ]) ?? kp;
  };
  // Sesudah s11 sepatu ikut kotak sampai diletakkan di meja timur (s12), lalu ke rak (s18).
  const sepatuDi = (t) => {
    if (t < m.s11 + 0.95) return sepatuPos(t);
    if (t < m.s13 + 0.3) return diKotak(kotakPos(t));
    return jalur(t, [
      [m.s13 + 0.3, diKotak(KOTAK_E)], [m.s13 + 1.05, SEPATU_E],
      [m.s18 + 0.15, SEPATU_E], [m.s18 + 0.85, [-0.38, 1.05, -1.28]], [m.s18 + 1.75, SEPATU_DI_RAK],
    ]);
  };
  // Sepatu kanan relatif ke pasangan: diangkat seperti tersangka (s03), dibalik
  // untuk dicat (s09), diputar ke cahaya/Noah (s11), diangkat lagi (s17), ke rak (s18).
  const kananPos = (t) => jalur(t, [
    [0, [0.07, 0, 0]], [u.l03.mulai + 0.25, [0.07, 0, 0]],
    [u.l03.mulai + 0.95, [0.08, 0.2, 0.05]], [m.s04 + 0.1, [0.08, 0.18, 0.03]],
    [m.s04 + 0.4, [0.07, 0, 0]], [m.s09 + 4.5, [0.07, 0, 0]],
    [m.s09 + 5.0, [0.05, 0.18, 0.02]], [m.s10 + 0.55, [0.05, 0.18, 0.02]],
    [u.l11.mulai + 0.55, [0.1, 0.14, 0.04]], [m.s11 + 1.0, [0.07, 0, 0]],
    [m.s13 + 1.05, [0.07, 0, 0]], [m.s13 + 1.5, [0.19, 0.03, 0.06]],
    [u.l17.mulai + 0.15, [0.19, 0.03, 0.06]], [u.l17.selesai + 0.25, [0.02, 0.26, 0.04]],
    [m.s18 + 0.9, [0.02, 0.26, 0.04]], [m.s18 + 1.2, [0.07, 0.0, 0.02]], [m.s18 + 1.75, [0.07, 0, 0]],
  ]);
  const kananPutar = (t) => jalur(t, [
    [0, [0, 0, 0]], [u.l03.mulai + 0.25, [0, 0, 0]],
    [u.l03.mulai + 0.95, [0.55, 0.45, 0.18]], [m.s04 + 0.55, [0, 0, 0]],
    [m.s09 + 4.5, [0, 0, 0]], [m.s09 + 5.0, [-2.15, 0.12, 0.1]],
    [u.l11.mulai + 0.55, [-1.95, 0.62, 0.08]], [m.s11 + 1.0, [0, 0, 0]],
    [u.l17.mulai + 0.15, [0, 0, 0]], [u.l17.selesai + 0.25, [-1.55, 0.5, 0.06]],
    [m.s18 + 0.9, [-1.55, 0.5, 0.06]], [m.s18 + 1.75, [0, 0, 0]],
  ]);
  const kananDi = (t) => { const a = sepatuDi(t), b = kananPos(t); return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };

  // Alat: sikat menyikat ujung sepatu (s04), kuas mencelup cat lalu menyapu sol (s09).
  const sikatPos = (t) => {
    const ujung = titikUjungSepatu(SEPATU_MEJA);
    const gosok = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => {
      const w = a + (b - a) * (i / n), s = i % 2 ? 1 : -1;
      return [w, [ujung[0] - 0.06 + 0.03 * s, ujung[1] + 0.045, ujung[2] - 0.05 + 0.03 * s]];
    });
    return jalur(t, [
      [0, [-0.48, 0.945, -0.82]], [m.s04 + 0.3, [-0.48, 0.945, -0.82]],
      [m.s04 + 0.75, [ujung[0] - 0.05, ujung[1] + 0.07, ujung[2] - 0.08]],
      ...gosok(m.s04 + 0.85, m.s04 + 2.15, 6),
      [m.s04 + 2.5, [ujung[0] - 0.04, ujung[1] + 0.1, ujung[2] - 0.06]],   // sikat berhenti: lumpur baru
      [m.s04 + 4.6, [ujung[0] - 0.04, ujung[1] + 0.1, ujung[2] - 0.06]],
      [m.s04 + 5.3, [-0.48, 0.945, -0.82]],
    ]);
  };
  const sikatGenggam = (t) => { const a = sikatPos(t); return [a[0], a[1] + 0.02, a[2] - 0.08]; };
  const kuasPos = (t) => {
    const sol = kananDi(m.s09 + 5.4);
    const sapu = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => {
      const w = a + (b - a) * (i / n), s = i / n;
      return [w, [sol[0] - 0.02 + 0.045 * Math.sin(s * 9.4), sol[1] + 0.02, sol[2] - 0.1 + 0.2 * s]];
    });
    return jalur(t, [
      [0, [-1.12, 0.94, -0.86]], [m.s09 + 4.3, [-1.12, 0.94, -0.86]],
      [m.s09 + 4.65, [CAT_MERAH[0], 1.0, CAT_MERAH[2] - 0.08]],           // celup cat merah
      [m.s09 + 4.9, [CAT_MERAH[0], 1.07, CAT_MERAH[2] - 0.12]],
      ...sapu(m.s09 + 5.05, m.s10 + 0.3, 5),
      [m.s10 + 0.7, [sol[0] + 0.05, sol[1] + 0.06, sol[2] + 0.08]],
      [m.s10 + 1.15, [-1.12, 0.94, -0.86]],
    ]);
  };

  const kuasGenggam = (t) => { const a = kuasPos(t); return [a[0], a[1] + 0.02, a[2] - 0.1]; };

  // ---- keadaan dunia + cahaya sebagai fungsi t ----
  const pintuBuka = (t) => jepit01(
    denyut(t, m.s05 + 0.8, m.s05 + 1.25, m.s06 + 1.35) +          // Lina masuk
    denyut(t, m.s08 + 2.3, m.s09 + 0.6, m.s09 + 3.45) +          // Noah + Lina keluar
    denyut(t, m.s09 + 4.4, m.s09 + 4.85, m.s10 + 0.95) +          // Noah kembali pagi
    denyut(t, m.s11 + 1.55, m.s11 + 2.0, m.s12 + 2.1) +          // Noah keluar membawa kotak
    denyut(t, m.s12 + 2.35, m.s12 + 2.8, m.s12 + 4.3) +           // Lina masuk pagi
    denyut(t, m.s12 + 3.45, m.s12 + 3.9, m.s12 + 5.3) +           // Noah masuk membawa kotak
    denyut(t, m.s18 + 5.2, m.s18 + 5.75, m.s18 + 7.4));           // pulang mengikuti jejak
  const pagi = (t) => jalur(t, [
    [0, 1], [m.s04 + 1.95, 1], [m.s04 + 2.65, 0.1], [m.s04 + 3.35, 0.1], [m.s04 + 4.15, 1],
    [m.s09 + 0.55, 1], [m.s09 + 1.5, 0.07], [m.s09 + 4.15, 0.07], [m.s09 + 5.15, 1],
    [m.s12 + 0.75, 1], [m.s12 + 1.55, 0.08], [m.s12 + 2.25, 0.08], [m.s12 + 3.15, 1],
  ]);
  const lampuKerja = (t) => jalur(t, [
    [0, 0.55], [m.s04 + 1.95, 0.55], [m.s04 + 2.65, 0.95], [m.s04 + 4.15, 0.55],
    [m.s09 + 0.55, 0.55], [m.s09 + 1.5, 1], [m.s09 + 5.15, 0.55],
    [m.s12 + 0.75, 0.55], [m.s12 + 1.55, 0.9], [m.s12 + 3.15, 0.55],
  ]);

  return (t) => {
    const kp = kotakPos(t), sp = sepatuDi(t), kd = kananDi(t);
    const na = noah.at(t).akar, la = lina.at(t).akar;
    const g = [na.x * 0.54 + la.x * 0.46, 0.96, na.z * 0.54 + la.z * 0.46 + 0.04]; // titik genggaman dari letak tubuh sebenarnya
    const ujungKanan = [kd[0], kd[1] + 0.07, kd[2] + 0.13];
    return {
      tokoh: {
        bram: {
          tubuh: bram,
          // Mata lebih dulu: kotak -> lumpur -> Noah -> rok Lina -> sol -> jejak -> pasangan.
          lihat: [
            [0, ujungKanan], [u.l01.mulai + 1.5, ujungKanan], [u.l01.selesai - 0.35, 'noah'],
            [u.l02.mulai, ujungKanan], [u.l03.mulai - 0.15, kd], [u.l03.mulai + 0.7, 'noah'],
            [m.s04 + 0.6, titikUjungSepatu(SEPATU_MEJA)], [m.s04 + 2.6, titikUjungSepatu(SEPATU_MEJA)],
            [m.s04 + 4.35, 'noah'], [u.l05.mulai, 'noah'], [m.s06 + 0.25, 'lina'],
            [m.s07 + 2.9, [KURSI[0] + 0.08, 0.22, KURSI[1] + 0.16]], [m.s07 + 4.3, 'lina'],
            [u.l08.mulai - 0.2, 'noah'], [m.s09 + 4.4, CAT_MERAH], [m.s09 + 5.05, kd],
            [u.l10.mulai, 'noah'], [u.l11.mulai, kd], [u.l11.mulai + 0.75, 'noah'],
            [m.s12 + 3.2, JEJAK_TERAKHIR], [m.s12 + 5.3, 'lina'], [u.l13.mulai, 'lina'],
            [m.s14 + 0.7, JEJAK_TERAKHIR], [u.l15.mulai, 'noah'], [u.l16.mulai, 'lina'],
            [u.l17.mulai - 0.2, kd], [u.l17.mulai + 0.3, [0.1, 1.2, 0.8]], [u.l17.selesai + 0.1, 'noah'], [m.s18 + 1.9, SEPATU_DI_RAK],
            [m.s18 + 3.9, 'lina'], [m.s18 + 5.6, [1.52, 1.15, -1.7]],
          ],
          muka: [
            [0, 'netral'], [u.l01.mulai + 1.35, 'kaget', 0.22], [u.l02.mulai, 'curiga', 0.3],
            [u.l03.mulai, 'senang', 0.25], [m.s04 + 0.8, 'netral', 0.4], [m.s04 + 2.45, 'kaget', 0.2],
            [u.l05.mulai, 'curiga', 0.3], [m.s07 + 3.1, 'curiga', 0.35], [u.l08.mulai, 'netral', 0.3],
            [m.s09 + 5.1, 'senang', 0.4], [u.l10.mulai, 'senang', 0.2], [u.l11.mulai, 'senang', 0.25],
            [m.s12 + 3.3, 'curiga', 0.35], [m.s14 + 1.0, 'kaget', 0.25], [u.l16.mulai, 'lega', 0.4],
            [u.l17.mulai, 'senang', 0.3], [m.s18 + 3.8, 'senang', 0.4],
          ],
          condong: [
            0.16 * denyut(t, 0.25, 1.5, u.l01.selesai + 0.5) + 0.1 * denyut(t, u.l03.mulai, u.l03.mulai + 0.8, m.s04 + 0.5)
            + 0.17 * denyut(t, m.s04 + 0.6, m.s04 + 1.4, m.s04 + 5.2) + 0.08 * denyut(t, m.s07 + 2.8, m.s07 + 3.4, m.s07 + 4.6)
            + 0.18 * denyut(t, m.s09 + 4.2, m.s09 + 5.0, m.s10 + 0.5) + 0.12 * denyut(t, m.s14 + 0.5, m.s14 + 1.4, m.s14 + 3.4) + 0.14 * denyut(t, m.s18 + 1.1, m.s18 + 1.8, m.s18 + 2.6)
            - 0.05 * denyut(t, m.s18 + 3.7, m.s18 + 4.4, m.s18 + 7.2), 0, 0],
          bahu: 0.035 * denyut(t, u.l01.mulai + 1.3, u.l01.mulai + 1.65, u.l02.mulai)
            + 0.03 * denyut(t, m.s04 + 2.4, m.s04 + 2.75, m.s04 + 4.2),
          miring: 0.09 * denyut(t, u.l03.mulai + 0.4, u.l03.mulai + 0.9, m.s04)
            - 0.08 * denyut(t, m.s07 + 2.9, m.s07 + 3.6, m.s08)
            + 0.07 * denyut(t, u.l11.mulai + 0.4, u.l11.selesai, m.s12),
          angguk: 0.12 * denyut(t, u.l08.mulai + 0.25, u.l08.selesai, m.s09)
            + 0.14 * denyut(t, u.l17.mulai + 0.3, u.l17.selesai, m.s18),
          tenaga: 0.55,
          kanan: tanganDari(t, [
            [0, [kp[0] - 0.16, 1.02, kp[2] + 0.05], 0.2, 0.4],
            [0.55, [kp[0] - 0.16, 1.02, kp[2] + 0.05], 1, 0.65],                       // kanan menahan kotak saat dibuka (hook)
            [u.l01.selesai, [kp[0] - 0.16, 1.02, kp[2] + 0.05], 0.45, 0.4],
            [u.l02.mulai + 0.2, ujungKanan, 0.9, 0.35],                                // menyentuh lumpur segar
            [u.l03.mulai + 0.2, [kd[0], kd[1] + 0.05, kd[2] - 0.1], 1, 0.85],          // mengangkat sepatu tersangka
            [u.l03.mulai + 0.95, [kd[0], kd[1] + 0.05, kd[2] - 0.1], 1, 0.85],
            [m.s04 + 0.55, [sp[0] + 0.07, sp[1] + 0.06, sp[2] - 0.08], 0.9, 0.7],
            [m.s04 + 0.95, sikatGenggam(m.s04 + 0.95), 0.25, 0.3],
            [m.s04 + 2.3, [sp[0] - 0.02, sp[1] + 0.08, sp[2] - 0.05], 0.85, 0.6],     // memegang sepatu saat menyikat
            [m.s04 + 5.4, [sp[0], sp[1] + 0.08, sp[2]], 0.3, 0.3],
            [m.s07 + 4.35, [sp[0] + 0.05, sp[1] + 0.07, sp[2] - 0.06], 0.95, 0.75],   // pasangan masuk kotak
            [m.s07 + 4.85, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 1, 0.5],                 // menutup kotak
            [m.s08 + 0.35, [kp[0] - 0.17, 1.0, kp[2] - 0.08], 1, 0.7],                // menyerahkan kotak
            [u.l08.selesai + 0.35, [kp[0] - 0.17, 1.0, kp[2] - 0.08], 0.3, 0.3],
            [m.s09 + 2.0, [kp[0] - 0.17, 1.0, kp[2] - 0.08], 0.9, 0.7],               // menarik kotak kembali, lengan terulur
            [m.s09 + 3.0, [kp[0] - 0.14, 1.02, kp[2] - 0.06], 1, 0.65],
            [m.s09 + 3.2, [kp[0] - 0.14, 1.02, kp[2] - 0.02], 0.9, 0.6],               // menahan kotak malam hari
            [m.s09 + 4.45, kuasGenggam(m.s09 + 4.45), 0.9, 0.7],
            [m.s09 + 5.0, kuasGenggam(m.s09 + 5.0), 1, 0.75],                         // kuas di kanan: celup lalu sapu sol
            [m.s10 + 0.3, kuasGenggam(m.s10 + 0.3), 1, 0.75],
            [m.s10 + 1.15, [-1.12, 0.98, -0.9], 0.85, 0.6],
            [m.s10 + 1.5, [-1.0, 1.02, -0.85], 0.3, 0.3],
            [u.l11.mulai + 0.55, [kd[0], kd[1] + 0.03, kd[2] - 0.13], 1, 0.85],       // sol merah ke cahaya
            [m.s11 + 1.05, [sp[0] + 0.07, sp[1] + 0.06, sp[2] - 0.08], 0.9, 0.75],
            [m.s11 + 1.35, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 0.95, 0.5],             // menutup kotak untuk Noah
            [m.s11 + 1.8, [kp[0], 1.1, kp[2]], 0.25, 0.25],
            [m.s13 + 0.35, [kp[0] - 0.16, 1.02, kp[2] + 0.05], 0.9, 0.6],             // menahan kotak pagi berikutnya
            [m.s13 + 1.1, [sp[0] + 0.05, sp[1] + 0.07, sp[2] - 0.06], 0.95, 0.75],
            [m.s13 + 1.55, [kd[0], kd[1] + 0.06, kd[2] - 0.08], 0.85, 0.7],
            [m.s14 + 0.25, [kd[0], kd[1] + 0.1, kd[2]], 0.25, 0.25],
            [u.l17.mulai + 0.15, [kd[0], kd[1] + 0.05, kd[2] - 0.1], 1, 0.85],        // sepatu bisa beristirahat
            [m.s18 + 1.75, [kd[0] - 0.03, kd[1] - 0.14, kd[2] + 0.1], 0.9, 0.8],                 // meletakkan di rak, genggam sisi selatan
            [m.s18 + 2.35, [kd[0] + 0.05, kd[1] - 0.02, kd[2] + 0.12], 0.3, 0.25],
            [m.s18 + 3.9, [-0.55, 1.38, -1.35], 0.9, 0.12],                           // lambaian kecil perpisahan
            [m.s18 + 4.8, [-0.47, 1.42, -1.32], 0.9, 0.12],
            [m.s18 + 5.7, [-0.55, 1.38, -1.35], 0.55, 0.15],
          ], [0.15, -0.35, 0.9], [0, -1, 0.25], 0.04),
          kiri: tanganDari(t, [
            [0, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 0.15, 0.25],
            [0.55, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 1, 0.55],                       // kiri membuka tutup kotak (hook)
            [u.l01.mulai + 1.6, [kp[0] + 0.05, 1.32, kp[2] - 0.1], 1, 0.5],
            [u.l01.selesai + 0.25, [kp[0] + 0.05, 1.29, kp[2] - 0.09], 0.35, 0.3],
            [m.s04 + 0.75, sikatGenggam(m.s04 + 0.75), 1, 0.8],                            // menyikat
            [m.s04 + 2.15, sikatGenggam(m.s04 + 2.15), 1, 0.8],
            [m.s04 + 2.5, sikatGenggam(m.s04 + 2.5), 1, 0.75],                             // berhenti di lumpur baru
            [m.s04 + 4.6, sikatGenggam(m.s04 + 4.6), 0.95, 0.7],
            [m.s04 + 5.3, [-0.48, 0.99, -0.86], 0.85, 0.6],
            [m.s04 + 5.85, [-0.35, 1.02, -0.72], 0.25, 0.3],
            [m.s09 + 2.65, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 1, 0.55],               // kiri membuka lagi malam hari
            [m.s09 + 3.25, [kp[0] + 0.05, 1.32, kp[2] - 0.1], 0.95, 0.5],
            [m.s09 + 3.8, [kd[0] - 0.07, kd[1] + 0.03, kd[2] - 0.06], 0.6, 0.5],
            [m.s09 + 4.6, [kd[0] - 0.07, kd[1] + 0.03, kd[2] - 0.06], 0.95, 0.8],      // kiri memegang tumit saat kanan mengecat
            [m.s10 + 0.55, [kd[0] - 0.07, kd[1] + 0.03, kd[2] - 0.06], 0.95, 0.8],
            [u.l11.mulai + 0.2, [kd[0] - 0.1, kd[1] - 0.02, kd[2] - 0.04], 0.35, 0.3], // lepas: kanan mengambil alih sol merah
            [m.s13 + 0.35, [kp[0] + 0.02, 1.12, kp[2] + 0.08], 0.95, 0.55],           // kiri membuka kotak pagi berikutnya
            [m.s13 + 0.95, [kp[0] + 0.05, 1.32, kp[2] - 0.1], 0.9, 0.5],
            [m.s13 + 1.4, [-0.62, 1.0, -0.82], 0.3, 0.3],
            [m.s14 + 0.75, [kp[0] + 0.17, 1.0, kp[2] - 0.05], 0.9, 0.6],               // menggeser kotak ke barat, membebaskan wajah s17
            [m.s14 + 1.75, [kp[0] + 0.17, 1.0, kp[2] - 0.05], 0.9, 0.6],
            [m.s14 + 2.2, [-0.55, 1.02, -0.82], 0.3, 0.3],
            [m.s18 + 0.3, [sp[0] - 0.07, sp[1] + 0.06, sp[2] + 0.02], 0.9, 0.7],       // sepatu kiri ikut ke rak
            [m.s18 + 1.9, [sp[0] - 0.07, sp[1] - 0.02, sp[2] + 0.1], 0.85, 0.7],
            [m.s18 + 2.5, [sp[0] - 0.02, sp[1] + 0.14, sp[2] + 0.04], 0.3, 0.25],
          ], [-0.1, -0.3, 0.92], [0, -1, 0.2], 0.035),
        },
        noah: {
          tubuh: noah,
          tampak: !(t > m.s09 + 3.4 && t < m.s09 + 4.4) && !(t > m.s12 + 2.05 && t < m.s12 + 3.8),
          lihat: [
            [0, ujungKanan], [u.l01.selesai - 0.3, 'bram'], [u.l02.mulai - 0.15, ujungKanan],
            [u.l02.mulai + 0.45, 'bram'], [u.l03.mulai + 0.5, kd], [m.s04 + 1.2, titikUjungSepatu(SEPATU_MEJA)],
            [m.s04 + 4.3, titikUjungSepatu(SEPATU_MEJA)], [u.l05.mulai, 'bram'],
            [m.s06 + 0.1, 'lina'], [m.s06 + 1.15, 'lina'], [m.s07 + 2.6, 'lina'],
            [u.l08.mulai, 'bram'], [m.s08 + 1.0, kp], [m.s09 + 4.9, kd],
            [u.l10.mulai - 0.1, kd], [u.l11.mulai, 'bram'], [u.l11.mulai + 0.7, kd],
            [m.s12 + 4.4, JEJAK_TERAKHIR], [m.s12 + 5.6, 'lina'], [u.l13.mulai, 'lina'],
            [m.s14 + 0.6, JEJAK_TERAKHIR], [m.s14 + 3.6, JEJAK_TERAKHIR],
            [u.l15.mulai - 0.25, 'lina'], [u.l16.mulai, 'lina'], [u.l17.mulai, 'bram'],
            [m.s18 + 0.9, 'lina'], [m.s18 + 2.6, g], [m.s18 + 4.2, [1.52, 1.2, -1.7]],
          ],
          muka: [
            [0, 'netral'], [u.l01.selesai - 0.25, 'kaget', 0.2], [u.l02.mulai, 'takut', 0.2],
            [u.l03.mulai + 0.55, 'kaget', 0.2], [m.s04 + 4.35, 'takut', 0.25],
            [u.l05.mulai, 'takut', 0.2], [m.s06 + 0.2, 'kaget', 0.18], [m.s06 + 1.2, 'lega', 0.35],
            [m.s07 + 3.2, 'curiga', 0.3], [u.l08.mulai, 'netral', 0.3], [u.l10.mulai, 'kaget', 0.18],
            [u.l11.selesai - 0.3, 'lega', 0.35], [m.s12 + 4.5, 'curiga', 0.3],
            [u.l13.mulai, 'curiga', 0.25], [m.s14 + 2.2, 'kaget', 0.25],
            [u.l15.mulai, 'kaget', 0.2], [u.l16.mulai + 0.75, 'lega', 0.4],
            [u.l17.mulai, 'senang', 0.35], [m.s18 + 0.75, 'tertawa', 0.35], [m.s18 + 3.2, 'senang', 0.5],
          ],
          condong: [
            -0.09 * denyut(t, u.l03.mulai + 0.45, u.l03.mulai + 0.85, m.s04 + 0.4)
            + 0.1 * denyut(t, u.l05.mulai, u.l05.mulai + 0.5, u.l05.selesai + 0.4)
            + 0.12 * denyut(t, m.s14 + 0.8, m.s14 + 1.8, m.s14 + 4.2)
            - 0.07 * denyut(t, m.s18 + 0.7, m.s18 + 1.15, m.s18 + 2.2), 0,
            0.06 * denyut(t, m.s06 + 0.15, m.s06 + 0.55, m.s06 + 1.4)],
          bahu: 0.06 * denyut(t, u.l02.mulai, u.l02.mulai + 0.35, u.l02.selesai + 0.5)
            + 0.07 * denyut(t, u.l05.mulai, u.l05.mulai + 0.4, u.l05.selesai + 0.6)
            + 0.05 * denyut(t, u.l15.mulai, u.l15.mulai + 0.4, u.l16.mulai),
          miring: -0.1 * denyut(t, u.l02.mulai + 0.15, u.l02.mulai + 0.55, u.l03.mulai)
            + 0.08 * denyut(t, u.l10.mulai, u.l10.mulai + 0.45, u.l11.mulai)
            - 0.07 * denyut(t, u.l16.mulai + 0.6, u.l16.selesai, m.s17),
          angguk: 0.16 * denyut(t, u.l08.selesai - 0.25, u.l08.selesai + 0.25, m.s08 + 1.6)
            - 0.14 * denyut(t, m.s18 + 0.75, m.s18 + 1.2, m.s18 + 2.1),
          tenaga: 1.3 - 0.55 * seg(t, u.l16.mulai + 0.6, m.s18 + 1.2),
          keras: 1.45,
          kanan: tanganDari(t, [
            [0, [0.3, 1.05, 0.18], 0.12, 0.3],
            [u.l02.mulai + 0.1, [0.02, 1.3, -0.02], 1, 0.12],                        // menunjuk sepatu berlumpur
            [u.l02.selesai + 0.3, [0.02, 1.3, -0.02], 0.85, 0.15],
            [u.l03.mulai + 0.6, [0.18, 1.28, 0.05], 0.9, 0.2],                         // tangan terangkat bingung
            [m.s04 + 0.6, [0.3, 1.05, 0.18], 0.15, 0.3],
            [u.l05.mulai + 0.15, [0.24, 1.32, 0.16], 1, 0.35],                         // menepuk dada membela diri
            [u.l05.mulai + 0.65, [0.24, 1.3, 0.16], 0.95, 0.35],
            [u.l05.selesai + 0.35, [0.3, 1.08, 0.18], 0.3, 0.3],
            [m.s08 + 1.25, [kp[0] + 0.19, 1.02, kp[2] + 0.04], 1, 0.75],               // menerima kotak
            [m.s08 + 1.8, [kp[0] + 0.19, 1.0, kp[2] + 0.04], 0.9, 0.7],
            [m.s08 + 2.15, [0.42, 1.05, -0.3], 0.2, 0.3],
            [u.l10.mulai + 0.55, [-0.02, 1.32, -0.5], 1, 0.12],                       // menunjuk sol merah
            [u.l10.selesai + 0.4, [-0.02, 1.32, -0.5], 0.8, 0.15],
            [u.l11.mulai + 0.8, [0.1, 1.12, -0.28], 0.3, 0.3],
            [m.s11 + 1.3, [0.05, 1.1, -0.3], 0.4, 0.3],
            [m.s11 + 1.75, [kp[0] + 0.19, 1.02, kp[2] + 0.04], 1, 0.8],                // membawa kotak keluar
            [m.s12 + 1.95, [kp[0] + 0.19, 1.0, kp[2] + 0.04], 0.9, 0.75],
            [m.s12 + 5.0, [kp[0] + 0.19, 1.0, kp[2] + 0.04], 0.95, 0.75],
            [m.s13 + 0.2, [kp[0] + 0.19, 0.98, kp[2] + 0.04], 0.85, 0.65],
            [m.s13 + 0.5, [0.42, 1.1, 0.05], 0.25, 0.3],
            [m.s14 + 1.6, [0.78, 0.82, 0.6], 0.85, 0.15],                            // menunjuk jejak di bawah kursi
            [m.s14 + 4.0, [0.78, 0.82, 0.6], 0.7, 0.15],
            [u.l15.mulai + 0.1, [0.72, 1.12, 0.55], 0.85, 0.2],
            [u.l16.selesai + 0.3, [0.62, 1.05, 0.52], 0.35, 0.3],
            [m.s18 + 2.35, g, 1, 0.72],                                                // menggenggam tangan Lina
            [m.s18 + 5.3, g, 1, 0.72], [m.s18 + 6.7, g, 0.9, 0.7],
          ], [-0.85, 0.12, -0.35], [0, -0.55, 0.7], 0.04),
          kiri: tanganDari(t, [
            [0, [0.46, 1.02, 0.4], 0.12, 0.3],
            [u.l02.mulai + 0.25, [0.2, 1.18, 0.08], 0.9, 0.15],                       // dua tangan menyangkal
            [u.l02.selesai + 0.4, [0.2, 1.18, 0.08], 0.6, 0.2],
            [u.l05.mulai + 0.3, [0.34, 1.28, 0.28], 0.95, 0.3],
            [u.l05.selesai + 0.4, [0.46, 1.05, 0.4], 0.25, 0.3],
            [m.s08 + 1.3, [kp[0] + 0.05, 0.95, kp[2] + 0.2], 0.95, 0.7],
            [m.s08 + 1.85, [kp[0] + 0.05, 0.94, kp[2] + 0.2], 0.7, 0.6],
            [m.s11 + 1.8, [kp[0] + 0.05, 0.95, kp[2] + 0.2], 0.95, 0.75],
            [m.s13 + 0.2, [kp[0] + 0.05, 0.94, kp[2] + 0.2], 0.8, 0.6],
            [m.s13 + 0.6, [0.58, 1.05, 0.3], 0.2, 0.3],
            [m.s18 + 2.4, [0.62, 1.18, 0.62], 0.55, 0.2],
            [m.s18 + 3.4, [0.7, 1.05, 0.4], 0.2, 0.3],
          ], [-0.6, -0.2, 0.6], [0.3, -0.8, 0.4], 0.04),
        },
        lina: {
          tubuh: lina,
          tampak: t > m.s05 + 0.75 && !(t > m.s09 + 3.1 && t < m.s12 + 2.35),
          lihat: [
            [0, [0.4, 1.35, -0.4]], [m.s06 + 0.05, 'bram'], [u.l06.mulai + 0.5, 'noah'],
            [m.s07 + 1.4, 'noah'], [m.s07 + 2.75, 'bram'], [m.s07 + 3.55, [KURSI[0] + 0.1, 0.2, KURSI[1] + 0.18]],
            [m.s07 + 4.6, 'bram'], [u.l08.mulai, 'bram'], [m.s08 + 1.2, 'noah'],
            [m.s12 + 3.4, JEJAK_TERAKHIR], [m.s12 + 5.5, 'noah'], [u.l13.mulai - 0.15, JEJAK_TERAKHIR], [u.l13.mulai + 0.2, [0.55, 0.45, 0.95]],
            [u.l13.selesai + 0.15, 'noah'], [m.s14 + 0.8, JEJAK_TERAKHIR], [m.s14 + 3.2, JEJAK_TERAKHIR],
            [u.l15.mulai + 0.3, [0.72, 0.7, 0.62]], [u.l16.mulai - 0.2, [0.72, 0.85, 0.62]],
            [u.l16.mulai + 0.35, 'noah'], [u.l17.mulai, 'bram'], [m.s18 + 0.9, 'noah'],
            [m.s18 + 2.6, g], [m.s18 + 4.4, [1.52, 1.2, -1.7]],
          ],
          muka: [
            [0, 'netral'], [u.l06.mulai - 0.1, 'senang', 0.18], [m.s06 + 1.25, 'senang', 0.3],
            [m.s07 + 2.8, 'senang', 0.22], [m.s07 + 3.7, 'curiga', 0.3], [m.s07 + 4.9, 'netral', 0.4],
            [m.s12 + 3.6, 'takut', 0.3], [u.l13.mulai, 'takut', 0.2], [m.s14 + 1.1, 'kaget', 0.25],
            [u.l15.mulai + 0.35, 'takut', 0.3], [u.l16.mulai + 0.8, 'lega', 0.4],
            [u.l17.mulai, 'senang', 0.35], [m.s18 + 0.9, 'tertawa', 0.4], [m.s18 + 3.0, 'senang', 0.5],
          ],
          condong: [
            0.09 * denyut(t, u.l06.mulai, u.l06.mulai + 0.45, u.l06.selesai + 0.5)
            + 0.13 * denyut(t, m.s07 + 3.3, m.s07 + 4.0, m.s07 + 5.2)
            - 0.08 * denyut(t, u.l13.mulai, u.l13.mulai + 0.4, u.l13.selesai + 0.6)
            + 0.15 * denyut(t, u.l16.mulai - 0.15, u.l16.mulai + 0.5, u.l16.selesai + 0.5), 0,
            0.07 * denyut(t, m.s14 + 1.0, m.s14 + 1.7, m.s14 + 4.4)],
          bahu: 0.055 * denyut(t, m.s14 + 0.95, m.s14 + 1.35, m.s14 + 4.6)
            + 0.04 * denyut(t, u.l13.mulai, u.l13.mulai + 0.35, u.l13.selesai + 0.5),
          miring: 0.1 * denyut(t, m.s07 + 2.75, m.s07 + 3.2, m.s07 + 4.2)
            - 0.09 * denyut(t, u.l16.mulai + 0.7, u.l16.selesai, m.s17),
          angguk: 0.1 * denyut(t, u.l15.mulai + 0.3, u.l15.selesai + 0.35, u.l16.mulai + 0.3)
            - 0.1 * denyut(t, m.s18 + 0.9, m.s18 + 1.35, m.s18 + 2.2),
          tenaga: 0.95 - 0.35 * seg(t, u.l16.mulai + 0.7, m.s18 + 1.2),
          kanan: tanganDari(t, [
            [0, [1.45, 1.0, -1.7], 0.15, 0.3],
            [m.s05 + 1.05, [1.72, 1.02, -1.72], 0.95, 0.45],                           // mendorong pintu masuk
            [m.s06 + 0.35, [1.05, 1.12, -0.2], 0.35, 0.3],
            [u.l06.mulai + 0.2, [0.62, 1.22, 0.02], 0.9, 0.18],                       // menunjuk Noah: "He does"
            [u.l06.selesai + 0.4, [0.72, 1.1, 0.1], 0.4, 0.3],
            [m.s07 + 3.75, [KURSI[0] + 0.14, 0.34, KURSI[1] + 0.2], 0.95, 0.45],      // menyembunyikan ujung rok berlumpur
            [m.s07 + 5.1, [KURSI[0] + 0.14, 0.36, KURSI[1] + 0.2], 0.8, 0.4],
            [m.s08 + 0.9, [1.12, 0.72, 0.72], 0.55, 0.35],                             // bertumpu bangun dari kursi
            [m.s12 + 5.6, [KURSI[0] + 0.1, 0.62, KURSI[1] + 0.08], 0.6, 0.35],
            [u.l13.mulai + 0.1, [0.82, 0.95, 0.58], 0.9, 0.15],                        // menolak jejak merah
            [u.l13.selesai + 0.45, [0.95, 0.68, 0.72], 0.55, 0.3],
            [m.s14 + 1.2, [KURSI[0] + 0.12, 0.6, KURSI[1] + 0.1], 0.85, 0.55],        // membeku memegang tepi kursi
            [u.l16.mulai + 0.4, [0.88, 0.78, 0.66], 0.8, 0.3],
            [m.s18 + 1.8, [1.0, 0.85, 0.7], 0.5, 0.3],
            [m.s18 + 3.2, [1.12, 1.05, 0.35], 0.25, 0.3],
          ], [-0.55, -0.35, 0.65], [0.2, -0.85, 0.4], 0.03),
          kiri: tanganDari(t, [
            [0, [1.35, 0.95, -1.85], 0.12, 0.3],
            [u.l06.mulai + 0.35, [0.76, 1.16, 0.2], 0.75, 0.2],
            [u.l06.selesai + 0.5, [0.84, 1.02, 0.16], 0.3, 0.3],
            [m.s07 + 3.9, [KURSI[0] - 0.05, 0.4, KURSI[1] + 0.24], 0.9, 0.45],        // rok ditarik menutupi lumpur
            [m.s07 + 5.2, [KURSI[0] - 0.05, 0.42, KURSI[1] + 0.24], 0.75, 0.4],
            [m.s12 + 5.7, [KURSI[0] - 0.08, 0.6, KURSI[1] + 0.12], 0.6, 0.35],
            [m.s14 + 1.35, [KURSI[0] - 0.1, 0.58, KURSI[1] + 0.14], 0.85, 0.55],
            [u.l16.mulai + 0.55, [0.8, 0.82, 0.6], 0.8, 0.3],
            [m.s18 + 2.35, g, 1, 0.72],                                                // mengambil tangan Noah
            [m.s18 + 5.45, g, 1, 0.72], [m.s18 + 6.85, g, 0.9, 0.7],
          ], [-0.5, -0.3, 0.7], [-0.2, -0.85, 0.4], 0.03),
        },
      },
      dunia: {
        kotakBuka: jalur(t, [
          [0, 0], [0.55, 0], [u.l01.mulai + 1.6, 1], [m.s07 + 4.35, 1], [m.s07 + 4.9, 0],
          [m.s09 + 2.65, 0], [m.s09 + 3.25, 1], [m.s11 + 1.05, 1], [m.s11 + 1.45, 0],
          [m.s13 + 0.3, 0], [m.s13 + 0.95, 1],
        ]),
        kotakPos: kp, kotakPutar: 0,
        sepatuPos: sp, sepatuPutar: [0, 0, 0],
        sepatuKanan: { pos: kananPos(t), putar: kananPutar(t) },
        sepatuKiri: { pos: [-0.07, 0, 0], putar: [0, 0, 0] },
        lumpur: jalur(t, [
          [0, 1], [m.s04 + 0.85, 1], [m.s04 + 2.15, 0.12], [m.s04 + 3.0, 0.12],
          [m.s04 + 3.85, 1], [m.s12 + 1.0, 1], [m.s12 + 2.2, 0.85],
          [u.l17.mulai, 0.85], [m.s18 + 2.6, 0.3],
        ]),
        solMerah: jalur(t, [[0, 0], [m.s09 + 5.05, 0], [m.s10 + 0.3, 1]]),
        sikatPos: sikatPos(t), sikatPutar: [0.25, 0.4, 0],
        kuasPos: kuasPos(t), kuasPutar: jalur(t, [
          [0, [0, -0.9, 0]], [m.s09 + 4.3, [0, -0.9, 0]], [m.s09 + 4.65, [1.15, 0, 0]],
          [m.s09 + 5.05, [0.5, 0.3, 0]], [m.s10 + 0.3, [0.5, -0.2, 0]], [m.s10 + 1.15, [0, -0.9, 0]],
        ]),
        tutupCat: jalur(t, [[0, 0], [m.s09 + 4.25, 0], [m.s09 + 4.55, 1], [m.s10 + 0.9, 1], [m.s10 + 1.3, 0]]),
        pintuBuka: pintuBuka(t),
        jejakLumpur: jalur(t, [[0, 1], [m.s08 + 1.6, 1], [m.s09 + 1.6, 0]]),
        jejakMerah: jalur(t, [[0, 0], [m.s12 + 1.05, 0], [m.s12 + 2.2, 1]]),
        jejakPulang: jalur(t, [[0, 0], [m.s18 + 2.45, 0], [m.s18 + 6.55, 1]]),
      },
      cahaya: { lampu: { lampuKerja: lampuKerja(t), pagi: pagi(t) } },
    };
  };
};
