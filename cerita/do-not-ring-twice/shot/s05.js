// s05: Mengikuti busur lengan ke pintu, tersentak pada klik ke lemari kaca, lalu mengikuti Eli menyeberang ke sisi timur lemari kaca.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { LEMARI_KACA } from '../dunia.js';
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
  const pos = titik([[0, [-2.0, 1.95, 2.9]], [1.8, [-1.85, 1.9, 2.75]], [3.4, [-1.1, 1.78, 3.15]], [lama, [-0.1, 1.68, 3.55]]]);
  const lihat = titik([[0, [-0.42, 1.95, 0.0]], [1.8, [-0.4, 1.92, -0.7]], [2.45, [0.9, 1.7, -0.5]], [4.2, [1.3, 1.4, -0.25]], [lama, [1.85, 1.3, -0.15]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(38, 42, seg(t, 0, lama)),
      fokus: LEMARI_KACA, bukaan: 0.011,
    },
    cahaya: { kunci: { sisi: 0.8 } },
  });
};
