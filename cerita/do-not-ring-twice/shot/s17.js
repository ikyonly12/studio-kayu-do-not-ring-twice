// s17: Penutup: kunci berpindah di kanan, kamera menggeser barat mengikuti Eli ke patung dan Mara
// ke pintu; tableau akhir dari selatan (bebas tiang tirai): Mara+pintu+EXIT+bel kiri, Eli+kunci
// terangkat tengah, patung kanan dengan lengan menunjuk ke pintu/EXIT.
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
  const pos = titik([[0, [0.9, 1.76, 3.95]], [lama * 0.45, [-0.1, 1.8, 4.15]], [lama, [-0.55, 1.82, 4.4]]]);
  const lihat = titik([[0, [1.3, 1.4, -1.45]], [lama * 0.38, [0.55, 1.42, -1.35]], [lama * 0.72, [-0.35, 1.44, -1.4]], [lama, [-0.8, 1.46, -1.55]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(48, 56, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.008,
    },
    cahaya: { kunci: { sisi: 0.8 }, tepi: 1.4 },
  });
};
