// s14 payoff: rendah di koridor tenggara; kunci meluncur masuk bawah
// pintu, kebalikan s05.
export default ({ lama, halus, campur }) => (t) => {
  const k = halus(t / lama);
  return { kamera: {
    pos: [campur(2.00, 1.88, k), 0.55, 1.75], lihat: [1.15, 0.25, 0.10],
    lensa: 62, fokus: [1.15, 0.10, -0.10], bukaan: 0.010, genggam: 0,
  } };
};
