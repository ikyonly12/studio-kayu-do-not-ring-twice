// s09: Tulisan tangan dan langkah kaki: kamera turun mengikuti mata June ke sepatu Theo lalu kembali ke wajah.
// Beat kembali dimajukan 0,35 dtk (genre dekat P1): lensa seg 2,60-3,00 dan
// kunci tilt u 0,65/0,75 bersama-sama; puncak zoom tetap 54, nilai lihat tetap.
// Variasi tempo: buka rendah-dekat dari peron tenggara (y 1,05, Theo lebih
// besar, lantai peron jadi latar depan) melawan s08/s10 yang setinggi mata
// dari dalam kafe, ditahan sampai 0,6 dtk lalu naik-mundur menyatu persis ke
// lintasan lama pada u 0,4375 (1,75 dtk, sebelum zoom sepatu mulai). Dari
// titik itu pos/lihat/lensa identik dengan versi lama, jadi beat sepatu,
// sol di atas zona UI, topi utuh, dan beat kembali 2,60 tidak berubah.
// Kamera saja; letak dan gerak milik adegan/kafe-malam.js.
export default ({ halus, campur, lama }) => {
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const titik = (K) => (t) => {
    const u = lama > 0 ? t / lama : 0;
    if (u <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (u <= K[i][0]) {
        const k = seg(u, K[i - 1][0], K[i][0]);
        return K[i - 1][1].map((v, j) => campur(v, K[i][1][j], k));
      }
    }
    return K[K.length - 1][1];
  };
  const pos = titik([[0, [1.75, 1.05, 1.35]], [0.15, [1.75, 1.05, 1.35]], [0.4375, [2.15, 1.45, 1.25]], [0.55, [2.15, 1.44, 1.25]], [1, [2.15, 1.52, 1.25]]]);
  const lihat = titik([[0, [-0.05, 1.22, 0.22]], [0.15, [-0.05, 1.22, 0.22]], [0.4375, [0.05, 1.02, 0.25]], [0.525, [0.02, 0.79, 0.25]], [0.65, [0.02, 0.79, 0.25]], [0.75, [0.05, 1.02, 0.25]], [1, [0.05, 1.02, 0.25]]]);
  return (t, S) => ({
    cahaya: { tepi: 2.0 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 44 + 10 * (seg(t, 1.75, 2.1) - seg(t, 2.60, 3.00)),
      fokus: 'theo', bukaan: 0.012,
    },
  });
};
