// s16: Theo meminta pintu dibuka lalu berjalan ke pintu; June menjawab
// lewat kaca besar. Kamera mulai di tenggara peron (Theo terbaca saat
// berbalik ke pintu), lalu naik dan maju ke timur laut di bawah kanopi
// selama 0,4-2,0 dtk dan diam sesudahnya. Dari titik akhir yang tinggi
// itu badan Theo yang berjalan ke pintu selalu jatuh di bawah muka June
// di layar, jadi ia tidak pernah menyeberangi garis kamera->June selama
// baris June (1,79-3,53 dtk); STAY tetap di kiri June, pintu dan gagang
// kuningan di kanan bawah. (Kamera tenggara lama yang rendah duduk hampir
// persis di sumbu June->pintu: Theo menutup muka June 100% di 1,88 dtk.)
// Kunci cahaya khusus shot ini dari peron tenggara: muka June selama ini
// tidak kena lampu depan apa pun (kunci dunia di belakangnya), jadi ia
// tenggelam di tabir kaca/embun.
// Kamera + cahaya saja; letak dan gerak milik adegan/kafe-malam.js.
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
  // Gerak kamera 0,4-2,0 dtk dari lama 4,08 dtk: u 0,10-0,49.
  const pos = titik([[0, [2.4, 1.95, 2.2]], [0.1, [2.4, 1.95, 2.2]], [0.49, [2.35, 2.7, 1.0]], [1, [2.35, 2.7, 1.0]]]);
  const lihat = titik([[0, [0.42, 1.2, 0]], [0.1, [0.42, 1.2, 0]], [0.49, [0.3, 1.12, 0]], [1, [0.3, 1.12, 0]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(56, 60, seg(t, 0.4, 2.0)),
      fokus: 'theo', bukaan: 0.009,
    },
    cahaya: { kunci: { pos: [2.6, 2.5, 2.2], sasar: [-0.1, 1.25, -0.2], kuat: 2.7 } },
  });
};
