// s18 payoff hangat: Noah tertawa, tangan Lina menggenggam tangannya di atas jejak
// merah, kamera mundur saat mereka mengikuti jejak pulang dan Bram melambai dari rak.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-0.1, 1.36, 2.55], lihat: [0.68, 1.0, 0.5], lensa: 33, fokus: [0.7, 0.94, 0.5], bukaan: 0.013 }],
  [2.6, { pos: [-0.05, 1.46, 2.65], lihat: [0.72, 0.94, 0.3], lensa: 34, fokus: [0.72, 0.94, 0.42], bukaan: 0.011 }],
  [5.2, { pos: [-0.1, 1.68, 3.1], lihat: [0.6, 0.9, -0.5], lensa: 38, fokus: [0.9, 0.8, -0.5], bukaan: 0.01 }],
  [7.2, { pos: [-0.15, 1.72, 3.25], lihat: [0.35, 0.92, -0.7], lensa: 40, fokus: [-0.4, 1.3, -1.5], bukaan: 0.01 }],
]); return (t) => ({ kamera: kamera(t) }); };
