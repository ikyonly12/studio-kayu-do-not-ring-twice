// Pasar malam: lorong lari +Z dari peti ke jendela rumah.
// Benda bergerak: kotak obat, tutup peti perisai, tali jerat, gerobak, peti roboh, papan.
export const TITIK = {
  peti: [0, 0.55, -7.8], tangga: [0, 0.48, -5.2], papan: [0, 0.34, -1.3],
  arena: [0, 1, 4.8], gerobak: [1.45, 0.6, 6.2], jendela: [1.95, 1.45, 8.6],
};
export default {
  'pasar-malam': (A) => {
    const { THREE, mesh, bahan, kotak, tabung, bola, tulisan } = A;
    const root = new THREE.Group();
    const kayu = bahan('#7a5636', { rinci: { petak: { ukuran: [0.28, 1.6], arah: 'z', celah: 0.006, beda: 0.18 } } });
    const kayuGelap = bahan('#543d28', { wear: 0.3 });
    const batu = bahan('#3d4a4c', { rinci: { petak: { ukuran: [0.7, 0.7], arah: 'z', celah: 0.01, beda: 0.16 }, noda: {} } });
    // Lantai lorong panjang + dinding ujung jauh.
    mesh(kotak(7, 0.1, 26, 0.01), batu, root, [0, -0.05, -1.5]);
    mesh(kotak(7, 4.5, 0.15, 0.01), bahan('#24383e', {}), root, [0, 2.25, -13.2]);
    // Genangan di bawah papan.
    const genangan = mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.015, 28),
      bahan('#2e5a66', { jenis: 'polos', rough: 0.12, metal: 0.25 }), root, [0, 0.008, -1.3]);
    genangan.scale.z = 1.7;

    // Kios dua sisi sepanjang lorong: tiang, atap miring, meja, barang warna.
    const warnaKios = ['#8c4a32', '#2f6f6a', '#a87a2e', '#6b4a7a', '#94502e', '#38655e'];
    const warnaBarang = ['#d98a3a', '#c23b2e', '#e8c84a', '#7aa85a', '#e8e0cc', '#b85a7a'];
    let ki = 0;
    for (let z = -11.5; z <= 7.5; z += 3.15) {
      for (const sd of [-1, 1]) {
        if (sd > 0 && z > 5.5) continue; // sisi rumah di ujung
        const g = new THREE.Group(); g.position.set(sd * 2.45, 0, z); root.add(g);
        const wk = warnaKios[ki % warnaKios.length]; ki++;
        mesh(kotak(1.7, 0.08, 2.7, 0.01), bahan(wk, { jenis: 'kain', tenun: 'kepar', benang: 0.005 }), g, [0, 2.55, 0])
          .rotation.z = sd * -0.16;
        mesh(kotak(1.5, 0.09, 2.5, 0.01), kayu, g, [-sd * 0.1, 0.92, 0]);
        mesh(kotak(1.4, 0.85, 2.4, 0.01), kayuGelap, g, [sd * 0.12, 0.45, 0]);
        for (const dz of [-1.25, 1.25]) for (const dx of [-0.72, 0.72])
          mesh(tabung([[dx, 0, dz], [dx, 2.5, dz]], 0.035), kayuGelap, g);
        for (let i = 0; i < 7; i++) {
          const bx = -0.5 + (i % 3) * 0.45, bz = -0.95 + Math.floor(i / 3) * 0.8 + (i % 2) * 0.22;
          mesh(bola(0.13, 0.11, 0.13), bahan(warnaBarang[(ki + i) % warnaBarang.length], { wear: 0.1 }), g, [bx, 1.06, bz]);
        }
        mesh(kotak(0.5, 0.42, 0.5, 0.02), kayu, g, [sd * 0.45, 0.21, 1.05]);
      }
    }
    // Lampion gantung melintang lorong.
    const bohlamMat = bahan('#ffb45e', { jenis: 'polos', emissive: '#ff9a3c', glow: 1.6, rough: 0.4 });
    for (const z of [-10.5, -7.8, -4.6, -1.3, 1.8, 4.8, 7.2]) {
      mesh(tabung([[-2.3, 3.05, z], [0, 2.78, z], [2.3, 3.05, z]], 0.012),
        bahan('#2a211a', { jenis: 'polos' }), root);
      for (const x of [-1.5, -0.5, 0.5, 1.5]) {
        const y = 2.86 - Math.abs(x) * 0.06;
        const l = mesh(bola(0.13, 0.16, 0.13), bohlamMat, root, [x, y, z]);
        l.name = 'lampion';
        mesh(tabung([[x, y + 0.16, z], [x, y + 0.3, z]], 0.01), kayuGelap, root);
      }
    }
    // Peti penghalang z-7.8 (satu roboh saat Bram menabrak).
    const petiRoboh = new THREE.Group(); petiRoboh.position.set(0.48, 0, -7.8); root.add(petiRoboh);
    const peti1 = mesh(kotak(0.95, 0.55, 0.7, 0.025), kayu, root, [-0.62, 0.275, -7.8]); peti1.name = 'peti';
    const peti2 = mesh(kotak(0.9, 0.55, 0.68, 0.025), kayu, petiRoboh, [0, 0.275, 0]); peti2.name = 'peti-roboh';
    for (const dx of [-0.45, 0.55]) mesh(kotak(0.98, 0.07, 0.73, 0.01), kayuGelap, root, [dx, 0.52, -7.8]);
    for (let i = 0; i < 6; i++)
      mesh(bola(0.09, 0.085, 0.09), bahan('#d98a3a', {}), root, [-0.75 + (i % 3) * 0.24, 0.62, -7.95 + Math.floor(i / 3) * 0.28]);
    // Tangga + platform.
    for (let i = 0; i < 4; i++)
      mesh(kotak(1.7, (i + 1) * 0.12, 0.34, 0.015), kayu, root, [0, ((i + 1) * 0.12) / 2, -6.25 + i * 0.34]);
    mesh(kotak(1.9, 0.48, 1.7, 0.02), kayuGelap, root, [0, 0.24, -4.25]).name = 'platform';
    mesh(kotak(1.9, 0.05, 1.7, 0.01), kayu, root, [0, 0.455, -4.25]);
    // Papan di atas tong.
    const papan = new THREE.Group(); papan.position.set(0, 0.345, -1.15); root.add(papan);
    mesh(kotak(0.44, 0.055, 3.4, 0.012), kayu, papan, [0, 0, 0]).name = 'papan';
    for (const z of [-2.35, -0.25]) for (const x of [-0.28, 0.28]) {
      const tong = mesh(new THREE.CylinderGeometry(0.27, 0.24, 0.34, 18), kayuGelap, root, [x, 0.17, z]);
      tong.name = 'tong';
    }
    // Tutup peti perisai (bergerak): papan dengan palang + pegangan.
    const tutup = new THREE.Group(); tutup.position.set(0.85, 0.1, 3.7); tutup.rotation.set(-1.35, 0.5, 0); root.add(tutup);
    mesh(kotak(0.78, 0.85, 0.05, 0.015), kayu, tutup, [0, 0, 0]).name = 'tutup-peti';
    mesh(kotak(0.82, 0.09, 0.065, 0.01), kayuGelap, tutup, [0, 0.3, 0]);
    mesh(kotak(0.82, 0.09, 0.065, 0.01), kayuGelap, tutup, [0, -0.3, 0]);
    // Tiang tali lampion arena + tali jerat dinamis.
    mesh(tabung([[-1.55, 0, 5.0], [-1.55, 2.6, 5.0]], 0.045), kayuGelap, root);
    const tali = mesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 8),
      bahan('#c9a86a', { jenis: 'kain', tenun: 'kepar' }), root, [-1.55, 1.4, 5.15]);
    tali.name = 'tali-jerat';
    // Gerobak (bergerak): bak, dua roda besar, pegangan.
    const gerobak = new THREE.Group(); gerobak.position.set(1.45, 0, 6.2); root.add(gerobak);
    mesh(kotak(0.95, 0.5, 1.25, 0.025), kayu, gerobak, [0, 0.62, 0]).name = 'gerobak';
    mesh(kotak(1.0, 0.08, 1.3, 0.01), kayuGelap, gerobak, [0, 0.9, 0]);
    for (const sd of [-1, 1]) {
      const roda = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 22), kayuGelap, gerobak, [sd * 0.52, 0.34, 0.1]);
      roda.rotation.z = Math.PI / 2; roda.name = 'roda-gerobak';
      mesh(tabung([[sd * 0.35, 0.75, -0.6], [sd * 0.35, 0.95, -1.15]], 0.028), kayuGelap, gerobak);
    }
    for (let i = 0; i < 5; i++)
      mesh(bola(0.14, 0.12, 0.14), bahan(warnaBarang[i % warnaBarang.length], {}), gerobak,
        [-0.28 + (i % 3) * 0.28, 0.98, -0.35 + Math.floor(i / 3) * 0.55]);
    // Kotak obat (bergerak): putih, palang merah, tali; retak muncul sesudah diinjak.
    const kotakObat = new THREE.Group(); kotakObat.position.set(0, 1.05, -10.2); root.add(kotakObat);
    mesh(kotak(0.42, 0.3, 0.24, 0.02), bahan('#f2ead8', { jenis: 'polos', rough: 0.5 }), kotakObat, [0, 0, 0]).name = 'kotak-obat';
    mesh(kotak(0.2, 0.065, 0.012, 0.004), bahan('#c23b2e', { jenis: 'polos' }), kotakObat, [0, 0, 0.126]);
    mesh(kotak(0.065, 0.2, 0.012, 0.004), bahan('#c23b2e', { jenis: 'polos' }), kotakObat, [0, 0, 0.126]);
    mesh(kotak(0.44, 0.045, 0.26, 0.01), bahan('#d8cbb2', { jenis: 'polos' }), kotakObat, [0, 0.16, 0]);
    const retak = mesh(kotak(0.3, 0.02, 0.014, 0.003), bahan('#5a4a38', { jenis: 'polos' }), kotakObat, [0.02, 0.1, 0.128]);
    retak.rotation.z = 0.5; retak.visible = false;
    // Topi Milo yang jatuh (muncul di lantai sesudah s11).
    const topiJatuh = new THREE.Group(); topiJatuh.position.set(0.62, 0.05, 2.35); root.add(topiJatuh);
    mesh(bola(0.16, 0.09, 0.16), bahan('#e8873a', { jenis: 'kain' }), topiJatuh, [0, 0, 0]).name = 'topi-jatuh';
    topiJatuh.visible = false;
    // Rumah ujung timur: dinding, jendela hangat, kusen, tirai.
    const dinding = bahan('#5a4632', { rinci: { petak: { ukuran: [0.5, 0.28], arah: 'y', celah: 0.008, beda: 0.14 } } });
    mesh(kotak(0.16, 0.85, 3.4, 0.01), dinding, root, [2.05, 0.425, 8.6]);
    mesh(kotak(0.16, 1.35, 3.4, 0.01), dinding, root, [2.05, 2.925, 8.6]);
    mesh(kotak(0.16, 1.4, 1.05, 0.01), dinding, root, [2.05, 1.55, 7.42]);
    mesh(kotak(0.16, 1.4, 1.05, 0.01), dinding, root, [2.05, 1.55, 9.78]);
    mesh(kotak(0.16, 3.6, 2.2, 0.01), dinding, root, [2.05, 1.8, 5.9]);
    const kacaMat = bahan('#ffcf8a', { jenis: 'polos', emissive: '#ffb45e', glow: 1.1, rough: 0.3 });
    mesh(kotak(0.05, 1.45, 1.35, 0.01), kacaMat, root, [2.62, 1.5, 8.6]).name = 'jendela';
    for (const dz of [-0.62, 0.62]) mesh(kotak(0.1, 1.4, 0.09, 0.01), kayuGelap, root, [1.94, 1.5, 8.6 + dz]);
    mesh(kotak(0.1, 0.09, 1.33, 0.01), kayuGelap, root, [1.94, 2.18, 8.6]);
    mesh(kotak(0.16, 0.07, 1.4, 0.01), kayu, root, [1.9, 0.84, 8.6]);
    mesh(kotak(0.06, 1.15, 0.3, 0.01), bahan('#a83226', { jenis: 'kain', tenun: 'rajut' }), root, [1.93, 1.52, 8.08]);
    mesh(kotak(0.06, 1.15, 0.3, 0.01), bahan('#a83226', { jenis: 'kain', tenun: 'rajut' }), root, [1.93, 1.52, 9.12]);
    // Papan nama pasar jauh (kata dari naskah saja tidak ada; pakai palang tanpa tulisan).

    const atas = new THREE.Vector3(0, 1, 0);
    return {
      root,
      set(t, d = {}) {
        if (d.kotak) { kotakObat.position.set(d.kotak[0], d.kotak[1], d.kotak[2]);
          kotakObat.rotation.set(d.kotak[4] ?? 0, d.kotak[3] ?? 0, d.kotak[5] ?? 0); }
        retak.visible = (d.kotakRetak ?? 0) > 0.5;
        petiRoboh.rotation.x = -(d.petiRoboh ?? 0) * 1.25;
        petiRoboh.position.y = (d.petiRoboh ?? 0) * 0.12;
        papan.rotation.x = Math.sin(t * 9) * 0.014 * (d.papan ?? 0);
        papan.position.y = 0.345 - 0.004 * (d.papan ?? 0);
        if (d.tutup) { tutup.position.set(d.tutup[0], d.tutup[1], d.tutup[2]);
          tutup.rotation.set(d.tutup[4] ?? 0, d.tutup[3] ?? 0, d.tutup[5] ?? 0); }
        if (d.gerobak) { gerobak.position.set(d.gerobak[0], 0, d.gerobak[1]); gerobak.rotation.y = d.gerobak[2] ?? 0; }
        topiJatuh.visible = (d.topiJatuh ?? 0) > 0.5;
        // Tali: dari tiang ke titik jerat (pergelangan Bram) bila aktif, else menggantung.
        const a = new THREE.Vector3(-1.55, 2.5, 5.0);
        const b = d.taliKe ? new THREE.Vector3(...d.taliKe) : new THREE.Vector3(-1.48, 1.25, 5.02);
        const arah = b.clone().sub(a), len = Math.max(0.05, arah.length());
        tali.position.copy(a.clone().add(b).multiplyScalar(0.5));
        tali.scale.set(1, len, 1);
        tali.quaternion.setFromUnitVectors(atas, arah.normalize());
      },
      langit: { atas: '#10242e', bawah: '#1d3a40', tampak: true, bintang: 0.5 },
      cahaya: {
        kunci: { pos: [2.6, 4.2, -2], sasar: [0, 1, -1], warna: '#ffb45e', kuat: 4.4, sudut: 1.05, lembut: 0.55 },
        kubahAtas: '#2e5a66', kubahBawah: '#3a2c20', kubah: 1.1,
        tepi: { warna: '#7ac4d4', kuat: 1.5, arah: [-2.5, 2.6, -4] },
        pantulLantai: { warna: '#4a3a28', kuat: 0.35 },
      },
      lampu: {
        lampionAwal: { jenis: 'bola', di: [0, 2.8, -9.5], warna: '#ffab52', kuat: 4.2, jangkau: 7, bayangan: true, lembut: 0.15 },
        lampionTengah: { jenis: 'bola', di: [0, 2.8, -1.3], warna: '#ffab52', kuat: 4.2, jangkau: 7, bayangan: true, lembut: 0.15 },
        lampionArena: { jenis: 'bola', di: [0, 2.8, 4.8], warna: '#ffab52', kuat: 4.6, jangkau: 7, bayangan: true, lembut: 0.15 },
        jendelaRumah: { jenis: 'bola', di: [1.75, 1.6, 8.6], sasar: [0.6, 1.1, 8.6], warna: '#ffcf8a', kuat: 3.6, jangkau: 5, bayangan: true, lembut: 0.12 },
      },
      kabut: { jauh: 0.016, rendah: 0.06, tinggiRendah: 0.35, warna: '#16282e', warnaJauh: '#10242e' },
      warna: { exposure: 1.16, bloom: 0.42, sat: 1.02, vignette: 0.42, shadow: [0.92, 1.0, 1.08], light: [1.06, 1.0, 0.9] },
    };
  },
};
