// s04 menyikat bersih, cahaya turun jadi malam, pagi kembali dan lumpur baru di
// kedua ujung; dari tenggara melewati bahu Noah, sikat Bram berhenti di bukti.
export default ({ jalurKamera }) => { const kamera = jalurKamera([
  [0, { pos: [0.45, 1.5, 2.6], lihat: [-0.6, 1.02, -0.66], lensa: 38, fokus: [-0.72, 1.0, -0.7], bukaan: 0.01 }],
  [3.1, { pos: [0.2, 1.58, 2.42], lihat: [-0.68, 1.02, -0.68], lensa: 36, fokus: [-0.72, 1.0, -0.7], bukaan: 0.012 }],
  [6.2, { pos: [0.34, 1.6, 2.48], lihat: [-0.56, 1.08, -0.68], lensa: 37, fokus: [-0.88, 1.32, -1.02], bukaan: 0.01 }],
]); return (t) => ({ kamera: kamera(t) }); };
