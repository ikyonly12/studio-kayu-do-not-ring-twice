// s07 reaksi: kamera utara lebih dekat, Elias berputar menghadap kaca pintu,
// telepon di telinga kiri, wajah 3/4; sudut >30 derajat dari akhir s06
// (bukan potongan kembar).
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(1.05, 0.95, k), 1.46, -2.15], lihat: [0.20, 1.38, -0.82],
    lensa: 56, fokus: 'elias', bukaan: 0.008, genggam: 0,
  } };
};
