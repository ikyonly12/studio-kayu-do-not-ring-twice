// s11: Puncak jarak: dua ujung jari sejajar di dua sisi kaca dingin; dorong pelan dari samping kaca.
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
  const pos = titik([[0, [3.0, 1.7, 0.87]], [1, [2.85, 1.68, 0.75]]]);
  const lihat = titik([[0, [-0.18, 1.29, 0.08]], [0.35, [-0.18, 1.32, 0.08]], [1, [-0.18, 1.32, 0.08]]]);
  return (t, S) => ({
    cahaya: { kunci: { kuat: 4.9 } },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 62 - 6 * seg(t, 0, lama * 0.35),
      fokus: 'june', bukaan: 0.012,
    },
  });
};
