// s10: close rendah barat daya kaki mendarat dari papan. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const p = S.di('milo', -0.12);
  const lihat = [p[0] + 0.1, 0.62, p[2] + 0.35];
  return { kamera: { pos: [p[0] - 1.12, 0.55, p[2] - 1.45], lihat, lensa: 42, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
