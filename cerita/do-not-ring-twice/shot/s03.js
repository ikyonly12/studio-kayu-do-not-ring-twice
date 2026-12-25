// s03: Lebar depan: arah pintu di kiri dibandingkan arah lengan ke belakang Eli; kamera menggeser mengikuti kepala Eli.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { PINTU } from '../dunia.js';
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
  const pos = titik([[0, [-0.1, 1.95, 4.7]], [6.0, [0.02, 1.92, 4.55]]]);
  const lihat = titik([[0, [-0.85, 1.72, -1.0]], [2.4, [-0.5, 1.85, -0.6]], [4.2, [-0.95, 1.8, 0.15]], [6.0, [-0.42, 1.88, -0.12]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(45, 43, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.01,
    },
    cahaya: { kunci: { sisi: 0.7 } },
  });
};
