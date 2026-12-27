// s08: belakang-atas platform, Milo menjauh. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default ({ halus }) => (t, S) => {
  const p = S.di('milo', -0.12);
  const k = halus(t / 2.4);
  return { kamera: {
    pos: [p[0] + -0.82 + 0.12 * k, 2.18 + 0.06 * k, p[2] + -2.45],
    lihat: [p[0] + 0.1, 1.0, p[2] + 0.7], lensa: 60, fokus: 'milo', bukaan: 0.012, genggam: 0.15,
  } };
};
