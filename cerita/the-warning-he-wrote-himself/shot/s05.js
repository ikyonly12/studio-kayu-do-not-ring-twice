// s05 petunjuk: kamera tenggara ruang lebih lebar dan mundur, kunci meluncur
// masuk bawah pintu, wajah Elias jongkok tidak mepet tepi bingkai.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(2.12, 2.02, k), 1.42, campur(-0.18, -0.24, k)],
    lihat: [1.18, 0.95, -0.75],
    lensa: 74, fokus: [1.15, 0.70, -0.60], bukaan: 0.005, genggam: 0,
  } };
};
