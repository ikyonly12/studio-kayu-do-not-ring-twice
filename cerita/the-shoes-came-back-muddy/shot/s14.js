// s14 punchline bukti: kamera rendah mengikuti jejak merah terakhir yang berhenti
// tepat di bawah kursi Lina, lalu naik ke wajah Lina yang membeku.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.18, 0.72, 2.1], lihat: [1.16, 0.28, 0.8], lensa: 30, fokus: [1.24, 0.08, 0.8], bukaan: 0.014 }],
  [2.7, { pos: [0.28, 0.9, 2.15], lihat: [1.08, 0.5, 0.8], lensa: 31, fokus: [1.24, 0.1, 0.8], bukaan: 0.013 }],
  [5.4, { pos: [0.34, 1.16, 2.2], lihat: [1.0, 0.82, 0.82], lensa: 32, fokus: [1.01, 1.3, 0.88], bukaan: 0.012 }],
]); return (t) => ({ kamera: kamera(t) }); };
