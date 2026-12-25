// s07 senyum Lina terlalu cepat: mulai lebar (Bram melirik), lalu kamera turun
// mengikuti tangan Lina menyembunyikan ujung rok berlumpur di kursi.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-0.35, 1.6, 3.0], lihat: [0.35, 1.05, 0.1], lensa: 40, fokus: [1.01, 1.35, 0.88], bukaan: 0.01 }],
  [2.9, { pos: [0.0, 1.38, 2.75], lihat: [0.85, 0.9, 0.65], lensa: 36, fokus: [1.01, 1.3, 0.88], bukaan: 0.011 }],
  [5.6, { pos: [0.22, 1.08, 2.5], lihat: [0.98, 0.66, 0.85], lensa: 32, fokus: [1.08, 0.3, 0.98], bukaan: 0.013 }],
]); return (t) => ({ kamera: kamera(t) }); };
