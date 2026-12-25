// s15: Dari barat daya lemari kaca (bukan di atasnya, supaya bidang cokelat depan hilang):
// wajah Mara utuh, kunci perak utuh di samping bawah dagu, pintu lemari terbuka membingkai kiri.
// Kamera saja; letak dan gerak milik adegan/galeri-malam.js.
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
  const pos = titik([[0, [1.45, 1.9, -0.3]], [lama, [1.52, 1.87, -0.4]]]);
  const lihat = titik([[0, [2.16, 1.42, -1.88]], [lama, [2.14, 1.4, -1.9]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(42, 40, seg(t, 0, lama)),
      fokus: [2.01, 1.27, -1.7], bukaan: 0.014,
    },
    cahaya: { kunci: { sisi: 0.6 } },
  });
};
