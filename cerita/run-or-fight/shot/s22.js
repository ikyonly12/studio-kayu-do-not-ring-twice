// s22: dekat kotak retak diangkat, Bram latar. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const p = S.di('milo', -0.12);
  const lihat = [p[0] + 0.35, 0.85, p[2] + 0.45];
  return { kamera: { pos: [p[0] - 1.15, 1.25, p[2] + 1.95], lihat, lensa: 46, fokus: lihat, bukaan: 0.012, genggam: 0.1 } }; };
