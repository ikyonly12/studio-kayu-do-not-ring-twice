// s07: Rendah ke lantai: jejak basah di tengah berkas senter, Eli berjongkok kanan, lemari kaca di latar atas.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { JEJAK } from '../dunia.js';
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
  const pos = titik([[0, [0.42, 1.02, 1.72]], [3.2, [0.52, 0.98, 1.6]], [6.0, [0.6, 1.08, 1.66]]]);
  const lihat = titik([[0, [1.58, 0.52, -0.82]], [2.9, [1.62, 0.42, -0.9]], [4.4, [1.78, 0.78, -0.78]], [6.0, [1.66, 0.55, -0.85]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(38, 36, seg(t, 0, lama)),
      fokus: JEJAK, bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: 0.65 } },
  });
};
