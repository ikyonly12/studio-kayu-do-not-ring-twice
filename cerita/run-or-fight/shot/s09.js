// s09: samping rendah sejajar papan, papan diagonal. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default ({ halus }) => (t, S) => {
  const p = S.di('milo', -0.12);
  const k = halus(t / 2.4);
  return { kamera: {
    pos: [p[0] + -1.48 + 0.12 * k, 0.72 + 0.06 * k, p[2] + 0.35],
    lihat: [p[0] + 0.05, 0.72, p[2] + 0.25], lensa: 52, fokus: 'milo', bukaan: 0.012, genggam: 0.2,
  } };
};
