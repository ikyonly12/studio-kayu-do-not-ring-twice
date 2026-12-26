// s10 reaksi: kamera barat, Elias berjalan ke meja menghadap kamera
// lalu membandingkan catatan dan logbook.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama), p = halus((t - 0.6) / 2.0);
  return { kamera: {
    pos: [campur(-2.05, -1.92, k), 1.55, -0.28],
    lihat: [campur(0.90, -0.10, p), 1.32, campur(-0.80, -0.88, p)],
    lensa: 66, fokus: 'elias', bukaan: 0.006, genggam: 0,
  } };
};
