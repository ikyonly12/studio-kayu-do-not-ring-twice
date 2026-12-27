// s10: close rendah barat laut mengikuti Milo dari depan-samping, kaki mendarat + muka terbaca (tidak dari belakang). Baseline ZIP aksi.
export default () => (t, S) => { const p = S.di('milo', -0.12);
  const lihat = [p[0] + 0.05, 0.72, p[2] + 0.15];
  return { kamera: { pos: [p[0] - 1.35, 0.85, p[2] + 1.55], lihat, lensa: 46, fokus: lihat, bukaan: 0.012, genggam: 0.1 } }; };
