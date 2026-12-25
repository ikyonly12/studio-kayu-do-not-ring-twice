// s11 Bram memutar sol merah ke cahaya lampu dan ke Noah; sol di tengah,
// wajah Bram terbaca di atasnya, bahu Noah kanan-depan.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.35, 1.46, 1.85], lihat: [-0.66, 1.12, -0.72], lensa: 32, fokus: [-0.76, 1.22, -0.68], bukaan: 0.014 }],
  [2.1, { pos: [0.28, 1.44, 1.72], lihat: [-0.68, 1.14, -0.74], lensa: 31, fokus: [-0.88, 1.32, -1.02], bukaan: 0.013 }],
]); return (t) => ({ kamera: kamera(t) }); };
