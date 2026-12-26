// s15 payoff: kamera koridor timur, telepon koridor lalu ketukan di
// kaca pintu; dirinya di dalam menuju meja.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama), p = halus((t - 3.4) / 1.2);
  return { kamera: {
    pos: [campur(2.12, 1.98, k), 1.60, 2.00],
    lihat: [campur(0.80, 1.15, p), campur(1.25, 1.32, p), campur(0.55, 0.30, p)],
    lensa: 60, fokus: 'elias', bukaan: 0.006, genggam: 0,
  } };
};
