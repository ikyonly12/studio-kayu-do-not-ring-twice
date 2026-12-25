// s03 Bram mengangkat sepatu seperti tersangka ke arah Noah (bahu Noah kanan-depan),
// lumpur di tengah bingkai, wajah Bram terbaca di atasnya.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.85, 1.42, 1.55], lihat: [-0.72, 1.14, -0.7], lensa: 33, fokus: [-0.82, 1.24, -0.64], bukaan: 0.016 }],
  [2.3, { pos: [0.72, 1.4, 1.42], lihat: [-0.76, 1.16, -0.72], lensa: 31, fokus: [-0.88, 1.32, -1.02], bukaan: 0.014 }],
]); return (t) => ({ kamera: kamera(t) }); };
