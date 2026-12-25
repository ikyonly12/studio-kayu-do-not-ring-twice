// s07: Hening: dari dalam kafe yang kosong dan agak tinggi, June sendirian
// besar di kanan menatap kaca berembun puncak + STAY terbalik di kiri; Theo
// di luar bingkai supaya jeda ini beda skala/sudut dari s06/s08 (dua wajah
// lewat kaca) dan tidak mengulang profil Theo s09. Kamera ditahan diam.
// Model: muka June +-0,281 tinggi layar (kelas dekat >=0,26, genre dekat
// tidak turun), pusat layar +-(0,75; 0,34); STAY +-(0,27; 0,30).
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
  const pos = titik([[0, [1.85, 1.92, -0.85]], [1, [1.85, 1.92, -0.85]]]);
  const lihat = titik([[0, [-0.6, 1.06, -0.1]], [1, [-0.6, 1.06, -0.1]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(40, 40, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.014,
    },
  });
};
