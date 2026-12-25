// s04: Orientasi: meja dua cangkir di depan, June di kaca, Theo di peron; geser pelan ke kiri menyusuri bekas ritual.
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
  const pos = titik([[0, [1.95, 1.72, -2.45]], [1, [1.82, 1.7, -2.55]]]);
  const lihat = titik([[0, [-0.45, 1.04, -0.62]], [1, [-0.5, 1.02, -0.65]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(58, 58, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.007,
    },
  });
};
