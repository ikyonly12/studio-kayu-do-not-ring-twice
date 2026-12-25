// s10 Noah kembali pagi, berhenti menunjuk sol merah; wajahnya dari barat-daya,
// Bram dan sol terangkat di kiri bingkai.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-1.55, 1.54, 1.6], lihat: [0.02, 1.22, -0.4], lensa: 34, fokus: 'noah', bukaan: 0.012 }],
  [1.5, { pos: [-1.45, 1.52, 1.5], lihat: [0.0, 1.2, -0.42], lensa: 33, fokus: 'noah', bukaan: 0.012 }],
]); return (t) => ({ kamera: kamera(t) }); };
