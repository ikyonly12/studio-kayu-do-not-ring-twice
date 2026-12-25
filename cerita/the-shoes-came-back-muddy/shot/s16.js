// s16 pengakuan Lina dari kursi, sisi kamera yang sama dengan s15 tetapi lebih
// lebar: Lina kanan-tengah, Noah melunak di kiri, jeda komedi sebelum mengaku.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [-0.55, 1.42, 2.2], lihat: [0.88, 0.98, 0.74], lensa: 35, fokus: 'lina', bukaan: 0.012 }],
  [2.3, { pos: [-0.42, 1.4, 2.12], lihat: [0.9, 1.0, 0.76], lensa: 34, fokus: 'lina', bukaan: 0.012 }],
]); return (t) => ({ kamera: kamera(t) }); };
