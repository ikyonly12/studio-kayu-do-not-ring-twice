// s04: Dari tenggara: wajah Eli 3/4 kiri, telapak penghenti tengah, wajah patung kanan atas.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { WAJAH_PATUNG } from '../dunia.js';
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
  const pos = titik([[0, [1.8, 1.35, 1.8]], [lama, [1.72, 1.37, 1.69]]]);
  const lihat = titik([[0, [-0.35, 1.94, -0.1]], [lama, [-0.37, 1.95, -0.12]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(44, 42, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: -0.9 } },
  });
};
