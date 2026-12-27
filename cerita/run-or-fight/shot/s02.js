// s02: medium rendah Bram mengejar, Milo foreground. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const q = S.di('bram', -0.12);
  const lihat = [q[0] + 0.5, 1.05, q[2] + 0.65];
  return { kamera: { pos: [q[0] - 0.95, 1.15, q[2] + 1.65], lihat, lensa: 50, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
