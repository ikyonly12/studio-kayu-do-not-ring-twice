// s11: Lebar dari tenggara mengikuti Eli ke belakang panel tirai kiri depan; akhir shot
// panel menutupi sebagian besar tubuhnya, wajah mengintip di tepi timur panel, senter padam,
// EXIT/pintu tengah belakang dan patung di kanan tetap konteks.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
import { TIRAI } from '../dunia.js';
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
  const pos = titik([[0, [0.45, 1.72, 4.9]], [lama, [-0.05, 1.66, 4.8]]]);
  const lihat = titik([[0, [0.2, 1.4, -0.1]], [lama * 0.46, [-0.55, 1.41, 0.15]], [lama, [-1.35, 1.42, 0.4]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(47, 56, seg(t, 0, lama)),
      fokus: 'eli', bukaan: 0.01,
    },
    cahaya: { kunci: { sisi: 0.85 }, tepi: 1.2 },
  });
};
