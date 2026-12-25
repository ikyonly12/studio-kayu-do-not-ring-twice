// s08: Aturan satu kata tanpa nama dibongkar; kamera rendah di sudut
// timur-laut dalam kafe, dua muka lewat kaca selama "One word. No names."
// dan "Safer.", lalu mendorong masuk ke dekat June saat "Safer is
// lonely." sehingga Theo keluar bingkai kiri sesudah barisnya selesai —
// kesepian June yang mengisi bingkai. Beda jelas dari s06 (tinggi dari
// atas), s07 (dekat diam agak tinggi, June sendiri sejak awal), dan s09
// (peron menunduk ke sepatu): bidikan dari bawah yang bergerak, mulai
// dua-muka dan berakhir dekat.
// Perbaikan flag7: kamera lama mulai di [2,16;0,62;-0,68], hanya 3,40 cm
// dari daun-tanaman (pot di [2,02;-0,72], daun menyebar +-0,14 m sampai
// y0,72), dan muka terbesar hanya 0,195 sehingga genre dekat kekurangan.
// Lintasan baru bergeser ke utara pot (z-0,44..-0,52): jarak model ke
// daun terdekat 16,7 cm (model sama memberi 2,6 cm pada posisi lama yang
// checker ukur 3,40 cm, jadi model konservatif), ke dinding kanan
// >=0,34 m, bidang kaca/pintu >=0,44 m, lantai >=0,52 m.
// Model hadap June (ke Theo [0,59;0,81], ke STAY [0,36;0,93], ambang
// terbaca dot>0,2): dot 0,58->0,54 (ke Theo) dan 0,35->0,31 (ke STAY)
// sepanjang shot, jadi June profil-depan terbaca selama barisnya.
// Margin tepi model (pusat muka +- 0,75*tinggi muka; mepet bila <0,02):
// fase dua-muka (0..2,44 dtk) June kanan 0,037..0,045, Theo kiri
// 0,032..0,080; Theo mulai mepet +-2,66 dtk, sesudah "Safer."
// (1,82..2,61 dtk) selesai, dan keluar penuh +-2,8 dtk, jadi mepet
// hanya +-0,24 dari +-2,78 dtk terlihat (9%, ambang temuan 25%).
// Tinggi muka model: June 0,162->0,172 lalu naik ke 0,32 di akhir,
// Theo 0,184->0,195; muka terbesar melewati 0,26 (kelas dekat genre)
// mulai +-3,0 dtk sampai akhir, +-1,88 dtk dari shot 4,88 dtk
// (+-2,7 poin persen dari film +-69 dtk). Dua muka sekaligus tidak bisa
// mencapai 0,26 dengan margin aman (maksimum model 0,196), jadi dekat
// diambil dari dorongan ke June, bukan memperkecil margin keduanya.
// Garis pandang ke Theo menembus kaca di x0,94..1,00, y1,04..1,12,
// di dalam kaca (x-1,15..1,15) dan lepas dari tiang x1,15.
// Kamera saja; letak dan gerak milik adegan/kafe-malam.js.
export default ({ halus, campur, lama }) => {
  const seg = (t, a, b) => halus((t - a) / (b - a));
  const titik = (K) => (t) => {
    const u = lama > 0 ? t / lama : 0;
    if (u <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (u <= K[i][0]) {
        const k = seg(u, K[i - 1][0], K[i][0]);
        return Array.isArray(K[i][1])
          ? K[i - 1][1].map((v, j) => campur(v, K[i][1][j], k))
          : campur(K[i - 1][1], K[i][1], k);
      }
    }
    return K[K.length - 1][1];
  };
  const pos = titik([[0, [1.96, 0.52, -0.44]], [0.5, [1.9, 0.66, -0.46]], [0.66, [1.5, 0.8, -0.5]], [1, [1.38, 0.86, -0.52]]]);
  const lihat = titik([[0, [-0.06, 1.33, 0.04]], [0.5, [-0.08, 1.35, 0.02]], [0.66, [-0.3, 1.4, -0.28]], [1, [-0.32, 1.41, -0.3]]]);
  const lensa = titik([[0, 59], [0.5, 58.5], [0.66, 44], [1, 42]]);
  return (t, S) => ({
    kamera: {
      pos: pos(t), lihat: lihat(t),
      lensa: lensa(t),
      fokus: 'june', bukaan: 0.014,
    },
  });
};
