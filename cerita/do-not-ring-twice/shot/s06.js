// s06: Dari tenggara: alas kunci kosong kiri-tengah, wajah Eli 3/4 kanan menoleh keluar saat membuka pintu kaca dari sisi timur.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { ALAS_KUNCI } from '../dunia.js';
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
  const pos = titik([[0, [1.7, 1.52, 2.75]], [lama, [1.68, 1.5, 2.6]]]);
  const lihat = titik([[0, [2.75, 1.32, -0.3]], [lama, [2.73, 1.3, -0.32]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(48, 46, seg(t, 0, lama)),
      fokus: ALAS_KUNCI, bukaan: 0.013,
    },
    cahaya: { kunci: { sisi: -0.6 } },
  });
};
