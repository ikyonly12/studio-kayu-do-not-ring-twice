// s13: Lebar: benang bergerak, lengan berputar ke lemari tinggi, Eli keluar tirai dan menyeberang mengikutinya.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { LEMARI_TINGGI } from '../dunia.js';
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
  const pos = titik([[0, [0.05, 1.95, 5.05]], [5.79, [0.3, 1.9, 4.85]]]);
  const lihat = titik([[0, [-0.9, 1.5, 0.4]], [1.2, [0.55, 1.66, -0.65]], [2.6, [0.95, 1.55, -0.8]], [5.79, [2.0, 1.4, -1.6]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(46, 44, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.009,
    },
    cahaya: { kunci: { sisi: 0.75 } },
  });
};
