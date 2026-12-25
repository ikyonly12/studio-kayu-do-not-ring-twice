// s05: Ritual tiap malam: June menulis, Theo menjawab dari sisi berlawanan; bidikan sedang diam dari peron.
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
  const pos = titik([[0, [2.5, 1.62, 1.8]], [0.106, [2.5, 1.62, 1.8]], [0.34, [2.45, 1.6, 0.75]], [1, [2.45, 1.6, 0.75]]]);
  const lihat = titik([[0, [-0.2, 1.2, 0]], [0.106, [-0.2, 1.2, 0]], [0.34, [0.05, 1.28, 0.15]], [1, [0.05, 1.28, 0.15]]]);
  return (t, S) => ({
    cahaya: { tepi: 2.0 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 36 + 9 * seg(t, 0.85, 1.75),
      fokus: 'theo', bukaan: 0.01,
    },
  });
};
