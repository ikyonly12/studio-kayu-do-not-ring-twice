// s08: Dari selatan: Eli menuduh patung sambil mendekat, patung kiri, jejak basah kanan bawah, wajah Eli 3/4 sepanjang tuduhan.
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
  const pos = titik([[0, [0.65, 1.58, 3.05]], [lama, [0.55, 1.56, 2.9]]]);
  const lihat = titik([[0, [1.1, 1.42, -0.35]], [lama, [0.95, 1.44, -0.2]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(44, 42, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: -0.75 } },
  });
};
