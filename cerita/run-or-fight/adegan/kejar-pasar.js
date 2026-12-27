// Satu waktu menerus: rebut kotak -> kejar peti/tangga/papan -> kotak diinjak
// -> Milo berhenti lari, melawan dengan tutup peti/tali/gerobak -> jendela Lina.
// Arah lari +Z; kamera di sisi timur. Shot mulai: s01 0, s05 9.8, s09 17.8,
// s13 27, s16 34, s17 37.2, s20 43.6, s23 50.2, s26 58.4, akhir 62.6.
export default (A) => {
  const { berdiri, jalan, lari, lompat, tangga, putar, langkah, jongkok,
    pukul, dorong, terhuyung, hindar, jatuh, rangkai, halus, jepit, campur, mulai } = A;
  const S = {};
  for (let i = 1; i <= 26; i++) { const id = 's' + String(i).padStart(2, '0'); S[id] = mulai(id); }
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const campur3 = (a, b, k) => a.map((x, i) => campur(x, b[i], k));

  // ---------- Badan Milo ----------
  const badanM = rangkai('milo', [
    { mulai: 0, gerak: berdiri('milo', { di: [0, -11.8], hadap: 0 }) },
    { mulai: S.s02 + 0.4, gerak: langkah('milo', { dari: [0, -11.8], ke: [0.15, -11.45], hadap: 0, lama: 1.0 }) },
    { mulai: S.s03 + 0.05, gerak: putar('milo', { di: [0.15, -11.45], hadap: [0, -1.9], lama: 1.25 }) },
    { mulai: S.s03 + 1.35, gerak: putar('milo', { di: [0.15, -11.45], hadap: [-1.9, 0], lama: 1.25 }) },
    { mulai: S.s04, gerak: lari('milo', { dari: [0.15, -11.45], ke: [0.18, -8.95], lama: 1.9, akhir: 'lari' }) },
    { mulai: S.s05 - 0.1, gerak: (akhir) => lompat('milo', { dari: akhir.di, ke: [0.1, -6.85], tinggi: 1.3, laju: 1.55 }) },
    { mulai: S.s06 + 0.35, gerak: langkah('milo', { dari: [0.1, -6.85], ke: [0.3, -6.58], hadap: 0.35, lama: 1.05 }) },
    { mulai: S.s07 + 0.55, gerak: tangga('milo', { di: [0.3, -6.58], hadap: 0, anak: 4, naik: 0.12, lebarAnak: 0.34, mulai: 0.05, irama: 0.3 }) },
    { mulai: S.s08 + 0.75, lebur: 0.5, gerak: lari('milo', { dari: [0.3, -5.26], ke: [0.25, -3.75], lama: 0.65, y: 0.48, awal: 'lari', akhir: 'lari' }) },
    { mulai: S.s09 - 0.1, gerak: (akhir) => lompat('milo', { dari: akhir.di, ke: [0.1, -2.35], tinggi: 0.3, y: 0.48, yKe: 0.37, laju: 1.8 }) },
    { mulai: S.s09 + 0.95, lebur: 0.65, gerak: lari('milo', { dari: [0.1, -2.35], ke: [0.05, -0.2], lama: 0.95, y: 0.37, awal: 'lari', akhir: 'lari' }) },
    { mulai: S.s10 - 0.3, gerak: (akhir) => lompat('milo', { dari: akhir.di, ke: [0.12, 0.8], tinggi: 0.18, y: 0.37, yKe: 0, laju: 1.7 }) },
    { mulai: S.s10 + 0.85, gerak: langkah('milo', { dari: [0.12, 0.8], ke: [0.28, 1.5], hadap: 0.25, lama: 1.2 }) },
    { mulai: S.s10 + 2.05, gerak: jalan('milo', { dari: [0.28, 1.5], lewat: [[0.15, 2.2]], ke: [-0.1, 2.9], lama: 2.85, gaya: { rendah: 0.04, ayun: 0.35 } }) },
    { mulai: S.s12 + 0.1, gerak: jalan('milo', { dari: [-0.1, 2.9], ke: [0, 3.6], lama: 1.55, gaya: { rendah: 0.05, ayun: 0.6 } }) },
    { mulai: S.s13 + 0.2, gerak: langkah('milo', { dari: [0, 3.6], ke: [-0.52, 3.72], hadap: 0.7, lama: 0.9 }) },
    { mulai: S.s14 + 0.55, lebur: 0.3, gerak: jongkok('milo', { di: [-0.52, 3.72], hadap: 1.0, mulai: 0.1, lama: 1.0, bangun: 6.9 }) },
    { mulai: S.s17 + 0.55, gerak: langkah('milo', { dari: [-0.52, 3.72], ke: [-0.5, 4.05], hadap: 1.3, lama: 1.1 }) },
    { mulai: S.s18, gerak: berdiri('milo', { di: [-0.5, 4.05], hadap: 1.3 }) },
    { mulai: S.s18 + 0.85, lebur: 0.2, gerak: terhuyung('milo', { di: [-0.5, 4.05], hadap: 1.3, kena: 0.12, arah: [-1, -0.15], kuat: 0.8 }) },
    { mulai: S.s19 + 0.15, gerak: hindar('milo', { di: [-0.77, 4.02], hadap: 1.3, kena: 0.5, arah: [-0.35, 0.75], turun: 0.55 }) },
    { mulai: S.s19 + 0.65, gerak: langkah('milo', { dari: [-0.77, 4.02], ke: [-1.3, 4.95], hadap: 0.6, lama: 1.55 }) },
    { mulai: S.s20 + 0.05, gerak: (akhir) => putar('milo', { di: akhir.di, hadap: [0.6, 2.2], lama: 0.95 }) },
    { mulai: S.s20 + 1.0, gerak: (akhir) => lari('milo', { dari: akhir.di, lewat: [[-0.4, 3.95], [0.45, 3.8]], ke: [1.1, 4.6], lama: 1.3 }) },
    { mulai: S.s21 + 0.5, gerak: dorong('milo', { di: [1.1, 4.6], hadap: 0.1, kena: 0.95, sasaran: [1.1, 0.9, 5.05], maju: 0.08 }) },
    { mulai: S.s22 + 0.05, gerak: putar('milo', { di: [1.1, 4.6], hadap: [0.1, -2.6], lama: 1.15 }) },
    { mulai: S.s22 + 1.2, gerak: lari('milo', { dari: [1.1, 4.6], lewat: [[0.75, 3.85], [-0.2, 3.8], [-0.62, 4.02], [-0.6, 4.28]], ke: [-0.08, 4.25], lama: 1.55 }) },
    { mulai: S.s23 + 0.6, gerak: jongkok('milo', { di: [-0.08, 4.25], hadap: 1.1, mulai: 0.05, lama: 0.85, bangun: 1.5 }) },
    { mulai: S.s24 + 0.7, gerak: putar('milo', { di: [-0.08, 4.25], hadap: [1.1, 0.35], lama: 0.5 }) },
    { mulai: S.s24 + 1.45, gerak: lari('milo', { dari: [-0.08, 4.25], lewat: [[0.15, 6.15]], ke: [0.95, 7.55], lama: 1.25 }) },
    { mulai: S.s25 - 0.25, gerak: jalan('milo', { dari: [0.95, 7.55], ke: [1.3, 8.48], lama: 1.32 }) },
    { mulai: S.s26 + 1.2, gerak: putar('milo', { di: [1.3, 8.48], hadap: [0.43, 2.6], lama: 1.45 }) },
  ]);

  // ---------- Badan Bram ----------
  const badanB = rangkai('bram', [
    { mulai: 0, gerak: berdiri('bram', { di: [-0.72, -12.2], hadap: 0.45 }) },
    { mulai: S.s02 + 0.3, gerak: langkah('bram', { dari: [-0.72, -12.2], ke: [-0.6, -11.95], hadap: 0.35, lama: 1.55 }) },
    { mulai: S.s04 + 0.75, gerak: lari('bram', { dari: [-0.6, -11.95], lewat: [[1.12, -8.85]], ke: [1.12, -6.95], lama: 3.85 }) },
    { mulai: S.s06 + 1.05, lebur: 0.5, gerak: terhuyung('bram', { di: [1.12, -6.95], hadap: -0.7, kena: 0.15, arah: [0.5, 0.8], kuat: 0.75 }) },
    { mulai: S.s06 + 1.65, gerak: (akhir) => putar('bram', { di: akhir.di, hadap: [-0.7, -2.3], lama: 1.25 }) },
    { mulai: S.s07 + 0.4, lebur: 0.5, gerak: (akhir) => jalan('bram', { dari: akhir.di, lewat: [[0.55, -7.05], [0.35, -7.08], [-0.2, -7.02], [-0.5, -6.85]], ke: [-0.55, -6.58], lama: 2.3 }) },
    { mulai: S.s07 + 2.7, gerak: putar('bram', { di: [-0.55, -6.58], hadap: [-0.3, 0], lama: 0.9 }) },
    { mulai: S.s08 + 0.65, gerak: tangga('bram', { di: [-0.55, -6.58], hadap: 0, anak: 4, naik: 0.12, lebarAnak: 0.34, mulai: 0.1, irama: 0.4 }) },
    { mulai: S.s09 + 0.55, gerak: (akhir) => lari('bram', { dari: akhir.di, ke: [-0.08, -3.55], lama: 0.9, y: 0.48, awal: 'lari' }) },
    { mulai: S.s09 + 1.55, gerak: (akhir) => lompat('bram', { dari: akhir.di, ke: [-0.08, -2.6], tinggi: 0.28, y: 0.48, yKe: 0.37, laju: 1.2 }) },
    { mulai: S.s10 + 0.15, gerak: lompat('bram', { dari: [-0.08, -2.6], ke: [-0.08, -0.1], tinggi: 0.45, y: 0.37, yKe: 0.37, laju: 2.5 }) },
    { mulai: S.s11 + 0.1, gerak: (akhir) => lompat('bram', { dari: akhir.di, ke: [-0.18, 0.8], tinggi: 0.25, y: 0.37, yKe: 0 }) },
    { mulai: S.s11 + 1.85, gerak: lari('bram', { dari: [-0.18, 0.8], ke: [-0.85, 2.62], lama: 1.35 }) },
    { mulai: S.s12 + 1.2, gerak: langkah('bram', { dari: [-0.85, 2.62], ke: [-0.62, 3.22], hadap: 0.35, lama: 1.5 }) },
    { mulai: S.s13 + 0.45, gerak: langkah('bram', { dari: [-0.62, 3.22], ke: [0.12, 3.05], hadap: 0.5, lama: 1.4 }) },
    { mulai: S.s14 + 0.05, gerak: jalan('bram', { dari: [0.12, 3.05], ke: [0.05, 4.05], lama: 1.35 }) },
    // Injak tepi selatan kotak: ujung kaki di atas tepi, betis di selatan kotak.
    { mulai: S.s14 + 1.12, gerak: langkah('bram', { dari: [0.05, 4.05], ke: [0.35, 4.36], hadap: 0.5, lama: 0.48, y: [0, 0.285] }) },
    { mulai: S.s15 + 0.3, gerak: lompat('bram', { dari: [0.35, 4.36], ke: [0.42, 4.95], hadap: 0.5, tinggi: 0.22, y: 0.285, yKe: 0, laju: 0.8 }) },
    { mulai: S.s16 + 0.2, gerak: putar('bram', { di: [0.42, 4.95], hadap: [0.5, -1.45], lama: 1.35 }) },
    { mulai: S.s17 + 0.9, gerak: langkah('bram', { dari: [0.42, 4.95], lewat: [[0.65, 5.3]], ke: [0.3, 4.88], hadap: -1.5, lama: 1.85 }) },
    { mulai: S.s18 + 0.1, gerak: pukul('bram', { di: [0.3, 4.88], hadap: -1.65, kena: 0.75, sasaran: [0.02, 1.14, 4.22], tangan: 'kanan', maju: 0.02, kuat: 1.25 }) },
    { mulai: S.s19 + 0.25, gerak: langkah('bram', { dari: [0.3, 4.88], ke: [-0.05, 4.78], hadap: -1.35, lama: 1.05 }) },
    { mulai: S.s19 + 1.25, lebur: 0.2, gerak: terhuyung('bram', { di: [-0.05, 4.78], hadap: -1.35, kena: 0.18, arah: [0.9, 0.55], kuat: 0.85, roboh: true }) },
    { mulai: S.s20 + 0.1, gerak: langkah('bram', { dari: [0.28, 5.02], ke: [0.52, 5.52], hadap: -1.7, lama: 0.95 }) },
    { mulai: S.s20 + 1.05, lebur: 0.3, gerak: jongkok('bram', { di: [0.52, 5.52], hadap: -1.7, mulai: 0.05, lama: 0.9, dalam: 0.72 }) },
  ]);

  // ---------- Lina di jendela (muncul s24, sebelumnya di dalam rumah) ----------
  const badanL = rangkai('lina', [
    { mulai: 0, gerak: berdiri('lina', { di: [2.42, 8.6], hadap: -Math.PI / 2, y: 0.62 }) },
    { mulai: S.s24 + 0.3, gerak: langkah('lina', { dari: [2.42, 8.6], ke: [2.28, 8.6], hadap: -Math.PI / 2, lama: 0.9, y: [0.62, 0.62] }) },
  ]);

  // ---------- Kotak obat: didekap -> jatuh -> diinjak -> diambil -> diserahkan ----------
  const T_JATUH = S.s13 + 0.55, T_AMBIL = S.s23 + 1.75, T_SERAH = S.s25 + 1.15;
  const kotakTanah = [0.35, 0.1, 4.38];
  const dekapan = (t) => {
    const a = badanM.at(t).akar, yaw = a.yaw;
    return [a.x + Math.sin(yaw) * 0.48, (a.y ?? 0) + 0.7, a.z + Math.cos(yaw) * 0.48, yaw, 0.06, 0];
  };
  const kotakPos = (t) => {
    if (t < T_JATUH) return dekapan(t);
    if (t < T_JATUH + 0.75) {
      const k = seg(t, T_JATUH, T_JATUH + 0.75), dari = dekapan(T_JATUH);
      const p = campur3(dari.slice(0, 3), kotakTanah, k);
      p[1] += Math.sin(Math.PI * jepit(k)) * 0.22 - k * k * 0.1;
      return [...p, campur(dari[3], 0.5, k), Math.sin(k * Math.PI) * 0.8 + k * 0.05, k * 0.03];
    }
    if (t < T_AMBIL) return [...kotakTanah, 0.5, 0.05, 0.03];
    if (t < T_AMBIL + 0.7) {
      const k = seg(t, T_AMBIL, T_AMBIL + 0.7);
      const p = campur3(kotakTanah, dekapan(t).slice(0, 3), k);
      return [...p, campur(0.5, dekapan(t)[3], k), campur(0.05, 0.06, k), campur(0.03, 0, k)];
    }
    if (t < T_SERAH) return dekapan(t);
    if (t < T_SERAH + 0.95) {
      const k = seg(t, T_SERAH, T_SERAH + 0.95);
      const p = campur3(dekapan(T_SERAH).slice(0, 3), [2.0, 1.1, 8.6], k);
      p[1] += Math.sin(Math.PI * k) * 0.14;
      return [...p, campur(dekapan(T_SERAH)[3], -Math.PI / 2, k), 0.06, 0];
    }
    return [2.0, 1.1, 8.6, -Math.PI / 2, 0.06, 0];
  };

  // ---------- Tutup peti: bersandar -> perisai Milo -> ganjal roda ----------
  const tutupPos = (t) => {
    const sandar = [0.85, 0.1, 3.7, 0.5, -1.35, 0];
    const T = S.s17 + 1.7;
    const perisaiDi = (tt) => { const a = badanM.at(tt).akar;
      return [a.x + Math.sin(a.yaw) * 0.42, 1.05, a.z + Math.cos(a.yaw) * 0.42, a.yaw, -0.08, 0]; };
    if (t < T) return sandar;
    if (t < S.s19 + 0.85) {
      const k = seg(t, T, T + 0.5), perisai = perisaiDi(t);
      if (k >= 1) return perisai;
      // Busur selatan mengelilingi badan Milo: tutup tidak pernah menembus pemiliknya.
      const mid = [0.45, 0.75, 3.85], u = 1 - k;
      const pos = [0, 1, 2].map((i) => u * u * sandar[i] + 2 * u * k * mid[i] + k * k * perisai[i]);
      return pos.concat([campur(sandar[3], perisai[3], k), campur(sandar[4], perisai[4], k), 0]);
    }
    // Dilepas ke tenggara belakang Milo saat ia meraih tali; tidak melintasi kakinya.
    const k = seg(t, S.s19 + 0.85, S.s19 + 1.45), dari = perisaiDi(S.s19 + 0.85);
    return campur3(dari.slice(0, 3), [0.25, 0.1, 3.1], k)
      .concat([campur(dari[3], 0.5, k), campur(dari[4], -1.35, k), 0]);
  };
  const gerobakPos = (t) => {
    const k = seg(t, S.s21 + 0.25, S.s21 + 1.25);
    return [1.45, campur(6.2, 6.53, k), campur(0, -0.05, k)];
  };

  // ---------- Tangan: target per fase, dibaur 0,28 dtk ----------
  const tanganFase = (fase) => (t) => {
    let i = 0;
    for (let j = 0; j < fase.length; j++) if (t >= fase[j][0]) i = j;
    const cur = fase[i][1](t);
    if (i + 1 < fase.length && t > fase[i + 1][0] - 0.28) {
      const nxt = fase[i + 1][1](t), k = seg(t, fase[i + 1][0] - 0.28, fase[i + 1][0]);
      return { ...cur, ke: campur3(cur.ke, nxt.ke, k), genggam: campur(cur.genggam ?? 0.4, nxt.genggam ?? 0.4, k), k: campur(cur.k ?? 1, nxt.k ?? 1, k) };
    }
    return cur;
  };
  const sisiKotak = (sd) => (t) => {
    const p = kotakPos(t), yaw = p[3];
    const kanan = [Math.cos(yaw), 0, -Math.sin(yaw)];
    return { ke: [p[0] + sd * kanan[0] * 0.19 - Math.sin(yaw) * 0.17, p[1] + 0.03, p[2] + sd * kanan[2] * 0.19 - Math.cos(yaw) * 0.17],
      jari: [Math.sin(yaw), -0.15, Math.cos(yaw)], telapak: [-sd * kanan[0], 0, -sd * kanan[2]], genggam: 0.55, tebal: 0.02, k: 1,
      siku: [sd * kanan[0] * 0.8, -1, sd * kanan[2] * 0.8] };
  };
  const bebas = (badan, sd, sisi = 0.4, siku = 1.25) => (t) => {
    const a = badan.at(t).akar, c = Math.cos(a.yaw), s = Math.sin(a.yaw);
    return { ke: [a.x + sd * c * sisi + s * 0.2, (a.y ?? 0) + 0.82, a.z - sd * s * sisi + c * 0.2],
      jari: [s * 0.2, -1, c * 0.2], telapak: [-sd * c, 0, sd * s], genggam: 0.15, k: 0.85,
      siku: [sd * c * siku, -0.7, -sd * s * siku] };
  };
  // Tangan di punggung perisai: titik permukaan belakang, siku keluar-bawah.
  const pegangTutup = (sd) => (t) => {
    const a = badanM.at(t).akar, yaw = a.yaw, fwd = [Math.sin(yaw), Math.cos(yaw)], kanan = [Math.cos(yaw), -Math.sin(yaw)];
    const p = [a.x + fwd[0] * 0.42, 1.05, a.z + fwd[1] * 0.42];
    return { ke: [p[0] - fwd[0] * 0.045 + sd * kanan[0] * 0.2, p[1] + sd * 0.14, p[2] - fwd[1] * 0.045 + sd * kanan[1] * 0.2],
      jari: [0, 1, 0], telapak: [fwd[0], 0, fwd[1]], genggam: 0.85, tebal: 0.03, k: 1,
      siku: [sd * kanan[0] * 0.9, -1, sd * kanan[1] * 0.9] };
  };
  // Tangan di lutut saat jongkok bernapas.
  const lutut = (sd) => (t) => {
    const a = badanM.at(t).akar, c = Math.cos(a.yaw), s = Math.sin(a.yaw);
    return { ke: [a.x + sd * c * 0.24 + s * 0.22, (a.y ?? 0) + 0.56, a.z - sd * s * 0.24 + c * 0.22],
      jari: [s, -0.35, c], telapak: [0, -1, 0], genggam: 0.2, k: 1, siku: [sd * c, -0.5, -sd * s] };
  };
  const tanganMiloKanan = tanganFase([
    [0, sisiKotak(-1)],
    [T_JATUH, bebas(badanM, -1)],
    [S.s15 + 0.55, (t) => ({ ke: [-0.18, 0.48, 3.98], jari: [0.5, -0.6, 0.6], telapak: [0, -1, 0], genggam: 0.15, k: 1, siku: [-0.8, -0.6, -0.4] })],
    [S.s16 + 0.9, lutut(-1)],
    [S.s17 + 0.2, bebas(badanM, -1)],
    [S.s17 + 1.6, pegangTutup(-1)],
    [S.s19 + 1.5, (t) => { const a = badanM.at(t).akar; return { ke: [a.x - Math.cos(a.yaw) * 0.3 + Math.sin(a.yaw) * 0.28, 0.8, a.z + Math.sin(a.yaw) * 0.3 + Math.cos(a.yaw) * 0.28], jari: [0, 1, 0], telapak: [1, 0, 0], genggam: 0.9, k: 1, siku: [-0.2, -1, 0.2] }; }],
    [S.s20 + 0.5, bebas(badanM, -1)],
    [T_AMBIL + 0.55, sisiKotak(-1)],
    [T_SERAH + 0.5, bebas(badanM, -1)],
  ]);
  const tanganMiloKiri = tanganFase([
    [0, sisiKotak(1)],
    [S.s11, bebas(badanM, 1)],
    [T_JATUH, bebas(badanM, 1)],
    [S.s13, bebas(badanM, 1, 0.4)],
    [S.s15 + 0.55, lutut(1)],
    [S.s16 + 0.9, lutut(1)],
    [S.s17 + 0.2, bebas(badanM, 1)],
    [S.s17 + 1.6, pegangTutup(1)],
    [S.s19 + 0.65, bebas(badanM, 1)],
    [T_AMBIL + 0.55, sisiKotak(1)],
    [T_SERAH + 0.5, bebas(badanM, 1)],
  ]);
  const raihBram = (genggam) => (t) => { const b = badanB.at(t).akar;
    return { ke: [b.x + Math.sin(b.yaw) * 0.38, (b.y ?? 0) + 0.9, b.z + Math.cos(b.yaw) * 0.38],
      jari: [Math.sin(b.yaw), -0.35, Math.cos(b.yaw)], telapak: [0, -1, 0], genggam, k: 1,
      siku: [-Math.cos(b.yaw) * 0.35, -1, Math.sin(b.yaw) * 0.35] }; };
  const tanganBramKanan = tanganFase([
    [0, raihBram(0.2)],
    [S.s03 + 0.4, bebas(badanB, -1)],
    [S.s13 + 0.1, raihBram(0.9)],
    [S.s13 + 0.75, bebas(badanB, -1)],
    [S.s20 + 1.3, (t) => ({ ke: [0.12, 0.85, 5.2], jari: [-0.6, 0.5, -0.4], telapak: [0, -1, 0], genggam: 0.7, k: 1, siku: [-0.5, -1, 0.7] })],
  ]);
  const tanganBramKiri = tanganFase([
    [0, bebas(badanB, 1, 0.42)],
    [S.s04, bebas(badanB, 1, 0.34, 0.65)],
    [S.s08, bebas(badanB, 1, 0.42)],
    [S.s20 + 1.3, (t) => { const b = badanB.at(t).akar; return { ke: [b.x - 0.4, 0.72, b.z + 0.18], jari: [-0.4, -0.6, 0.6], telapak: [0, -1, 0], genggam: 0.3, k: 1, siku: [-0.5, -1, 0.9] }; }],
  ]);

  const mukaM = [[0, 'takut'], [S.s03, 'marah', 0.3], [S.s05, 'kaget', 0.2], [S.s10 + 0.8, 'sakit', 0.25],
    [S.s15, 'takut', 0.3], [S.s16 + 1.6, 'marah', 0.5], [S.s22, 'lega', 0.4], [S.s24, 'senang', 0.4]];
  const mukaB = [[0, 'marah'], [S.s06 + 0.9, 'kaget', 0.2], [S.s14, 'marah', 0.3],
    [S.s17 + 1.2, 'kaget', 0.25], [S.s20 + 0.8, 'sakit', 0.3]];
  const lihatM = [[0, 'bram'], [S.s04, [0, 1.2, -6]], [S.s09, [0, 0.6, 0.5]], [S.s10, [0.3, 0.5, 2.2]], [S.s13, kotakTanah],
    [S.s16 + 1.1, [-1.45, 0.7, 4.35]], [S.s17 + 1.4, 'bram'], [S.s23, [1.9, 1.5, 8.6]], [S.s24, 'lina']];
  const lihatB = [[0, 'milo'], [S.s14, kotakTanah], [S.s17 + 1.4, 'milo'], [S.s20 + 0.8, [0.4, 0.4, 5.1]]];

  return {
    benturan: [
      { di: S.s05 + 1.02, pada: [0, 0.06, -6.95], arah: [0, 0.7, 0.7], kuat: 0.65, serpih: { jumlah: 5 }, debu: { jumlah: 8 }, guncang: 0.8 },
      { di: S.s06 + 0.72, pada: [0.4, 0.5, -7.7], arah: [0.3, 0.8, 0.8], kuat: 1.15, serpih: { jumlah: 18 }, debu: { jumlah: 12 }, guncang: 1.1 },
      { di: S.s10 + 0.82, pada: [0.12, 0.05, 0.62], arah: [0.4, 0.6, 0.7], kuat: 0.55, serpih: false, debu: { jumlah: 7 }, guncang: 0.7 },
      { di: T_JATUH + 0.68, pada: kotakTanah, arah: [0.2, 0.8, 0.5], kuat: 0.5, serpih: { jumlah: 4 }, debu: { jumlah: 6 }, guncang: 0.6 },
      { di: S.s14 + 1.45, pada: [0.35, 0.3, 4.38], arah: [0, 0.9, 0.2], kuat: 0.95, serpih: { jumlah: 10 }, debu: { jumlah: 9 }, guncang: 1 },
      { di: S.s18 + 0.85, pada: [0.02, 1.18, 4.22], arah: [-0.8, 0.5, 0], kuat: 1.35, serpih: { jumlah: 20 }, debu: { jumlah: 10 }, guncang: 1.2 },
      { di: S.s20 + 0.8, pada: [0.75, 0.55, 5.55], arah: [0.4, 0.7, 0.8], kuat: 1.5, serpih: { jumlah: 16 }, debu: { jumlah: 14 }, guncang: 1.25 },
    ],
    at: (t) => ({
      tokoh: {
        milo: {
          tubuh: badanM, lihat: lihatM, muka: mukaM,
          tenaga: t < S.s17 ? 0.55 : 0.35, keras: 1.45,
          kanan: tanganMiloKanan(t), kiri: tanganMiloKiri(t),
        },
        bram: {
          tubuh: badanB, lihat: lihatB, muka: mukaB,
          tenaga: 0.5, keras: 1.55,
          kanan: t < S.s18 || t > S.s19 ? tanganBramKanan(t) : undefined, kiri: tanganBramKiri(t),
        },
        lina: {
          tubuh: badanL, lihat: 'milo', muka: [[0, 'takut'], [S.s24, 'kaget', 0.3], [S.s25 + 1.2, 'senang', 0.4]],
          tenaga: 0.25, keras: 1.25,
          kanan: t > S.s25 + 0.6 ? { ke: [2.16, 1.06, 8.36], jari: [-1, -0.1, 0], telapak: [0, 0, 1], genggam: 0.6, tebal: 0.02, k: seg(t, S.s25 + 0.6, S.s25 + 1.1), siku: [0.6, -0.8, -0.7] } : undefined,
          kiri: t > S.s25 + 0.6 ? { ke: [2.16, 1.06, 8.84], jari: [-1, -0.1, 0], telapak: [0, 0, -1], genggam: 0.6, tebal: 0.02, k: seg(t, S.s25 + 0.6, S.s25 + 1.1), siku: [0.6, -0.8, 0.7] } : undefined,
        },
      },
      dunia: {
        kotak: kotakPos(t),
        kotakRetak: t >= S.s14 + 1.5 ? 1 : 0,
        petiRoboh: seg(t, S.s06 + 0.6, S.s06 + 1.25),
        papan: (t > S.s09 + 1.1 && t < S.s10 + 0.3) || (t > S.s10 + 0.7 && t < S.s11 + 0.3) ? 1 : 0,
        tutup: tutupPos(t),
        gerobak: gerobakPos(t),
        topiJatuh: t >= S.s11 + 1.15 ? 1 : 0,
        taliKe: t < S.s20 + 0.55 ? null : campur3([-1.36, 0.67, 4.70], [0.12, 0.85, 5.2], seg(t, S.s20 + 0.55, S.s20 + 1.3)),
      },
    }),
  };
};
