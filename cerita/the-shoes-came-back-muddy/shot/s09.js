// s09 malam: pasangan keluar pintu, lampu kerja mengambil alih, Bram membuka
// kotak dan mengecat satu sol merah; kamera mendorong dari pintu ke sol.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.25, 1.66, 2.8], lihat: [0.2, 1.02, -0.6], lensa: 39, fokus: [-0.34, 1.0, -0.64], bukaan: 0.01 }],
  [2.9, { pos: [-0.35, 1.58, 2.0], lihat: [-0.72, 1.04, -0.7], lensa: 34, fokus: [-0.76, 1.0, -0.72], bukaan: 0.012 }],
  [5.8, { pos: [-0.05, 1.44, 1.25], lihat: [-0.68, 1.12, -0.72], lensa: 28, fokus: [-0.71, 1.12, -0.72], bukaan: 0.015 }],
]); return (t) => ({ kamera: kamera(t) }); };
