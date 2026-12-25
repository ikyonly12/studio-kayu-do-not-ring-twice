// s14: Ketinggalan kereta lagi: Theo menoleh ke rel kosong lalu kembali.
// Variasi tempo: buka dari peron timur yang lebih tinggi dan sempit
// (lensa 37,5) melawan s13/s15 yang dekat setinggi mata dari dalam kafe;
// lantai peron kosong tetap terbaca di latar depan sesudah kereta pergi,
// tetapi muka Theo sudah besar sejak awal (fh ±0,28, di atas ambang
// dekat 0,26) supaya shot ini menyumbang waktu muka-dekat, bukan
// menguranginya. Lensa awal dilonggarkan dari 35 dan bidik awal digeser
// ke barat (lihat x -0,45) supaya topi Theo lepas dari tepi kiri dan
// rambut June lepas dari tepi kanan sejak frame pertama, tanpa
// mengorbankan skala dekatnya. Lalu dorong pelan turun-maju menyatu
// persis ke bingkai lama pada 2,5 dtk (u 0,568), sebelum June bicara
// dan telapak mereka menempel kaca. Sesudah itu pos/lihat/lensa identik
// dengan versi lama, jadi STAY + June di kaca dan skala dekat paruh
// akhir shot tidak berubah.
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
  const pos = titik([[0, [2.45, 1.9, 1.6]], [0.568, [1.92, 1.56, 1.38]], [1, [1.92, 1.56, 1.38]]]);
  const lihat = titik([[0, [-0.45, 1.1, 0.12]], [0.568, [-0.26, 1.32, 0.2]], [1, [-0.26, 1.32, 0.2]]]);
  return (t, S) => ({
    cahaya: { tepi: 1.85 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 37.5 + 10 * seg(t, 0, 2.5),
      fokus: 'theo', bukaan: 0.014,
    },
  });
};
