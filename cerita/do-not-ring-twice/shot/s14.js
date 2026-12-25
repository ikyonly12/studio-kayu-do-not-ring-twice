// s14: Dari barat daya: Eli mundur kiri menoleh keluar saat membuka lemari, Mara kaget terungkap di tengah pintu.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
export default ({ halus, campur, lama }) => {
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const titik = (K) => (t) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i][0]) {
        const k = seg(t, K[i - 1][0], K[i][0]);
        return K[i - 1][1].map((v, j) => campur(v, K[i][1][j], k));
      }
    }
    return K[K.length - 1][1];
  };
  const pos = titik([[0, [0.95, 1.62, 0.85]], [lama, [1.05, 1.6, 0.72]]]);
  const lihat = titik([[0, [1.95, 1.44, -1.9]], [lama * 0.6, [2.05, 1.44, -1.92]], [lama, [2.18, 1.44, -1.94]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(44, 42, seg(t, 0, lama)),
      fokus: [2.1, 1.45, -1.9], bukaan: 0.013,
    },
    cahaya: { kunci: { sisi: -0.55 }, tepi: 1.7 },
  });
};
