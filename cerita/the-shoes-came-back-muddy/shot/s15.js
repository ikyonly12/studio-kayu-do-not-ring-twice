// s15 Noah berbalik dari jejak ke Lina: dua wajah terbaca dari barat-daya,
// Noah kiri-depan, Lina kanan di kursinya, jejak merah di lantai depan.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-0.1, 1.46, 2.15], lihat: [0.6, 1.08, 0.52], lensa: 32, fokus: 'noah', bukaan: 0.012 }],
  [1.7, { pos: [-0.02, 1.44, 2.08], lihat: [0.62, 1.08, 0.54], lensa: 31, fokus: 'noah', bukaan: 0.012 }],
]); return (t) => ({ kamera: kamera(t) }); };
