// s10: Tangan berhenti sebelum menyentuh kaca; kamera di dalam kafe
// selatan (di atas counter, di belakang June) memandang utara.
// B4 memampatkan bentang June-Theo dari pos barat x0,25 supaya margin
// tepi lulus, tetapi kompresi itu menaruh kepala June (rambut + sisi
// kulit kepala, teridentifikasi dari subtree june) di depan muka Theo
// saat ia melangkah mendekat: flag9b TAHAN muka-terhalang 45/93 frame,
// terburuk 32% muka di 2,96 dtk. Pos statis yang bebas halang
// (timur >=0,62 dan/atau rendah <=1,30) selalu melanggar margin
// >4% atau fh June >=0,27 karena bentang awal shot ~100% lebar
// layar, jadi B5 memakai busur pelan sepanjang shot: mulai nyaris
// persis B4 (x0,23, margin awal terjaga) lalu melengkung ke timur
// dan turun ke [0,71, 1,34, -2,86], tiba bebas halang tepat saat
// langkah Theo memuncak; lihat turun 1,33->1,24 menjaga bingkai,
// lensa melebar tipis 33,5->34 memberi slack margin akhir.
// Terukur per frame (93 frame): halang Theo 0/93 (sisa maks 1/77
// titik kisi di 2,92 dtk), margin kiri Theo min 4,99% (@2,63),
// kanan June min 4,10% (@0,46), fh June 0,273-0,290 (>=0,27),
// Theo 0,253-0,259. Akhir busur 0,70 masih gagal 1 frame, 0,71
// lulus: ini geseran terkecil yang terukur bebas halang. Kecepatan
// kamera maks 0,22 m/dtk (bergerak 85/92 interval; genre kamera
// 46% -> ~51%, rentang romantis maks 55%). Tangan/celah hover
// terbaca di still +1,38/+2,96/+3,80; coincidence jari tetap s11.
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
  const pos = titik([[0, [0.23, 1.66, -2.9]], [1, [0.71, 1.34, -2.86]]]);
  const lihat = titik([[0, [-0.165, 1.33, 0.05]], [1, [-0.155, 1.24, 0.05]]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: campur(33.5, 34, seg(t, 0, lama)),
      fokus: [-0.16, 1.26, 0], bukaan: 0.011,
    },
  });
};
