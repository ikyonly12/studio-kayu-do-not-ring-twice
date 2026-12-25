// s02: Dekat dari tenggara: wajah Eli 3/4 di kiri, pergelangan kayu yang ia genggam di tengah, torso patung kanan.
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
  const pos = titik([[0, [1.6, 1.32, 1.95]], [lama, [1.52, 1.34, 1.83]]]);
  const lihat = titik([[0, [-0.32, 1.92, -0.02]], [lama, [-0.34, 1.93, 0.0]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(40, 38, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.014,
    },
    cahaya: { kunci: { sisi: -0.7 } },
  });
};
