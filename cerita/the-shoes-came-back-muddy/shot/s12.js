// s12 pagi berikutnya: jejak merah melintasi lantai dari pintu, kamera mengikuti
// jejak itu sampai kursi Lina saat Lina dan Noah masuk bergantian.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.16, 1.38, 2.28], lihat: [1.34, 0.52, -1.28], lensa: 41, fokus: [1.3, 0.25, -1.05], bukaan: 0.01 }],
  [2.6, { pos: [-0.72, 1.26, 2.36], lihat: [0.48, 0.34, -0.08], lensa: 38, fokus: [0.5, 0.12, 0.0], bukaan: 0.011 }],
  [6.0, { pos: [0.35, 1.3, 2.7], lihat: [0.95, 0.75, 0.7], lensa: 38, fokus: [1.01, 1.3, 0.88], bukaan: 0.01 }],
]); return (t) => ({ kamera: kamera(t) }); };
