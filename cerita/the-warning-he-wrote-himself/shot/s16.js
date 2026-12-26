// s16 penutup: komposisi s01 diulang, subjek elias_luar: jam 11:11 di dinding belakang, kamera meluncur ke wajah
// Elias duduk di meja dan catatan di bawahnya.
export default ({ halus, campur }) => (t) => {
  const p = halus(t / 0.6);
  return { kamera: {
    pos: [campur(1.90, 0.20, p), campur(1.70, 1.40, p), campur(-1.30, -2.20, p)],
    lihat: [campur(-0.85, -0.85, p), campur(1.95, 1.22, p), campur(-2.50, -0.80, p)],
    lensa: 64, fokus: 'elias_luar', bukaan: 0.008, genggam: 0,
  } };
};
