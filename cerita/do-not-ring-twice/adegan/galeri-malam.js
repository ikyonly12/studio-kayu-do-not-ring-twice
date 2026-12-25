// Adegan galeri-malam: satu waktu menerus 0..63,3 dtk untuk shot s01..s17.
// Denah: patung [0,-0.35] di pedestal 1,18 m, pintu+bel belakang kiri,
// lemari kaca kanan (gagang di ujung kanan depan), lemari tinggi kanan belakang
// (pintu kiri membuka ke barat), tirai kiri depan (tirai=1 bergeser ke timur menutup).
// Eli mengelilingi patung searah jarum cerita; Mara di dalam lemari sampai s14,
// kunci perak di tangan kanannya sejak awal, berpindah ke Eli di s17.
// Senter lampu pegang eli.kiri: tangan kiri selalu menggenggam, berkas diarahkan
// lewat cahaya.lampu.senter.ke; padam saat Eli bersembunyi (akhir s11..s13).
import {
  ARAH, PINTU, BEL, LEMARI_KACA, ALAS_KUNCI, LEMARI_TINGGI, TIRAI, JEJAK,
  WAJAH_PATUNG, GAGANG_KACA, GAGANG_LEMARI, pergelanganPatung,
} from '../dunia.js';

export default (A) => {
  const { berdiri, jalan, jongkok, putar, rangkai, ucap, mulai, halus, jepit, campur } = A;
  const l01 = ucap('l01'), l02 = ucap('l02'), l03 = ucap('l03'), l04 = ucap('l04'),
    l05 = ucap('l05'), l06 = ucap('l06'), l07 = ucap('l07'), l08 = ucap('l08'),
    l09 = ucap('l09'), l10 = ucap('l10'), l11 = ucap('l11'), l12 = ucap('l12'),
    l13 = ucap('l13'), l14 = ucap('l14'), l15 = ucap('l15'), l16 = ucap('l16'),
    l17 = ucap('l17');
  const s06 = mulai('s06'), s07 = mulai('s07'), s08 = mulai('s08'), s11 = mulai('s11'),
    s13 = mulai('s13'), s14 = mulai('s14'), s17 = mulai('s17');

  // ---------- penolong waktu & titik ----------
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const denyut = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
  const lerp3 = (a, b, k) => [campur(a[0], b[0], k), campur(a[1], b[1], k), campur(a[2], b[2], k)];
  const tambah = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const arahKe = (dari, ke) => { const d = [ke[0] - dari[0], ke[1] - dari[1], ke[2] - dari[2]]; const n = Math.hypot(...d) || 1; return d.map((v) => v / n); };
  // Jadwal titik [[detik, [x,y,z]], ...] dengan peralihan halus antar kunci.
  const jadwalTitik = (K) => (t) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i][0]) return lerp3(K[i - 1][1], K[i][1], seg(t, K[i - 1][0], K[i][0]));
    }
    return K[K.length - 1][1];
  };
  // Jadwal pose tangan [[detik, {ke,jari,telapak,genggam,k,tebal}], ...].
  const jadwalPose = (K) => (t) => {
    let a = K[0], b = K[K.length - 1];
    if (t <= K[0][0]) { a = b = K[0]; } else {
      for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { a = K[i - 1]; b = K[i]; break; }
    }
    const k = a === b ? 0 : seg(t, a[0], b[0]), P = a[1], Q = b[1];
    return {
      ke: lerp3(P.ke, Q.ke, k), jari: lerp3(P.jari, Q.jari, k), telapak: lerp3(P.telapak, Q.telapak, k),
      genggam: campur(P.genggam ?? 0.3, Q.genggam ?? 0.3, k), k: campur(P.k ?? 0.9, Q.k ?? 0.9, k),
      tebal: campur(P.tebal ?? 0.02, Q.tebal ?? 0.02, k),
    };
  };

  // ---------- kejadian kunci, jatuh pada kata ----------
  const bel1 = l01.mulai + 0.62, bel2 = l01.mulai + 1.48;          // "bell rang twice"
  const klik = l05.mulai + 1.62;                                   // "Click"
  const tarik13 = l13.mulai + 0.12;                                // "The string moved"
  const bukaLemari = l14.mulai - 0.08;                             // tepat "Found you"
  const serahKunci = l17.mulai + 0.95;                             // "Eli took the key"
  const belAkhir = s17 + 4.85;                                     // sesudah "rang once"

  // ---------- lengan patung (yaw dunia; arah = [cos, -sin]) ----------
  const lengan = (t) => {
    if (t < l05.mulai + 0.42) return ARAH.belakang;
    if (t < klik) return campur(ARAH.belakang, ARAH.pintu - Math.PI * 2, seg(t, l05.mulai + 0.42, klik - 0.12));
    if (t < klik + 0.95) { // klik: benang menarik lengan lewat belakang ke lemari kaca, sedikit lewat lalu tenang
      const k = seg(t, klik, klik + 0.62);
      return campur(ARAH.pintu - Math.PI * 2, ARAH.kaca - Math.PI * 2, k)
        - 0.07 * Math.sin(Math.PI * jepit((t - klik - 0.45) / 0.5));
    }
    if (t < tarik13) return ARAH.kaca;
    if (t < tarik13 + 1.15) return campur(ARAH.kaca, ARAH.lemari, seg(t, tarik13, tarik13 + 1.05))
      + 0.03 * Math.sin((t - tarik13) * 22) * (1 - seg(t, tarik13, tarik13 + 1.15));
    if (t < l17.mulai + 3.35) return ARAH.lemari;
    return campur(ARAH.lemari, ARAH.keluar, seg(t, l17.mulai + 3.35, l17.mulai + 4.55));
  };
  const pergelangan = (t) => pergelanganPatung(lengan(t));
  const bawahPergelangan = (t) => tambah(pergelangan(t), [0, -0.075, 0]); // Eli menggenggam dari bawah

  // ---------- tubuh Eli: satu jalur menerus mengelilingi patung ----------
  const P0 = [-0.95, 0.75], P0b = [-0.62, 0.5], P1 = [-0.52, 0.12], P3 = [-0.78, -0.92], P4 = [2.78, 0.02],
    P5 = [1.32, -0.66], P6 = [0.82, 0.42], P7 = [1.16, -0.14], P8 = [0.52, 0.72],
    P9 = [-1.90, 0.94], P10 = [1.82, -1.62], P11 = [0.88, -1.30], P12 = [-0.78, -1.05];
  // Naik pedestal saat narasi s01 (jangkar bel), sudah menggenggam pergelangan sebelum s02.
  const tJalan1 = bel2 + 0.85, tArc = l05.mulai + 0.3, tKeKaca = klik + 1.05,
    tKeJejak = s07 + 1.15, tKePatung = s08 + 1.25, tKePergelangan = l09.mulai + 0.95,
    tMundur = l10.mulai + 0.5, tKeTirai = s11 + 0.75, tKeLemari = s13 + 0.65,
    tPutarKeluar = l17.mulai + 1.55, tKeArcAkhir = tPutarKeluar + 1.0;
  // Langkah kecil berdiri-ke-berdiri (<=0,12 m) untuk naik pedestal dan
  // bergeser di atasnya mengikuti busur pergelangan; rangkai menolak lompatan.
  const langkah = (dari, ke, yDari, yKe, hadapDari, hadapKe, mulai, n, selang) =>
    Array.from({ length: n }, (_, i) => {
      const k = (i + 1) / n;
      return {
        mulai: mulai + i * selang, lebur: selang + 0.1,
        gerak: berdiri('eli', {
          di: [campur(dari[0], ke[0], k), campur(dari[1], ke[1], k)],
          hadap: campur(hadapDari, hadapKe, k), y: campur(yDari, yKe, k),
        }),
      };
    });
  const tubuhEli = rangkai('eli', [
    { mulai: 0, gerak: berdiri('eli', { di: P0, hadap: 2.32 }) },
    { mulai: tJalan1, gerak: jalan('eli', { dari: P0, lewat: [[-0.8, 0.64]], ke: P0b, lama: 0.95 }) },
    // Naik ke pedestal supaya tangan sampai ke pergelangan setinggi 2,02 m;
    // wajah Eli jadi sejajar wajah raja kayu untuk pertanyaan s02.
    ...langkah(P0b, P1, 0, 0.58, 2.35, 1.92, tJalan1 + 1.0, 7, 0.16), // hadap timur: wajah 3/4 ke kamera tenggara s02/s04
    // s05: bergeser di atas pedestal mengikuti busur pergelangan ke arah pintu
    ...langkah(P1, [-0.36, -0.58], 0.58, 0.58, 1.92, 2.75, tArc, 6, 0.19),
    // Klik: tersentak, turun dari pedestal, lalu bergegas ke lemari kaca
    ...langkah([-0.36, -0.58], P3, 0.58, 0, 2.75, 0.35, klik + 0.3, 7, 0.11),
    { mulai: klik + 1.05, gerak: jalan('eli', { dari: P3, lewat: [[-0.4, 0.55], [0.8, 0.45], [2.0, 0.35]], ke: P4, lama: 3.3 }) },
    { mulai: klik + 4.35, gerak: berdiri('eli', { di: P4, hadap: 1.9 }) },
    { mulai: klik + 4.4, gerak: putar('eli', { di: P4, hadap: [1.9, 0.2], lama: 0.5 }) }, // berputar lewat selatan menghadap lemari kaca selama s06
    { mulai: klik + 4.95, gerak: putar('eli', { di: P4, hadap: [0.2, -1.92], lama: 0.55 }) },
    { mulai: s07 + 0.15, gerak: putar('eli', { di: P4, hadap: [-1.92, -0.85], lama: 1.1 }) },
    { mulai: tKeJejak, gerak: jalan('eli', { dari: P4, lewat: [[2.45, 0.3], [1.6, 0.0]], ke: P5, lama: 1.65 }) },
    { mulai: tKeJejak + 1.7, gerak: jongkok('eli', { di: P5, hadap: 3.1, mulai: 0.12, lama: 0.8, bangun: 3.35 }) },
    { mulai: s08 - 0.15, gerak: berdiri('eli', { di: P5, hadap: 3.1 }) },
    { mulai: s08 + 0.05, gerak: putar('eli', { di: P5, hadap: [3.1, 0.35], lama: 1.15 }) },
    { mulai: tKePatung, gerak: jalan('eli', { dari: P5, lewat: [[1.28, 0.05], [1.12, 0.4]], ke: P6, lama: 1.35 }) },
    { mulai: tKePatung + 1.4, gerak: putar('eli', { di: P6, hadap: [-1.57, -2.3], lama: 0.65 }) },
    { mulai: l09.mulai + 0.55, gerak: putar('eli', { di: P6, hadap: [-2.3, -3.55], lama: 0.8 }) },
    { mulai: tKePergelangan, gerak: jalan('eli', { dari: P6, lewat: [[1.02, 0.14]], ke: P7, lama: 0.95 }) },
    { mulai: tKePergelangan + 1.0, gerak: berdiri('eli', { di: P7, hadap: 2.68 }) },
    { mulai: l10.mulai - 0.55, gerak: putar('eli', { di: P7, hadap: [2.68, -0.1], lama: 1.05 }) },
    { mulai: tMundur, gerak: jalan('eli', { dari: P7, lewat: [[0.8, 0.38]], ke: P8, lama: 1.15 }) },
    { mulai: tMundur + 1.2, gerak: berdiri('eli', { di: P8, hadap: -0.95 }) },
    // s11: masuk ke belakang panel tirai (panel tertutup x -2,93..-1,69 di z 1,2),
    // berhenti di balik tepi timurnya: badan tertutup panel, wajah mengintip keluar.
    { mulai: tKeTirai, gerak: jalan('eli', { dari: P8, lewat: [[-0.55, 0.8], [-1.6, 0.78], [-2.12, 0.86]], ke: P9, lama: 3.1 }) },
    { mulai: tKeTirai + 3.15, gerak: berdiri('eli', { di: P9, hadap: 1.08 }) },
    { mulai: tKeLemari, gerak: jalan('eli', { dari: P9, lewat: [[-0.75, 0.8], [0.4, 0.5], [1.3, -0.3], [1.3, -1.55]], ke: P10, lama: 4.55 }) },
    { mulai: tKeLemari + 4.6, gerak: berdiri('eli', { di: P10, hadap: 1.35 }) }, // barat lemari, hadap timur
    // s14: mundur barat daya saat pintu lemari terbuka, wajah bebas lemari kaca
    ...langkah(P10, [1.35, -1.05], 0, 0, 1.35, 0.9, bukaLemari - 0.35, 7, 0.11),
    { mulai: bukaLemari + 0.85, gerak: berdiri('eli', { di: [1.35, -1.05], hadap: 0.9 }) },
    // s15: mundur barat daya memberi ruang Mara menunjukkan kunci (keluar bingkai s15)
    ...langkah([1.35, -1.05], [1.16, -0.8], 0, 0, 0.9, 0.9, l15.mulai - 0.25, 3, 0.18),
    { mulai: l15.mulai + 0.7, gerak: berdiri('eli', { di: [1.16, -0.8], hadap: 0.9 }) },
    // s16: menyamping ke barat sambil tetap menghadap selatan/kamera, menunjuk pintu
    ...langkah([1.16, -0.8], [0.98, -1.48], 0, 0, 0.9, -0.35, l16.mulai - 0.05, 7, 0.14),
    { mulai: l16.mulai + 1.45, gerak: berdiri('eli', { di: [0.98, -1.48], hadap: -0.35 }) },
    // s17: melangkah timur menerima kunci dari Mara yang lewat
    ...langkah([0.98, -1.48], [1.62, -1.44], 0, 0, -0.35, 0.9, l17.mulai + 0.15, 6, 0.13),
    { mulai: l17.mulai + 0.85, gerak: berdiri('eli', { di: [1.62, -1.44], hadap: 0.9 }) },
    { mulai: tPutarKeluar, gerak: putar('eli', { di: [1.62, -1.44], hadap: [0.9, -1.15], lama: 0.95 }) },
    { mulai: tKeArcAkhir, gerak: jalan('eli', { dari: [1.62, -1.44], lewat: [[1.1, -1.38]], ke: P11, lama: 0.9 }) },
    { mulai: tKeArcAkhir + 1.05, gerak: jalan('eli', { dari: P11, lewat: [[0.15, -1.38]], ke: P12, lama: 1.5 }) },
    { mulai: tKeArcAkhir + 2.6, gerak: putar('eli', { di: P12, hadap: [-1.47, -0.85], lama: 0.7 }) }, // tableau akhir 3/4 ke kamera
  ]);

  // ---------- tubuh Mara: di dalam lemari (lantai y=0,16) sampai s14 ----------
  const M0 = [2.35, -2.28], M1 = [2.3, -2.04], M2 = [1.74, -1.1], M3 = [-1.58, -2.32];
  const tKeluarLemari = l16.mulai + 0.25, tKePintu = l17.mulai + 1.15;
  const tubuhMara = rangkai('mara', [
    { mulai: 0, gerak: berdiri('mara', { di: M0, hadap: 0.12, y: 0.16 }) },
    // s12: merayap ke celah pintu sambil berbisik, wajah hanya separuh terbaca
    { mulai: l12.mulai - 0.8, lebur: 0.4, gerak: berdiri('mara', { di: [2.32, -2.18], hadap: -0.03, y: 0.16 }) },
    { mulai: l12.mulai - 0.45, lebur: 0.4, gerak: berdiri('mara', { di: [2.3, -2.1], hadap: -0.08, y: 0.16 }) },
    { mulai: l12.mulai - 0.1, lebur: 0.45, gerak: berdiri('mara', { di: M1, hadap: -0.12, y: 0.16 }) },
    { mulai: tKeluarLemari - 0.35, lebur: 0.4, gerak: berdiri('mara', { di: M1, hadap: -0.12, y: 0.08 }) },
    { mulai: tKeluarLemari, lebur: 0.6, gerak: jalan('mara', { dari: M1, lewat: [[2.14, -1.66], [1.9, -1.34]], ke: M2, lama: 1.15 }) },
    { mulai: tKeluarLemari + 1.2, gerak: berdiri('mara', { di: M2, hadap: -0.36 }) },
    { mulai: l17.mulai + 0.1, gerak: putar('mara', { di: M2, hadap: [-0.36, -1.75], lama: 0.7 }) },
    { mulai: tKePintu, gerak: jalan('mara', { dari: M2, lewat: [[1.35, -1.3], [0.55, -1.62], [-0.55, -2.0], [-1.25, -2.22]], ke: M3, lama: 4.55 }) },
    { mulai: tKePintu + 4.6, gerak: putar('mara', { di: M3, hadap: [-1.87, 0.5], lama: 0.95 }) },
  ]);

  // ---------- sasaran berkas senter ----------
  const sasaranSenter = jadwalTitik([
    [0, WAJAH_PATUNG], [bel2, BEL], [bel2 + 0.9, pergelanganPatung(ARAH.belakang)],
    [l03.mulai + 0.4, PINTU], [l03.mulai + 2.1, [-1.7, 1.5, 1.15]],
    [l04.mulai, WAJAH_PATUNG], [klik - 0.3, pergelanganPatung(ARAH.pintu)],
    [klik + 0.55, LEMARI_KACA], [s06 + 0.4, ALAS_KUNCI],
    [l07.mulai + 0.8, JEJAK], [l07.mulai + 2.55, ALAS_KUNCI], [l07.selesai + 0.5, JEJAK],
    [l08.mulai + 0.75, WAJAH_PATUNG], [l09.mulai + 0.9, pergelanganPatung(ARAH.kaca)],
    [l09.selesai + 0.4, LEMARI_TINGGI], [l10.mulai + 0.4, pergelanganPatung(ARAH.kaca)],
    [s11 + 0.8, [-1.9, 0.25, 1.05]], [bukaLemari + 0.25, [2.25, 1.22, -2.05]],
    [l15.mulai + 0.35, [2.01, 1.27, -1.7]], [l16.mulai + 0.85, PINTU],
    [serahKunci, [1.86, 1.36, -1.42]], [l17.mulai + 3.2, pergelanganPatung(ARAH.lemari)],
    [belAkhir - 0.4, BEL], [belAkhir + 1.2, PINTU],
  ]);
  const nyalaSenter = (t) => {
    const padam = seg(t, s11 + 2.9, s11 + 3.1);              // dipadamkan masuk tirai
    const nyalaLagi = seg(t, bukaLemari - 0.05, bukaLemari + 0.18); // menyala saat lemari dibuka
    let n = 1 - padam + nyalaLagi * padam;
    if (t > bukaLemari - 0.05 && t < bukaLemari + 0.35) n *= 0.72 + 0.28 * Math.sin((t - bukaLemari) * 55);
    return jepit(n);
  };

  // ---------- dunia data ----------
  const ayunBel = (t) => {
    let b = 0;
    for (const [tr, kuat] of [[bel1, 0.75], [bel2, 1], [belAkhir, 0.9]]) {
      const x = t - tr;
      if (x > 0) b += kuat * Math.exp(-2.6 * x) * Math.sin(13 * x);
    }
    return Math.max(-1, Math.min(1, b));
  };
  const benang = (t) => {
    const K = [[0, 0.3], [klik - 0.25, 0.38], [klik + 0.1, 1], [klik + 0.85, 0.5],
      [l09.mulai + 1.2, 0.55], [l10.mulai, 0.42], [l12.mulai, 0.62], [tarik13 + 0.15, 1],
      [tarik13 + 1.2, 0.72], [bukaLemari + 0.4, 0.2], [l17.mulai, 0.14], [belAkhir + 1, 0.1]];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return campur(K[i - 1][1], K[i][1], seg(t, K[i - 1][0], K[i][0]));
    return K[K.length - 1][1];
  };

  return (t) => {
    const bE = tubuhEli.at(t), bM = tubuhMara.at(t);
    const posE = [bE.akar.x, 0, bE.akar.z], posM = [bM.akar.x, bM.akar.y ?? 0, bM.akar.z];
    const fE = [Math.sin(bE.akar.yaw), 0, Math.cos(bE.akar.yaw)];
    const kananE = [-Math.cos(bE.akar.yaw), 0, Math.sin(bE.akar.yaw)];
    const kiriE = [-kananE[0], 0, -kananE[2]];
    const fM = [Math.sin(bM.akar.yaw), 0, Math.cos(bM.akar.yaw)];
    const kananM = [-Math.cos(bM.akar.yaw), 0, Math.sin(bM.akar.yaw)];
    const kiriM = [-kananM[0], 0, -kananM[2]];
    const diDepan = (pos, f, sisi, jauh, samping, y) =>
      [pos[0] + f[0] * jauh + sisi[0] * samping, y, pos[2] + f[2] * jauh + sisi[2] * samping];
    const jongkokK = seg(t, tKeJejak + 1.67, tKeJejak + 2.45) * (1 - seg(t, s08 - 0.55, s08 + 0.1));
    const pergel = pergelangan(t), bawahPergel = bawahPergelangan(t);
    const sasaran = sasaranSenter(t);

    // ----- tangan kanan Eli: menyentuh, menunjuk, membuka, mengambil kunci -----
    const diPedestal = seg(t, tJalan1 + 1.0, tJalan1 + 2.1) * (1 - seg(t, klik + 0.3, klik + 1.05));
    const turunE = diDepan(posE, fE, kananE, 0.1, 0.3, 0.88 + 0.54 * diPedestal);
    const poseKananEli = jadwalPose([
      [0, { ke: turunE, jari: [0.15, -1, 0.25], telapak: [-0.8, 0, -0.4], genggam: 0.3, k: 0.85 }],
      [bel2 + 0.15, { ke: turunE, jari: [0.1, -1, 0.2], telapak: [-0.8, 0, -0.4], genggam: 0.55, k: 0.9 }],
      [tJalan1 + 0.55, { ke: diDepan(posE, fE, kananE, 0.34, 0.16, 1.62), jari: [0.3, 0.75, -0.4], telapak: [0, 0, 1], genggam: 0.35, k: 0.92 }],
      [tJalan1 + 1.55, { ke: bawahPergel, jari: [0.25, 1, -0.3], telapak: [-0.35, 0, 1], genggam: 0.55, k: 0.94, tebal: 0.05 }],
      [l03.mulai + 0.15, { ke: bawahPergel, jari: [0.25, 1, -0.3], telapak: [-0.35, 0, 1], genggam: 0.5, k: 0.94, tebal: 0.05 }],
      [l03.mulai + 0.85, { ke: diDepan(posE, arahKe(posE, PINTU), kananE, 0.5, 0.05, 1.9), jari: arahKe(posE, PINTU), telapak: [0, -1, 0], genggam: 0.1, k: 0.92 }],
      [l03.mulai + 1.9, { ke: diDepan(posE, fE, kananE, 0.42, 0.14, 1.78), jari: [0.2, 0.5, -0.6], telapak: [0, 0, 1], genggam: 0.25, k: 0.9 }],
      [l03.mulai + 2.75, { ke: diDepan(posE, [-0.72, 0, 0.7], kananE, 0.5, 0, 1.88), jari: [-0.72, 0.08, 0.7], telapak: [0, -1, 0], genggam: 0.1, k: 0.92 }],
      [l04.mulai - 0.35, { ke: diDepan(posE, fE, kananE, 0.4, 0.12, 1.82), jari: [0.1, 0.8, -0.4], telapak: [0.65, 0, 0.75], genggam: 0.15, k: 0.92 }],
      [l04.mulai + 0.12, { ke: diDepan(posE, fE, kananE, 0.45, 0.06, 1.96), jari: [0, 1, -0.12], telapak: [0.65, 0, 0.75], genggam: 0.02, k: 0.94 }],
      [l05.mulai + 0.1, { ke: diDepan(posE, fE, kananE, 0.45, 0.06, 1.94), jari: [0, 1, -0.12], telapak: [0.65, 0, 0.75], genggam: 0.05, k: 0.94 }],
      [l05.mulai + 0.42, { ke: bawahPergel, jari: [0.3, 1, -0.25], telapak: [-0.4, 0, 1], genggam: 0.9, k: 0.94, tebal: 0.05 }],
      [klik - 0.08, { ke: bawahPergel, jari: [0.3, 1, -0.25], telapak: [-0.4, 0, 1], genggam: 0.92, k: 0.94, tebal: 0.05 }],
      [klik + 0.22, { ke: diDepan(posE, fE, kananE, 0.38, 0.2, 1.78), jari: [0.4, 0.7, 0.3], telapak: [0, 0, 1], genggam: 0.3, k: 0.92 }],
      [tKeKaca + 0.5, { ke: turunE, jari: [0.15, -1, 0.25], telapak: [-0.8, 0, -0.4], genggam: 0.3, k: 0.78 }],
      [tKeKaca + 2.72, { ke: diDepan(posE, fE, kananE, 0.4, 0.18, 1.3), jari: [0.3, 0.6, -0.5], telapak: [0, 0, 1], genggam: 0.35, k: 0.9 }],
      [s06 + 0.05, { ke: diDepan(posE, fE, kananE, 0.36, 0.16, 1.22), jari: [0.2, 0.4, -0.7], telapak: [0, 0, 1], genggam: 0.25, k: 0.9 }],
      [s06 + 0.35, { ke: [2.5, 1.23, -0.15], jari: [0.35, 0.85, -0.35], telapak: [0.2, 0, 1], genggam: 0.78, k: 0.98, tebal: 0.03 }],
      [s06 + 0.95, { ke: [2.55, 1.23, 0.18], jari: [0.2, 0.9, 0.2], telapak: [0, 0, 1], genggam: 0.72, k: 0.94, tebal: 0.03 }],
      [s06 + 1.25, { ke: diDepan(posE, fE, kananE, 0.36, 0.16, 1.22), jari: [0.2, 0.4, -0.7], telapak: [0, 0, 1], genggam: 0.25, k: 0.9 }],
      [tKeJejak + 1.95, { ke: tambah(JEJAK, [-0.06, 0.3, 0.05]), jari: [0.25, -1, -0.35], telapak: [0, -0.25, 1], genggam: 0.14, k: 0.92 }],
      [l07.mulai + 2.5, { ke: tambah(JEJAK, [-0.06, 0.26, 0.05]), jari: [0.25, -1, -0.35], telapak: [0, -0.25, 1], genggam: 0.14, k: 0.92 }],
      [l07.mulai + 3.05, { ke: diDepan(posE, arahKe(posE, ALAS_KUNCI), kananE, 0.52, 0, 1.02), jari: arahKe(posE, ALAS_KUNCI), telapak: [0, -1, 0], genggam: 0.1, k: 0.92 }],
      [s08 - 0.2, { ke: diDepan(posE, fE, kananE, 0.3, 0.2, 1.05), jari: [0.2, -0.5, -0.6], telapak: [0, 0, 1], genggam: 0.25, k: 0.88 }],
      [l08.mulai + 0.35, { ke: tambah(JEJAK, [-0.1, 0.42, 0.1]), jari: [0.3, -1, -0.3], telapak: [0, 0, 1], genggam: 0.1, k: 0.9 }],
      [l08.mulai + 0.72, { ke: diDepan(posE, arahKe(posE, WAJAH_PATUNG), kananE, 0.5, 0.04, 1.42), jari: arahKe(posE, WAJAH_PATUNG), telapak: [0, -1, 0], genggam: 0.1, k: 0.92 }],
      [l09.mulai + 0.35, { ke: diDepan(posE, fE, kananE, 0.36, 0.16, 1.3), jari: [0.25, 0.6, -0.5], telapak: [0, 0, 1], genggam: 0.3, k: 0.9 }],
      [l09.mulai + 1.75, { ke: tambah(pergel, [-0.14, -0.34, 0.1]), jari: [-0.2, 1, -0.3], telapak: [-0.6, 0, 0.8], genggam: 0.35, k: 0.92, tebal: 0.04 }],
      [l09.selesai + 0.45, { ke: tambah(pergel, [0.3, 0.02, -0.22]), jari: [0.82, 0.12, -0.55], telapak: [0, -1, 0], genggam: 0.12, k: 0.92 }],
      [l10.mulai + 0.15, { ke: diDepan(posE, fE, kananE, 0.46, 0.18, 1.18), jari: [0.1, 0.9, -0.3], telapak: [-0.5, 0, 0.85], genggam: 0.55, k: 0.92 }],
      [l10.mulai + 0.62, { ke: diDepan(posE, fE, kananE, 0.27, 0.2, 1.14), jari: [0.1, 0.85, 0.3], telapak: [-0.5, 0, 0.85], genggam: 0.7, k: 0.92 }],
      [l10.selesai + 0.25, { ke: diDepan(posE, fE, kananE, 0.44, 0.18, 1.18), jari: [0.1, 0.9, -0.3], telapak: [-0.5, 0, 0.85], genggam: 0.45, k: 0.92 }],
      [s11 + 0.45, { ke: turunE, jari: [0.15, -1, 0.25], telapak: [-0.8, 0, -0.4], genggam: 0.3, k: 0.78 }],
      [s11 + 3.55, { ke: [-1.72, 1.36, 1.17], jari: [0.15, 1, 0.1], telapak: [0.3, 0, -1], genggam: 0.62, k: 0.92, tebal: 0.035 }],
      [s13 + 0.55, { ke: [-1.72, 1.32, 1.17], jari: [0.15, 1, 0.1], telapak: [0.3, 0, -1], genggam: 0.55, k: 0.92, tebal: 0.035 }],
      [s13 + 1.05, { ke: turunE, jari: [0.15, -1, 0.25], telapak: [-0.8, 0, -0.4], genggam: 0.32, k: 0.8 }],
      [tKeLemari + 4.35, { ke: diDepan(posE, fE, kananE, 0.42, 0.14, 1.3), jari: [0.2, 0.65, -0.5], telapak: [0, 0, 1], genggam: 0.4, k: 0.9 }],
      [bukaLemari - 0.3, { ke: [2.12, 1.15, -1.63], jari: [-0.25, 0.9, -0.35], telapak: [0.35, 0, 1], genggam: 0.82, k: 0.98, tebal: 0.035 }],
      [bukaLemari + 0.05, { ke: diDepan(posE, [-0.6, 0, 0.8], kananE, 0.42, 0, 1.38), jari: [0, 1, -0.1], telapak: [-0.6, 0, 0.8], genggam: 0.04, k: 0.92 }],
      [bukaLemari + 1.05, { ke: diDepan(posE, [-0.85, 0, -0.35], kananE, 0.42, 0, 1.38), jari: [0, 1, -0.1], telapak: [-0.85, 0, -0.35], genggam: 0.04, k: 0.92 }],
      [l15.mulai + 0.5, { ke: diDepan(posE, fE, kananE, 0.34, 0.18, 1.18), jari: [0.15, 0.5, -0.6], telapak: [0, 0, 1], genggam: 0.3, k: 0.88 }],
      [l16.mulai + 0.05, { ke: diDepan(posE, arahKe(posE, PINTU), kananE, 0.52, 0, 1.4), jari: arahKe(posE, PINTU), telapak: [0, -1, 0], genggam: 0.1, k: 0.94 }],
      [l16.selesai + 0.35, { ke: diDepan(posE, arahKe(posE, PINTU), kananE, 0.5, 0, 1.38), jari: arahKe(posE, PINTU), telapak: [0, -1, 0], genggam: 0.12, k: 0.92 }],
      [serahKunci - 0.45, { ke: diDepan(posE, [-0.8, 0, 0.25], kananE, 0.42, 0, 1.32), jari: [-0.5, 0.7, 0.2], telapak: [0, 0, 1], genggam: 0.35, k: 0.92 }],
      [serahKunci, { ke: [1.86, 1.36, -1.42], jari: [-0.75, 0.55, 0.25], telapak: [0.15, -0.4, 1], genggam: 0.88, k: 0.96, tebal: 0.035 }],
      [serahKunci + 0.55, { ke: diDepan(posE, fE, kananE, 0.38, 0.1, 1.44), jari: [0.1, 1, -0.15], telapak: [0, 0, 1], genggam: 0.9, k: 0.94 }],
      [l17.mulai + 3.15, { ke: diDepan(posE, fE, kananE, 0.38, 0.12, 1.46), jari: [0.1, 1, -0.15], telapak: [0, 0, 1], genggam: 0.9, k: 0.92 }],
      [l17.mulai + 3.5, { ke: bawahPergel, jari: [0.25, 1, -0.3], telapak: [-0.35, 0, 1], genggam: 0.95, k: 0.94, tebal: 0.05 }],
      [l17.mulai + 4.6, { ke: bawahPergel, jari: [0.25, 1, -0.3], telapak: [-0.35, 0, 1], genggam: 0.95, k: 0.94, tebal: 0.05 }],
      // tableau akhir: kunci diangkat ke tenggara Eli, terpisah dari berkas senter
      [belAkhir + 0.25, { ke: [-0.5, 1.6, -0.62], jari: [-0.15, 1, 0.1], telapak: [0.2, 0, 1], genggam: 0.9, k: 0.94 }],
      [belAkhir + 1.6, { ke: [-0.5, 1.6, -0.62], jari: [-0.15, 1, 0.1], telapak: [0.2, 0, 1], genggam: 0.9, k: 0.94 }],
    ])(t);

    // ----- tangan kiri Eli: selalu menggenggam senter, jari tegak lurus berkas -----
    const arahBerkas = arahKe(diDepan(posE, fE, kiriE, 0.34, 0.2, 1.16), sasaran);
    const tinggiSenter = campur(1.16, 0.8, jongkokK) + 0.54 * diPedestal - 0.2 * denyut(t, l10.mulai - 0.2, l10.selesai + 0.35)
      - 0.2 * seg(t, s11 + 2.75, s11 + 3.15) * (1 - seg(t, s13 + 0.5, s13 + 1.1));
    const poseKiriEli = {
      ke: diDepan(posE, fE, kiriE, 0.34, 0.2, tinggiSenter),
      jari: [arahBerkas[2] * 0.35, 1, -arahBerkas[0] * 0.35],
      telapak: [-arahBerkas[0], -0.25, -arahBerkas[2]],
      genggam: 0.9, k: 0.92, tebal: 0.032,
    };

    // ----- tangan Mara: kunci di kanan sejak awal, benang di kiri -----
    const turunM = diDepan(posM, fM, kananM, 0.12, 0.27, posM[1] + 0.82);
    const poseKananMara = jadwalPose([
      [0, { ke: turunM, jari: [0.1, -1, 0.2], telapak: [-0.8, 0, -0.3], genggam: 0.88, k: 0.9 }],
      [bukaLemari - 0.05, { ke: turunM, jari: [0.1, -1, 0.2], telapak: [-0.8, 0, -0.3], genggam: 0.88, k: 0.9 }],
      [bukaLemari + 0.42, { ke: diDepan(posM, fM, kananM, 0.2, 0.3, posM[1] + 1.4), jari: [0.12, 1, 0.12], telapak: [0, 0, 1], genggam: 0.85, k: 0.96 }],
      // s15: kunci diturunkan ke samping bawah dagu, utuh terbaca, tidak menutupi mulut
      [l15.mulai - 0.4, { ke: diDepan(posM, fM, kananM, 0.36, 0.23, posM[1] + 1.12), jari: [0.12, 1, 0.12], telapak: [0, 0, 1], genggam: 0.85, k: 0.96 }],
      [l15.mulai + 0.4, { ke: diDepan(posM, fM, kananM, 0.37, 0.25, posM[1] + 1.07), jari: [0.05, 1, 0.18], telapak: [0, 0, 1], genggam: 0.8, k: 0.97 }],
      [l15.selesai + 0.3, { ke: diDepan(posM, fM, kananM, 0.37, 0.25, posM[1] + 1.05), jari: [0.05, 1, 0.18], telapak: [0, 0, 1], genggam: 0.8, k: 0.97 }],
      [tKeluarLemari + 0.7, { ke: diDepan(posM, fM, kananM, 0.3, 0.2, posM[1] + 1.02), jari: [0.1, 0.55, 0.5], telapak: [0, 0, 1], genggam: 0.85, k: 0.94 }],
      [serahKunci - 0.5, { ke: diDepan(posM, fM, kananM, 0.3, 0.18, posM[1] + 1.08), jari: [0.1, 0.7, 0.4], telapak: [0, 0, 1], genggam: 0.85, k: 0.94 }],
      [serahKunci, { ke: [1.86, 1.36, -1.42], jari: [0.75, 0.55, 0.25], telapak: [-0.15, -0.4, 1], genggam: 0.82, k: 0.96, tebal: 0.035 }],
      [serahKunci + 0.45, { ke: diDepan(posM, fM, kananM, 0.26, 0.24, posM[1] + 1.05), jari: [0.1, 0.4, 0.6], telapak: [0, 0, 1], genggam: 0.25, k: 0.92 }],
      [tKePintu + 0.7, { ke: turunM, jari: [0.1, -1, 0.2], telapak: [-0.8, 0, -0.3], genggam: 0.3, k: 0.8 }],
      [belAkhir + 0.5, { ke: turunM, jari: [0.1, -1, 0.2], telapak: [-0.8, 0, -0.3], genggam: 0.3, k: 0.82 }],
      [belAkhir + 1.15, { ke: diDepan(posM, fM, kananM, 0.28, 0.28, posM[1] + 1.34), jari: [0.1, 1, 0.15], telapak: [0, 0, 1], genggam: 0.06, k: 0.94 }],
    ])(t);
    const turunMKiri = diDepan(posM, fM, kiriM, 0.12, 0.27, posM[1] + 0.84);
    const poseKiriMara = jadwalPose([
      [0, { ke: diDepan(posM, fM, kiriM, 0.34, 0.12, posM[1] + 1.06), jari: [-0.3, -0.8, 0.45], telapak: [0.7, 0, -0.5], genggam: 0.8, k: 0.92 }],
      [klik - 0.3, { ke: diDepan(posM, fM, kiriM, 0.36, 0.1, posM[1] + 1.12), jari: [-0.3, -0.7, 0.5], telapak: [0.7, 0, -0.5], genggam: 0.85, k: 0.94 }],
      [klik + 0.35, { ke: diDepan(posM, fM, kiriM, 0.18, 0.2, posM[1] + 0.92), jari: [-0.2, -0.9, 0.2], telapak: [0.8, 0, -0.4], genggam: 0.9, k: 0.94 }],
      [l12.mulai - 0.2, { ke: diDepan(posM, fM, kiriM, 0.3, 0.14, posM[1] + 1.04), jari: [-0.3, -0.8, 0.45], telapak: [0.7, 0, -0.5], genggam: 0.82, k: 0.92 }],
      [tarik13 + 0.1, { ke: diDepan(posM, fM, kiriM, 0.38, 0.08, posM[1] + 1.16), jari: [-0.35, -0.65, 0.55], telapak: [0.7, 0, -0.5], genggam: 0.9, k: 0.95 }],
      [tarik13 + 0.85, { ke: diDepan(posM, fM, kiriM, 0.16, 0.22, posM[1] + 0.9), jari: [-0.2, -0.95, 0.15], telapak: [0.8, 0, -0.4], genggam: 0.92, k: 0.95 }],
      [bukaLemari - 0.05, { ke: diDepan(posM, fM, kiriM, 0.24, 0.2, posM[1] + 0.98), jari: [-0.25, -0.85, 0.3], telapak: [0.75, 0, -0.45], genggam: 0.7, k: 0.92 }],
      [bukaLemari + 0.42, { ke: diDepan(posM, fM, kiriM, 0.2, 0.3, posM[1] + 1.38), jari: [-0.12, 1, 0.12], telapak: [0, 0, 1], genggam: 0.05, k: 0.96 }],
      [l15.mulai + 0.3, { ke: diDepan(posM, fM, kiriM, 0.28, 0.14, posM[1] + 1.12), jari: [-0.55, 0.35, 0.55], telapak: [0.4, 0, -0.85], genggam: 0.55, k: 0.94 }],
      [l16.selesai, { ke: diDepan(posM, fM, kiriM, 0.26, 0.1, posM[1] + 1.18), jari: [-0.5, 0.3, 0.6], telapak: [0.4, 0, -0.85], genggam: 0.5, k: 0.92 }],
      [tKePintu + 0.7, { ke: turunMKiri, jari: [-0.1, -1, 0.2], telapak: [0.8, 0, -0.3], genggam: 0.3, k: 0.8 }],
      [belAkhir + 1.4, { ke: turunMKiri, jari: [-0.1, -1, 0.2], telapak: [0.8, 0, -0.3], genggam: 0.3, k: 0.82 }],
    ])(t);

    // ----- mata, muka, badan: mata dulu, lalu kepala, badan, tangan -----
    const lihatEli = [
      [0, WAJAH_PATUNG], [bel1 + 0.05, BEL], [bel2 + 0.35, pergelanganPatung(ARAH.belakang)],
      [l02.mulai - 0.3, WAJAH_PATUNG], [l03.mulai + 0.35, PINTU],
      [l03.mulai + 1.95, pergelanganPatung(ARAH.belakang)], [l03.mulai + 2.8, [-1.85, 1.55, 1.25]],
      [l04.mulai - 0.25, WAJAH_PATUNG], [l05.mulai + 0.4, pergelanganPatung(ARAH.belakang)],
      [klik - 0.25, pergelanganPatung(ARAH.pintu)], [klik + 0.3, LEMARI_KACA],
      [klik + 3.6, [3.4, 1.5, 1.8]], [l07.mulai + 0.7, JEJAK], [l07.mulai + 2.6, ALAS_KUNCI],
      [l07.selesai + 0.4, JEJAK], [l08.mulai + 0.1, WAJAH_PATUNG],
      [l09.mulai + 0.8, pergelanganPatung(ARAH.kaca)], [l09.selesai + 0.35, LEMARI_TINGGI],
      [l10.mulai - 0.2, [2.4, 1.45, 1.6]], [s11 + 1.2, WAJAH_PATUNG],
      [s11 + 3.7, LEMARI_TINGGI], [l12.mulai + 0.05, LEMARI_TINGGI],
      [tarik13 + 0.15, pergelanganPatung(ARAH.kaca)], [tarik13 + 0.95, LEMARI_TINGGI],
      [bukaLemari - 0.3, GAGANG_LEMARI], [bukaLemari - 0.25, [1.9, 1.5, 0.9]],
      [l15.mulai + 0.35, [2.01, 1.27, -1.7]], [l15.mulai + 1.0, 'mara'],
      [l16.mulai - 0.25, [0.1, 1.5, 1.6]], [l16.mulai + 0.95, PINTU], [l16.selesai + 0.2, 'mara'],
      [serahKunci - 0.3, [1.86, 1.36, -1.42]], [serahKunci + 0.6, 'mara'],
      [l17.mulai + 3.2, pergelanganPatung(ARAH.lemari)], [l17.mulai + 4.65, PINTU],
      [belAkhir + 0.15, BEL], [belAkhir + 0.75, 'mara'], [belAkhir + 1.25, [-1.85, 1.52, 0.85]],
    ];
    const lihatMara = [
      [0, [0.4, 1.7, -0.4]], [klik - 0.2, pergelanganPatung(ARAH.pintu)],
      [klik + 0.6, LEMARI_KACA], [l12.mulai - 0.3, WAJAH_PATUNG],
      [tarik13 + 0.2, pergelanganPatung(ARAH.kaca)], [bukaLemari + 0.3, 'eli'],
      [l15.mulai + 0.4, [2.01, 1.27, -1.7]], [l15.mulai + 1.05, 'eli'],
      [l16.mulai + 0.5, PINTU], [serahKunci - 0.3, [1.86, 1.36, -1.42]],
      [tKePintu + 0.8, PINTU], [belAkhir + 0.7, 'eli'],
    ];
    const mukaEli = [
      [0, 'netral', 0.2], [bel1, 'kaget', 0.14], [bel2 + 0.1, 'takut', 0.18],
      [l02.mulai - 0.2, 'curiga', 0.3], [l03.mulai + 2.6, 'takut', 0.25],
      [l04.mulai, 'marah', 0.2], [klik + 0.08, 'kaget', 0.12], [s06 + 0.3, 'curiga', 0.25],
      [l07.mulai + 2.7, 'kaget', 0.2], [l08.mulai, 'marah', 0.22],
      [l09.mulai + 1.6, 'kaget', 0.16], [l10.mulai + 0.2, 'senang', 0.3],
      [s11 + 2.6, 'curiga', 0.35], [l12.mulai + 0.05, 'kaget', 0.14],
      [tarik13 + 0.7, 'curiga', 0.25], [bukaLemari + 0.3, 'kaget', 0.15],
      [l15.mulai + 0.5, 'curiga', 0.3], [l16.mulai, 'netral', 0.35],
      [serahKunci + 0.4, 'lega', 0.4], [belAkhir + 0.2, 'senang', 0.4],
    ];
    const mukaMara = [
      [0, 'takut', 0.2], [klik + 0.4, 'curiga', 0.3], [l12.mulai - 0.2, 'curiga', 0.25],
      [tarik13 + 0.5, 'takut', 0.2], [bukaLemari + 0.12, 'kaget', 0.12],
      [l15.mulai, 'takut', 0.3], [l16.mulai + 0.4, 'lega', 0.35],
      [serahKunci + 0.4, 'lega', 0.35], [belAkhir + 0.8, 'senang', 0.4],
    ];
    const beku = denyut(t, bel2 - 0.05, bel2 + 1.15);
    const recoil = denyut(t, klik + 0.02, klik + 0.85);
    const condongEli = [
      0.05 + 0.1 * seg(t, tJalan1 + 0.8, tJalan1 + 1.7) - 0.13 * beku - 0.16 * recoil
        + 0.14 * jongkokK + 0.07 * denyut(t, bukaLemari, bukaLemari + 0.9)
        - 0.05 * denyut(t, l04.mulai - 0.1, l04.selesai + 0.5),
      0.12 * denyut(t, l03.mulai + 0.5, l03.mulai + 2.9) - 0.1 * denyut(t, l16.mulai, l16.selesai + 0.4),
      0.045 * Math.sin(t * 0.55) + 0.06 * beku,
    ];
    const condongMara = [
      -0.06 + 0.1 * denyut(t, tarik13, tarik13 + 1.1) - 0.15 * denyut(t, bukaLemari + 0.05, bukaLemari + 1.0)
        + 0.08 * denyut(t, l15.mulai, l15.selesai + 0.3),
      0.08 * denyut(t, l12.mulai - 0.2, l12.selesai + 0.4),
      0.04 * Math.sin(t * 0.7 + 2),
    ];

    return {
      tokoh: {
        eli: {
          tubuh: tubuhEli, lihat: lihatEli, muka: mukaEli,
          condong: condongEli,
          puntir: 0.16 * denyut(t, l03.mulai + 0.4, l03.mulai + 3.0) - 0.2 * denyut(t, l16.mulai - 0.1, l16.selesai + 0.5),
          miring: 0.09 * denyut(t, l09.mulai + 1.4, l09.selesai + 0.6) - 0.07 * beku,
          angguk: 0.1 * denyut(t, l10.mulai + 0.25, l10.selesai + 0.3) + 0.07 * denyut(t, belAkhir, belAkhir + 0.9),
          bahu: 0.028 * beku + 0.032 * recoil + 0.02 * denyut(t, l12.mulai, l12.selesai + 0.5),
          tenaga: 0.65 + 0.75 * beku + 0.65 * recoil + 0.35 * denyut(t, tKeLemari, tKeLemari + 4.6),
          keras: 1.25,
          kanan: poseKananEli, kiri: poseKiriEli,
          ...(t >= serahKunci ? { bawa: { benda: 'kunci-perak', tangan: 'kanan', di: [0, 0.03, 0.035], putar: [0.15, 0, 0.55] } } : {}),
        },
        mara: {
          tubuh: tubuhMara, lihat: lihatMara, muka: mukaMara,
          condong: condongMara,
          puntir: -0.12 * denyut(t, tarik13, tarik13 + 1.1),
          miring: 0.1 * denyut(t, l15.mulai, l15.selesai + 0.4),
          angguk: 0.12 * denyut(t, l16.mulai + 0.5, l16.selesai + 0.6),
          bahu: 0.03 * denyut(t, bukaLemari + 0.05, bukaLemari + 1.1) + 0.018 * denyut(t, l12.mulai - 0.2, l12.selesai + 0.4),
          tenaga: 1.15 + 0.5 * denyut(t, bukaLemari, bukaLemari + 1.2),
          keras: 1.15,
          kanan: poseKananMara, kiri: poseKiriMara,
          ...(t < serahKunci ? { bawa: { benda: 'kunci-perak', tangan: 'kanan', di: [0, 0.03, 0.035], putar: [0.2, 0, 0.5] } } : {}),
        },
      },
      dunia: {
        lengan: lengan(t),
        pintuKaca: seg(t, s06 + 0.45, s06 + 1.05),
        pintuLemari: 0.45 * seg(t, l12.mulai - 0.4, l12.mulai + 0.15)
          + 0.55 * seg(t, bukaLemari, bukaLemari + 0.72),
        bel: ayunBel(t),
        benang: benang(t),
        tirai: seg(t, s11 + 3.0, s11 + 3.85) * (1 - seg(t, s13 + 0.45, s13 + 1.15)),
      },
      cahaya: { lampu: { senter: { nyala: nyalaSenter(t), ke: sasaran } } },
    };
  };
};
