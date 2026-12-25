// s17: Pintu terbuka, Theo masuk, dua cangkir beruap dan June menuju meja; lebar dari sudut kafe menggeser dari pintu ke meja.
// Kamera mulai dekat di timur laut pintu (2,18; -0,95) dan menahan Theo di
// x layar ~0,40 selama barisnya (0,25-1,13) dan tangannya menarik gagang
// (gagang di x layar ~0,75): bidang muka Theo condong ke barat menatap
// cangkir, jadi dari jauh di selatan garis kamera-muka tepat menimpa palang
// kaca pintu x=1,55 dan palang membelah mukanya; dari dekat timur laut
// paralaks menggeser palang ke kanan mukanya dan muka Theo membesar
// (tinggi muka ~0,22 lawan ~0,18 kamera lama). Sesudah baris Theo selesai
// kamera mundur ke posisi lama sambil menggeser lihat ke June di koridor
// lalu dua cangkir; Theo keluar kiri, gagang keluar sesudah pintu terbuka
// dan tangan Theo lepas, June masuk kanan sebelum barisnya berjalan jauh,
// dan lihat akhir digeser ke timur dari kamera lama supaya Theo yang tiba
// di sisi meja ikut masuk bingkai, bukan mepet tepi kiri (June tiba di
// kursi, dua cangkir utuh). Kamera saja; letak dan gerak milik
// adegan/kafe-malam.js.
export default ({ halus, campur, lama }) => {
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const titik = (K) => (t) => {
    const u = lama > 0 ? t / lama : 0;
    if (u <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (u <= K[i][0]) {
        const k = seg(u, K[i - 1][0], K[i][0]);
        return K[i - 1][1].map((v, j) => campur(v, K[i][1][j], k));
      }
    }
    return K[K.length - 1][1];
  };
  const pos = titik([[0, [2.18, 1.7, -0.95]], [0.274, [2.18, 1.7, -0.98]], [0.561, [2.1, 1.72, -2.75]], [1, [2.1, 1.72, -2.75]]]);
  const lihat = titik([[0, [1.5, 1.3, 0.15]], [0.274, [1.47, 1.28, 0.1]], [0.483, [-0.35, 1.12, -0.85]], [0.653, [-0.68, 1.1, -1.08]], [1, [-0.45, 1.12, -1.08]]]);
  return (t, S) => ({
    cahaya: { tepi: 1.9 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(74, 66, seg(t, lama * 0.235, lama * 0.705)),
      fokus: 'theo', bukaan: 0.007,
    },
  });
};
