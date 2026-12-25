// s16: Dari selatan: Eli menyamping ke barat menunjuk pintu, Mara melangkah keluar lemari di
// kanan; kamera mundur melebar (bebas lemari kaca) sehingga pintu + EXIT masuk bingkai kiri
// pada akhir ucapan, patung di tengah.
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
  const pos = titik([[0, [0.75, 1.72, 2.9]], [lama, [0.45, 1.9, 5.6]]]);
  const lihat = titik([[0, [1.35, 1.38, -1.45]], [lama * 0.55, [0.9, 1.42, -1.5]], [lama, [0.4, 1.46, -1.5]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(48, 64, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.008,
    },
    cahaya: { kunci: { sisi: -0.7 } },
  });
};
