// s01: medium lebar barat laut, dua muka utuh dalam bingkai (Bram tidak lagi mepet tepi kiri), kotak di tengah. Baseline ZIP aksi.
export default () => (t, S) => { const p = S.di('milo', -0.12), q = S.di('bram', -0.12);
  const lihat = [(p[0] + q[0]) / 2, 1.0, (p[2] + q[2]) / 2];
  return { kamera: { pos: [p[0] - 1.55, 1.45, p[2] + 2.45], lihat, lensa: 58, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
