// s01: Hook: June melangkah ke kaca dan menulis STAY, wajah Theo samar di sisi lain; dorong pelan mengikuti tangannya.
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
  const pos = titik([[0, [-1.85, 1.62, 2.35]], [1, [-1.75, 1.6, 2.2]]]);
  const lihat = titik([[0, [-0.16, 1.34, 0]], [1, [-0.18, 1.36, 0]]]);
  return (t, S) => ({
    cahaya: { tepi: 1.9 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(52, 50, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.016,
    },
  });
};
