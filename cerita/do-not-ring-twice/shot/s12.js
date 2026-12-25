// s12: Suara Mara: mulai langsung di celah lemari tinggi dari selatan di atas lemari kaca, wajah Mara terbaca sejak kata pertama.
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
  const pos = titik([[0, [2.35, 2.3, 0.6]], [lama, [2.32, 2.26, 0.45]]]);
  const lihat = titik([[0, [2.3, 1.45, -2.04]], [lama, [2.29, 1.45, -2.05]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(40, 38, seg(t, 0, lama)),
      fokus: 'mara', bukaan: 0.012,
    },
    cahaya: { kunci: { sisi: -0.8 } },
  });
};
