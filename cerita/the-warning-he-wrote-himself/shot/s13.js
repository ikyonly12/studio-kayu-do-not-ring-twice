// s13 payoff: kamera koridor timur; Elias keluar, dirinya masuk,
// pintu terkunci di antara mereka.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(2.12, 1.98, k), 1.60, 2.00],
    lihat: [1.35, 1.30, 0.30],
    lensa: 52, fokus: 'elias', bukaan: 0.008, genggam: 0,
  } };
};
