// Written in Fog — satu tempat: kafe stasiun pada malam hari.
// Denah (meter): kaca besar di bidang z=0 (x -1.15..1.15, y 0.55..2.25),
// June di dalam kafe (z negatif), Theo di peron (z positif), pintu di x=1.55
// berengsel di kanan dan membuka ke dalam, meja dua cangkir di kiri dalam,
// rel berpusat di z=3.1 dan kereta berjalan sepanjang x di z=3.25.
// Semua gerak adalah fungsi murni dari t dan data; tidak ada jam dinding,
// tidak ada acak tak berbenih.
export const TITIK = {
  kaca: [-0.2, 1.45, 0], stay: [-0.2, 1.52, 0],
  jariJune: [-0.19, 1.239, -0.001], jariTheo: [-0.114, 1.24, 0.001],
  pintu: [1.55, 1.05, 0], gagang: [1.32, 1.05, 0.06],
  meja: [-0.95, 0.82, -1.25], cangkirJune: [-1.12, 0.86, -1.25],
  cangkirTheo: [-0.78, 0.86, -1.25], tiket: [0.2, 0.87, 0.43],
};

const jepit01 = (v) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));

export default {
  'kafe-stasiun': (A) => {
    const { THREE, mesh, bahan, kotak, tabung, tulisan, bola } = A;
    const root = new THREE.Group(); root.name = 'kafe-stasiun';

    // ---------- bahan ----------
    const kayuGelap = bahan('#6b4429', { axis: 'x', cat: 0, wear: 0.3, serat: 0.7 });
    const kayuTerang = bahan('#9a6a3e', { axis: 'x', cat: 0, wear: 0.22, serat: 0.65 });
    const kayuPintu = bahan('#7c4a2d', { axis: 'y', cat: 0, wear: 0.28, serat: 0.6 });
    const dinding = bahan('#37554e', {
      cat: 1, wear: 0.16,
      rinci: { noda: { besar: 1.4, kuat: 0.35 }, sudut: { kotak: [[-2.3, 0, -3], [2.3, 2.75, 0]], lebar: 0.45, kuat: 0.5 } },
    });
    const dindingLuar = bahan('#1a2a3c', { cat: 1, wear: 0.2, rinci: { noda: { besar: 1.6, kuat: 0.3 } } });
    const krem = bahan('#e6d3ae', { cat: 1, wear: 0.12 });
    const bata = bahan('#b3543e', { cat: 1, wear: 0.2 });
    const hijauTua = bahan('#27473f', { cat: 1, wear: 0.18 });
    const logam = bahan('#2b3138', { jenis: 'polos', metal: 0.65, rough: 0.45 });
    const kuningan = bahan('#c9974f', { jenis: 'polos', metal: 0.8, rough: 0.35 });
    const lantaiKayu = bahan('#8a5f38', {
      axis: 'z', cat: 0, wear: 0.3, serat: 0.55,
      rinci: { petak: { ukuran: [0.22, 1.5], arah: 'z', celah: 0.006, beda: 0.22 }, sudut: { kotak: [[-2.3, 0, -3], [2.3, 2.75, 0]], lebar: 0.4, kuat: 0.45 } },
    });
    const batuPeron = bahan('#262e37', {
      jenis: 'lempung', rough: 0.9,
      rinci: { petak: { ukuran: [0.62, 0.62], arah: 'x', celah: 0.012, beda: 0.18, geser: 0.5 } },
    });
    const balas = bahan('#1a2026', { jenis: 'lempung', rough: 1 });
    const relBaja = bahan('#7d8894', { jenis: 'polos', metal: 0.85, rough: 0.32 });
    const badanKereta = bahan('#0e1824', { cat: 1, wear: 0.14 });
    const atapKereta = bahan('#0d141d', { cat: 1, wear: 0.2 });
    const garisKereta = bahan('#d9542e', { cat: 1, wear: 0.12, emissive: '#b83e18', glow: 0.9 });
    const keramikKrem = bahan('#efe3cb', { jenis: 'polos', rough: 0.32 });
    const kainTirai = bahan('#a8503c', { jenis: 'kain', tenun: 'polos', benang: 0.004 });

    const tembus = (o, urut) => { o.userData.tembus = true; o.castShadow = false; o.receiveShadow = false; o.renderOrder = urut; return o; };
    const kacaMat = new THREE.MeshStandardMaterial({
      color: '#bcd6e4', roughness: 0.08, metalness: 0, transparent: true, opacity: 0.08,
      depthWrite: false, side: THREE.DoubleSide,
    });

    // ---------- pembantu bentuk ----------
    const kotakDi = (induk, w, h, d, mat, x, y, z, nama, tumpul = 0.012) => {
      const o = mesh(kotak(w, h, d, tumpul), mat, induk, [x, y, z]); if (nama) o.name = nama; return o;
    };
    const silinder = (induk, rAtas, rBawah, h, mat, x, y, z, nama, seg = 24) => {
      const o = mesh(new THREE.CylinderGeometry(rAtas, rBawah, h, seg), mat, induk, [x, y, z]); if (nama) o.name = nama; return o;
    };

    // ================= KAFE (z negatif) =================
    const kafe = new THREE.Group(); kafe.name = 'kafe'; root.add(kafe);

    // Lantai kayu, permukaan atas tepat y=0.
    kotakDi(kafe, 4.6, 0.1, 3.0, lantaiKayu, 0, -0.05, -1.5, 'lantai-kafe', 0.005);
    // Karpet kecil di bawah meja dua cangkir.
    kotakDi(kafe, 1.5, 0.004, 0.8, bahan('#7a3b34', { jenis: 'kain', tenun: 'kepar', benang: 0.005 }), -0.95, 0.002, -1.25, 'karpet-meja', 0.002);

    // Dinding belakang dan samping: ruang utuh, bukan fasad.
    kotakDi(kafe, 4.72, 2.75, 0.12, dinding, 0, 1.375, -3.06, 'dinding-belakang', 0.005);
    kotakDi(kafe, 0.12, 2.75, 3.12, dinding, -2.36, 1.375, -1.5, 'dinding-kiri', 0.005);
    kotakDi(kafe, 0.12, 2.75, 3.12, dinding, 2.36, 1.375, -1.5, 'dinding-kanan', 0.005);
    // Panel kayu bawah (wainscot) di dinding belakang dan kiri.
    kotakDi(kafe, 4.6, 0.92, 0.04, kayuGelap, 0, 0.46, -2.98, 'panel-belakang', 0.004);
    kotakDi(kafe, 0.04, 0.92, 3.0, kayuGelap, -2.28, 0.46, -1.5, 'panel-kiri', 0.004);
    kotakDi(kafe, 4.6, 0.05, 0.06, kayuTerang, 0, 0.945, -2.97, 'lis-panel-belakang', 0.004);

    // Dinding depan (bidang z=0) mengelilingi kaca besar dan pintu.
    // Kiri kaca, kanan pintu, bawah kaca, atas kaca, atas pintu.
    kotakDi(kafe, 1.15, 2.75, 0.12, dindingLuar, -1.725, 1.375, 0, 'dinding-depan-kiri', 0.005);
    kotakDi(kafe, 0.35, 2.75, 0.12, dindingLuar, 2.125, 1.375, 0, 'dinding-depan-kanan', 0.005);
    kotakDi(kafe, 2.3, 0.55, 0.12, dindingLuar, 0, 0.275, 0, 'dinding-bawah-kaca', 0.005);
    kotakDi(kafe, 2.3, 0.5, 0.12, dindingLuar, 0, 2.5, 0, 'dinding-atas-kaca', 0.005);
    kotakDi(kafe, 0.8, 0.65, 0.12, dindingLuar, 1.55, 2.425, 0, 'dinding-atas-pintu', 0.005);
    // Lis kayu di kaki dinding depan sisi peron.
    kotakDi(kafe, 3.45, 0.14, 0.05, kayuGelap, -0.575, 0.07, 0.075, 'lis-kaki-depan', 0.004);
    kotakDi(kafe, 0.35, 0.14, 0.05, kayuGelap, 2.125, 0.07, 0.075, 'lis-kaki-depan-kanan', 0.004);

    // Balok langit-langit dan atap kafe (tanpa langit-langit penuh, cahaya kubah tetap masuk).
    for (const z of [-2.6, -1.7, -0.8]) kotakDi(kafe, 4.6, 0.14, 0.16, kayuGelap, 0, 2.72, z, 'balok-langit', 0.01);
    kotakDi(kafe, 5.0, 0.1, 3.5, bahan('#1d2c3a', { cat: 1, wear: 0 }), 0, 2.9, -1.55, 'atap-kafe', 0.01);

    // ---------- kaca besar + rangkanya ----------
    const kaca = mesh(kotak(2.3, 1.7, 0.012, 0.002), kacaMat, kafe, [0, 1.4, 0]);
    kaca.name = 'kaca-besar'; tembus(kaca, 5);
    // Rangka: tiang sisi dan ambang bawah/atas; kaca satu bidang tanpa
    // palang tegak (supaya wajah dan tulisan di x=-0.15 tidak terpotong).
    for (const x of [-1.15, 1.15]) kotakDi(kafe, 0.09, 1.82, 0.1, kayuGelap, x, 1.4, 0, 'tiang-kaca', 0.008);
    kotakDi(kafe, 2.39, 0.09, 0.1, kayuGelap, 0, 0.55, 0, 'ambang-bawah-kaca', 0.008);
    kotakDi(kafe, 2.39, 0.09, 0.1, kayuGelap, 0, 2.25, 0, 'ambang-atas-kaca', 0.008);
    // Ambang jendela sisi dalam, tempat June meletakkan kain lap.
    kotakDi(kafe, 0.18, 0.045, 0.06, kayuTerang, -1.11, 0.575, -0.06, 'ambang-jendela-dalam', 0.008);
    kotakDi(kafe, 2.0,  0.045, 0.06, kayuTerang,  0.2,  0.575, -0.06, 'ambang-jendela-dalam', 0.008);
    kotakDi(kafe, 0.34, 0.025, 0.16, bahan('#7d8a94', { jenis: 'kain', tenun: 'polos', benang: 0.0035 }), 0.78, 0.61, -0.06, 'kain-lap', 0.008);

    // Pelmet tirai di atas kaca sisi dalam + deretan bohlam kecil hangat.
    kotakDi(kafe, 2.5, 0.17, 0.05, kainTirai, 0, 2.36, -0.1, 'pelmet-tirai', 0.01);
    kotakDi(kafe, 2.5, 0.03, 0.055, krem, 0, 2.265, -0.1, 'lis-pelmet', 0.006);
    const bohlamKecilMat = new THREE.MeshStandardMaterial({ color: '#ffe6bd', roughness: 0.3, emissive: '#ffb45e', emissiveIntensity: 2.2 });
    for (let i = 0; i < 9; i++) {
      const x = -1.05 + i * 0.2625, y = 2.19 - 0.035 * Math.sin((i / 8) * Math.PI);
      const b = mesh(bola(0.021, 0.027, 0.021), bohlamKecilMat, kafe, [x, y, -0.09]);
      b.name = 'bohlam-rentang'; b.castShadow = false;
    }

    // ---------- lapisan embun di kaca ----------
    // Satu bidang shader: embun menebal di tepi, menipis di tengah saat
    // diusap (usap), berbintik tetes halus. Warna hangat di kiri (lampu
    // kafe) beralih sejuk ke kanan (peron biru).
    const embunUniform = { uEmbun: { value: 0.8 }, uUsap: { value: 0 } };
    const embunMat = new THREE.ShaderMaterial({
      uniforms: embunUniform, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        varying vec2 vU; uniform float uEmbun; uniform float uUsap;
        float acak(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec2 p = vU;
          float tepi = smoothstep(0.55, 0.98, max(abs(p.x - 0.5) * 2.0, abs(p.y - 0.5) * 2.0));
          float bintik = acak(floor(p * vec2(150.0, 110.0)));
          float kilau = smoothstep(0.93, 1.0, bintik) * 0.12;
          float alur = smoothstep(0.46, 0.5, abs(fract(p.x * 34.0 + acak(vec2(floor(p.x * 34.0), 3.0)) * 0.7) - 0.5))
                     * smoothstep(0.15, 0.75, p.y) * 0.10;
          vec2 c = (p - vec2(0.433, 0.53)) * vec2(1.12, 1.45);
          float bersih = uUsap * smoothstep(0.62, 0.16, length(c));
          float a = uEmbun * (0.10 + 0.36 * tepi + 0.05 * bintik + kilau - alur) * (1.0 - 0.9 * bersih);
          vec3 warna = mix(vec3(0.96, 0.88, 0.76), vec3(0.78, 0.88, 0.96), p.x);
          gl_FragColor = vec4(warna, clamp(a, 0.0, 0.86));
        }`,
    });
    const embun = mesh(new THREE.PlaneGeometry(2.24, 1.64), embunMat, kafe, [0, 1.4, 0.014]);
    embun.name = 'embun-kaca'; tembus(embun, 6);

    // ---------- tulisan di embun: STAY dan FINALLY ----------
    // Huruf per huruf supaya muncul berurutan seperti ditulis jari.
    // Menghadap +Z: terbaca dari peron. Gelap jernih di atas embun pucat;
    // sedikit pendaran teal supaya tetap terbaca saat kaca sudah bersih.
    // STAY di y 1.52, FINALLY di y 1.72 — di atas garis mata, tidak
    // menutupi wajah secara permanen (opacity-nya dikendalikan data).
    const buatKata = (kata, cx, cy, tinggi, balik = false) => {
      const u = tinggi / 6, maju = (4 + 1.9) * u, lebarTotal = kata.length * maju - 1.9 * u;
      return [...kata].map((huruf, i) => {
        const mat = new THREE.MeshStandardMaterial({
          color: '#102a38', roughness: 0.18, metalness: 0, transparent: true, opacity: 0,
          emissive: '#1d3d4d', emissiveIntensity: 0.55, depthWrite: false,
        });
        const o = mesh(tulisan(huruf, { tinggi, garis: 0.17, tebal: 0.004 }), mat, kafe,
          [balik ? cx + lebarTotal / 2 - 2 * u - i * maju : cx - lebarTotal / 2 + 2 * u + i * maju, cy, balik ? -0.024 : 0.024]);
        if (balik) o.rotation.y = Math.PI;
        o.name = `tulisan-${kata.toLowerCase()}-${i}`; tembus(o, 7);
        return { mat, urutan: i };
      });
    };
    const hurufStay = buatKata('STAY', TITIK.stay[0], TITIK.stay[1], 0.17);
    const hurufFinally = buatKata('FINALLY', -0.22, 1.64, 0.135, true);
    const tampilKata = (huruf, nilai) => {
      const v = jepit01(nilai);
      for (const h of huruf) h.mat.opacity = jepit01(v * huruf.length - h.urutan) * 0.94;
    };

    // ---------- pintu kaca/kayu, engsel kanan, membuka ke dalam ----------
    // Bukaan x 1.15..1.95; poros engsel di x=1.95 (kanan), daun pintu
    // memanjang ke -x. Putaran Y negatif membawa tepi bebas ke z negatif
    // (ke dalam kafe) tanpa menembus dinding depan maupun dinding kanan.
    kotakDi(kafe, 0.07, 2.14, 0.12, kayuGelap, 1.185, 1.07, 0, 'kusen-pintu-kiri', 0.006);
    kotakDi(kafe, 0.07, 2.14, 0.12, kayuGelap, 1.915, 1.07, 0, 'kusen-pintu-kanan', 0.006);
    kotakDi(kafe, 0.8, 0.07, 0.12, kayuGelap, 1.55, 2.135, 0, 'kusen-pintu-atas', 0.006);
    const porosPintu = new THREE.Group(); porosPintu.name = 'poros-pintu';
    porosPintu.position.set(1.95, 0, 0); kafe.add(porosPintu);
    const daun = new THREE.Group(); daun.name = 'daun-pintu'; porosPintu.add(daun);
    // Rangka daun: lebar 0.76 (x lokal -0.78..-0.02), tinggi 2.08.
    kotakDi(daun, 0.07, 2.08, 0.05, kayuPintu, -0.745, 1.04, 0, 'daun-pintu-kiri', 0.008);
    kotakDi(daun, 0.07, 2.08, 0.05, kayuPintu, -0.055, 1.04, 0, 'daun-pintu-kanan', 0.008);
    kotakDi(daun, 0.76, 0.09, 0.05, kayuPintu, -0.4, 2.035, 0, 'daun-pintu-atas', 0.008);
    kotakDi(daun, 0.76, 0.11, 0.05, kayuPintu, -0.4, 1.02, 0, 'daun-pintu-tengah', 0.008);
    kotakDi(daun, 0.76, 0.14, 0.05, kayuPintu, -0.4, 0.07, 0, 'daun-pintu-bawah', 0.008);
    // Panel kayu bawah dan kaca atas yang ikut berembun.
    kotakDi(daun, 0.62, 0.82, 0.032, kayuPintu, -0.4, 0.56, 0, 'panel-pintu', 0.01);
    kotakDi(daun, 0.5, 0.68, 0.04, kayuGelap, -0.4, 0.56, 0, 'panel-pintu-dalam', 0.01);
    const kacaPintuMat = kacaMat.clone(); kacaPintuMat.opacity = 0.2;
    const kacaPintu = mesh(kotak(0.62, 0.9, 0.01, 0.002), kacaPintuMat, daun, [-0.4, 1.53, 0]);
    kacaPintu.name = 'kaca-pintu'; tembus(kacaPintu, 5);
    kotakDi(daun, 0.04, 0.9, 0.04, kayuPintu, -0.4, 1.53, 0, 'palang-kaca-pintu', 0.005);
    // Gagang kuningan dua sisi; sisi peron tepat di TITIK.gagang saat tertutup
    // (1.95 - 0.63 = 1.32, y 1.05, z 0.06).
    for (const sisi of [1, -1]) {
      silinder(daun, 0.026, 0.026, 0.018, kuningan, -0.63, 1.05, sisi * 0.036, 'roset-gagang').rotation.x = Math.PI / 2;
      const tuas = mesh(tabung([[-0.63, 1.05, sisi * 0.06], [-0.72, 1.05, sisi * 0.065], [-0.79, 1.035, sisi * 0.06]], 0.011), kuningan, daun);
      tuas.name = 'gagang-pintu';
    }
    // Engsel terlihat di sisi kanan.
    for (const y of [0.45, 1.65]) kotakDi(daun, 0.05, 0.14, 0.02, logam, -0.015, y, 0.035, 'engsel-pintu', 0.004);

    // Papan kecil di atas pintu sisi peron: satu kata dari naskah.
    kotakDi(kafe, 0.62, 0.2, 0.035, hijauTua, 1.55, 2.42, 0.09, 'papan-kafe', 0.008);
    const papanTeks = mesh(tulisan('CAFE', { tinggi: 0.11, garis: 0.15, tebal: 0.006 }), krem, kafe, [1.55, 2.42, 0.11]);
    papanTeks.name = 'tulisan-papan-kafe';
    // Lentera dinding hangat di samping pintu.
    kotakDi(kafe, 0.05, 0.05, 0.22, logam, 2.12, 2.18, 0.12, 'lengan-lentera', 0.006);
    const lenteraMat = new THREE.MeshStandardMaterial({ color: '#ffe2b0', roughness: 0.35, emissive: '#ffab52', emissiveIntensity: 2.4 });
    const lentera = mesh(bola(0.055, 0.07, 0.055), lenteraMat, kafe, [2.12, 2.05, 0.22]);
    lentera.name = 'lentera-pintu'; lentera.castShadow = false;
    silinder(kafe, 0.02, 0.085, 0.06, logam, 2.12, 2.15, 0.22, 'tudung-lentera');

    // ---------- meja dua cangkir ----------
    const meja = new THREE.Group(); meja.name = 'meja-dua-cangkir';
    meja.position.set(-0.95, 0, -1.25); kafe.add(meja);
    silinder(meja, 0.38, 0.38, 0.045, kayuTerang, 0, 0.7575, 0, 'daun-meja', 36); // permukaan atas y=0.78
    silinder(meja, 0.045, 0.06, 0.72, kayuGelap, 0, 0.38, 0, 'kaki-meja');
    silinder(meja, 0.26, 0.3, 0.045, kayuGelap, 0, 0.0225, 0, 'alas-meja', 28);
    // Taplak kecil di tengah, tidak menyentuh cangkir.
    silinder(meja, 0.11, 0.13, 0.012, bahan('#e8dcc4', { jenis: 'kain', tenun: 'polos', benang: 0.0035 }), 0, 0.786, 0, 'taplak-meja', 28);
    // Vas mungil satu tangkai di tengah meja.
    silinder(meja, 0.026, 0.038, 0.11, bahan('#7fa3b8', { jenis: 'polos', rough: 0.3 }), -0.29, 0.845, -0.14, 'vas-meja'); // vas di barat meja, lepas dari garis lengan bawah kanan June s19; tangkai miring ke timur menjauhi siku June s17-s18
    mesh(tabung([[-0.29, 0.88, -0.14], [-0.21, 1.0, -0.115]], 0.005), bahan('#4a6b4a', { jenis: 'polos', rough: 0.8 }), meja).name = 'tangkai-bunga';
    const bunga = mesh(bola(0.035, 0.03, 0.035), bata, meja, [-0.20, 1.03, -0.11]); bunga.name = 'bunga-meja';

    const uap = [];
    const buatCangkir = (x, warna, nama, fase) => {
      const g = new THREE.Group(); g.name = nama; g.position.set(x, 0.78, -1.25); kafe.add(g);
      silinder(g, 0.068, 0.05, 0.014, keramikKrem, 0, 0.007, 0, 'tatakan-cangkir', 28);
      const badanMat = bahan(warna, { jenis: 'polos', rough: 0.28 });
      silinder(g, 0.043, 0.032, 0.085, badanMat, 0, 0.056, 0, 'badan-cangkir', 28);
      silinder(g, 0.037, 0.037, 0.006, bahan('#3a2417', { jenis: 'polos', rough: 0.25 }), 0, 0.096, 0, 'isi-cangkir', 24);
      const pegangan = mesh(new THREE.TorusGeometry(0.027, 0.007, 10, 22, Math.PI), badanMat, g, [0.044, 0.056, 0]);
      pegangan.name = 'pegangan-cangkir'; pegangan.rotation.z = -Math.PI / 2;
      // Uap: tiga kepulan deterministik per cangkir, naik dan memudar.
      for (let i = 0; i < 3; i++) {
        const mat = new THREE.MeshStandardMaterial({
          color: '#f4ead8', roughness: 1, transparent: true, opacity: 0, depthWrite: false,
          emissive: '#8a6a4a', emissiveIntensity: 0.25,
        });
        const o = mesh(bola(0.02, 0.032, 0.02), mat, g, [0, 0.13, 0]);
        o.name = 'uap-cangkir'; tembus(o, 9);
        uap.push({ o, mat, fase: fase + i / 3, miring: i * 2.1 + fase * 6.28 });
      }
      return g;
    };
    buatCangkir(TITIK.cangkirJune[0], '#d96b4f', 'cangkir-june', 0);
    buatCangkir(TITIK.cangkirTheo[0], '#7fa3b8', 'cangkir-theo', 0.5);

    // Dua kursi kayu menghadap meja, sandaran rendah tidak menutup cangkir.
    // Dudukan ramping 0,22x0,155 digeser lokal (+0,03,-0,0225) dan kaki
    // depan masuk ke lz=0,02: koridor pendekatan June lepas dari sudut
    // dudukan/kaki kursi, pinggul duduk June/Theo tetap di atas dudukan.
    const buatKursi = (x, z, hadap) => {
      const g = new THREE.Group(); g.name = 'kursi-meja'; g.position.set(x, 0, z); g.rotation.y = hadap; kafe.add(g);
      kotakDi(g, 0.22, 0.04, 0.155, kayuTerang, 0.03, 0.36, -0.0225, 'dudukan-kursi', 0.01);
      for (const [lx, lz] of [[-0.10, -0.11], [0.10, -0.11], [-0.10, 0.02], [0.10, 0.02]])
        silinder(g, 0.02, 0.024, 0.36, kayuGelap, lx, 0.18, lz, 'kaki-kursi', 12);
      for (const lx of [-0.15, 0.15]) silinder(g, 0.018, 0.02, 0.44, kayuGelap, lx, 0.66, -0.25, 'tiang-sandaran', 12);
      kotakDi(g, 0.36, 0.09, 0.03, kayuTerang, 0, 0.84, -0.25, 'sandaran-kursi', 0.01);
      kotakDi(g, 0.36, 0.07, 0.03, kayuTerang, 0, 0.66, -0.25, 'sandaran-kursi-bawah', 0.01);
    };
    buatKursi(-1.201, -1.936, 0.30);        // kursi June barat 3 cm, utara 2,8 cm, hadap 0,30: sudut depan-kiri dudukan lepas dari paha kiri June saat pendekatan, pinggul akhir tetap di atas dudukan
    buatKursi(-1.00, -0.34, Math.PI - 0.5); // kursi Theo barat-utara 7,8 cm: hip Theo di tengah dudukan, tapak lepas dari koridor June s17

    // ---------- counter, rak cangkir, jam sebelas ----------
    const counter = new THREE.Group(); counter.name = 'counter'; kafe.add(counter);
    kotakDi(counter, 2.2, 0.88, 0.55, hijauTua, 0.85, 0.44, -2.6, 'badan-counter', 0.01);
    kotakDi(counter, 2.34, 0.05, 0.66, kayuTerang, 0.85, 0.905, -2.6, 'atas-counter', 0.01);
    for (let i = 0; i < 4; i++) kotakDi(counter, 0.42, 0.62, 0.03, kayuGelap, 0.02 + i * 0.55, 0.44, -2.31, 'panel-counter', 0.008);
    // Ketel, tudung kue, dan tumpukan cangkir di atas counter.
    const ketel = mesh(bola(0.11, 0.1, 0.11), logam, counter, [1.62, 1.02, -2.62]); ketel.name = 'ketel';
    mesh(tabung([[1.7, 1.05, -2.62], [1.82, 1.14, -2.62]], [0.028, 0.014]), logam, counter).name = 'corong-ketel';
    mesh(new THREE.TorusGeometry(0.075, 0.011, 10, 22, Math.PI), logam, counter, [1.62, 1.1, -2.62]).name = 'pegangan-ketel';
    silinder(counter, 0.19, 0.21, 0.03, keramikKrem, 0.95, 0.945, -2.58, 'piring-kue', 28);
    const tudungMat = kacaMat.clone(); tudungMat.opacity = 0.16;
    const tudung = mesh(bola(0.17, 0.13, 0.17), tudungMat, counter, [0.95, 0.99, -2.58]);
    tudung.name = 'tudung-kue'; tembus(tudung, 5);
    silinder(counter, 0.13, 0.15, 0.09, bahan('#c98a5a', { jenis: 'lempung', rough: 0.8 }), 0.95, 0.995, -2.58, 'kue-counter', 24);
    for (let i = 0; i < 3; i++) silinder(counter, 0.042, 0.033, 0.07, keramikKrem, 0.25, 0.965 + i * 0.062, -2.66, 'tumpukan-cangkir', 20);
    // Dua bangku counter.
    for (const x of [0.35, 1.15]) {
      silinder(counter, 0.19, 0.19, 0.045, kayuTerang, x, 0.64, -1.98, 'bangku-counter', 24);
      silinder(counter, 0.03, 0.04, 0.62, logam, x, 0.31, -1.98, 'kaki-bangku-counter', 14);
      silinder(counter, 0.17, 0.19, 0.03, logam, x, 0.015, -1.98, 'alas-bangku-counter', 20);
    }
    // Rak cangkir dan stoples di dinding belakang kiri.
    for (const y of [1.68, 2.04]) {
      kotakDi(kafe, 1.9, 0.04, 0.26, kayuGelap, -1.15, y, -2.85, 'rak-cangkir', 0.008);
      for (const x of [-1.95, -0.35]) kotakDi(kafe, 0.04, 0.18, 0.2, logam, x, y - 0.11, -2.87, 'siku-rak', 0.005);
    }
    const warnaRak = ['#d96b4f', '#7fa3b8', '#e6d3ae', '#8fae94', '#d96b4f', '#e6d3ae'];
    warnaRak.forEach((w, i) => {
      const x = -1.88 + i * 0.3;
      silinder(kafe, 0.045, 0.035, 0.09, bahan(w, { jenis: 'polos', rough: 0.3 }), x, 1.745, -2.85, 'cangkir-rak', 18);
      silinder(kafe, 0.055, 0.055, 0.16, bahan(i % 2 ? '#c9a876' : '#9a7a52', { jenis: 'polos', rough: 0.5 }), x + 0.08, 2.14, -2.85, 'stoples-rak', 18);
      silinder(kafe, 0.058, 0.058, 0.025, kayuGelap, x + 0.08, 2.232, -2.85, 'tutup-stoples', 18);
    });
    // Jam dinding menunjukkan pukul sebelas: "I made yours at eleven."
    const jam = new THREE.Group(); jam.name = 'jam-sebelas'; jam.position.set(1.62, 2.12, -2.96); kafe.add(jam);
    silinder(jam, 0.24, 0.24, 0.045, kayuGelap, 0, 0, 0, 'bingkai-jam', 36).rotation.x = Math.PI / 2;
    silinder(jam, 0.205, 0.205, 0.05, krem, 0, 0, 0.004, 'muka-jam', 36).rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      kotakDi(jam, 0.014, i % 3 ? 0.032 : 0.05, 0.012, logam, Math.sin(a) * 0.165, Math.cos(a) * 0.165, 0.033, 'tanda-jam', 0.002)
        .rotation.z = -a;
    }
    const jarumJam = kotakDi(jam, 0.02, 0.115, 0.012, logam, 0, 0, 0.04, 'jarum-pendek', 0.003);
    jarumJam.geometry.translate(0, 0.045, 0); jarumJam.rotation.z = Math.PI / 6; // menunjuk 11
    const jarumMenit = kotakDi(jam, 0.014, 0.165, 0.012, logam, 0, 0, 0.046, 'jarum-panjang', 0.003);
    jarumMenit.geometry.translate(0, 0.065, 0); // menunjuk 12
    // Bingkai gambar sederhana dan gantungan mantel di dinding kiri.
    kotakDi(kafe, 0.55, 0.7, 0.04, kayuGelap, -2.27, 1.78, -2.2, 'bingkai-gambar', 0.008);
    kotakDi(kafe, 0.45, 0.6, 0.045, bahan('#87a8b8', { cat: 1, wear: 0.1 }), -2.265, 1.78, -2.2, 'gambar-dinding', 0.005);
    kotakDi(kafe, 0.04, 0.09, 0.9, kayuGelap, -2.27, 1.72, -0.75, 'gantungan-mantel', 0.006);
    for (const z of [-1.05, -0.75, -0.45])
      mesh(tabung([[-2.26, 1.7, z], [-2.14, 1.66, z], [-2.13, 1.74, z]], 0.012), kuningan, kafe).name = 'kait-mantel';
    // Pot tanaman di sudut dekat pintu sisi dalam (jauh dari ayunan daun pintu).
    silinder(kafe, 0.16, 0.12, 0.3, bata, 2.02, 0.15, -0.72, 'pot-tanaman', 20);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.256;
      mesh(tabung([[2.02, 0.3, -0.72], [2.02 + Math.cos(a) * 0.14, 0.62 + (i % 2) * 0.1, -0.72 + Math.sin(a) * 0.14]], [0.014, 0.006]),
        bahan('#4a6b4a', { jenis: 'polos', rough: 0.85 }), kafe).name = 'daun-tanaman';
    }

    // Lampu gantung hangat: di atas meja dan di atas counter.
    const buatGantung = (x, y, z, nama) => {
      silinder(kafe, 0.008, 0.008, 2.72 - y, logam, x, (2.72 + y) / 2 + 0.06, z, 'kabel-lampu-gantung', 8);
      silinder(kafe, 0.045, 0.19, 0.17, bata, x, y + 0.1, z, 'tudung-lampu-gantung', 28);
      const mat = new THREE.MeshStandardMaterial({ color: '#fff1d6', roughness: 0.3, emissive: '#ffc98a', emissiveIntensity: 3.2 });
      const b = mesh(bola(0.045, 0.055, 0.045), mat, kafe, [x, y, z]);
      b.name = nama; b.castShadow = false;
      return mat;
    };
    const matGantungMeja = buatGantung(-0.95, 2.08, -1.25, 'bohlam-meja');
    const matGantungCounter = buatGantung(0.85, 2.18, -2.15, 'bohlam-counter');

    // ================= PERON (z positif) =================
    const peron = new THREE.Group(); peron.name = 'peron'; root.add(peron);
    kotakDi(peron, 7.2, 0.12, 2.62, batuPeron, 0, -0.06, 1.31, 'lantai-peron', 0.005); // atas y=0
    kotakDi(peron, 7.2, 0.55, 0.1, batuPeron, 0, -0.275, 2.62, 'tepi-peron', 0.005);
    kotakDi(peron, 7.2, 0.02, 0.14, krem, 0, 0.01, 2.42, 'garis-aman-peron', 0.003);
    // Kanopi peron: atap miring tipis, tiang di tepi bingkai.
    const kanopi = kotakDi(peron, 6.6, 0.07, 2.3, bahan('#1a2c3e', { cat: 1, wear: 0.22 }), 0, 2.86, 1.05, 'kanopi-peron', 0.01);
    kanopi.rotation.x = 0.07;
    kotakDi(peron, 6.6, 0.16, 0.05, kayuGelap, 0, 2.76, 2.18, 'lis-kanopi', 0.008);
    for (const x of [-2.85, 2.85]) {
      silinder(peron, 0.045, 0.055, 2.78, logam, x, 1.39, 1.95, 'tiang-kanopi', 16);
      mesh(tabung([[x, 2.45, 1.95], [x, 2.78, 1.45]], 0.022), logam, peron).name = 'penopang-kanopi';
    }
    // Bangku peron di kanan pintu, menghadap rel; koper kecil di sampingnya.
    const bangku = new THREE.Group(); bangku.name = 'bangku-peron'; bangku.position.set(2.75, 0, 0.72); peron.add(bangku);
    for (let i = 0; i < 3; i++) kotakDi(bangku, 1.5, 0.04, 0.13, kayuTerang, 0, 0.45, -0.16 + i * 0.16, 'papan-bangku', 0.008);
    for (let i = 0; i < 2; i++) kotakDi(bangku, 1.5, 0.12, 0.035, kayuTerang, 0, 0.68 + i * 0.2, -0.27, 'sandaran-bangku', 0.008);
    for (const x of [-0.62, 0.62]) {
      kotakDi(bangku, 0.06, 0.45, 0.5, logam, x, 0.225, 0, 'kaki-bangku', 0.008);
      kotakDi(bangku, 0.06, 0.55, 0.05, logam, x, 0.72, -0.27, 'tiang-bangku', 0.008);
    }
    const koper = kotakDi(peron, 0.52, 0.38, 0.16, bahan('#7a4a30', { cat: 0, wear: 0.35, serat: 0.5 }), 2.02, 0.19, 0.78, 'koper-peron', 0.03);
    koper.rotation.y = -0.18;
    kotakDi(peron, 0.54, 0.05, 0.17, kayuGelap, 2.02, 0.3, 0.78, 'tali-koper', 0.01).rotation.y = -0.18;
    // Lampu stasiun biru di kiri peron.
    silinder(peron, 0.04, 0.06, 2.5, logam, -2.2, 1.25, 1.6, 'tiang-lampu-stasiun', 14);
    mesh(tabung([[-2.2, 2.48, 1.6], [-2.05, 2.62, 1.6], [-1.9, 2.6, 1.6]], 0.02), logam, peron).name = 'lengan-lampu-stasiun';
    const matLampuStasiun = new THREE.MeshStandardMaterial({ color: '#d9ecff', roughness: 0.3, emissive: '#7fb2ff', emissiveIntensity: 2.6 });
    const globeStasiun = mesh(bola(0.11, 0.13, 0.11), matLampuStasiun, peron, [-1.9, 2.44, 1.6]);
    globeStasiun.name = 'lampu-stasiun-biru'; globeStasiun.castShadow = false;
    silinder(peron, 0.03, 0.15, 0.09, logam, -1.9, 2.6, 1.6, 'tudung-lampu-stasiun', 20);
    // Sinyal kecil dekat rel.
    silinder(peron, 0.025, 0.035, 1.5, logam, -3.05, 0.2, 2.72, 'tiang-sinyal', 10);
    kotakDi(peron, 0.16, 0.42, 0.1, logam, -3.05, 1.05, 2.72, 'kotak-sinyal', 0.01);
    const sinyalMat = new THREE.MeshStandardMaterial({ color: '#ffd9c9', roughness: 0.3, emissive: '#ff5a3c', emissiveIntensity: 1.8 });
    const sinyal = mesh(bola(0.04, 0.04, 0.03), sinyalMat, peron, [-3.05, 1.16, 2.66]);
    sinyal.name = 'lampu-sinyal'; sinyal.castShadow = false;

    // ================= REL DAN KERETA =================
    const jalur = new THREE.Group(); jalur.name = 'rel'; root.add(jalur);
    kotakDi(jalur, 15, 0.12, 2.1, balas, 0, -0.61, 3.35, 'balas-rel', 0.01); // atas y=-0.55
    for (let i = 0; i < 25; i++) kotakDi(jalur, 0.24, 0.09, 0.78, kayuGelap, -7.2 + i * 0.6, -0.485, 3.1, 'bantalan-rel', 0.008);
    // Sepasang rel berpusat di z=3.1.
    for (const z of [2.95, 3.25]) kotakDi(jalur, 15, 0.07, 0.055, relBaja, 0, -0.405, z, 'rel-baja', 0.004);
    // Pagar dan siluet bangunan jauh di seberang rel.
    for (let i = 0; i < 15; i++) kotakDi(jalur, 0.07, 0.85, 0.07, kayuGelap, -7 + i, -0.12, 4.45, 'tiang-pagar', 0.006);
    kotakDi(jalur, 15, 0.06, 0.05, kayuGelap, 0, 0.18, 4.45, 'palang-pagar', 0.005);
    kotakDi(jalur, 15, 0.06, 0.05, kayuGelap, 0, -0.18, 4.45, 'palang-pagar-bawah', 0.005);
    kotakDi(jalur, 9, 2.6, 0.5, bahan('#16283c', { cat: 1, wear: 0.2 }), -1.5, 0.75, 5.6, 'bangunan-jauh', 0.02);
    const jendelaJauhMat = new THREE.MeshStandardMaterial({ color: '#ffe0ae', roughness: 0.4, emissive: '#ffae54', emissiveIntensity: 1.1 });
    for (let i = 0; i < 6; i++) {
      if (i === 2) continue;
      const j = kotakDi(jalur, 0.42, 0.58, 0.04, jendelaJauhMat, -4.6 + i * 1.25, 1.05, 5.33, 'jendela-jauh', 0.005);
      j.castShadow = false;
    }

    // Kereta malam: badan panjang, jendela hangat, garis aksen, lampu depan.
    const kereta = new THREE.Group(); kereta.name = 'kereta-malam';
    kereta.position.set(-8.5, 0, 3.25); root.add(kereta);
    kotakDi(kereta, 7.0, 1.95, 0.9, badanKereta, 0, 1.06, 0, 'badan-kereta', 0.09);
    kotakDi(kereta, 7.06, 0.24, 0.94, garisKereta, 0, 0.70, 0, 'garis-kereta', 0.03);
    kotakDi(kereta, 6.7, 0.22, 0.8, atapKereta, 0, 2.12, 0, 'atap-kereta', 0.08);
    kotakDi(kereta, 6.9, 0.3, 0.78, atapKereta, 0, -0.02, 0, 'kolong-kereta', 0.04);
    const jendelaKeretaMat = new THREE.MeshStandardMaterial({ color: '#e59a4e', roughness: 0.25, emissive: '#ff8f2e', emissiveIntensity: 1.6 });
    for (let i = 0; i < 7; i++) {
      const x = -2.7 + i * 0.9;
      kotakDi(kereta, 0.8, 0.84, 0.04, atapKereta, x, 1.42, -0.455, 'bingkai-jendela-kereta', 0.02);
      const j = kotakDi(kereta, 0.6, 0.64, 0.045, jendelaKeretaMat, x, 1.42, -0.458, 'jendela-kereta', 0.015);
      j.castShadow = false;
      if (i === 1 || i === 5) kotakDi(kereta, 0.2, 0.5, 0.05, atapKereta, x + 0.12, 1.32, -0.462, 'bayangan-penumpang', 0.06);
    }
    // Pintu geser di kedua ujung sisi peron.
    for (const x of [-3.22, 3.22]) {
      kotakDi(kereta, 0.52, 1.72, 0.04, bahan('#1a2836', { cat: 1, wear: 0.15 }), x, 0.98, -0.455, 'pintu-kereta', 0.02);
      const j = kotakDi(kereta, 0.34, 0.55, 0.045, jendelaKeretaMat, x, 1.45, -0.46, 'jendela-pintu-kereta', 0.015);
      j.castShadow = false;
    }
    // Bogie dan roda di atas kedua rel (z dunia 2.95 dan 3.25).
    for (const bx of [-2.45, 2.45]) {
      kotakDi(kereta, 1.25, 0.18, 0.62, logam, bx, -0.16, -0.15, 'bogie-kereta', 0.03);
      for (const dx of [-0.42, 0.42]) for (const dz of [-0.3, 0]) {
        const roda = silinder(kereta, 0.27, 0.27, 0.07, logam, bx + dx, -0.1, dz, 'roda-kereta', 24);
        roda.rotation.x = Math.PI / 2;
      }
    }
    // Lampu depan di ujung +x dan lampu ekor merah di ujung -x.
    const lampuDepanMat = new THREE.MeshStandardMaterial({ color: '#fff3d0', roughness: 0.25, emissive: '#ffd98a', emissiveIntensity: 0 });
    const lampuDepan = mesh(new THREE.CircleGeometry(0.11, 24), lampuDepanMat, kereta, [3.515, 0.78, -0.18]);
    lampuDepan.name = 'lampu-depan-kereta'; lampuDepan.rotation.y = Math.PI / 2; lampuDepan.castShadow = false;
    silinder(kereta, 0.13, 0.13, 0.05, logam, 3.5, 0.78, -0.18, 'rumah-lampu-kereta', 20).rotation.z = Math.PI / 2;
    const pijarMat = new THREE.MeshBasicMaterial({
      color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const pijar = mesh(bola(0.3, 0.3, 0.3), pijarMat, kereta, [3.62, 0.78, -0.18]);
    pijar.name = 'pijar-lampu-kereta'; tembus(pijar, 9);
    const lampuEkorMat = new THREE.MeshStandardMaterial({ color: '#ff9a86', roughness: 0.3, emissive: '#e83c26', emissiveIntensity: 1.4 });
    const lampuEkor = mesh(new THREE.CircleGeometry(0.055, 18), lampuEkorMat, kereta, [-3.515, 0.78, -0.18]);
    lampuEkor.name = 'lampu-ekor-kereta'; lampuEkor.rotation.y = -Math.PI / 2; lampuEkor.castShadow = false;

    // ---------- gerak: fungsi murni dari t dan data ----------
    const set = (t, data = {}) => {
      const embunV = jepit01(data.embun ?? 0.8);
      embunUniform.uEmbun.value = embunV;
      embunUniform.uUsap.value = jepit01(data.usap ?? 0);
      kacaPintuMat.opacity = 0.05 + 0.2 * embunV; // selalu < 0,35: kaca terbaca, muka tidak terhalang
      tampilKata(hurufStay, data.stay ?? 0);
      tampilKata(hurufFinally, data.finally ?? 0);
      // Pintu membuka ke dalam kafe; 1 = terbuka penuh sekitar 106 derajat,
      // berhenti sebelum menyentuh dinding kanan.
      porosPintu.rotation.y = -1.85 * jepit01(data.pintu ?? 0);
      kereta.position.x = Number.isFinite(data.keretaX) ? data.keretaX : -8.5;
      kereta.position.z = 3.25;
      const lk = jepit01(data.lampuKereta ?? 0);
      lampuDepanMat.emissiveIntensity = 4.5 * lk;
      pijarMat.opacity = 0.4 * lk;
      const skalaPijar = 0.6 + 0.7 * lk;
      pijar.scale.set(skalaPijar, skalaPijar, skalaPijar);
      // Uap cangkir: naik, bergoyang pelan, memudar; berulang deterministik.
      const uapV = jepit01(data.uap ?? 1);
      for (const s of uap) {
        const f = ((t * 0.16 + s.fase) % 1 + 1) % 1;
        s.o.position.set(Math.sin(t * 1.7 + s.miring) * 0.016 * f, 0.125 + f * 0.3, Math.cos(t * 1.3 + s.miring) * 0.01 * f);
        const sk = 0.65 + f * 1.5;
        s.o.scale.set(sk, sk * (1 + f * 0.5), sk);
        s.mat.opacity = uapV * 0.17 * Math.sin(Math.PI * Math.min(1, f * 1.15));
      }
    };
    set(0, {});

    return {
      root, set,
      langit: { atas: '#101f31', bawah: '#1d2a3d', cahaya: '#5a7ba6', arahCahaya: [2.5, 2.2, 3.5], bintang: 0.45, awan: 0.3 },
      // Kunci hangat dari dalam kafe kiri atas; kubah sejuk; tepi biru
      // dari arah peron/rel. Terang romantis dijaga di kisaran 0.18-0.5
      // oleh pasangan kunci-kubah ini dan exposure di bawah.
      cahaya: {
        kunci: { pos: [-1.9, 2.6, -1.6], sasar: [0.1, 1.15, 0.25], warna: '#ffd9a8', kuat: 3.7, sudut: 0.72, lembut: 0.06 },
        kubahAtas: '#33465e', kubahBawah: '#1c1a22', kubah: 0.44, pantulLangit: 0.25,
        tepi: { warna: '#8fb7ff', kuat: 1.55, arah: [2.5, 2.2, 3.5] },
        pantulLantai: { warna: '#6b4a33', kuat: 0.16 },
        luasBayangan: 5,
      },
      lampu: {
        gantungMeja: { jenis: 'bola', di: [-0.95, 2.08, -1.25], warna: '#ffc98a', kuat: 4.2, jangkau: 5, berpendar: matGantungMeja },
        gantungCounter: { jenis: 'bola', di: [0.85, 2.18, -2.15], warna: '#ffc98a', kuat: 3.6, jangkau: 5, berpendar: matGantungCounter },
        lenteraPintu: { jenis: 'bola', di: [2.12, 2.05, 0.22], warna: '#ffab52', kuat: 1.8, jangkau: 3.5, berpendar: lenteraMat },
        stasiun: { jenis: 'bola', di: [-1.9, 2.44, 1.6], warna: '#7fb2ff', kuat: 1.9, jangkau: 4.5, berpendar: matLampuStasiun },
        // Berkas lampu kereta ikut bergerak; nyala awal 0, adegan menyalakan
        // lewat cahaya.lampu.kereta seiring data lampuKereta.
        kereta: {
          jenis: 'sorot', ikut: kereta, di: [3.55, 0.78, -0.18], ke: [9, 0.35, -0.18],
          warna: '#ffd98a', kuat: 10, jangkau: 9, sudut: 0.32, berkas: 0.045, nyala: 0,
        },
      },
      kabut: { jauh: 0.016, rendah: 0.35, tinggiRendah: 0.8, warna: '#1c2b3a', warnaJauh: '#16283e' },
      udara: { warna: '#22344a', kuat: 0.18, mulai: 1.1, lebar: 3.2, depan: 0.4 },
      warna: { exposure: 1.02, bloom: 0.32, sat: 1.05, vignette: 0.54, shadow: [0.80, 0.84, 0.98], light: [1.08, 1.0, 0.9] },
    };
  },
};
