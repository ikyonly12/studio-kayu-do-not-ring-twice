// s09: Dekat pergelangan kanan patung: benang hitam melintang ke lemari tinggi di latar, wajah Eli bawah kanan.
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
  const pos = titik([[0, [0.28, 1.88, 1.85]], [4.79, [0.42, 1.86, 1.68]]]);
  const lihat = titik([[0, [1.18, 1.92, -0.4]], [2.6, [1.26, 1.94, -0.44]], [4.79, [1.45, 1.82, -0.75]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(27, 26, seg(t, 0, lama)),
      fokus: [1.34,2.02,-0.45], bukaan: 0.015,
    },
    cahaya: { kunci: { sisi: 0.55 } },
  });
};
