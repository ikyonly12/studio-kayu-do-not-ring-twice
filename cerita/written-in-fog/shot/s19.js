// s19: Hening penutup: dua cangkir dan tangan yang akhirnya bersentuhan di meja; dorong sangat pelan lalu tahan.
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
  const pos = titik([[0, [2.15, 1.6, -1.95]], [1, [2.1, 1.58, -1.9]]]);
  const lihat = titik([[0, [-0.95, 1.02, -1.22]], [1, [-0.95, 1.0, -1.22]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(56, 56, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.018,
    },
  });
};
