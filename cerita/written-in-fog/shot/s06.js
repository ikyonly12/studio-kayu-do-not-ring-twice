// s06: Saling menuduh tidak bicara dan tidak tinggal; kamera tinggi di
// sudut timur-laut dalam kafe mendorong turun-mendekat, June profil-depan
// di kanan dan Theo terbaca di balik kaca kiri. Beda jelas dari s05
// (peron setinggi mata) dan s07 (dekat diam, June sendiri): bidikan dari
// atas yang bergerak, lensa lebar melebar pelan saat mendekat.
// Model hadap (kepala June ke Theo [0,59;0,81], ke STAY [0,36;0,93],
// ambang terbaca dot>0,2): dot 0,48->0,55 (ke Theo) dan 0,25->0,32
// (ke STAY) sepanjang shot; kamera lama variasi di z-1,78..-1,45 memberi
// dot 0,02..0,09 sehingga June membelakangi. Margin tepi model: June
// kanan 0,058..0,066, Theo kiri 0,045..0,064 (ambang mepet 0,02);
// tinggi muka June 0,159..0,162, Theo 0,183..0,191 (kelas sedang).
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
  const pos = titik([[0, [2.16, 2.18, -0.68]], [1, [1.96, 1.99, -0.5]]]);
  const lihat = titik([[0, [-0.16, 1.3, 0.04]], [1, [-0.16, 1.3, 0.04]]]);
  return (t, S) => ({
    cahaya: { kunci: { kuat: 4.9 }, tepi: 1.9 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(57, 61, seg(t, 0, lama)),
      fokus: 'june', bukaan: 0.016,
    },
  });
};
