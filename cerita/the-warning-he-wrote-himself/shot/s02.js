// s02 petunjuk: dekat dari barat laut di atas bahu, wajah 3/4 dan catatan
// yang digeser di permukaan meja; sudut jauh berbeda dari s01 (bukan potongan
// kembar), pan kecil saat ia bangun.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama), p = halus((t - 3.0) / 1.6);
  return { kamera: {
    pos: [campur(-1.45, -1.30, k), 1.62, -1.85],
    lihat: [campur(-0.70, -0.45, p), campur(1.05, 1.30, p), -0.85],
    lensa: 52, fokus: 'elias', bukaan: 0.008, genggam: 0,
  } };
};
