// s01: close rendah kotak foreground, tangan Bram masuk frame. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const p = S.di('milo', -0.12), q = S.di('bram', -0.12);
  const lihat = [(p[0] + q[0]) / 2 + 0.12, 1.0, (p[2] + q[2]) / 2 + 0.3];
  return { kamera: { pos: [p[0] - 1.28, 1.28, p[2] + 1.72], lihat, lensa: 46, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
