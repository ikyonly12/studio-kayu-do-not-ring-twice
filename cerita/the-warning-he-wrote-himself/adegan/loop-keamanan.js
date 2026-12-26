// Adegan loop-keamanan — satu waktu menerus s01..s16, tanpa lompat.
// Koordinat sepakati: ruang keamanan z negatif, dinding pintu z=0, pintu x=0.85,
// meja x=-0.55 z=-0.75 (daun meja z -1.04..-0.50), kursi [-0.55,-0.38]
// permukaan 0.46, koridor z positif. Engsel pintu barat (x=0.43), gagang
// timur (x=1.14), daun membuka ke dalam ruang.
//
// Perbaikan ronde 4 (44 TAHAN): segmen badan TIDAK tumpang-tindih dan
// mulai=akhir segmen sebelumnya (kaki meluncur/melayang, putar cepat,
// kepala menembus pintu/kusen); telepon meja di telinga KANAN supaya
// tangan kiri bebas thumbturn/gagang/kunci, diletakkan s10 sebelum
// catatan (dulu dibawa menembus badan s09/s10); titik telinga keluar
// 0,34 dari sumbu badan; istirahat/saku tangan menjauh dari badan;
// badan di pintu x=1,28-1,32 (tangan kiri sisi timur mencapai
// thumbturn/gagang dunia x=1,47/1,53), mundur sebelum daun menyapu,
// keluar jalur timur x=1,22, elias_luar masuk jalur barat sesudahnya,
// daun menutup sesudah ia lewat; kursi dunia digeser barat-selatan dan
// dudukannya diturunkan di bawah paha; tenaga/condong dipangkas.
// Perbaikan ronde 3 (82 TAHAN): aturan keras blocking — pusat badan
// |z|>=0,40 dari dinding pemisah kecuali menyeberang pintu s12/s13;
// dekat pintu berdiri [0,80,-0,45] (bukan x>1,0, kepala jauh dari kusen
// timur), dekat meja z>=-0,18 dan condong untuk menyentuh; catatan TIDAK
// dibawa menembus badan, tetap di meja digeser tangan di permukaan;
// elias_luar menunggu jauh di koridor timur di luar bingkai saat suara
// telepon, hanya ke pintu untuk ketukan/kunci/masuk. Titik istirahat
// tangan dinaikkan (y0,95) supaya dalam jangkauan bahu. Tenaga/condong
// kecil dan gerak dipangkas supaya badan tenang naik; kamera di shot
// dijauhkan (lensa 34-42) supaya muka besar turun.
// Perbaikan ronde 2 (95 TAHAN susunan): akar masalahnya blocking mepet.
// - duduk: "di" adalah letak kaki, dudukan di belakangnya; pelvis berhenti
//   0,22 m di belakang "di". Jadi duduk di [-0.55,-0.52] hadap 2.75 membuat
//   pelvis [-0.63,-0.32] tepat di atas kursi dunia, bukan melayang 46 cm.
// - berdiri di meja z>=-0.28 (timur/selatan meja), meraih dengan condong saja;
//   condong/angguk diperkecil jauh (dulu 0,55+0,48 menembus monitor/meja).
// - badan di pintu |z|>=0.34, hanya tangan yang menyentuh daun/gagang;
//   jongkok ambil kunci dari z=-0.68 supaya kepala tidak menembus pintu.
// - sasaran tangan pergelangan: di atas permukaan (meja 0,795, kunci lantai
//   0,18 jari ke bawah) dan dalam jangkauan lengan 0,52 m dari bahu.
// - gagang telepon sungguh dibawa tangan (bawa), bukan melayang di posisi
//   "terangkat" dunia menembus badan; catatan dibawa menerus sampai diletakkan
//   (tidak melompat), kunci dibawa ke saku lalu disembunyikan.
import { TITIK } from '../dunia.js';

const P = {
  jam: [-0.85, 2.0, -2.55],
  catatan: [-0.45, 0.92, -0.95],
  catatanTulis: [-0.52, 0.92, -0.88],
  logbookTepi: [-0.42, 0.92, -1.02],
  pensil: [-0.37, 0.90, -0.86],
  monitor: [-1.28, 1.10, -1.38],
  teleponMeja: [-0.28, 0.90, -1.00],
  teleponKoridor: [0.34, 1.26, 0.22],
  kacaPintu: [1.15, 1.46, 0],
  bawahPintu: [1.15, 0.04, 0],
  kunciLantai: [1.15, 0.32, -0.55],
  tepiMeja: [-0.48, 0.94, -0.80],
  tepiMejaKiri: [-1.22, 0.96, -0.80],
  cctvKoridor: [1.15, 2.15, 1.30],
};
void TITIK; // denah dunia diselaraskan ke koordinat adegan ini

export default (A) => {
  const { berdiri, jalan, duduk, jongkok, putar, langkah, rangkai, jadwalTangan,
    halus, jepit, kunci, mulai, ucap } = A;
  const S = {};
  for (let i = 1; i <= 16; i++) { const id = 's' + String(i).padStart(2, '0'); S[id] = mulai(id); }
  const L = {};
  for (let i = 1; i <= 16; i++) { const id = 'l' + String(i).padStart(2, '0'); L[id] = ucap(id); }
  void L;
  const total = A.lama;
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const garis = (titik) => kunci(titik);

  // ---- Pintu: daun, gagang, thumbturn sebagai fungsi fraksi buka ----
  const pintuK = (t) => jepit(seg(t, S.s13 + 0.55, S.s13 + 1.25) - seg(t, S.s13 + 4.35, S.s13 + 4.80));
  const daun = (t, sepanjang, normal, y) => {
    const a = pintuK(t) * 1.75, d = [Math.cos(a), -Math.sin(a)], n = [-Math.sin(a), -Math.cos(a)];
    return [0.68 + sepanjang * d[0] + normal * n[0], y, sepanjang * d[1] + normal * n[1]];
  };
  const gagangDalam = (t) => daun(t, 0.85, 0.07, 1.02);
  const gagangLuar = (t) => daun(t, 0.80, -0.07, 1.02);
  const thumbturn = (t) => daun(t, 0.795, 0.055, 0.88);
  const goyang = (fn, a, b) => (t) => {
    const p = fn(t), k = seg(t, a, a + 0.1) * (1 - seg(t, b - 0.15, b));
    return [p[0], p[1] + 0.008 * k * Math.sin((t - a) * 34), p[2] + 0.006 * k * Math.sin((t - a) * 27 + 1)];
  };
  // Ketukan dari koridor: pergelangan berhenti z=0,10, memantul menjauhi daun.
  const ketuk = (titik, a) => (t) => {
    const p = [...titik];
    for (const d of [0, 0.42, 0.84]) { const x = t - a - d; if (x > 0 && x < 0.3) p[2] += 0.025 * Math.sin(Math.PI * x / 0.3); }
    return p;
  };
  const TITIK_KETUK = [1.15, 1.30, 0.10];
  const thumbturnT = [1.53, 0.92, -0.10];
  const gagangT = [1.53, 1.02, -0.07];

  // ---- Badan Elias: meja -> pintu -> meja -> pintu -> koridor ----
  // Titik pakai: duduk kaki [-0.34,-0.46] hadap 2.35 (pelvis di kursi,
  // badan timur kursi, jauh dari daun meja); berdiri meja [-0.12,-0.18]
  // timur kursi; lane jalan z=-0.45; pintu [0.80,-0.45]; jongkok kunci
  // [0.80,-0.62]. Daun pintu membuka menyapu kuadran barat daya engsel,
  // jadi sebelum membuka ia mundur ke [0.85,-0.85], keluar jalur timur.
  const badanE = rangkai('elias', [
    { mulai: 0, gerak: duduk('elias', { di: [-0.85, -0.70], hadap: 3.10, tinggi: 0.421, bangun: S.s02 + 3.00, lama: 0.9 }) },
    { mulai: S.s02 + 4.00, gerak: langkah('elias', { dari: [-0.85, -0.70], ke: [-0.45, -0.48], hadap: 2.85, lama: 1.3 }) },
    { mulai: S.s03 + 0.45, gerak: putar('elias', { di: [-0.45, -0.48], hadap: [2.85, 1.45], lama: 0.90 }) },
    { mulai: S.s03 + 1.25, gerak: jalan('elias', { dari: [-0.45, -0.48], ke: [1.30, -0.44], lama: 1.95 }) },
    { mulai: S.s03 + 3.15, gerak: putar('elias', { di: [1.30, -0.44], hadap: [1.45, 0.10], lama: 0.85 }) },
    { mulai: S.s04 + 1.90, gerak: langkah('elias', { dari: [1.30, -0.44], ke: [1.05, -0.68], hadap: 0.10, lama: 0.8 }) },
    { mulai: S.s05 + 0.35, gerak: langkah('elias', { dari: [1.05, -0.68], ke: [1.15, -0.85], hadap: 0.10, lama: 0.8 }) },
    { mulai: S.s05 + 1.25, lebur: 0.3, gerak: jongkok('elias', { di: [1.15, -0.85], hadap: 0.10, mulai: 0, lama: 0.8, bangun: 2.45 }) },
    { mulai: S.s06 + 0.95, gerak: putar('elias', { di: [1.15, -0.85], hadap: [0.10, -1.35], lama: 0.95 }) },
    { mulai: S.s06 + 1.85, gerak: jalan('elias', { dari: [1.15, -0.85], ke: [-0.20, -0.50], lama: 1.70 }) },
    { mulai: S.s06 + 3.50, gerak: putar('elias', { di: [-0.20, -0.50], hadap: [-1.35, -2.95], lama: 1.05 }) },
    { mulai: S.s07 + 0.25, gerak: putar('elias', { di: [-0.20, -0.50], hadap: [-2.95, -4.55], lama: 1.4 }) },
    { mulai: S.s08 + 0.25, gerak: jalan('elias', { dari: [-0.20, -0.50], lewat: [[0.40, -0.75]], ke: [1.32, -0.44], lama: 1.8 }) },
    { mulai: S.s08 + 2.05, gerak: putar('elias', { di: [1.32, -0.44], hadap: [1.45, 0.10], lama: 0.90 }) },
    { mulai: S.s09 + 0.25, gerak: langkah('elias', { dari: [1.32, -0.44], ke: [1.15, -0.85], hadap: 0.10, lama: 0.8 }) },
    { mulai: S.s09 + 1.10, lebur: 0.3, gerak: jongkok('elias', { di: [1.15, -0.85], hadap: 0.10, mulai: 0, lama: 0.8, bangun: 2.45 }) },
    { mulai: S.s09 + 4.35, gerak: putar('elias', { di: [1.15, -0.85], hadap: [0.10, -1.35], lama: 0.95 }) },
    { mulai: S.s10 + 0.10, gerak: jalan('elias', { dari: [1.15, -0.85], lewat: [[0.60, -0.92]], ke: [-0.20, -0.50], lama: 1.7 }) },
    { mulai: S.s10 + 1.70, gerak: putar('elias', { di: [-0.20, -0.50], hadap: [-1.35, -2.95], lama: 1.15 }) },
    { mulai: S.s12 + 0.05, gerak: putar('elias', { di: [-0.20, -0.50], hadap: [-2.95, -4.40], lama: 1.15 }) },
    { mulai: S.s12 + 1.15, gerak: jalan('elias', { dari: [-0.20, -0.50], ke: [1.30, -0.44], lama: 1.75 }) },
    { mulai: S.s12 + 2.85, gerak: putar('elias', { di: [1.30, -0.44], hadap: [1.45, 0.10], lama: 0.7 }) },
    // Mundur keluar sapuan daun sebelum pintu membuka, lalu keluar jalur timur.
    { mulai: S.s12 + 3.35, gerak: langkah('elias', { dari: [1.30, -0.44], ke: [1.52, -1.08], hadap: 0.10, lama: 1.2 }) },
    { mulai: S.s13 + 1.00, gerak: jalan('elias', { dari: [1.52, -1.08], lewat: [[1.15, -0.35], [1.13, 0.35], [0.90, 0.72]], ke: [0.65, 0.85], lama: 2.10 }) },
    { mulai: S.s13 + 3.00, gerak: putar('elias', { di: [0.65, 0.85], hadap: [-1.03, -3.05], lama: 1.45 }) },
    { mulai: S.s13 + 4.45, gerak: langkah('elias', { dari: [0.65, 0.85], ke: [1.15, 0.62], hadap: -3.05, lama: 0.85 }) },
    { mulai: S.s14 + 0.35, gerak: langkah('elias', { dari: [1.15, 0.62], ke: [1.15, 0.80], hadap: -3.05, lama: 0.6 }) },
    { mulai: S.s14 + 1.00, lebur: 0.3, gerak: jongkok('elias', { di: [1.15, 0.80], hadap: -3.05, mulai: 0, lama: 0.9, bangun: 2.60 }) },
    { mulai: S.s15 + 0.80, gerak: putar('elias', { di: [1.15, 0.80], hadap: [-3.05, -2.85], lama: 0.65 }) },
    { mulai: S.s15 + 1.50, gerak: langkah('elias', { dari: [1.15, 0.80], ke: [0.58, 0.68], hadap: -2.95, lama: 0.9 }) },
    { mulai: S.s15 + 4.25, gerak: langkah('elias', { dari: [0.58, 0.68], ke: [1.05, 0.60], hadap: -3.00, lama: 0.85 }) },
  ]);

  // ---- Badan Elias_luar: menunggu jauh di koridor timur (di luar bingkai
  // kamera ruang) dengan telepon di telinga kiri; ke pintu hanya untuk
  // ketukan s04, kunci s05, masuk s13, lalu meja dan duduk s16. ----
  const badanL = rangkai('elias_luar', [
    { mulai: 0, gerak: berdiri('elias_luar', { di: [1.80, 1.45], hadap: -2.60 }) },
    { mulai: S.s03 + 2.60, gerak: langkah('elias_luar', { dari: [1.80, 1.45], ke: [1.15, 0.58], hadap: -2.95, lama: 1.6 }) },
    { mulai: S.s04 + 1.95, gerak: langkah('elias_luar', { dari: [1.15, 0.58], ke: [1.15, 0.80], hadap: -3.00, lama: 0.65 }) },
    { mulai: S.s05 + 0.35, lebur: 0.3, gerak: jongkok('elias_luar', { di: [1.15, 0.80], hadap: -3.05, mulai: 0, lama: 0.9, bangun: 2.60 }) },
    { mulai: S.s06 + 0.35, gerak: langkah('elias_luar', { dari: [1.15, 0.80], ke: [1.80, 1.45], hadap: -2.40, lama: 1.6 }) },
    { mulai: S.s11 + 0.60, gerak: langkah('elias_luar', { dari: [1.80, 1.45], ke: [0.45, 0.62], hadap: -3.00, lama: 2.45 }) },
    { mulai: S.s12 + 0.30, gerak: langkah('elias_luar', { dari: [0.45, 0.62], ke: [1.35, 1.15], hadap: -3.00, lama: 1.65 }) },
    // Masuk jalur barat sesudah elias keluar jalur timur; daun menutup sesudah lewat.
    { mulai: S.s13 + 2.70, gerak: jalan('elias_luar', { dari: [1.35, 1.15], lewat: [[1.15, 0.45], [1.15, -0.55]], ke: [1.42, -1.08], lama: 2.15 }) },
    { mulai: S.s13 + 4.80, gerak: putar('elias_luar', { di: [1.42, -1.08], hadap: [2.72, 0.10], lama: 1.75 }) },
    { mulai: S.s14 + 1.65, gerak: langkah('elias_luar', { dari: [1.42, -1.08], ke: [1.30, -0.44], hadap: 0.10, lama: 1.20 }) },
    { mulai: S.s14 + 2.85, gerak: langkah('elias_luar', { dari: [1.30, -0.44], ke: [1.15, -0.85], hadap: 0.10, lama: 0.85 }) },
    { mulai: S.s14 + 3.80, lebur: 0.10, gerak: jongkok('elias_luar', { di: [1.15, -0.85], hadap: 0.10, mulai: 0, lama: 0.8, bangun: 2.20 }) },
    { mulai: S.s15 + 2.80, gerak: putar('elias_luar', { di: [1.15, -0.85], hadap: [0.10, -1.35], lama: 0.95 }) },
    { mulai: S.s15 + 3.70, gerak: jalan('elias_luar', { dari: [1.15, -0.85], ke: [-0.20, -0.50], lama: 1.60 }) },
    { mulai: S.s15 + 5.15, gerak: putar('elias_luar', { di: [-0.20, -0.50], hadap: [-1.35, -2.95], lama: 1.15 }) },
    { mulai: S.s16 + 1.05, gerak: langkah('elias_luar', { dari: [-0.20, -0.50], ke: [-0.35, -0.52], hadap: -2.95, lama: 0.65 }) },
    { mulai: S.s16 + 1.75, gerak: putar('elias_luar', { di: [-0.35, -0.52], hadap: [-2.95, -3.18], lama: 0.45 }) },
    { mulai: S.s16 + 2.05, gerak: langkah('elias_luar', { dari: [-0.35, -0.52], ke: [-0.55, -0.64], hadap: 3.10, lama: 0.79 }) },
    { mulai: S.s16 + 2.95, gerak: langkah('elias_luar', { dari: [-0.55, -0.64], ke: [-0.85, -0.64], hadap: 3.10, lama: 0.65 }) },
    { mulai: S.s16 + 3.50, lebur: 0.40, gerak: duduk('elias_luar', { di: [-0.85, -0.64], hadap: 3.10, tinggi: 0.421, mulai: 0, lama: 0.40 }) },
  ]);

  // Titik menempel badan relatif pelvis (sway ikut): x ke kiri, z ke depan.
  // Dulu relatif akar/kaki sehingga saat duduk titik dada masuk ke monitor.
  const lokal = (badan, p) => (t) => {
    const b = badan.at(t), r = b.akar, sw = b.P.sway ?? { x: 0, y: 0, z: 0 };
    const c = Math.cos(r.yaw), s = Math.sin(r.yaw);
    const rot = (x, z) => [x * c + z * s, -x * s + z * c];
    const [px, pz] = rot(sw.x, sw.z), [ox, oz] = rot(p[0], p[2]);
    return [r.x + px + ox, p[1] + Math.min(0, sw.y), r.z + pz + oz];
  };
  const telingaKiriE = lokal(badanE, [0.30, 1.50, 0.02]);
  const telingaKananE = lokal(badanE, [-0.34, 1.50, 0.02]);
  const telingaKiriL = lokal(badanL, [0.30, 1.50, 0.02]);
    const sakuKiriE = lokal(badanE, [0.36, 0.98, 0.22]);
  const sakuKiriL = lokal(badanL, [0.36, 0.98, 0.22]);
  const istirahatKananE = lokal(badanE, [-0.32, 1.10, 0.02]);
  const istirahatKiriE = lokal(badanE, [0.36, 1.10, 0.08]);
  const istirahatKananL = lokal(badanL, [-0.32, 1.10, 0.02]);
  const istirahatKiriL = lokal(badanL, [0.32, 1.10, 0.02]);
  const IST_KANAN = { jari: [0, -1, 0.2], telapak: [-1, 0, 0], genggam: 0.15 };
  const IST_KIRI = { jari: [0, -1, 0.2], telapak: [1, 0, 0], genggam: 0.15 };
  // Ujung pensil menulis dua baris pendek di atas catatan yang sama.
  const tulis = (t) => {
    const p = seg(t, S.s11 + 1.95, S.s11 + 3.30), baris = p < 0.55 ? 0 : 1;
    const q = baris ? (p - 0.55) / 0.45 : p / 0.55;
    return [-0.37 + 0.12 * q, 0.92, -1.01 + baris * 0.06 + 0.003 * Math.sin(p * 20)];
  };

  // ---- Tangan Elias (selalu bersambung lewat titik istirahat) ----
  const kananE = jadwalTangan([
    { mulai: -1, tiba: -0.5, ke: P.tepiMeja, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
    // Catatan digeser tangan kanan (sisi timur) di permukaan meja.
    { mulai: S.s02 + 0.55, tiba: S.s02 + 0.90, ke: P.catatan, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s02 + 1.05, tiba: S.s02 + 1.60, ke: P.catatanTulis, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s02 + 2.55, tiba: S.s02 + 2.95, ke: P.tepiMeja, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
    { mulai: S.s02 + 3.10, tiba: S.s02 + 3.50, ke: istirahatKananE, ...IST_KANAN },
    // Telepon meja di telinga kanan; tangan kiri bebas untuk pintu/kunci.
    { mulai: S.s06 + 4.35, tiba: S.s06 + 4.65, ke: P.teleponMeja, jari: [0, 0, -1], telapak: [0, -1, 0.2], genggam: 0.75, tebal: 0.035 },
    { mulai: S.s06 + 4.80, tiba: S.s07 + 0.20, ke: telingaKananE, jari: [0, 1, 0.1], telapak: [-0.7, 0, 0.7], genggam: 0.8, tebal: 0.035 },
    { mulai: S.s10 + 2.60, tiba: S.s10 + 3.00, ke: P.teleponMeja, jari: [0, 0, -1], telapak: [0, -1, 0.2], genggam: 0.75, tebal: 0.035 },
    { mulai: S.s10 + 3.15, tiba: S.s10 + 3.45, ke: P.catatanTulis, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s10 + 3.60, tiba: S.s10 + 3.90, ke: P.logbookTepi, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s10 + 4.05, tiba: S.s10 + 4.40, ke: P.catatanTulis, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s11 + 1.15, tiba: S.s11 + 1.50, ke: P.pensil, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.8, tebal: 0.01 },
    { mulai: S.s11 + 1.65, tiba: S.s11 + 1.90, ke: tulis, jari: [0.25, -1, 0.35], telapak: [-0.6, -0.4, 0], genggam: 0.85, tebal: 0.01 },
    { mulai: S.s11 + 3.25, tiba: S.s11 + 3.55, ke: P.pensil, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.7, tebal: 0.01 },
    { mulai: S.s11 + 3.65, tiba: S.s11 + 4.05, ke: istirahatKananE, ...IST_KANAN },
    { mulai: S.s13 + 4.85, tiba: S.s14 + 0.20, ke: ketuk(TITIK_KETUK, S.s14 + 0.20), jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.9 },
    { mulai: S.s14 + 0.42, tiba: S.s14 + 0.80, ke: istirahatKananE, ...IST_KANAN },
    { mulai: S.s14 + 1.25, tiba: S.s14 + 1.60, ke: [1.12, 0.40, 0.48], jari: [0, -1, -0.4], telapak: [0, 0, 1], genggam: 0.6, tebal: 0.012 },
    { mulai: S.s14 + 1.70, tiba: S.s14 + 2.55, ke: [1.14, 0.38, 0.30], jari: [0, -1, -0.4], telapak: [0, 0, 1], genggam: 0.5, tebal: 0.012 },
    { mulai: S.s14 + 3.00, tiba: S.s14 + 3.45, ke: istirahatKananE, ...IST_KANAN },
    { mulai: S.s15 + 4.85, tiba: S.s16 + 0.35, ke: ketuk(TITIK_KETUK, S.s16 + 0.35), jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.9 },
    { mulai: S.s16 + 0.95, tiba: S.s16 + 1.40, ke: istirahatKananE, ...IST_KANAN },
  ]);
  const kiriE = jadwalTangan([
    { mulai: -1, tiba: -0.5, ke: P.tepiMejaKiri, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
    { mulai: S.s02 + 2.55, tiba: S.s02 + 2.95, ke: P.tepiMejaKiri, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
    { mulai: S.s02 + 3.10, tiba: S.s02 + 3.50, ke: istirahatKiriE, ...IST_KIRI },
    { mulai: S.s03 + 3.30, tiba: S.s03 + 3.70, ke: thumbturnT, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.8, tebal: 0.02 },
    { mulai: S.s03 + 3.85, tiba: S.s04 + 0.10, ke: istirahatKiriE, ...IST_KIRI },
    { mulai: S.s08 + 2.85, tiba: S.s08 + 3.20, ke: goyang(() => gagangT, S.s08 + 3.20, S.s08 + 3.75), jari: [-1, 0, 0], telapak: [0, -1, 0], genggam: 0.85, tebal: 0.03 },
    { mulai: S.s08 + 3.85, tiba: S.s09 + 0.25, ke: istirahatKiriE, ...IST_KIRI },
    { mulai: S.s09 + 1.60, tiba: S.s09 + 2.00, ke: P.kunciLantai, jari: [0, -1, 0.3], telapak: [0, 0, -1], genggam: 0.8, tebal: 0.012 },
    { mulai: S.s09 + 2.15, tiba: S.s09 + 2.60, ke: sakuKiriE, jari: [0, -1, 0.3], telapak: [-1, 0, 0], genggam: 0.7 },
    { mulai: S.s10 + 1.90, tiba: S.s10 + 2.30, ke: istirahatKiriE, ...IST_KIRI },
    { mulai: S.s12 + 3.05, tiba: S.s12 + 3.35, ke: thumbturnT, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.8, tebal: 0.02 },
    { mulai: S.s12 + 3.42, tiba: S.s12 + 3.56, ke: gagangT, jari: [-1, 0, 0], telapak: [0, -1, 0], genggam: 0.85, tebal: 0.03 },
    { mulai: S.s12 + 3.57, tiba: S.s12 + 3.82, ke: istirahatKiriE, ...IST_KIRI },
    { mulai: S.s15 + 3.15, tiba: S.s15 + 3.55, ke: P.teleponKoridor, jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.75, tebal: 0.035 },
    { mulai: S.s15 + 3.65, tiba: S.s15 + 4.05, ke: telingaKiriE, jari: [0, 1, 0.1], telapak: [0.83, 0, 0.56], genggam: 0.8, tebal: 0.035 },
  ]);

  // ---- Tangan Elias_luar: telepon telinga kiri, tangan kanan bebas ----
  const kananL = jadwalTangan([
    { mulai: -1, tiba: -0.5, ke: istirahatKananL, ...IST_KANAN },
    { mulai: S.s04 + 0.30, tiba: S.s04 + 0.65, ke: ketuk(TITIK_KETUK, S.s04 + 0.65), jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.9 },
    { mulai: S.s04 + 1.95, tiba: S.s04 + 2.40, ke: istirahatKananL, ...IST_KANAN },
    { mulai: S.s05 + 1.00, tiba: S.s05 + 1.35, ke: [1.12, 0.40, 0.48], jari: [0, -1, -0.4], telapak: [0, 0, 1], genggam: 0.6, tebal: 0.012 },
    { mulai: S.s05 + 1.45, tiba: S.s05 + 2.35, ke: [1.14, 0.38, 0.30], jari: [0, -1, -0.4], telapak: [0, 0, 1], genggam: 0.5, tebal: 0.012 },
    { mulai: S.s05 + 2.35, tiba: S.s05 + 2.80, ke: istirahatKananL, ...IST_KANAN },
    { mulai: S.s16 + 3.55, tiba: S.s16 + 4.10, ke: P.tepiMeja, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
  ]);
  const kiriL = jadwalTangan([
    { mulai: -1, tiba: -0.5, ke: telingaKiriL, jari: [0, 1, 0.1], telapak: [1, 0, 0.14], genggam: 0.8, tebal: 0.035 },
    { mulai: S.s11 + 2.75, tiba: S.s11 + 3.15, ke: P.teleponKoridor, jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.75, tebal: 0.035 },
    { mulai: S.s11 + 3.25, tiba: S.s11 + 3.70, ke: istirahatKiriL, ...IST_KIRI },
    { mulai: S.s14 + 2.30, tiba: S.s14 + 2.70, ke: thumbturnT, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.8, tebal: 0.02 },
    { mulai: S.s14 + 2.80, tiba: S.s14 + 3.15, ke: istirahatKiriL, ...IST_KIRI },
    { mulai: S.s15 + 0.10, tiba: S.s15 + 0.55, ke: P.kunciLantai, jari: [0, -1, 0.3], telapak: [0, 0, -1], genggam: 0.8, tebal: 0.012 },
    { mulai: S.s15 + 0.65, tiba: S.s15 + 1.15, ke: sakuKiriL, jari: [0, -1, 0.3], telapak: [-1, 0, 0], genggam: 0.7 },
    { mulai: S.s15 + 1.90, tiba: S.s15 + 2.35, ke: istirahatKiriL, ...IST_KIRI },
    { mulai: S.s16 + 1.25, tiba: S.s16 + 1.65, ke: P.catatanTulis, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.2, tebal: 0.008 },
    { mulai: S.s16 + 1.85, tiba: S.s16 + 2.20, ke: istirahatKiriL, ...IST_KIRI },
    { mulai: S.s16 + 3.55, tiba: S.s16 + 4.10, ke: P.tepiMejaKiri, jari: [0, 0, -1], telapak: [0, -1, 0], genggam: 0.15 },
  ]);

  // ---- Akting: condong/angguk kecil; besar hanya saat meraih meja dari jauh ----
  const condongE = garis([[0, 0.06], [S.s02 + 0.8, 0.08], [S.s03 + 3.6, 0.14], [S.s04 + 0.7, 0.02], [S.s05 + 1.6, 0.10], [S.s06 + 4.6, 0.34], [S.s07 + 0.3, 0.06], [S.s08 + 3.2, 0.10], [S.s09 + 1.9, 0.12], [S.s10 + 3.2, 0.34], [S.s11 + 1.8, 0.36], [S.s11 + 3.6, 0.14], [S.s12 + 3.4, 0.14], [S.s14 + 1.9, 0.10], [S.s15 + 3.5, 0.06], [total, 0.04]]);
  const anggukE = garis([[0, 0.05], [S.s02 + 1.2, 0.08], [S.s04 + 0.7, -0.02], [S.s06 + 4.6, 0.10], [S.s09 + 1.9, 0.12], [S.s10 + 3.2, 0.14], [S.s11 + 1.8, 0.15], [S.s14 + 1.9, 0.12], [total, 0.02]]);
  const condongL = garis([[0, 0.03], [S.s04 + 0.7, 0.10], [S.s05 + 1.8, 0.10], [S.s06 + 1.2, 0.03], [S.s14 + 1.7, 0.14], [S.s15 + 0.4, 0.12], [S.s16 + 1.4, 0.30], [S.s16 + 2.0, 0.05], [total, 0.07]]);
  const anggukL = garis([[0, 0.02], [S.s05 + 1.8, 0.12], [S.s15 + 0.4, 0.12], [S.s16 + 0.7, 0.12], [total, 0.10]]);
  const tenagaE = garis([[0, 0.30], [S.s02 + 1.2, 0.45], [S.s03 + 3.4, 0.55], [S.s04 + 0.7, 0.20],
    [S.s05 + 1.8, 0.45], [S.s06 + 4.6, 0.50], [S.s08 + 3.2, 0.60], [S.s09 + 2.2, 0.50], [S.s10 + 3.0, 0.40],
    [S.s11 + 1.8, 0.35], [S.s12 + 3.0, 0.55], [S.s13 + 4.2, 0.55], [S.s14 + 1.8, 0.40], [total, 0.35]]);
  const tenagaL = garis([[0, 0.30], [S.s04 + 0.7, 0.45], [S.s05 + 1.8, 0.40], [S.s06 + 1.2, 0.28],
    [S.s12 + 3.0, 0.50], [S.s13 + 3.3, 0.40], [S.s14 + 2.2, 0.40], [S.s15 + 3.8, 0.35], [total, 0.45]]);

  const lihatE = [
    [0, P.jam], [0.30, P.logbookTepi], [1.7, P.catatanTulis], [S.s02 + 0.35, P.catatanTulis],
    [S.s02 + 2.9, P.kacaPintu], [S.s03 + 2.8, [1.48, 0.88, -0.07]], [S.s04 + 0.55, [1.48, 1.02, -0.07]],
    [S.s04 + 1.6, P.kacaPintu], [S.s05 + 0.9, P.bawahPintu], [S.s05 + 1.9, P.kacaPintu],
    [S.s06 + 0.35, P.teleponMeja], [S.s06 + 3.2, P.monitor], [S.s07 + 0.25, P.kacaPintu],
    [S.s08 + 0.4, [1.48, 1.02, -0.07]], [S.s08 + 3.8, P.monitor],
    [S.s09 + 0.10, P.kacaPintu], [S.s09 + 0.85, P.kunciLantai], [S.s09 + 1.9, P.monitor], [S.s10 + 2.4, P.catatanTulis],
    [S.s10 + 3.5, P.logbookTepi], [S.s10 + 4.1, P.catatanTulis], [S.s11 + 0.95, P.pensil],
    [S.s11 + 1.6, P.catatanTulis], [S.s11 + 3.6, P.kacaPintu], [S.s12 + 2.4, [1.48, 0.88, -0.07]],
    [S.s13 + 0.8, 'elias_luar'], [S.s13 + 4.1, P.kacaPintu],
    [S.s14 + 1.2, P.bawahPintu], [S.s14 + 2.6, P.kacaPintu], [S.s15 + 1.9, P.teleponKoridor],
    [S.s15 + 3.4, P.kacaPintu], [S.s15 + 4.7, P.kacaPintu],
  ];
  const lihatL = [
    [0, P.kacaPintu], [S.s04 + 0.5, [0.85, 1.35, 0]], [S.s05 + 0.9, P.bawahPintu],
    [S.s06 + 3.2, 'elias'], [S.s09 + 0.9, P.cctvKoridor], [S.s09 + 3.4, 'elias'],
    [S.s11 + 1.8, P.teleponKoridor], [S.s12 + 3.2, P.kacaPintu], [S.s13 + 3.6, [1.48, 0.88, -0.07]],
    [S.s14 + 1.4, P.bawahPintu], [S.s14 + 2.4, P.kunciLantai],
    [S.s15 + 0.7, P.kacaPintu], [S.s15 + 3.8, P.catatanTulis],
    [S.s16 + 1.8, P.jam], [S.s16 + 3.0, P.catatanTulis],
  ];
  const mukaE = [
    [0, 'netral'], [0.7, 'curiga', 0.4], [S.s02 + 1.1, 'kaget', 0.25], [S.s02 + 2.8, 'takut', 0.4],
    [S.s03 + 3.2, 'curiga', 0.3], [S.s04 + 0.7, 'kaget', 0.12], [S.s04 + 1.5, 'takut', 0.5],
    [S.s05 + 1.9, 'kaget', 0.2], [S.s06 + 3.2, 'curiga', 0.3], [S.s07 + 1.6, 'takut', 0.35],
    [S.s08 + 3.0, 'marah', 0.3], [S.s09 + 2.3, 'kaget', 0.2], [S.s10 + 2.2, 'takut', 0.45],
    [S.s11 + 1.6, 'curiga', 0.6], [S.s12 + 3.3, 'kaget', 0.2], [S.s13 + 2.2, 'takut', 0.3],
    [S.s13 + 4.2, 'marah', 0.25], [S.s14 + 2.0, 'curiga', 0.6], [S.s15 + 4.55, 'takut', 0.4],
  ];
  const mukaL = [
    [0, 'curiga'], [S.s04 + 0.7, 'netral', 0.4], [S.s06 + 3.2, 'curiga', 0.3],
    [S.s09 + 1.3, 'netral', 0.5], [S.s11 + 3.6, 'curiga', 0.4], [S.s12 + 3.3, 'kaget', 0.2],
    [S.s13 + 2.2, 'takut', 0.5], [S.s14 + 2.5, 'curiga', 0.5], [S.s15 + 0.7, 'kaget', 0.15],
    [S.s15 + 2.4, 'takut', 0.5], [S.s16 + 1.9, 'curiga', 0.5], [S.s16 + 3.4, 'kaget', 0.35],
  ];

  // ---- Keadaan dunia ----
  const kunciK = (t) => {
    if (t < S.s05 + 1.45) return -1;
    if (t < S.s05 + 2.40) return seg(t, S.s05 + 1.45, S.s05 + 2.40);
    if (t < S.s09 + 2.05) return 1;
    if (t < S.s14 + 1.55) return -1;
    if (t < S.s14 + 2.45) return seg(t, S.s14 + 1.55, S.s14 + 2.45);
    if (t < S.s15 + 0.60) return 1;
    return -1;
  };
  const monitorK = (t) => {
    let v = 0.35 + 0.20 * seg(t, S.s03 + 0.4, S.s03 + 1.2) - 0.20 * seg(t, S.s04 + 0.7, S.s05);
    v += 0.65 * seg(t, S.s09 + 1.7, S.s09 + 2.3) - 0.30 * seg(t, S.s11 + 0.8, S.s11 + 1.6);
    v -= 0.35 * seg(t, S.s13, S.s14);
    const kedip = 0.05 * Math.sin(t * 23) * seg(t, S.s09 + 2.3, S.s09 + 2.6) * (1 - seg(t, S.s10, S.s10 + 0.5));
    return jepit(v + kedip);
  };
  const lampuK = (t) => {
    let v = 1;
    for (const a of [S.s04 + 0.65, S.s14 + 0.20, S.s16 + 0.35]) {
      const x = t - a; if (x > 0 && x < 0.55) v -= 0.45 * Math.sin(Math.PI * x / 0.55) * (0.7 + 0.3 * Math.sin(x * 47));
    }
    v -= 0.18 * seg(t, S.s11 + 1.2, S.s11 + 1.8) * (1 - seg(t, S.s11 + 3.2, S.s12));
    return jepit(v);
  };
  const teleponK = (t) => jepit(
    seg(t, S.s06 + 0.20, S.s06 + 0.35) * (1 - seg(t, S.s06 + 2.95, S.s06 + 3.15))
    + seg(t, S.s15 + 1.85, S.s15 + 2.00) * (1 - seg(t, S.s15 + 2.30, S.s15 + 2.50)));
  const denyut = (t, a, b) => seg(t, a, a + 0.08) * (1 - seg(t, b - 0.12, b));
  const terkunciK = (t) => jepit(
    seg(t, S.s03 + 3.65, S.s03 + 3.90) - seg(t, S.s12 + 3.35, S.s12 + 3.55)
     + seg(t, S.s14 + 2.55, S.s14 + 2.80));
  const ketukK = (t) => jepit(
    denyut(t, S.s04 + 0.65, S.s04 + 1.90) + denyut(t, S.s14 + 0.20, S.s14 + 0.70)
    + denyut(t, S.s16 + 0.35, S.s16 + 0.90));
  const gagangK = (t) => jepit(
    denyut(t, S.s08 + 3.20, S.s08 + 3.75) + denyut(t, S.s12 + 3.55, S.s12 + 3.75));
  const gemetarE = (t) => jepit(
    0.85 * seg(t, S.s04 + 0.7, S.s04 + 0.95) * (1 - seg(t, S.s05 + 0.3, S.s05 + 0.9))
    + 0.55 * seg(t, S.s08 + 3.3, S.s08 + 3.6) * (1 - seg(t, S.s08 + 4.0, S.s09 + 0.2))
    + 0.6 * seg(t, S.s13 + 4.1, S.s13 + 4.4) * (1 - seg(t, S.s13 + 4.9, S.s14 + 0.2)));
  const gemetarL = (t) => jepit(
    0.7 * seg(t, S.s15 + 0.7, S.s15 + 0.95) * (1 - seg(t, S.s15 + 1.6, S.s15 + 2.2))
    + 0.5 * seg(t, S.s13 + 1.9, S.s13 + 2.2) * (1 - seg(t, S.s13 + 2.9, S.s13 + 3.5)));

  const bawaE = (t) => {
    const b = [];
    if (t >= S.s06 + 4.70 && t < S.s10 + 3.00)
      b.push({ benda: 'gagang-telepon-meja', tangan: 'kanan', di: [0, 0.03, 0], putar: [0.3, 0, 0.7] });
    if (t >= S.s09 + 2.05 && t < S.s09 + 2.60)
      b.push({ benda: 'kunci', tangan: 'kiri', di: [0, 0.05, 0.01], putar: [0.4, 0, 0.2] });
    if (t >= S.s11 + 1.55 && t < S.s11 + 3.55)
      b.push({ benda: 'pensil', tangan: 'kanan', di: [0, 0.07, 0.01], putar: [1.1, 0, 0.3] });
    if (t >= S.s15 + 3.50)
      b.push({ benda: 'gagang-telepon-koridor', tangan: 'kiri', di: [0, 0.03, 0], putar: [0.3, 0, -0.7] });
    return b;
  };
  const bawaL = (t) => {
    const b = [];
    if (t < S.s11 + 3.15)
      b.push({ benda: 'gagang-telepon-koridor', tangan: 'kiri', di: [0, 0.03, 0], putar: [0.3, 0, -0.7] });
    if (t >= S.s15 + 0.60 && t < S.s15 + 1.15)
      b.push({ benda: 'kunci', tangan: 'kiri', di: [0, 0.05, 0.01], putar: [0.4, 0, 0.2] });
    return b;
  };

  return {
    benturan: [
      { di: S.s04 + 0.65, pada: [1.15, 1.35, 0], arah: [0, 0.15, -1], kuat: 0.28, serpih: false, debu: false, guncang: 0.7 },
      { di: S.s13 + 4.80, pada: [1.15, 1.05, 0], arah: [0, 0.2, -1], kuat: 0.72, serpih: false, debu: { jumlah: 6 }, guncang: 1 },
    ],
    at: (t) => { const kunciSaku = t >= S.s15 + 0.60 ? sakuKiriL(t) : null; return {
      tokoh: {
        elias: {
          tubuh: badanE, lihat: lihatE, muka: mukaE,
          condong: [condongE(t), 0, 0],
          angguk: anggukE(t), miring: 0.004 * Math.sin(t * 0.9 + 1),
          bahu: 0.35 * seg(t, S.s04 + 0.7, S.s04 + 1.0) * (1 - seg(t, S.s05, S.s05 + 0.8)),
          tenaga: tenagaE(t) * 0.045, gemetar: gemetarE(t) * 0.5, keras: 1.25,
          kanan: kananE(t), kiri: kiriE(t), bawa: bawaE(t),
        },
        elias_luar: {
          tubuh: badanL, lihat: lihatL, muka: mukaL,
          condong: [condongL(t), 0, 0], angguk: anggukL(t),
          miring: 0.004 * Math.sin(t * 0.8 + 2.4),
          bahu: 0.3 * seg(t, S.s15 + 0.7, S.s15 + 1.0) * (1 - seg(t, S.s15 + 1.8, S.s15 + 2.4)),
          tenaga: tenagaL(t) * 0.045, gemetar: gemetarL(t) * 0.5, keras: 1.2,
          kanan: kananL(t), kiri: kiriL(t), bawa: bawaL(t),
        },
      },
      dunia: {
        pintu: pintuK(t), kunci: jepit(kunciK(t)), kunciTampil: kunciSaku ? false : kunciK(t) >= 0,
        kunciX: kunciSaku?.[0], kunciZ: kunciSaku?.[2],
        monitor: monitorK(t), monitor2: monitorK(t) * 0.85,
        lampu: lampuK(t), lampuKoridor: 1, telepon: teleponK(t),
        terkunci: terkunciK(t), ketuk: ketukK(t), gagang: gagangK(t), jamMenit: 0,
        teleponAngkat: seg(t, S.s06 + 4.55, S.s06 + 4.80) * (1 - seg(t, S.s10 + 2.75, S.s10 + 3.00)),
        teleponKoridor: 0,
        teleponKoridorAngkat: jepit(
          (1 - seg(t, S.s11 + 2.90, S.s11 + 3.15))
          + seg(t, S.s15 + 3.30, S.s15 + 3.55)),
        catatan: seg(t, S.s02 + 1.05, S.s02 + 1.60),
        halaman: seg(t, S.s10 + 3.60, S.s10 + 4.15),
        pensil: seg(t, S.s11 + 1.90, S.s11 + 3.25) * (1 - seg(t, S.s11 + 3.30, S.s11 + 3.55)),
      },
    }; },
  };
};
