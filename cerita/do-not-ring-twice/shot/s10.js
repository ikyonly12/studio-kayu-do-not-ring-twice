// s10: Dari selatan: Eli mundur tersenyum kecil menoleh ke arah pencuri, patung dan benang kiri atas, lengan tidak melintangi wajahnya.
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
  const pos = titik([[0, [0.35, 1.58, 2.9]], [lama, [0.28, 1.56, 2.75]]]);
  const lihat = titik([[0, [1.0, 1.44, -0.1]], [lama, [0.72, 1.44, 0.1]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(40, 38, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: -0.65 } },
  });
};
