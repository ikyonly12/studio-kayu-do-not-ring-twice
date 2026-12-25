// s06 Lina masuk dan menjawab terlalu cepat: bidikan lebar segitiga Bram-Noah-Lina
// dari selatan, wajah Lina bebas di kanan, Noah menoleh terkejut di tengah.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-0.88, 1.54, 2.72], lihat: [0.62, 1.12, 0.05], lensa: 37, fokus: [0.9, 1.25, 0.16], bukaan: 0.011 }],
  [1.9, { pos: [-0.72, 1.5, 2.6], lihat: [0.68, 1.14, 0.1], lensa: 35, fokus: [0.9, 1.25, 0.16], bukaan: 0.011 }],
]); return (t) => ({ kamera: kamera(t) }); };
