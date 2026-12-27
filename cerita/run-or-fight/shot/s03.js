// s03: close profil Milo menolak, ruang pandang ke arah lari. Baseline ZIP aksi; kamera sisi barat garis kejar.
export default () => (t, S) => { const p = S.di('milo', -0.12);
  const lihat = [p[0] + 0.28, 1.1, p[2] + 0.4];
  return { kamera: { pos: [p[0] - 1.24, 1.36, p[2] + 0.42], lihat, lensa: 44, fokus: lihat, bukaan: 0.012, genggam: 0 } }; };
