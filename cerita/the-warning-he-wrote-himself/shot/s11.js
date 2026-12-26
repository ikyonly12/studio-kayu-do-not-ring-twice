// s11 usaha: kamera utara, wajah 3/4 dan tangan kanan menulis di
// catatan, telepon di telinga kiri.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(0.75, 0.62, k), 1.60, -2.30],
    lihat: [-0.10, 1.25, -0.90],
    lensa: 60, fokus: 'elias', bukaan: 0.006, genggam: 0,
  } };
};
