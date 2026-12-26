// s06 usaha: kamera timur laut lebar, pan pintu ke telepon meja;
// gagang di telinga kiri.
export default ({ halus, campur }) => (t) => {
  const k = halus((t - 1.2) / 2.8);
  return { kamera: {
    pos: [campur(2.05, 1.90, k), 1.55, -1.50],
    lihat: [campur(1.10, 0.10, k), 1.35, campur(-0.80, -0.85, k)],
    lensa: 68, fokus: 'elias', bukaan: 0.008, genggam: 0,
  } };
};
