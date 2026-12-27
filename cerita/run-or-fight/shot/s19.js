// s19: barat daya lebih tinggi dan digeser ke timur, melihat melewati perisai Milo ke muka Bram saat jerat ditarik; pan mengikuti titik tengah condong ke Bram. Beda jelas dari lebar s18. Baseline ZIP aksi.
export default () => (t, S) => { const p = S.di('milo', -0.12), q = S.di('bram', -0.12);
  const lihat = [(p[0] + q[0]) / 2 + 0.2, 1.0, (p[2] + q[2]) / 2];
  return { kamera: { pos: [-0.75, 2.15, 3.05], lihat, lensa: 52, fokus: lihat, bukaan: 0.012, genggam: 0.1 } }; };
