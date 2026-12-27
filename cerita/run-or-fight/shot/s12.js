// s12: over-shoulder Bram meraih tali kotak. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const q = S.di('bram', -0.12);
  const lihat = [q[0] + 0.55, 0.92, q[2] + 1.6];
  return { kamera: { pos: [q[0] - 0.72, 1.58, q[2] - 1.38], lihat, lensa: 44, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
