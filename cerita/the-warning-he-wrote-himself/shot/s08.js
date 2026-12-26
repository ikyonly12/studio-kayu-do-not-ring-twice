// s08 usaha: kamera timur laut lebar meluncur pelan, pan meja ke pintu, tangan kanan menekan gagang.
export default ({ halus, campur }) => (t) => {
  const k = halus((t - 0.4) / 2.6);
  return { kamera: {
    pos: [campur(2.05, 1.90, k), 1.55, -1.50],
    lihat: [campur(0.10, 1.10, k), 1.35, campur(-0.85, -0.55, k)],
    lensa: 68, fokus: 'elias', bukaan: 0.008, genggam: 0,
  } };
};
