// s02: Theo membaca STAY lalu naik ke wajah June, cahaya kereta mendekat; diam, jarak yang bicara.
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
  // Kamera digeser 0,12 m maju sepanjang sumbu pandangnya sendiri (lihat tetap):
  // jarak ke dinding-kanan (muka dalam x=2,30) 5,0 -> 13,1 cm, keluar pita
  // kamera-menempel, tanpa mengubah arah/komposisi YATS-June-Theo; muka
  // justru ±3,5% lebih besar, lensa tetap 44.
  const pos = titik([[0, [2.169, 1.611, -2.312]], [1, [2.169, 1.611, -2.312]]]);
  const lihat = titik([[0, [-0.02, 1.38, 0.08]], [1, [-0.02, 1.38, 0.08]]]);
  return (t, S) => ({
    cahaya: { kunci: { kuat: 4.9 } },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(44, 44, seg(t, 0, lama)),
      fokus: 'theo', bukaan: 0.014,
    },
  });
};
