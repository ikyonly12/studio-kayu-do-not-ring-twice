// s01: Hook: Eli membeku di kiri, pergelangan patung di tengah, pintu+bel terbaca di latar; kamera mendorong pelan saat Eli melangkah ke pergelangan.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { BEL } from '../dunia.js';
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
  const pos = titik([[0, [1.15, 1.75, 3.9]], [3.6, [1.08, 1.72, 3.65]], [6.2, [0.95, 1.82, 3.15]]]);
  const lihat = titik([[0, [-0.7, 1.6, -0.7]], [1.65, [-0.78, 1.72, -0.95]], [3.4, [-0.5, 1.72, -0.35]], [6.2, [-0.4, 1.86, -0.12]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(46, 42, seg(t, 0, lama)),
      fokus: [-0.35,1.7,0.1], bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: 0.9 } },
  });
};
