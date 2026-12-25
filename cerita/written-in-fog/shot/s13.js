// s13: Hening kereta: cahaya kereta melewati wajah Theo yang tidak bergerak ke kereta; geser mengikuti cahaya lalu kembali.
// Kamera saja; letak dan gerak milik adegan/kafe-malam.js.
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
  const pos = titik([[0, [2.02, 1.60, -1.28]], [1, [1.95, 1.58, -1.15]]]);
  const lihat = titik([[0, [-0.38, 1.27, 0.30]], [1, [-0.38, 1.27, 0.30]]]);
  return (t, S) => ({
    cahaya: { kunci: { kuat: 4.6 }, tepi: 2.0 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(62, 62, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.010,
    },
  });
};
