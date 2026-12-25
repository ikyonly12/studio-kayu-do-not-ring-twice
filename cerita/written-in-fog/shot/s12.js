// s12: Kebenaran: mulai dari timur laut peron, June di kanan kaca bersih dari
// huruf STAY saat bicara (dari utara sinar ke mukanya menyeberang kaca di
// x=-0,39, persis STA; dari timur di x=+0,3, di timur Y), dorong pelan ke
// timur mengungkapkan Theo frontal + tiket saat pengakuannya;
// celemek/dua cangkir ikut terbaca di bingkai awal.
// Kunci busur 0,42->0,61 (bukan 0,44->0,68): Theo mulai bicara 2,28 dtk menatap
// tiket/timur, jadi kamera harus sudah di timur laut saat itu, bukan masih di
// belakang kepalanya; June justru makin frontal selama akhir ucapannya.
// Zoom pengakuan (genre dekat P2): lensa 50 tetap sampai +2,2 lalu turun ke
// 36 pada +2,8 dan tahan; pos/busur tidak berubah. Lihat paruh akhir
// diturunkan 1,05 -> 0,89 supaya tiket naik di atas strip subtitle 0,68
// (target pusat tiket cy <= 0,65) tanpa memotong topi/June.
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
  const pos = titik([[0, [3.0, 1.84, 1.8]], [0.42, [2.9, 1.83, 1.55]], [0.61, [2.76, 1.85, 1.1]], [1, [2.84, 1.85, 1.05]]]);
  const lihat = titik([[0, [-0.35, 1.0, -0.15]], [0.42, [-0.32, 1.01, -0.12]], [0.61, [-0.3, 0.89, -0.05]], [1, [-0.3, 0.89, -0.05]]]);
  return (t, S) => ({
    cahaya: { tepi: 2.0 },
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: 46 + 4 * seg(t, 0, lama * 0.42) - 14 * seg(t, 2.2, 2.8),
      fokus: 'theo', bukaan: 0.007,
    },
  });
};
