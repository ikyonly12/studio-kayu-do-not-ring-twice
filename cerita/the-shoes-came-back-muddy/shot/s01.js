// s01 hook: dari barat-daya, tangan Bram membuka kotak dan lumpur segar di ujung
// sepatu langsung terbaca; kamera mendorong pelan ke wajah Bram yang berhenti.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-1.78, 1.64, 1.5], lihat: [-0.84, 1.06, -0.68], lensa: 32, fokus: [-0.88, 1.0, -0.68], bukaan: 0.014 }],
  [2.2, { pos: [-1.52, 1.58, 1.28], lihat: [-0.86, 1.08, -0.7], lensa: 31, fokus: [-0.88, 1.02, -0.7], bukaan: 0.014 }],
  [6.4, { pos: [-1.32, 1.54, 1.18], lihat: [-0.86, 1.14, -0.78], lensa: 30, fokus: [-0.88, 1.32, -1.02], bukaan: 0.012 }],
]); return (t) => ({ kamera: kamera(t) }); };
