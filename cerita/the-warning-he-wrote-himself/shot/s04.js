// s04 tunggu: kamera koridor timur, wajah Elias luar yang mengetuk
// dan titik ketukan dalam bingkai.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(2.10, 1.95, k), 1.55, 1.90], lihat: [1.12, 1.30, 0.40],
    lensa: 60, fokus: 'elias_luar', bukaan: 0.006, genggam: 0,
  } };
};
