// s22: tracking barat daya mengikuti Milo mengambil kotak retak, muka di tengah bingkai, Bram latar kanan; sisi garis sama dengan s21. Baseline ZIP aksi.
export default () => (t, S) => { const p = S.di('milo', -0.12);
  const lihat = [p[0] + 0.25, 0.85, p[2] + 0.35];
  return { kamera: { pos: [p[0] - 1.5, 1.3, p[2] - 1.35], lihat, lensa: 46, fokus: lihat, bukaan: 0.012, genggam: 0.1 } }; };
