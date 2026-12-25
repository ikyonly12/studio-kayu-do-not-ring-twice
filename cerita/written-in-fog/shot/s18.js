// s18: Akhirnya satu sisi: June duduk menunggu, Theo duduk berseberangan, FINALLY tertinggal di kaca bersih; dorong pelan.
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
  const pos = titik([[0, [1.6, 1.68, -2.75]], [0.45, [0.82, 1.64, -2.85]], [1, [0.82, 1.64, -2.85]]]);
  const lihat = titik([[0, [-0.75, 1.14, -1.0]], [0.45, [-0.3, 1.32, -0.5]], [1, [-0.16, 1.38, -0.2]]]);
  return (t, S) => ({
    cahaya: { tepi: 1.85 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 62 - 10 * seg(t, 0, lama * 0.45) - 3 * seg(t, lama * 0.45, lama),
      fokus: 'june', bukaan: 0.011,
    },
  });
};
