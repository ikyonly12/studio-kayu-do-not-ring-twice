// s09 petunjuk: kamera tenggara ruang lebar; Elias jongkok ambil
// kunci kanan, monitor wajah sama di kiri latar.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(2.12, 2.00, k), 1.58, -0.45],
    lihat: [0.85, 1.18, -0.92],
    lensa: 54, fokus: 'elias', bukaan: 0.005, genggam: 0,
  } };
};
