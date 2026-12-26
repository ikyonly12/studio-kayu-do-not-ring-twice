// Ruang keamanan stasiun + koridor pendek, dibangun baru untuk loop 11:11.
// Denah sepakati adegan/shot (meter, Y ke atas, hadap 0 = +Z):
//   ruang z -1.8..0, dinding belakang z=-1.8, meja x=-0.55 z=-0.75 (permukaan
//   y=0.76, tepi depan daun z=-0.52, laci mundur ke z=-0.66), kursi ramping
//   duduk [-0.55,-0.38] permukaan tepat y=0.46, jam
//   [-0.55,1.92,-1.78]; dinding pemisah z=0 dengan lubang pintu x 0.43..1.27,
//   daun engsel barat x=0.43 membuka KE DALAM ruang (sudut penuh 1.75 rad),
//   gagang dalam [1.14,1.02,-0.07]; koridor z 0..1.6, telepon dinding
//   [0.32,1.34,0.10], loker di sudut belakang timur ruang.
// set(t, data) — murni fungsi t, semua 0..1 kecuali disebut lain:
//   pintu            0 tertutup .. 1 terbuka penuh ke dalam ruang
//   kunci            -1 sembunyi (di saku/tangan), 0 ambang koridor
//                    [0.85,0.05,0.20], 1 lantai ruang [0.85,0.05,-0.38],
//                    interpolasi lurus di antaranya; kunciTampil=false juga
//                    menyembunyikan (adegan menjepit kunci ke 0..1), dan
//                    kunciX/kunciZ/kunciPutar menimpa posisi bila diisi
//   monitor          0 redup, 0.55 umpan ruang (dirinya masih duduk di meja),
//                    1 umpan koridor (wajah yang sama menatap CCTV);
//                    monitor2 menggerakkan indikator/REC layar yang sama
//   lampu            nyala lampu meja hijau; lampuKoridor lampu merah koridor
//                    + garis cahaya di celah bawah pintu. Cahaya nyatanya
//                    lewat cahaya.lampu { lampuMeja, lampuKoridor,
//                    layarMonitor } di shot
//   telepon          0 diam, 0..1 berdering, 2 tersambung (gagang terangkat);
//                    teleponAngkat 0..1 mengangkat gagang telepon meja,
//                    teleponKoridor / teleponKoridorAngkat sama untuk
//                    telepon dinding koridor
//   terkunci         0 bebas .. 1 terkunci (gerendel, thumbturn, indikator)
//   gagang           0 diam .. 1 tuas gagang pintu ditekan
//   ketuk            0..1 getaran daun pintu saat diketuk
//   jamMenit         menit sesudah 11:11 (boleh negatif); detik berdetak dari t
//   catatan          0..1 denyut terangkat; letak diamnya berpindah
//                    catatan -> catatanTulis -> geser akhir mengikuti fase
//                    (terkunci/halaman), atau paksa dengan catatanDi 0..2.
//                    Saat adegan memanggil bawa, posisi ini ditimpa tangan
//   halaman          0..1 halaman logbook dibalik (catatan ikut bergeser)
//   pensil           0 diam di meja .. 1 bergerak menulis di atas catatan
// Benda bernama untuk bawa: 'catatan', 'pensil', 'gagang-telepon-meja',
// 'gagang-telepon-koridor'. set() selalu mengembalikan mereka ke letak
// diamnya dulu, lalu bawa di panggung menempelkannya ke telapak.

export const TITIK = {
  meja: [-0.85, 0.76, -1.15],
  kursi: [-0.91, 0.425, -0.46],
  jam: [-0.85, 2.0, -2.55],
  catatan: [-0.45, 0.77, -0.95],
  catatanTulis: [-0.30, 0.77, -0.98],
  catatanGeser: [-0.26, 0.77, -0.98],
  logbook: [-0.55, 0.77, -1.15],
  pensil: [-0.40, 0.77, -0.88],
  monitor: [-1.28, 1.10, -1.38],
  monitor2: [-1.28, 1.10, -1.38],
  monitorTepi: [-1.02, 0.96, -1.34],
  lampuMeja: [-1.42, 0.98, -1.35],
  teleponMeja: [-0.28, 0.79, -1.00],
  teleponKoridor: [0.30, 1.34, 0.10],
  loker: [1.85, 1.0, -2.35],
  pintu: [1.15, 1.05, 0],
  engsel: [0.68, 1.05, 0],
  gagang: [1.48, 1.02, -0.07],
  gagangLuar: [1.48, 1.02, 0.07],
  thumbturn: [1.48, 0.88, -0.055],
  kacaPintu: [1.15, 1.46, 0],
  bawahPintu: [1.15, 0.04, 0],
  kunciAwal: [1.15, 0.05, 0.30],
  kunciAkhir: [1.15, 0.05, -0.55],
  kunciLantai: [1.15, 0.05, -0.55],
  tepiMeja: [-0.30, 0.77, -0.88],
  tepiMejaKiri: [-1.35, 0.77, -0.88],
  kusen: [1.65, 1.28, -0.06],
  cctvKoridor: [1.15, 2.15, 1.30],
  koridor: [1.15, 0, 0.70],
  ruang: [0.10, 0, -1.10],
};
// Titik gagang mengikuti bukaan pintu (k 0..1), sama persis dengan rumus
// daun() di adegan: engsel barat, membuka ke dalam ruang.
export const gagangDi = (k = 0, luar = false) => {
  const a = k * 1.75, sepanjang = 0.80, normal = luar ? -0.07 : 0.07;
  return [0.68 + sepanjang * Math.cos(a) - normal * Math.sin(a), 1.02,
    -sepanjang * Math.sin(a) - normal * Math.cos(a)];
};

export default {
  'ruang-keamanan': (A) => {
    const { THREE, mesh, bahan, kotak, bola, tabung, tulisan } = A;
    const root = new THREE.Group();
    const jepit01 = (x) => Math.min(1, Math.max(0, x ?? 0));
    const halus = (x) => { const k = jepit01(x); return k * k * (3 - 2 * k); };
    const campur = (a, b, k) => a + (b - a) * k;
    const taruh = (geo, mat, induk, pos, rot, nama) => {
      const m = mesh(geo, mat, induk, pos);
      if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
      if (nama) m.name = nama;
      return m;
    };
    const grup = (induk, pos, rot, nama) => {
      const g = new THREE.Group();
      g.position.set(...pos);
      if (rot) g.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
      if (nama) g.name = nama;
      induk.add(g);
      return g;
    };
    // Kaca, garis cahaya, dan gambar di layar: terlihat, tetapi bukan benda
    // padat bagi pemeriksa tembus/kehadiran wajah.
    const tembusPandang = (m) => { m.userData.tembus = true; return m; };

    // ---- bahan ----
    const rinciDinding = { petak: { ukuran: [0.3, 0.15], arah: 'x', celah: 0.004, beda: 0.14, geser: 0.5 },
      sudut: { kotak: [[-2.3, 0, -2.6], [2.3, 2.6, 2.3]], lebar: 0.45, kuat: 0.55 } };
    const dindingRuang = bahan('#42565c', { axis: 'x', wear: 0.3, rinci: rinciDinding });
    const dindingKoridor = bahan('#4c3833', { axis: 'x', wear: 0.35, rinci: rinciDinding });
    const lisBawah = bahan('#24383f', { axis: 'x', wear: 0.35 });
    const lantaiRuang = bahan('#3d4448', { axis: 'x', wear: 0.3,
      rinci: { petak: { ukuran: [0.4, 0.4], arah: 'x', celah: 0.005, beda: 0.22, geser: 0 }, sudut: rinciDinding.sudut } });
    const lantaiKoridor = bahan('#38322e', { axis: 'z', wear: 0.35,
      rinci: { petak: { ukuran: [0.4, 0.4], arah: 'z', celah: 0.005, beda: 0.2, geser: 0 }, sudut: rinciDinding.sudut } });
    const kayuMeja = bahan('#6b4a2f', { axis: 'x', wear: 0.3, cat: 0 });
    const kayuGelap = bahan('#4a3421', { axis: 'x', wear: 0.35, cat: 0 });
    const baja = bahan('#3b4046', { jenis: 'polos', rough: 0.45, metal: 0.7 });
    const bajaGelap = bahan('#26292e', { jenis: 'polos', rough: 0.5, metal: 0.6 });
    const kuningan = bahan('#c08a35', { jenis: 'polos', rough: 0.32, metal: 0.85 });
    const plastikHitam = bahan('#1c1e22', { jenis: 'polos', rough: 0.42, metal: 0.1 });
    const kertas = bahan('#e9e0c8', { jenis: 'polos', rough: 0.92 });
    const tinta = bahan('#2a2622', { jenis: 'polos', rough: 0.9 });
    const pintuCat = bahan('#2e4a4a', { axis: 'y', wear: 0.4 });
    const lokerCat = bahan('#54626b', { axis: 'y', wear: 0.35, metal: 0.35, rough: 0.55 });

    // ---- lantai dan dinding ----
    // Permukaan lantai ruang tepat y=0; lapisan koridor 1.5 mm di atasnya,
    // menjorok sedikit ke ruang sebagai keset ambang.
    taruh(kotak(4.6, 0.1, 2.75, 0.01), lantaiRuang, root, [0, -0.05, -1.3], null, 'lantai-ruang');
    taruh(kotak(4.6, 0.103, 2.45, 0.01), lantaiKoridor, root, [0, -0.05, 1.1], null, 'lantai-koridor');
    taruh(kotak(4.2, 0.004, 0.09, 0.002), bahan('#c9a83a', { wear: 0.45 }), root, [0, 0.0035, 1.85]); // garis kuning koridor
    const dinding = (w, h, d, mat, pos, nama) => taruh(kotak(w, h, d, 0.01), mat, root, pos, null, nama);
    dinding(4.84, 2.6, 0.12, dindingRuang, [0, 1.3, -2.66], 'dinding-belakang');   // muka dalam z=-1.8
    dinding(4.84, 2.6, 0.12, dindingKoridor, [0, 1.3, 2.36], 'dinding-ujung');     // muka dalam z=1.66
    dinding(0.12, 2.6, 5.14, dindingRuang, [-2.36, 1.3, -0.15], 'dinding-barat');      // muka dalam x=-1.62
    dinding(0.12, 2.6, 5.14, dindingRuang, [2.36, 1.3, -0.15], 'dinding-timur');       // muka dalam x=1.72
    // Dinding pemisah z=0 (tebal 0.04) dengan lubang pintu x 0.43..1.27, tinggi 2.06.
    dinding(2.98, 2.6, 0.04, dindingRuang, [-0.81, 1.3, 0], 'dinding-pemisah-barat');
    dinding(0.68, 2.6, 0.04, dindingRuang, [1.96, 1.3, 0], 'dinding-pemisah-timur');
    dinding(0.94, 0.54, 0.04, dindingRuang, [1.15, 2.33, 0], 'dinding-pemisah-atas');
    // Lis bawah.
    taruh(kotak(2.98, 0.5, 0.016, 0.006), lisBawah, root, [-0.81, 0.25, -0.028]);
    taruh(kotak(2.98, 0.5, 0.016, 0.006), lisBawah, root, [-0.81, 0.25, 0.028]);
    taruh(kotak(0.68, 0.5, 0.016, 0.006), lisBawah, root, [1.96, 0.25, -0.028]);
    taruh(kotak(4.6, 0.5, 0.016, 0.006), lisBawah, root, [0, 0.25, -2.588]);
    // Balok langit-langit (tanpa plafon supaya cahaya kubah masuk) dan pipa timur.
    for (const z of [-1.9, -0.7, 0.7, 1.9]) taruh(kotak(4.6, 0.14, 0.16, 0.02), kayuGelap, root, [0, 2.53, z]);
    taruh(tabung([[2.15, 2.36, -2.45], [2.15, 2.36, 2.15]], 0.04), baja, root);
    taruh(tabung([[2.15, 2.24, -0.1], [2.15, 2.24, 2.15]], 0.024), bajaGelap, root);
    // Ventilasi tinggi dinding pemisah sisi ruang.
    const vent = grup(root, [-1.6, 2.28, -0.03]);
    taruh(kotak(0.5, 0.3, 0.025, 0.008), bajaGelap, vent, [0, 0, 0]);
    for (let i = 0; i < 4; i++) taruh(kotak(0.44, 0.03, 0.012, 0.004), baja, vent, [0, 0.1 - i * 0.065, -0.016], [0.5, 0, 0]);

    // Jendela belakang ruang dengan kerai, cahaya biru malam dari peron.
    const jendela = grup(root, [-1.75, 1.7, -2.59]);
    taruh(kotak(0.7, 1.06, 0.05, 0.01), kayuGelap, jendela, [0, 0, 0]);
    tembusPandang(taruh(kotak(0.6, 0.96, 0.015, 0.005),
      bahan('#16283c', { jenis: 'polos', rough: 0.2, emissive: '#274a6b', glow: 0.55 }), jendela, [0, 0, 0.02]));
    for (let i = 0; i < 8; i++)
      taruh(kotak(0.6, 0.05, 0.01, 0.003), bahan('#8a9296', { jenis: 'polos', rough: 0.6, metal: 0.3 }),
        jendela, [0, 0.42 - i * 0.12, 0.045], [0.5, 0, 0]);

    // ---- meja monitor, kursi, loker ----
    // Daun meja x -1.24..-0.04, z -1.16..-0.52 (tepi depan z=-0.52),
    // permukaan tepat y=0.76. Blok laci lebih ramping dan mundur: muka
    // depannya z=-0.66, jadi ruang lutut/badan di depan daun bebas.
    const meja = grup(root, [0, 0, 0], null, 'meja');
    taruh(kotak(1.4, 0.04, 0.7, 0.01), kayuMeja, meja, [-0.85, 0.74, -1.15]);
    taruh(kotak(0.36, 0.7, 0.44, 0.015), kayuGelap, meja, [-1.30, 0.36, -1.18]);   // laci barat
    taruh(kotak(0.22, 0.7, 0.44, 0.015), kayuGelap, meja, [-0.32, 0.36, -1.18]);   // laci timur
    for (let i = 0; i < 3; i++) {
      taruh(kotak(0.30, 0.15, 0.02, 0.006), kayuMeja, meja, [-1.30, 0.6 - i * 0.21, -0.95]);
      taruh(tabung([[-1.40, 0.6 - i * 0.21, -0.935], [-1.20, 0.6 - i * 0.21, -0.935]], 0.008), kuningan, meja);
    }
    taruh(kotak(0.16, 0.15, 0.02, 0.006), kayuMeja, meja, [-0.32, 0.6, -0.95]);
    taruh(tabung([[-0.37, 0.6, -0.935], [-0.27, 0.6, -0.935]], 0.008), kuningan, meja);
    // Cangkir dan tetikus di meja (tetikus tetap di atas daun, bukan di tepi).
    taruh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), bahan('#7a3f32', { wear: 0.2 }), meja, [-1.35, 0.805, -0.95]);
    taruh(bola(0.032, 0.02, 0.05), plastikHitam, meja, [-0.28, 0.778, -0.95]);

    // Kursi ramping: dudukan 0.34 x 0.32, permukaan tepat y=0.46 di
    // [-0.55,-0.38] (tepi depan z=-0.54), sandaran tipis 0.016 di +z
    // (yang duduk menghadap -z ke meja dan jam).
    // Ronde 4: kursi digeser barat-selatan keluar jalur badan, dudukan
    // diturunkan ke y=0,425 di bawah paha duduk (tinggi 0,46).
    const kursi = grup(root, [-0.91, 0, -0.46], null, 'kursi');
    taruh(kotak(0.20, 0.025, 0.24, 0.01), kayuMeja, kursi, [0, 0.4125, 0]); // atas tepat 0.425
    for (const [x, z] of [[-0.10, -0.12], [0.10, -0.12], [-0.10, 0.12], [0.10, 0.12]])
      taruh(tabung([[x, 0, z], [x * 0.94, 0.40, z * 0.94]], 0.014), kayuGelap, kursi);
    for (const x of [-0.10, 0.10]) {
      taruh(tabung([[x, 0.18, 0.13], [x, 0.18, -0.13]], 0.009), kayuGelap, kursi);
      taruh(tabung([[x, 0.41, 0.15], [x, 0.93, 0.23]], 0.013), kayuGelap, kursi);
    }
    taruh(kotak(0.24, 0.09, 0.016, 0.008), kayuMeja, kursi, [0, 0.87, 0.225], [0.1, 0, 0]);
    taruh(kotak(0.24, 0.07, 0.016, 0.008), kayuMeja, kursi, [0, 0.68, 0.20], [0.1, 0, 0]);

    // Loker sudut belakang timur, menghadap +z ke ruang.
    const loker = grup(root, [1.85, 0, -2.35], null, 'loker');
    taruh(kotak(0.62, 1.86, 0.4, 0.02), lokerCat, loker, [0, 0.95, 0]);
    for (const sd of [-1, 1]) {
      taruh(kotak(0.27, 1.72, 0.025, 0.008), bahan('#5f6f78', { axis: 'y', wear: 0.3, metal: 0.35, rough: 0.55 }),
        loker, [sd * 0.15, 0.95, 0.21]);
      for (let i = 0; i < 4; i++)
        taruh(kotak(0.18, 0.018, 0.012, 0.004), bajaGelap, loker, [sd * 0.15, 1.62 - i * 0.05, 0.228]);
      taruh(tabung([[sd * 0.035, 0.82, 0.24], [sd * 0.035, 1.08, 0.24]], 0.011), baja, loker);
    }
    // Tong sampah dan bola kertas remuk dekat loker.
    taruh(new THREE.CylinderGeometry(0.14, 0.11, 0.32, 20), baja, root, [1.30, 0.16, -2.40]);
    for (const [x, z] of [[1.52, -2.22], [1.12, -2.28]])
      taruh(bola(0.038, 0.034, 0.038), kertas, root, [x, 0.035, z]);

    // Papan catatan dinding belakang + gantungan kunci kosong.
    const papan = grup(root, [0.60, 1.66, -2.575]);
    taruh(kotak(0.8, 0.6, 0.035, 0.01), bahan('#5a4632', { axis: 'x', wear: 0.3, cat: 0 }), papan, [0, 0, 0]);
    const kartuPos = [[-0.24, 0.15, 0.06], [0.02, 0.17, -0.05], [0.26, 0.12, 0.1], [-0.16, -0.14, -0.08], [0.14, -0.15, 0.04]];
    for (const [x, y, r] of kartuPos) {
      taruh(kotak(0.18, 0.23, 0.006, 0.002), kertas, papan, [x, y, 0.025], [0, 0, r]);
      for (let i = 0; i < 3; i++)
        taruh(kotak(0.13, 0.008, 0.004, 0.002), tinta, papan, [x, y + 0.06 - i * 0.05, 0.03], [0, 0, r]);
    }
    taruh(tulisan('11:11', { tinggi: 0.06, garis: 0.16 }), tinta, papan, [0.26, -0.2, 0.032]);
    taruh(kotak(0.16, 0.1, 0.03, 0.008), kayuGelap, root, [1.25, 1.62, -2.575]);
    taruh(tabung([[1.25, 1.58, -2.55], [1.25, 1.52, -2.48], [1.25, 1.55, -2.45]], 0.008), kuningan, root); // kait kosong

    // ---- jam dinding 11:11 ----
    const jam = grup(root, TITIK.jam, null, 'jam');
    taruh(new THREE.TorusGeometry(0.26, 0.03, 14, 48), bajaGelap, jam, [0, 0, 0.02]);
    taruh(new THREE.CylinderGeometry(0.255, 0.255, 0.035, 48),
      bahan('#e6ddc4', { jenis: 'polos', rough: 0.75 }), jam, [0, 0, 0], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, besar = i % 3 === 0;
      taruh(kotak(besar ? 0.026 : 0.014, besar ? 0.06 : 0.038, 0.012, 0.003), tinta, jam,
        [Math.sin(a) * 0.21, Math.cos(a) * 0.21, 0.025], [0, 0, -a]);
    }
    const buatJarum = (panjang, lebar, mat, z) => {
      const g = grup(jam, [0, 0, z]);
      taruh(kotak(lebar, panjang, 0.01, 0.004), mat, g, [0, panjang / 2 - 0.025, 0]);
      return g;
    };
    const jarumJam = buatJarum(0.15, 0.032, tinta, 0.035);
    const jarumMenit = buatJarum(0.22, 0.022, tinta, 0.045);
    const jarumDetik = grup(jam, [0, 0, 0.055]);
    taruh(kotak(0.007, 0.24, 0.006, 0.002), bahan('#b33a2a', { jenis: 'polos', rough: 0.5 }), jarumDetik, [0, 0.07, 0]);
    taruh(bola(0.02, 0.02, 0.015), kuningan, jam, [0, 0, 0.06]);
    // Pelat digital 11:11 di bawah jam, supaya waktunya terbaca sekali lihat.
    taruh(kotak(0.32, 0.12, 0.035, 0.01), plastikHitam, root, [-0.85, 1.62, -2.575]);
    taruh(tulisan('11:11', { tinggi: 0.08, garis: 0.15 }),
      bahan('#7dff9a', { jenis: 'polos', emissive: '#39d95e', glow: 1.1, rough: 0.4 }), root, [-0.85, 1.62, -2.552]);

    // ---- monitor: dua umpan, orang yang sama ----
    const layarMat = bahan('#0d222b', { jenis: 'polos', rough: 0.25, emissive: '#1d4a5e', glow: 0.25 });
    const monitor = grup(root, TITIK.monitor, [-0.04, 0.12, 0], 'monitor');
    taruh(kotak(0.58, 0.42, 0.045, 0.015), plastikHitam, monitor, [0, 0, 0]);
    const layar = taruh(kotak(0.52, 0.35, 0.012, 0.005), layarMat, monitor, [0, 0, 0.026]);
    layar.name = 'monitor-layar';
    taruh(tabung([[0, -0.2, -0.01], [0, -0.30, 0.04]], 0.024), bajaGelap, monitor);
    taruh(kotak(0.28, 0.022, 0.16, 0.008), plastikHitam, monitor, [0, -0.309, 0.05]);

    // Bahan umpan: tembus pandang, terangnya diatur set() per umpan.
    const bahanUmpan = (warna, pijar) => {
      const m = bahan(warna, { jenis: 'polos', rough: 0.6, emissive: pijar ?? warna, glow: 0.55 });
      m.transparent = true; m.opacity = 0; m.depthWrite = false;
      return m;
    };
    const wajahUmpan = (induk, x, y, s, mats) => {
      const g = grup(induk, [x, y, 0]);
      const M = (geo, mat, pos, rot) => tembusPandang(taruh(geo, mat, g, pos, rot));
      M(bola(0.082 * s, 0.102 * s, 0.01), mats.kulit, [0, 0, 0]);
      M(bola(0.088 * s, 0.045 * s, 0.012), mats.topi, [0, 0.088 * s, 0.002]);
      M(kotak(0.16 * s, 0.018 * s, 0.01, 0.004), mats.topi, [0, 0.055 * s, 0.004]);
      for (const sd of [-1, 1]) M(bola(0.011 * s, 0.014 * s, 0.006), mats.tinta, [sd * 0.032 * s, 0.008 * s, 0.01]);
      M(kotak(0.012 * s, 0.045 * s, 0.008, 0.003), mats.kulit, [0.006 * s, -0.038 * s, 0.011], [0, 0, 0.35]); // hidung bengkok
      M(kotak(0.04 * s, 0.008 * s, 0.006, 0.002), mats.tinta, [0, -0.082 * s, 0.01]);
      return g;
    };
    const badanUmpan = (induk, x, y, s, mats) => {
      const g = grup(induk, [x, y, -0.002]);
      const M = (geo, mat, pos, rot) => tembusPandang(taruh(geo, mat, g, pos, rot));
      M(kotak(0.25 * s, 0.13 * s, 0.01, 0.004), mats.rompi, [0, 0, 0]);
      M(kotak(0.25 * s, 0.026 * s, 0.011, 0.003), mats.pantul, [0, 0.022 * s, 0.001]);
      M(kotak(0.075 * s, 0.12 * s, 0.011, 0.003), mats.kemeja, [0, 0, 0.001]);
      M(kotak(0.026 * s, 0.1 * s, 0.012, 0.003), mats.dasi, [0.008 * s, -0.004 * s, 0.002], [0, 0, 0.12]);
      return g;
    };
    const matsUmpan = () => ({
      kulit: bahanUmpan('#b9c9c4', '#6f9aa8'), topi: bahanUmpan('#1e3350', '#16283c'),
      tinta: bahanUmpan('#14181c', '#0d222b'), rompi: bahanUmpan('#c9a83a', '#8a742a'),
      pantul: bahanUmpan('#d8dde0', '#9fb4ba'), kemeja: bahanUmpan('#6d7278', '#3d4a52'),
      dasi: bahanUmpan('#5a2e35', '#33181d'), garis: bahanUmpan('#3d7d94', '#2a5d72'),
      gelap: bahanUmpan('#22303a', '#16242e'), kayu: bahanUmpan('#6b4a2f', '#3a2a1a'),
    });
    // Umpan ruang: dirinya masih duduk di meja, jam dan pintu terlihat.
    const matsRuang = matsUmpan();
    const umpanRuang = grup(monitor, [0, 0, 0.036], null, 'umpan-ruang');
    {
      const M = (geo, mat, pos, rot) => tembusPandang(taruh(geo, mat, umpanRuang, pos, rot));
      M(kotak(0.52, 0.35, 0.004, 0.002), bahanUmpan('#16303c', '#10242e'), [0, 0, -0.004]);
      M(kotak(0.52, 0.01, 0.004, 0.002), matsRuang.garis, [0, -0.155, 0]);
      // Pintu berkaca di kanan umpan.
      M(kotak(0.1, 0.012, 0.004, 0.002), matsRuang.garis, [0.19, 0.12, 0]);
      for (const sd of [-1, 1]) M(kotak(0.01, 0.26, 0.004, 0.002), matsRuang.garis, [0.19 + sd * 0.05, -0.01, 0]);
      M(kotak(0.1, 0.01, 0.004, 0.002), matsRuang.garis, [0.19, 0.01, 0]);
      // Jam dinding kecil di atas meja umpan.
      M(new THREE.CylinderGeometry(0.037, 0.037, 0.005, 24), matsRuang.pantul, [0.055, 0.115, 0], [Math.PI / 2, 0, 0]);
      M(kotak(0.006, 0.045, 0.004, 0.002), matsRuang.tinta, [0.048, 0.122, 0.003], [0, 0, 0.6]);
      M(kotak(0.006, 0.055, 0.004, 0.002), matsRuang.tinta, [0.063, 0.12, 0.003], [0, 0, -0.6]);
      // Kursi, badan duduk, meja, monitor kecil di depannya.
      M(kotak(0.17, 0.2, 0.006, 0.003), matsRuang.gelap, [-0.1, -0.055, -0.002]);
      badanUmpan(umpanRuang, -0.1, -0.075, 0.72, matsRuang);
      wajahUmpan(umpanRuang, -0.1, 0.035, 0.72, matsRuang);
      M(kotak(0.4, 0.035, 0.008, 0.003), matsRuang.kayu, [-0.08, -0.135, 0.004]);
      M(kotak(0.11, 0.085, 0.006, 0.003), matsRuang.gelap, [-0.2, -0.07, 0.002]);
      M(kotak(0.095, 0.07, 0.004, 0.002), matsRuang.garis, [-0.2, -0.07, 0.006]);
      const label = tembusPandang(taruh(tulisan('CAM 2', { tinggi: 0.028, garis: 0.15 }), matsRuang.pantul, umpanRuang, [-0.19, 0.145, 0.004]));
      label.name = 'umpan-ruang-label';
    }
    // Umpan koridor: wajah yang sama memenuhi layar, bingkai pintu di belakang.
    const matsKoridor = matsUmpan();
    const umpanKoridor = grup(monitor, [0, 0, 0.038], null, 'umpan-koridor');
    {
      const M = (geo, mat, pos, rot) => tembusPandang(taruh(geo, mat, umpanKoridor, pos, rot));
      M(kotak(0.52, 0.35, 0.004, 0.002), bahanUmpan('#331d1a', '#241210'), [0, 0, -0.004]);
      M(kotak(0.36, 0.012, 0.004, 0.002), matsKoridor.garis, [0, 0.16, 0]);
      for (const sd of [-1, 1]) M(kotak(0.012, 0.33, 0.004, 0.002), matsKoridor.garis, [sd * 0.18, 0, 0]);
      M(kotak(0.52, 0.01, 0.004, 0.002), matsKoridor.garis, [0, -0.16, 0]);
      badanUmpan(umpanKoridor, 0, -0.13, 1.05, matsKoridor);
      wajahUmpan(umpanKoridor, 0, 0.035, 1.05, matsKoridor);
      const label = tembusPandang(taruh(tulisan('CAM 1', { tinggi: 0.028, garis: 0.15 }), matsKoridor.pantul, umpanKoridor, [-0.19, 0.145, 0.004]));
      label.name = 'umpan-koridor-label';
    }
    // Garis pindai, titik REC, cap waktu di atas kedua umpan.
    const garisPindaiMat = bahan('#cfe8ee', { jenis: 'polos', rough: 0.4, emissive: '#9fd4e2', glow: 0.6 });
    garisPindaiMat.transparent = true; garisPindaiMat.opacity = 0.1; garisPindaiMat.depthWrite = false;
    for (let i = 0; i < 6; i++)
      tembusPandang(taruh(kotak(0.52, 0.006, 0.003, 0.001), garisPindaiMat, monitor, [0, -0.14 + i * 0.056, 0.046]));
    const recMat = bahan('#ff4a33', { jenis: 'polos', emissive: '#ff2a18', glow: 1.2 });
    tembusPandang(taruh(bola(0.011, 0.011, 0.006), recMat, monitor, [-0.23, 0.145, 0.046]));
    const capWaktuMat = bahan('#cfe8ee', { jenis: 'polos', emissive: '#9fd4e2', glow: 0.8 });
    tembusPandang(taruh(tulisan('11:11', { tinggi: 0.032, garis: 0.15 }), capWaktuMat, monitor, [0.19, 0.145, 0.046]));
    // Kamera CCTV: koridor di TITIK-nya, ruang di atas pintu menghadap meja.
    const cctv = (pos, yaw, nama) => {
      const g = grup(root, pos, [0.32, yaw, 0], nama);
      taruh(tabung([[0, 0.3, 0], [0, 0.05, 0]], 0.013), baja, g);
      taruh(kotak(0.085, 0.085, 0.23, 0.02), bahan('#cfd4d6', { jenis: 'polos', rough: 0.5 }), g, [0, 0, 0.04]);
      taruh(new THREE.CylinderGeometry(0.028, 0.032, 0.04, 18), plastikHitam, g, [0, 0, 0.17], [Math.PI / 2, 0, 0]);
      taruh(bola(0.008, 0.008, 0.005), recMat, g, [0.028, 0.028, 0.16]);
      return g;
    };
    cctv(TITIK.cctvKoridor, Math.PI, 'cctv-koridor');
    cctv([1.15, 2.28, -0.35], Math.PI + 0.55, 'cctv-ruang');

    // ---- logbook, catatan peringatan, pensil ----
    // Logbook tipis rata permukaan meja: sampul bawah tepat y=0.76, muka
    // halaman/tulisan hanya sampai ±y=0.772, tidak menonjol ke badan/tangan.
    const logbook = grup(root, TITIK.logbook, [0, 0.08, 0], 'logbook');
    taruh(kotak(0.3, 0.007, 0.24, 0.003), bahan('#5a2e2a', { wear: 0.3 }), logbook, [0.035, -0.0065, 0]);
    taruh(kotak(0.14, 0.004, 0.225, 0.002), kertas, logbook, [-0.038, -0.001, 0], [0, 0, 0.015]);
    taruh(kotak(0.14, 0.004, 0.225, 0.002), kertas, logbook, [0.108, -0.001, 0], [0, 0, -0.015]);
    for (const cx of [-0.038, 0.108]) for (let i = 0; i < 5; i++)
      taruh(kotak(0.105 - (i % 2) * 0.03, 0.0015, 0.008, 0.001), tinta, logbook,
        [cx - 0.008, 0.0015, -0.08 + i * 0.04], [0, (i % 3 - 1) * 0.03, 0]);
    const jamLog = taruh(tulisan('11:11', { tinggi: 0.032, garis: 0.16 }), tinta, logbook, [0.108, 0.002, 0.085]);
    jamLog.rotation.x = -Math.PI / 2;
    const halaman = grup(logbook, [0.035, 0, 0], null, 'halaman-logbook');
    taruh(kotak(0.14, 0.003, 0.225, 0.001), kertas, halaman, [0.072, 0, 0]);

    // Catatan: titik asal di TITIK.catatan (tidak berubah), kertas tipis
    // 0.003 rata daun meja: bawah tepat y=0.76, muka ±y=0.763, tulisan di
    // atasnya; tidak menonjol saat di meja maupun saat dibawa.
    const catatan = grup(root, TITIK.catatan, [0, -0.18, 0], 'catatan');
    taruh(kotak(0.2, 0.003, 0.28, 0.001), kertas, catatan, [0, -0.0085, 0], null, 'catatan-kertas');
    for (const [teks, z] of [['DO NOT', -0.09], ['OPEN THE', 0], ['DOOR', 0.09]]) {
      const m = taruh(tulisan(teks, { tinggi: 0.046, garis: 0.17 }), tinta, catatan, [0, -0.0065, z]);
      m.rotation.x = -Math.PI / 2;
    }
    const pensil = grup(root, TITIK.pensil, [0, 0.7, 0], 'pensil');
    taruh(tabung([[-0.07, -0.004, 0], [0.052, -0.004, 0]], 0.006), bahan('#c9a83a', { wear: 0.2 }), pensil);
    taruh(new THREE.ConeGeometry(0.006, 0.025, 12), bahan('#e6ddc4', { jenis: 'polos', rough: 0.8 }),
      pensil, [0.065, -0.004, 0], [0, 0, -Math.PI / 2]);
    taruh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.014, 12), bahan('#b36a6a', { jenis: 'polos', rough: 0.8 }),
      pensil, [-0.075, -0.004, 0], [0, 0, Math.PI / 2]);

    // ---- lampu meja hijau ----
    const kapMat = bahan('#1e5c3a', { jenis: 'polos', rough: 0.35, metal: 0.3, emissive: '#2e9e5b', glow: 0.25, side: THREE.DoubleSide });
    const bohlamMat = bahan('#d8ffd8', { jenis: 'polos', emissive: '#8affa8', glow: 1.4, rough: 0.3 });
    const lampuMeja = grup(root, [-1.42, 0.76, -1.35], null, 'lampu-meja');
    taruh(new THREE.CylinderGeometry(0.085, 0.105, 0.03, 24), bajaGelap, lampuMeja, [0, 0.015, 0]);
    taruh(tabung([[0, 0.03, 0], [0.03, 0.2, 0.02], [0.07, 0.26, 0.05]], 0.012), kuningan, lampuMeja);
    taruh(new THREE.CylinderGeometry(0.05, 0.12, 0.12, 24, 1, true), kapMat, lampuMeja,
      [0.09, 0.24, 0.06], [0.55, 0, 0.3]);
    taruh(bola(0.03, 0.038, 0.03), bohlamMat, lampuMeja, [0.1, 0.21, 0.08]);

    // ---- telepon meja dan telepon koridor ----
    // Gagang adalah grup bernama sendiri di root: set() mengembalikannya ke
    // letak diam/terangkat, bawa menempelkannya ke telapak bila dipanggil.
    const buatGagangTelepon = (nama) => {
      const g = grup(root, [0, 0, 0], null, nama);
      taruh(tabung([[-0.066, 0, 0], [-0.024, 0.020, 0], [0.024, 0.020, 0], [0.066, 0, 0]], 0.012),
        plastikHitam, g, null, null, nama + '-batang');
      for (const sd of [-1, 1])
        taruh(new THREE.CylinderGeometry(0.022, 0.019, 0.034, 18), plastikHitam, g,
          [sd * 0.070, -0.008, 0], [0, 0, sd * 0.25], nama + (sd < 0 ? '-kuping-kiri' : '-kuping-kanan'));
      // Kabel spiral pendek rapat ke gagang, ikut ke mana gagang pergi;
      // yang lama menggantung 0,34 m dan menembus badan saat di telinga.
      taruh(tabung([[-0.070, -0.020, 0], [-0.085, -0.045, 0.01], [-0.070, -0.065, 0.02]], 0.0035),
        plastikHitam, g, null, null, nama + '-kabel');
      return g;
    };
    const ledMejaMat = bahan('#ff4a33', { jenis: 'polos', emissive: '#ff2a18', glow: 0.4, rough: 0.4 });
    const teleponMeja = grup(root, [-0.28, 0.76, -1.00], [0, 0.1, 0], 'telepon-meja');
    taruh(kotak(0.21, 0.055, 0.16, 0.015), plastikHitam, teleponMeja, [0, 0.028, 0], [-0.1, 0, 0]);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)
      taruh(kotak(0.03, 0.011, 0.024, 0.004), bajaGelap, teleponMeja, [-0.042 + c * 0.042, 0.062 - r * 0.004, -0.04 + r * 0.032]);
    taruh(bola(0.009, 0.009, 0.006), ledMejaMat, teleponMeja, [0.082, 0.062, -0.055]);
    const gagangTeleponMeja = buatGagangTelepon('gagang-telepon-meja');

    const ledKoridorMat = bahan('#ff4a33', { jenis: 'polos', emissive: '#ff2a18', glow: 0.4, rough: 0.4 });
    const teleponKoridor = grup(root, [0.30, 1.34, 0.055], null, 'telepon-koridor');
    taruh(kotak(0.2, 0.34, 0.07, 0.015), plastikHitam, teleponKoridor, [0, 0, 0]);
    taruh(kotak(0.075, 0.07, 0.014, 0.005), bahan('#8a9296', { jenis: 'polos', rough: 0.5, metal: 0.4 }), teleponKoridor, [0.055, 0.105, 0.04]);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++)
      taruh(kotak(0.026, 0.026, 0.011, 0.004), bajaGelap, teleponKoridor, [0.035 + c * 0.04, 0.02 - r * 0.045, 0.04]);
    taruh(bola(0.008, 0.008, 0.005), ledKoridorMat, teleponKoridor, [0.082, 0.155, 0.04]);
    const gagangTeleponKoridor = buatGagangTelepon('gagang-telepon-koridor');

    // ---- pintu berkaca kawat ----
    // Kusen ramping: barat x 0.38..0.43, timur x 1.27..1.32, tebal z
    // -0.05..0.05 (muka dalam lubang pintu x=0.85 tidak berubah; tangan
    // memegang TITIK.kusen [1.30,1.28,-0.06]), ambang kuningan rata lantai.
    taruh(kotak(0.05, 2.12, 0.1, 0.008), kayuGelap, root, [0.655, 1.06, 0], null, 'kusen-barat');
    taruh(kotak(0.05, 2.12, 0.1, 0.008), kayuGelap, root, [1.645, 1.06, 0], null, 'kusen-timur');
    taruh(kotak(1.04, 0.06, 0.1, 0.008), kayuGelap, root, [1.15, 2.09, 0], null, 'kusen-atas');
    taruh(kotak(0.94, 0.005, 0.14, 0.002), kuningan, root, [1.15, 0.0025, 0], null, 'ambang-pintu');
    taruh(kotak(0.05, 0.07, 0.04, 0.006), baja, root, [0.65, 2.10, -0.06]); // braket penutup pintu
    const tandaKeamanan = tembusPandang(taruh(tulisan('SECURITY', { tinggi: 0.07, garis: 0.15 }),
      bahan('#e6ddc4', { jenis: 'polos', rough: 0.7 }), root, [1.15, 2.3, 0.032]));
    tandaKeamanan.name = 'tanda-keamanan';

    const daun = grup(root, [0.68, 0, 0], null, 'pintu'); daun.scale.set(1.12, 1, 1);   // poros engsel barat
    // Daun lokal x 0..0.84, y 0.10..2.06: celah bawah 10 cm untuk kunci.
    taruh(kotak(0.09, 1.96, 0.05, 0.01), pintuCat, daun, [0.045, 1.08, 0]);    // tiang engsel
    taruh(kotak(0.09, 1.96, 0.05, 0.01), pintuCat, daun, [0.795, 1.08, 0]);    // tiang bebas
    taruh(kotak(0.84, 0.12, 0.05, 0.01), pintuCat, daun, [0.42, 2.0, 0]);      // rel atas
    taruh(kotak(0.84, 0.1, 0.05, 0.01), pintuCat, daun, [0.42, 1.05, 0]);      // rel tengah
    taruh(kotak(0.84, 0.12, 0.05, 0.01), pintuCat, daun, [0.42, 0.16, 0]);     // rel bawah
    taruh(kotak(0.66, 0.78, 0.036, 0.01), pintuCat, daun, [0.42, 0.61, 0]);    // panel bawah
    taruh(kotak(0.52, 0.62, 0.016, 0.008), bahan('#27403f', { axis: 'y', wear: 0.4 }), daun, [0.42, 0.61, -0.02]);
    taruh(kotak(0.52, 0.62, 0.016, 0.008), bahan('#27403f', { axis: 'y', wear: 0.4 }), daun, [0.42, 0.61, 0.02]);
    taruh(kotak(0.76, 0.16, 0.012, 0.004), baja, daun, [0.42, 0.2, 0.032]);    // pelat tendang koridor
    // Kaca kawat: lembar tembus pandang + anyaman kawat baja.
    const kacaMat = new THREE.MeshStandardMaterial({
      color: '#9fc4c9', roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.22,
      side: THREE.DoubleSide, depthWrite: false, emissive: '#3a5a63', emissiveIntensity: 0.25,
    });
    const kaca = tembusPandang(taruh(kotak(0.66, 0.84, 0.008, 0.002), kacaMat, daun, [0.42, 1.52, 0]));
    kaca.name = 'kaca-kawat';
    const kawatMat = bahan('#596068', { jenis: 'polos', rough: 0.4, metal: 0.8 });
    for (let i = 0; i <= 5; i++)
      taruh(kotak(0.005, 0.84, 0.005, 0.002), kawatMat, daun, [0.12 + i * 0.12, 1.52, 0]);
    for (let i = 0; i <= 5; i++)
      taruh(kotak(0.66, 0.005, 0.005, 0.002), kawatMat, daun, [0.42, 1.14 + i * 0.152, 0]);
    const tanda = tembusPandang(taruh(tulisan('DO NOT OPEN', { tinggi: 0.052, garis: 0.15 }),
      bahan('#e6ddc4', { jenis: 'polos', rough: 0.7 }), daun, [0.42, 1.82, 0.012]));
    tanda.name = 'tanda-pintu';
    // Engsel, penutup pintu otomatis, gagang dua sisi, gerendel, thumbturn.
    for (const y of [0.35, 1.05, 1.8]) taruh(new THREE.CylinderGeometry(0.018, 0.018, 0.13, 14), baja, daun, [0, y, 0]);
    taruh(kotak(0.26, 0.07, 0.06, 0.012), baja, daun, [0.3, 1.97, -0.06]);
    taruh(tabung([[0.3, 2.02, -0.09], [-0.02, 2.11, -0.09]], 0.01), baja, daun);
    const buatGagang = (z, nama) => {
      const g = grup(daun, [0.76, 1.02, z], null, nama);
      taruh(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 20), kuningan, g, [0, 0, 0], [Math.PI / 2, 0, 0]);
      const tuas = grup(g, [0, 0, z > 0 ? 0.045 : -0.045]);
      // Tuas kecil ke barat; genggaman tangan tetap di lokal x=0.71, z=+-0.07
      // (koordinat gagang adegan tidak berubah, hanya jari-jarinya susut).
      taruh(tabung([[0, 0, 0], [-0.11, 0, 0]], 0.009), kuningan, tuas);
      taruh(bola(0.013, 0.012, 0.012), kuningan, tuas, [-0.115, 0, 0]);
      return tuas;
    };
    const tuasRuang = buatGagang(-0.025, 'gagang');
    const tuasKoridor = buatGagang(0.025, 'gagang-luar');
    // Thumbturn kecil di [1.14,0.88,-0.055], lubang kunci sisi koridor, indikator.
    const putaranKunci = grup(daun, [0.71, 0.88, -0.04], null, 'thumbturn');
    taruh(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 18), kuningan, putaranKunci, [0, 0, 0], [Math.PI / 2, 0, 0]);
    taruh(kotak(0.014, 0.058, 0.012, 0.004), kuningan, putaranKunci, [0, 0, -0.012]);
    taruh(kotak(0.036, 0.11, 0.01, 0.004), kuningan, daun, [0.71, 0.88, 0.03]);
    taruh(new THREE.CylinderGeometry(0.009, 0.009, 0.014, 14), bajaGelap, daun, [0.71, 0.9, 0.038], [Math.PI / 2, 0, 0]);
    // Gerendel pendek: terkunci penuh ujungnya x=1.30, masuk kusen-timur
    // ramping (1.27..1.32) tanpa menembus keluar.
    const gerendel = taruh(kotak(0.09, 0.03, 0.024, 0.005), baja, daun, [0.775, 0.88, 0], null, 'gerendel');
    const indikatorMat = bahan('#39d95e', { jenis: 'polos', emissive: '#39d95e', glow: 0.9, rough: 0.4 });
    taruh(bola(0.011, 0.011, 0.007), indikatorMat, daun, [0.71, 0.97, -0.03]);
    // Garis cahaya merah di celah bawah pintu, rata lantai dua sisi.
    const celahMat = bahan('#ff6a4a', { jenis: 'polos', emissive: '#ff4a33', glow: 1.2, rough: 0.5 });
    celahMat.transparent = true; celahMat.opacity = 0.7; celahMat.depthWrite = false;
    const celah = tembusPandang(taruh(kotak(0.86, 0.006, 0.05, 0.002), celahMat, root, [1.15, 0.004, -0.035]));
    celah.name = 'celah-bawah-pintu';
    const celahKoridor = tembusPandang(taruh(kotak(0.86, 0.006, 0.05, 0.002), celahMat, root, [1.15, 0.004, 0.035]));
    celahKoridor.name = 'celah-bawah-pintu-koridor';

    // ---- kunci cadangan kuningan (meluncur dua arah di lantai) ----
    // Titik asal grup di TITIK kunci (y=0.05); logamnya 3.7 cm di bawah asal,
    // jadi sungguh tergeletak di lantai/ambang saat meluncur.
    const kunci = grup(root, TITIK.kunciAwal, [0, Math.PI / 2 + 0.18, 0], 'kunci');
    const cincin = taruh(new THREE.TorusGeometry(0.024, 0.0065, 10, 24), kuningan, kunci, [-0.034, -0.037, 0], [Math.PI / 2, 0, 0]);
    cincin.name = 'kunci-cincin';
    taruh(kotak(0.064, 0.007, 0.014, 0.003), kuningan, kunci, [0.014, -0.037, 0]);
    taruh(kotak(0.012, 0.007, 0.02, 0.002), kuningan, kunci, [0.038, -0.037, 0.012]);
    taruh(kotak(0.012, 0.007, 0.016, 0.002), kuningan, kunci, [0.022, -0.037, 0.01]);

    // ---- koridor: bangku, papan jadwal, koper, lampu merah ----
    const bangku = grup(root, [-2.0, 0, 1.15], [0, Math.PI / 2, 0], 'bangku-koridor');
    for (let i = 0; i < 3; i++) taruh(kotak(1.5, 0.035, 0.11, 0.008), kayuMeja, bangku, [0, 0.45, -0.14 + i * 0.14]);
    for (let i = 0; i < 2; i++) taruh(kotak(1.5, 0.1, 0.03, 0.008), kayuMeja, bangku, [0, 0.72 + i * 0.2, -0.24], [-0.12, 0, 0]);
    for (const x of [-0.65, 0.65]) {
      taruh(kotak(0.06, 0.45, 0.42, 0.01), bajaGelap, bangku, [x, 0.225, 0]);
      taruh(tabung([[x, 0.45, -0.2], [x, 0.95, -0.27]], 0.022), bajaGelap, bangku);
    }
    const koper = grup(root, [-1.95, 0, 1.85], [0, 0.3, 0], 'koper');
    taruh(kotak(0.5, 0.37, 0.15, 0.03), bahan('#6e4a2e', { wear: 0.4, cat: 0 }), koper, [0, 0.185, 0]);
    taruh(kotak(0.52, 0.05, 0.16, 0.01), kayuGelap, koper, [0, 0.185, 0]);
    taruh(tabung([[-0.09, 0.39, 0], [-0.09, 0.46, 0], [0.09, 0.46, 0], [0.09, 0.39, 0]], 0.012), kayuGelap, koper);
    const jadwal = grup(root, [-2.28, 1.72, 1.15], [0, Math.PI / 2, 0], 'papan-jadwal');
    taruh(kotak(1.05, 0.8, 0.04, 0.01), bajaGelap, jadwal, [0, 0, 0]);
    taruh(kotak(0.94, 0.69, 0.015, 0.005), kertas, jadwal, [0, 0, 0.025]);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++)
      taruh(kotak(0.15 - (r % 3) * 0.025, 0.011, 0.006, 0.002), tinta, jadwal,
        [-0.34 + c * 0.23, 0.26 - r * 0.085, 0.038]);
    const bohlamKoridorMat = bahan('#ffd8cc', { jenis: 'polos', emissive: '#ff5a3c', glow: 1.3, rough: 0.3 });
    const lampuKoridor = grup(root, [1.15, 2.46, 1.15], null, 'lampu-koridor');
    taruh(tabung([[0, 0, 0], [0, -0.2, 0]], 0.009), bajaGelap, lampuKoridor);
    taruh(new THREE.CylinderGeometry(0.045, 0.16, 0.13, 24, 1, true),
      bahan('#3a2a26', { jenis: 'polos', rough: 0.45, metal: 0.4, side: THREE.DoubleSide }), lampuKoridor, [0, -0.26, 0]);
    taruh(bola(0.045, 0.055, 0.045), bohlamKoridorMat, lampuKoridor, [0, -0.34, 0]);

    const hijauIndikator = new THREE.Color('#39d95e'), merahIndikator = new THREE.Color('#ff3a2a');
    const aturUmpan = (mats, k, terang) => {
      for (const m of Object.values(mats)) {
        m.opacity = k * terang;
        m.emissiveIntensity = 0.1 + k * 0.8;
      }
    };

    return {
      root,
      set(t, data = {}) {
        // Pintu membuka ke dalam ruang; ketukan menggetarkan daun tertutup.
        const pintuK = jepit01(data.pintu), terkunci = jepit01(data.terkunci);
        const ketuk = jepit01(data.ketuk);
        daun.rotation.y = pintuK * 1.75 + Math.sin(t * 52) * 0.0045 * ketuk * (1 - pintuK);
        const gagangTekan = jepit01(data.gagang);
        tuasRuang.rotation.z = 0.4 * gagangTekan;
        tuasKoridor.rotation.z = 0.4 * gagangTekan;
        gerendel.position.x = 0.775 + terkunci * 0.05;
        putaranKunci.rotation.z = -terkunci * 1.35;
        indikatorMat.color.lerpColors(hijauIndikator, merahIndikator, terkunci);
        indikatorMat.emissive.lerpColors(hijauIndikator, merahIndikator, terkunci);

        // Kunci cadangan: -1/kunciTampil=false sembunyi, 0 ambang koridor,
        // 1 lantai ruang, lurus di antaranya; posisi mutlak menimpa.
        const kunciData = data.kunci ?? -1;
        if (data.kunciX !== undefined || data.kunciZ !== undefined) {
          kunci.position.set(data.kunciX ?? TITIK.kunciAwal[0], 0.05, data.kunciZ ?? TITIK.kunciAwal[2]);
          kunci.visible = data.kunciTampil !== false;
        } else {
          const k = jepit01(kunciData);
          kunci.position.set(
            campur(TITIK.kunciAwal[0], TITIK.kunciAkhir[0], k), 0.05,
            campur(TITIK.kunciAwal[2], TITIK.kunciAkhir[2], k));
          kunci.visible = kunciData >= 0 && data.kunciTampil !== false;
        }
        kunci.rotation.y = data.kunciPutar ?? Math.PI / 2 + 0.18;

        // Monitor: redup -> umpan ruang dirinya duduk -> wajah sama koridor.
        const mon = jepit01(data.monitor ?? 0.35);
        const mon2 = jepit01(data.monitor2 ?? mon);
        const ruangK = halus((mon - 0.38) / 0.17) * (1 - halus((mon - 0.6) / 0.08));
        const koridorK = halus((mon - 0.6) / 0.08);
        const terang = 0.45 + 0.55 * mon;
        layarMat.emissiveIntensity = 0.06 + mon * 0.85;
        aturUmpan(matsRuang, ruangK, terang);
        aturUmpan(matsKoridor, koridorK, terang);
        // Bahan latar umpan dibuat di dalam blok, di luar mats*: samakan lewat grup.
        umpanRuang.traverse((o) => { if (o.isMesh && o.material.transparent) o.material.opacity = ruangK * terang; });
        umpanKoridor.traverse((o) => { if (o.isMesh && o.material.transparent) o.material.opacity = koridorK * terang; });
        umpanRuang.position.x = Math.sin(t * 0.4) * 0.003 * ruangK;
        umpanKoridor.position.x = Math.sin(t * 0.6) * 0.006 * koridorK;
        umpanKoridor.position.y = Math.sin(t * 0.45 + 1.3) * 0.004 * koridorK;
        garisPindaiMat.opacity = 0.04 + mon * 0.12;
        recMat.emissiveIntensity = 0.25 + mon2 * 1.1;
        capWaktuMat.emissiveIntensity = 0.15 + mon * 0.9;

        // Lampu meja hijau dan lampu merah koridor (visual; cahaya via cahaya.lampu).
        const lampu = jepit01(data.lampu ?? 1), lampuKor = jepit01(data.lampuKoridor ?? 1);
        kapMat.emissiveIntensity = 0.04 + lampu * 0.5;
        bohlamMat.emissiveIntensity = 0.05 + lampu * 1.6;
        bohlamKoridorMat.emissiveIntensity = 0.05 + lampuKor * 1.5;
        celahMat.opacity = 0.06 + lampuKor * 0.72 * (1 - pintuK);

        // Jam: 11:11 + jamMenit; jarum detik berdetak tiap detik dari t.
        const menitTotal = 11 * 60 + 11 + (data.jamMenit ?? 0);
        jarumMenit.rotation.z = -((menitTotal % 60) / 60) * Math.PI * 2;
        jarumJam.rotation.z = -(((menitTotal / 60) % 12) / 12) * Math.PI * 2;
        jarumDetik.rotation.z = -((Math.floor(t) % 60) / 60) * Math.PI * 2;

        // Telepon: 0 diam, 0..1 berdering (bergetar), 2 tersambung
        // (gagang terangkat); *Angkat mengangkat gagang tanpa dering.
        const teleponAtur = (nilai, angkatData, gagang, basis, diam, terangkat, ledMat) => {
          const v = nilai ?? 0;
          const dering = v >= 1.5 ? 0 : jepit01(v);
          const angkat = Math.max(jepit01(angkatData), v >= 1.5 ? 1 : 0);
          const angkatE = halus((angkat - 0.55) / 0.45);
          const getar = dering * (1 - angkat);
          gagang.position.set(
            campur(diam.pos[0], terangkat.pos[0], angkatE) + Math.sin(t * 47) * 0.0035 * getar,
            campur(diam.pos[1], terangkat.pos[1], angkatE) + Math.sin(Math.PI * angkatE) * 0.04,
            campur(diam.pos[2], terangkat.pos[2], angkatE));
          gagang.rotation.set(
            campur(diam.rot[0], terangkat.rot[0], angkatE),
            campur(diam.rot[1], terangkat.rot[1], angkatE),
            campur(diam.rot[2], terangkat.rot[2], angkatE) + Math.sin(t * 47) * 0.03 * getar);
          if (basis) basis.position.x = basis.userData.x0 + Math.sin(t * 47) * 0.002 * getar;
          ledMat.emissiveIntensity = dering > 0.02
            ? 0.3 + dering * (Math.sin(t * 10) > 0 ? 1.4 : 0.1)
            : 0.15 + angkat * 0.9;
          ledMat.color.lerpColors(merahIndikator, hijauIndikator, angkat);
          ledMat.emissive.lerpColors(merahIndikator, hijauIndikator, angkat);
        };
        teleponMeja.userData.x0 = -0.28;
        teleponKoridor.userData.x0 = 0.30;
        teleponAtur(data.telepon, data.teleponAngkat, gagangTeleponMeja, teleponMeja,
          { pos: [-0.28, 0.815, -1.00], rot: [0, 0.1, 0] },
          { pos: [-0.40, 1.16, -0.95], rot: [-0.7, 0.2, 1.05] }, ledMejaMat);
        teleponAtur(data.teleponKoridor, data.teleponKoridorAngkat, gagangTeleponKoridor, teleponKoridor,
          { pos: [0.30, 1.34, 0.1], rot: [0, 0, Math.PI / 2] },
          { pos: [0.32, 1.44, 0.24], rot: [0.2, 0, Math.PI / 2 - 0.25] }, ledKoridorMat);

        // Catatan: letak diam mengikuti fase cerita (sesudah pintu terkunci
        // ia sudah diletakkan di catatanTulis; halaman logbook menggesernya
        // ke geser akhir). Perpindahan terjadi saat bawa menimpanya.
        const halamanK = jepit01(data.halaman);
        const catDi = data.catatanDi !== undefined
          ? Math.min(2, Math.max(0, data.catatanDi))
          : Math.max(halus((terkunci - 0.5) * 2), halamanK) + halamanK;
        const catTitik = [TITIK.catatan, TITIK.catatanTulis, TITIK.catatanGeser];
        const catYaw = [-0.18, 0.06, 0.02];
        const ci = Math.min(1, Math.floor(catDi)), cf = halus(catDi - ci);
        const catAngkat = halus(data.catatan);
        catatan.position.set(
          campur(catTitik[ci][0], catTitik[ci + 1][0], cf),
          campur(catTitik[ci][1], catTitik[ci + 1][1], cf) + catAngkat * 0.02
            + Math.sin(Math.PI * cf) * 0.02,
          campur(catTitik[ci][2], catTitik[ci + 1][2], cf));
        catatan.rotation.set(-catAngkat * 0.35, campur(catYaw[ci], catYaw[ci + 1], cf), catAngkat * 0.05);
        halaman.rotation.z = -halamanK * Math.PI * 0.94;

        // Pensil: diam di TITIK-nya, atau menulis dua baris di atas catatan.
        const pen = jepit01(data.pensil);
        if (pen > 0) {
          const baris = Math.min(1, Math.floor(pen * 2)), dalam = pen * 2 - baris;
          const aktif = halus(pen / 0.12);
          pensil.position.set(
            campur(TITIK.pensil[0], -0.37 + 0.12 * dalam, aktif),
            campur(TITIK.pensil[1], 0.8, aktif),
            campur(TITIK.pensil[2], -1.01 + baris * 0.07 + Math.sin(t * 22) * 0.003, aktif));
          pensil.rotation.set(0, campur(0.7, 0.35, aktif), campur(0, -0.45, aktif));
        } else {
          pensil.position.set(...TITIK.pensil);
          pensil.rotation.set(0, 0.7, 0);
        }
      },
      langit: { atas: '#10161d', bawah: '#1d2b33', tampak: false },
      cahaya: {
        kunci: { pos: [1.2, 2.2, -0.4], sasar: [-0.6, 0.95, -1.0], warna: '#d8f0c8', kuat: 6.4, sudut: 1.05, lembut: 0.5 },
        kubahAtas: '#35506b', kubahBawah: '#2a211a', kubah: 0.5,
        tepi: { warna: '#ff5a3c', kuat: 1.7, arah: [1.15, 2.0, 1.8] },
        pantulLantai: { warna: '#4a4238', kuat: 0.35 },
      },
      lampu: {
        lampuMeja: { jenis: 'bola', di: [-1.32, 1.0, -1.28], sasar: [-0.85, 0.76, -1.05],
          warna: '#a8ffb8', kuat: 3.9, jangkau: 4.2, berpendar: bohlamMat, bayangan: true, lembut: 0.12 },
        lampuKoridor: { jenis: 'bola', di: [1.15, 2.12, 1.15], sasar: [1.15, 0, 0.3],
          warna: '#ff5a3c', kuat: 4.8, jangkau: 5.5, berpendar: bohlamKoridorMat, lembut: 0.18 },
        layarMonitor: { jenis: 'bola', di: [-1.28, 1.12, -1.26], sasar: [-0.85, 1.05, -0.70],
          warna: '#6fb7ff', kuat: 1.9, jangkau: 2.6, berpendar: layarMat, lembut: 0.2 },
      },
      kabut: { jauh: 0.012, rendah: 0.1, tinggiRendah: 0.4, warna: '#16202a', warnaJauh: '#10161d' },
      warna: { exposure: 1.06, bloom: 0.35, sat: 0.96, vignette: 0.45, shadow: [0.92, 1.0, 1.08], light: [1.05, 1.0, 0.92] },
    };
  },
};
