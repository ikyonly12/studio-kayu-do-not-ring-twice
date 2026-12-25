// Adegan kafe-malam: satu waktu menerus 0..66,49 dtk untuk shot s01..s19.
// Denah: kaca z=0 (x -1,15..1,15), June di dalam (z negatif) menghadap +Z,
// Theo di peron (z positif) menghadap -Z, pintu x=1,55 gagang [1,32,1,05,0,06]
// membuka ke dalam, meja bundar [-0,95,-1,25] dua cangkir, kursi utara-selatan.
// Grafik jarak romantis: 1,20 m (s01) -> 0,90 (s02) -> 0,74 (s06) -> 0,66
// (jari s11) -> mundur 0,94 saat kereta lewat (s13) -> 0,64 (s15) -> pintu
// (s16-s17) -> duduk berseberangan, jari yang sama akhirnya bersentuhan (s19).
// Tangan menulis June = kanan, Theo = kiri; pasangan jari itu yang bertemu
// lewat kaca di s11 dan benar-benar menyentuh di meja s19.
import { TITIK } from '../dunia.js';

export default (A) => {
  const { berdiri, jalan, putar, langkah, duduk, rangkai, jadwalTangan, dariBadan, mulai, halus, jepit, campur } = A;
  const s01 = mulai('s01'), s02 = mulai('s02'), s03 = mulai('s03'), s04 = mulai('s04'),
    s05 = mulai('s05'), s06 = mulai('s06'), s07 = mulai('s07'), s08 = mulai('s08'),
    s09 = mulai('s09'), s10 = mulai('s10'), s11 = mulai('s11'), s12 = mulai('s12'),
    s13 = mulai('s13'), s14 = mulai('s14'), s15 = mulai('s15'), s16 = mulai('s16'),
    s17 = mulai('s17'), s18 = mulai('s18'), s19 = mulai('s19');
  const AKHIR = s19 + 2.1;

  // ---------- penolong waktu ----------
  const seg = (t, a, b) => halus((t - a) / (b - a));
  // Jadwal nilai [[detik, nilai], ...] peralihan halus; garis = lurus (kereta).
  const jadwal = (K, lurus = false) => (t) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i][0]) {
        const k = lurus ? jepit((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))
          : seg(t, K[i - 1][0], K[i][0]);
        return campur(K[i - 1][1], K[i][1], k);
      }
    }
    return K[K.length - 1][1];
  };

  const STAY = TITIK.stay, JARI_J = TITIK.jariJune, JARI_T = TITIK.jariTheo;
  // Telapak rata di kaca di kiri kata (tidak menutupi STAY), sejajar dua sisi.
  const TELAPAK_J = [-0.28, 1.34, -0.035], TELAPAK_T = [-0.28, 1.34, 0.035];
  // Puncak s11: target jari dua sisi kaca dibuat x/y sama persis (lama
  // x June -0,19 vs Theo -0,114, telapak June terbaca horizontal rendah
  // dan ujung jari tidak sejajar di preview). Model pegang(): pusat
  // telapak June [-0,15, 1,259, -0,037] vs Theo [-0,15, 1,256, 0,039],
  // ujung jari tengah [-0,141, 1,375, -0,022] vs [-0,160, 1,386, 0,022]
  // (selisih x/y <= 2 cm, z berlawanan tanda, muka telapak +-0,023 dari
  // kaca z=0, jadi tidak menembus). y dinaikkan dari 1,24 ke 1,28 supaya
  // telapak lepas dari area subtitle/torso; jangkau pergelangan June
  // +-0,42 dari bahu (lengan 0,47), Theo +-0,21.
  const JARI_S11_J = [-0.15, 1.28, -0.01], JARI_S11_T = [-0.15, 1.28, 0.01];
  const BAWAH_KATA_J = [STAY[0], STAY[1] - 0.34, -0.035];
  const BAWAH_KATA_T = [STAY[0], STAY[1] - 0.34, 0.035];

  // Goresan menulis di embun: titik-titik kecil berurutan mengelilingi kata.
  // arahX -1 = dari sisi Theo kata terbaca terbalik, ia menulis kanan-ke-kiri.
  const goresan = (t0, z, arahX, n, dt) => {
    const polaY = [0.045, -0.04, 0.055, -0.05, 0.04, -0.045, 0.05, -0.035, 0.03];
    return Array.from({ length: n }, (_, i) => {
      const k = n === 1 ? 0.5 : i / (n - 1);
      return {
        mulai: i === 0 ? t0 - 0.5 : t0 + i * dt, tiba: t0 + (i + 1) * dt,
        ke: [STAY[0] + arahX * campur(-0.08, 0.08, k), STAY[1] - 0.14 + polaY[i % polaY.length] * 0.7, z],
        jari: [0, 1, 0], telapak: [0, 0, -Math.sign(z)],
        genggam: 0.45, tebal: 0.012,
      };
    });
  };
  const telapakKaca = (mulaiT, tiba, ke, sisi) => ({
    mulai: mulaiT, tiba, ke, jari: [0, 1, 0], telapak: [0, 0, sisi], genggam: 0.12, tebal: 0.014,
    ...(sisi === 1 ? { siku: [-0.9, -1, -0.8] } : {}), // pole siku kanan June saja; Theo (sisi -1) tidak berubah
  });

  // ---------- tubuh June ----------
  // s01 melangkah ke kaca sambil menulis; s16 berbalik ke meja dan duduk
  // menunggu (s17-s18) sementara Theo masuk pintu.
  const tubuhJune = rangkai('june', [
    { mulai: 0, gerak: berdiri('june', { di: [-0.36, -0.54], hadap: 0.62 }) },
    { mulai: s01 + 0.05, gerak: langkah('june', { dari: [-0.36, -0.54], ke: [-0.36, -0.42], hadap: 0.62, lama: 0.85 }) },
    { mulai: s16 + 3.55, gerak: putar('june', { di: [-0.36, -0.42], hadap: [0.62, -1.0], lama: 0.95 }) }, // hadap akhir -1,0 (bukan -0,9): busur barat baru mulai yaw -1,74, selisih 0,74 < ambang rangkai 0,8
    // Jalan koridor: mulai s17+0,43 (sesudah putar s16 selesai di +0,42,
    // jadi kaki kanan tidak meluncur saat handoff) + lama 2,82, tiba tetap
    // s17+3,25; titik lewat kedua digeser selatan menjauhi kursi Theo,
    // akar tiba 1 cm lebih selatan dan gaya langkah 0,95 menggeser fase
    // paha kiri lepas dari sudut dudukan kursi June. Puncak putar model
    // mesin ±172 derajat/dtk, di bawah batas 180.
    { mulai: s17 + 0.43, gerak: jalan('june', { dari: [-0.36, -0.42], lewat: [[-0.66,-0.47],[-1.20,-0.80],[-1.52,-1.07],[-1.60,-1.37],[-1.49,-1.60],[-1.29,-1.70]], ke: [-1.008, -1.770], lama: 2.82, gaya: { langkah: 0.95 } }) },
    { mulai: s17 + 3.25, gerak: putar('june', { di: [-1.008, -1.770], hadap: [Math.PI / 2, 0.5], lama: 0.85 }) },
    { mulai: s17 + 4.1,  gerak: duduk('june', { di: [-1.008, -1.770], hadap: 0.5, tinggi: 0.38, mulai: 0.05, lama: 0.95 }) },
    { mulai: s18 + 1.35, gerak: duduk('june', { di: [-1.012, -1.780], hadap: 0.5, tinggi: 0.38 }) },
    { mulai: s18 + 1.85, gerak: duduk('june', { di: [-1.009, -1.735], hadap: 0.5, tinggi: 0.38 }) },
  ]);

  // ---------- tubuh Theo ----------
  // Mendekat bertahap, mundur selangkah saat kereta lewat (s13) lalu kembali
  // lebih dekat (s14), jalan ke pintu (s16), masuk dan duduk (s17-s19).
  const tubuhTheo = rangkai('theo', [
    { mulai: 0, gerak: berdiri('theo', { di: [0, 0.64], hadap: Math.PI - 0.62 }) },
    { mulai: s02 + 0.35, gerak: langkah('theo', { dari: [0, 0.64], ke: [0, 0.5], hadap: Math.PI - 0.62, lama: 0.9 }) },
    { mulai: s05 + 1.85, gerak: langkah('theo', { dari: [0, 0.5], ke: [0, 0.46], hadap: Math.PI - 0.62, lama: 0.8 }) },
    { mulai: s10 + 2.45, gerak: langkah('theo', { dari: [0, 0.46], ke: [0, 0.42], hadap: Math.PI - 0.62, lama: 0.7 }) },
    { mulai: s13 + 0.55, gerak: langkah('theo', { dari: [0, 0.42], ke: [0, 0.72], hadap: Math.PI - 0.62, lama: 1.0 }) },
    { mulai: s14 + 1.75, gerak: langkah('theo', { dari: [0, 0.72], ke: [0, 0.42], hadap: Math.PI - 0.62, lama: 1.05 }) },
    { mulai: s16 + 0.5, gerak: putar('theo', { di: [0, 0.42], hadap: [Math.PI - 0.62, Math.PI / 2], lama: 0.95 }) },
    { mulai: s16 + 1.5, gerak: jalan('theo', { dari: [0, 0.42], lewat: [[0.72, 0.56]], ke: [1.55, 0.48], lama: 2.1 }) },
    { mulai: s17 + 0.05, gerak: putar('theo', { di: [1.55, 0.48], hadap: [Math.PI / 2, Math.PI - 0.45], lama: 1.3 }) },
    { mulai: s17 + 1.35, gerak: jalan('theo', { dari: [1.55, 0.48], lewat: [[1.58, -0.08], [1.5, -0.72], [1.15, -1.08], [0.55, -1.06], [0.05, -0.82], [-0.08, -0.55], [-0.30, -0.36]], ke: [-0.537, -0.343], lama: 4.4 }) },
    { mulai: s18 + 1.92, gerak: putar('theo', { di: [-0.537, -0.343], hadap: [-1.50, -Math.PI - 0.5], lama: 1.58 }) },
    { mulai: s18 + 3.55, gerak: langkah('theo', { dari: [-0.537, -0.343], ke: [-0.89, -0.49], hadap: Math.PI - 0.5, lama: 0.9 }) },
    { mulai: s18 + 4.5,  gerak: duduk('theo', { di: [-0.89, -0.49], hadap: Math.PI - 0.5, tinggi: 0.38, mulai: 0.05, lama: 0.95 }) },
  ]);

  // ---------- tangan June kanan: menulis, telapak, jari, meja ----------
  const kananJune = jadwalTangan([
    ...goresan(s01 + 0.55, -0.035, 1, 8, 0.19),                      // menulis STAY
    telapakKaca(s01 + 2.35, s03 + 0.15, TELAPAK_J, 1),              // "Then go", tangan tetap
    { mulai: s04 + 0.55, tiba: s04 + 1.0, ke: TELAPAK_J, jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.12, tebal: 0.014, lepas: s04 + 1.05, pulang: 0.8 },
    ...goresan(s05 + 0.25, -0.035, 1, 8, 0.2),                       // ritual: June menulis
    telapakKaca(s05 + 1.9, s05 + 2.45, TELAPAK_J, 1),
    { mulai: s05 + 3.3, tiba: s05 + 3.7, ke: TELAPAK_J, jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.12, tebal: 0.014, lepas: s05 + 3.75, pulang: 0.9 },
    telapakKaca(s08 + 2.55, s08 + 3.15, TELAPAK_J, 1),              // "Safer is lonely"
    { mulai: s10 + 0.5, tiba: s10 + 1.7, ke: [JARI_J[0], JARI_J[1], JARI_J[2] - 0.17], jari: [0, 0.55, 1], telapak: [0, 0.25, 1], genggam: 0.2, tebal: 0.012 }, // berhenti sebelum kaca
    { mulai: s11 - 0.8, tiba: s11 + 1.9, ke: JARI_S11_J, jari: [0, 1, 0], telapak: [0, 0, 1], siku: [-0.9, -1, -0.8], genggam: 0.1, tebal: 0.012, lepas: s12 + 0.85, pulang: 0.9 }, // jari bertemu lewat kaca; pole siku sama seperti telapakKaca June supaya lengan bawah tidak terbaca horizontal menutupi telapak
    telapakKaca(s14 + 2.25, s14 + 2.85, TELAPAK_J, 1),
    { mulai: s15 + 0.3, tiba: s15 + 0.85, ke: BAWAH_KATA_J, jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.3, tebal: 0.012 }, // menunjuk kata
    { mulai: s15 + 1.5, tiba: s15 + 2.05, ke: [-0.15, 1.32, -0.035], jari: [0, 1, 0], telapak: [0, 0, 1], genggam: 0.12, tebal: 0.014, lepas: s16 + 3.6, pulang: 0.8 }, // lalu ke Theo, lepas saat ia berbalik
    { mulai: s18 + 1.85, tiba: s18 + 2.35, ke: [-1.16, 0.88, -1.62], jari: [0, 0, 1], siku: [-1.3, -0.6, -0.3], telapak: [0, -1, 0], genggam: 0.18, tebal: 0.015 }, // di tepi meja, dekat cangkirnya
    { mulai: s19 + 0.35, tiba: s19 + 1.2, ke: [-1.015, 0.82, -1.215], jari: [0.1, 0, 1], siku: [-1.4, -0.25, -0.2], telapak: [0, -1, 0], genggam: 0.15, tebal: 0.015 }, // akhirnya bersentuhan
  ]);
  // Tangan kanan June tahan celemek selama jalan koridor s17 sampai duduk
  // (overlay koridor): dariBadan ke [-0.10, 0.92, 0.22] mulai s17+0.45, tiba
  // s17+0.9; saat duduk target turun ke sisi celemek [-0.28, 0.80, -0.04]
  // (pergelangan keluar tepi daun meja) dengan pole siku [-2.5,-0.2,-1.5]
  // supaya siku tidak menyapu vas/bunga/daun; lepas s18+1.5..1.85.
  const kananJuneKoridor = (t) => {
    if (t < s17 + 0.45 || t > s18 + 1.85) return kananJune(t);
    const k = t < s17 + 0.9 ? halus((t - (s17 + 0.45)) / 0.45)
      : t <= s18 + 1.5 ? 1 : 1 - halus((t - (s18 + 1.5)) / 0.35);
    const b = halus((t - (s17 + 4.1)) / 0.6);
    const ke = [campur(-0.10, -0.28, b), campur(0.92, 0.80, b), campur(0.22, -0.04, b)]; // duduk: pergelangan di sisi celemek, di luar tepi daun meja
    return { ...dariBadan(tubuhJune.at(t).akar, { ke, jari: [0, -1, 0.2], telapak: [0, 0, -1] }), siku: [-2.5, -0.2, -1.5], genggam: 0.35, tebal: 0.02, k };
  };
  // Tangan June kiri: menyentuh celemek saat kebenaran disebut (s12).
  const kiriJune = jadwalTangan([
    { mulai: s12 + 1.15, tiba: s12 + 1.75, ke: [-0.28, 0.95, -0.28], jari: [0, -1, 0.25], siku: [1.2, -0.6, -0.4], telapak: [0, 0, -1], genggam: 0.35, tebal: 0.02, lepas: s12 + 3.5, pulang: 0.8 },
    { mulai: s13 + 0.9, tiba: s13 + 1.7, ke: [-0.20, 1.04, -0.20], jari: [0, -1, 0.25], siku: [1.2, -0.6, -0.4], telapak: [0, 0, -1], genggam: 0.35, tebal: 0.02, lepas: s14 + 1.75, pulang: 0.75 },
  ]);

  // ---------- tangan Theo kiri: pasangan jari June ----------
  // Genggaman gagang s17: target mengikuti busur tuas pintu persis
  // (ke fungsi waktu). Titik genggam lokal daun [-0,68, 1,048, 0,080]:
  // di tuas (x lokal -0,79..-0,63, y 1,05, z 0,065, jari-jari 0,011),
  // poros engsel x=1,95, putaran daun -1,85*pintu dengan jadwal pintu
  // yang sama seperti data dunia (0 sampai s17+0,95, 1 di s17+2,05).
  // Genggam menutup 0,95-1,04 tepat saat daun mulai membuka; telapak
  // di atas tuas, jari mengait di bawahnya, lepas dari muka daun.
  const gagangTheo = (t) => {
    // Dibekukan di titik lepas s17+1,25: sesudah itu tuas berlari mengikuti
    // daun (1,7 m/dtk) dan tangan yang sedang melepas tidak ikut terseret
    // keluar jangkau (checker flag4: kurang 20 cm di +1,42, sudah 3,3 cm
    // di lepas lama +1,30). Titik genggam 4 cm lebih timur dari -0,72
    // lama dan 8 mm lebih ke peron: pergelangan/lengan bawah lepas dari
    // kusen-pintu-kiri (muka timur x=1,22, tertembus 1,26 cm di +1,17
    // saat busur membawa tangan ke z kusen) dan ruas telapak tidak
    // menyapu tuas saat pendekatan (tertembus 1,06 cm di +0,88).
    const tt = Math.min(t, s17 + 1.25);
    const th = -1.85 * halus((tt - (s17 + 0.95)) / 1.1), c = Math.cos(th), s = Math.sin(th);
    return [1.95 - 0.68 * c + 0.080 * s, 1.048, 0.68 * s + 0.080 * c];
  };
  const kiriTheo = jadwalTangan([
    telapakKaca(s02 + 0.75, s02 + 1.4, TELAPAK_T, -1),              // menjawab telapak June
    { mulai: s04 + 1.1, tiba: s04 + 1.5, ke: TELAPAK_T, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.12, tebal: 0.014, lepas: s04 + 1.55, pulang: 0.8 },
    ...goresan(s05 + 2.75, 0.035, -1, 8, 0.2),                       // ritual: Theo menjawab
    telapakKaca(s05 + 4.4, s06 + 0.35, TELAPAK_T, -1),
    { mulai: s06 + 0.9, tiba: s06 + 1.3, ke: TELAPAK_T, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.12, tebal: 0.014, lepas: s06 + 1.35, pulang: 0.8 },
    telapakKaca(s08 + 1.15, s08 + 1.7, TELAPAK_T, -1),              // "Safer"
    { mulai: s10 + 0.7, tiba: s10 + 1.9, ke: [JARI_T[0], JARI_T[1], JARI_T[2] + 0.10], jari: [0, 0.55, -1], telapak: [0, 0.25, -1], genggam: 0.2, tebal: 0.012 },
    { mulai: s11 - 0.5, tiba: s11 + 1.9, ke: JARI_S11_T, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.1, tebal: 0.012, lepas: s12 + 1.05, pulang: 0.9 },
    telapakKaca(s14 + 2.55, s14 + 3.15, TELAPAK_T, -1),             // kembali sesudah kereta
    { mulai: s15 + 0.25, tiba: s15 + 0.8, ke: BAWAH_KATA_T, jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.3, tebal: 0.012 },
    { mulai: s15 + 1.4, tiba: s15 + 1.95, ke: [-0.15, 1.32, 0.035], jari: [0, 1, 0], telapak: [0, 0, -1], genggam: 0.12, tebal: 0.014, lepas: s16 + 0.45, pulang: 0.7 },
    { mulai: s17 + 0.45, tiba: s17 + 0.95, ke: gagangTheo, jari: [-0.29, 0.06, -0.92], telapak: [0, -1, 0.15], genggam: 0.8, tebal: 0.014, lepas: s17 + 1.25, pulang: 0.55 }, // jari menyerong melintasi tuas (bukan searah tuas), telapak di atas tuas, jari mengait di bawahnya mengikuti busur daun sampai lepas +1,25 (genggaman penuh +0,95..1,25, lalu jari membuka dan tangan pulang dari titik beku; jari y -0,12 -> 0,06 mengangkat ruas telapak saat pendekatan supaya tidak menyapu tuas di +0,88)
    { mulai: s19 + 0.1, tiba: s19 + 0.7,  ke: [-0.74, 0.93, -0.96],  jari: [0, 0, -1],    siku: [1.4, 1.0, -0.2], telapak: [0, -1, 0], genggam: 0.18, tebal: 0.015 },
    { mulai: s19 + 0.8, tiba: s19 + 1.35, ke: [-0.93, 0.82, -1.195], jari: [-0.1, 0, -1], siku: [1.4, 1.0, -0.2], telapak: [0, -1, 0], genggam: 0.15, tebal: 0.015 },
  ]);
  // Tangan Theo kanan: tiket di saku (s12), menunjuk pintu (s16), gagang (s17).
  const kananTheo = jadwalTangan([
    { mulai: s12 + 1.6, tiba: s12 + 2.2, ke: [0.27, 0.9, 0.48], jari: [0, -1, -0.2], telapak: [0, 0, 1], genggam: 0.65, tebal: 0.03, lepas: s12 + 3.7, pulang: 0.8 },
    { mulai: s16 + 0.12, tiba: s16 + 0.65, ke: [0.42, 1.3, 0.4], jari: [1, 0.25, 0], telapak: [0, -1, 0], genggam: 0.4, tebal: 0.02, lepas: s16 + 1.1, pulang: 0.6 },
    { mulai: s17 + 0.9, tiba: s17 + 1.35, ke: [1.7, 1.02, 0.06], jari: [-0.3, -1, -0.2], telapak: [-1, 0, 0.3], siku: [0, -1, 0.8], genggam: 0.55, tebal: 0.025 },
    { mulai: s17 + 1.35, tiba: s17 + 2.1, ke: [1.66, 1.02, -0.52], jari: [-0.3, -1, -0.2], telapak: [-1, 0, 0.3], siku: [0, -1, 0.8], genggam: 0.55, tebal: 0.025, lepas: s17 + 2.15, pulang: 0.5 },
  ]);

  // Tangan Theo menahan sisi mantel selama berputar, melangkah, dan duduk
  // (s18-s19): dasar paha saat masih berdiri membuat lengan bawah rapat
  // menembus badan sendiri. Kiri lepas kembali ke dasar sebelum entri
  // meja s19; kanan tetap di sisi sampai akhir (target akhir tak berubah).
  // Kiri mulai lebih awal (s18+1,30, penuh 1,60) dan 3 cm lebih tinggi:
  // ayunan jalan tangan kiri menyapu ambang-jendela-dalam (atas y=0,5975,
  // z -0,09..-0,03) tepat sebelum overlay lama mulai 1,65 (tembus 1,29 cm
  // @1,63); pose overlay yang sama sudah bersih sesudah 1,65, jadi ia
  // dipasang menutup momen itu. x/z lokal kiri dan seluruh kanan utuh,
  // target meja s19 tidak berubah.
  const sisiTheo = (dasar, sd, keluar, mulai = 1.65, tinggi = 0.72) => (t) => {
    if (t < s18 + mulai || (keluar && t > s19 + 0.1)) return dasar(t);
    const k = t < s18 + mulai + 0.3 ? halus((t - (s18 + mulai)) / 0.3)
      : keluar && t > s19 - 0.35 ? 1 - halus((t - (s19 - 0.35)) / 0.45) : 1;
    return { ...dariBadan(tubuhTheo.at(t).akar, { ke: [sd * 0.28, tinggi, 0.14], jari: [0, -1, 0.15], telapak: [-sd, 0, 0] }), siku: [sd * 1.2, -0.7, -0.35], genggam: 0.35, tebal: 0.02, k };
  };
  const kananTheoSisi = sisiTheo(kananTheo, -1, false);
  const kiriTheoSisi = sisiTheo(kiriTheo, 1, true, 1.3, 0.75);

  // ---------- badan, bahu, kepala ----------
  const condongJune = jadwal([[0, 0.09], [s04, 0.05], [s05, 0.08], [s07, 0.06], [s09 + 2.4, 0.055], [s09 + 3.1, 0.055], [s10, 0.09], [s12, 0.05], [s13 + 0.5, 0.02], [s13 + 2.4, 0.08], [s15, 0.09], [s16 + 1.4, 0.03], [s17 + 2.6, -0.34], [s18 + 1.2, -0.34], [s18 + 2.4, 0.05], [s19 + 0.3, 0.20], [AKHIR, 0.20]]);
  const condongTheo = jadwal([[0, 0.08], [s04, 0.04], [s07, 0.07], [s09 + 2.4, 0.06], [s09 + 3.1, 0.06], [s10, 0.09], [s12 + 2.2, 0.035], [s13, 0.03], [s14 + 2.4, 0.09], [s16 + 0.5, 0.04], [s17 + 0.6, 0.08], [s17 + 2.2, 0.04], [s19 + 0.3, 0.37], [AKHIR, 0.37]]);
  const bahuJune = jadwal([[0, 0.008], [s07, 0.03], [s08, 0.012], [s13, 0.046], [s13 + 0.9, 0.042], [s13 + 1.8, 0.02], [s13 + 2.6, 0.004], [s14, 0.004], [s19, 0.002], [AKHIR, 0]]);
  const bahuTheo = jadwal([[0, 0.01], [s07, 0.026], [s08, 0.012], [s13 + 0.6, 0.034], [s14 + 1.2, 0.01], [s19, 0.002], [AKHIR, 0]]);
  const miringJune = jadwal([[0, 0.05], [s06, -0.06], [s09, 0.04], [s11, -0.03], [s16, 0.06], [AKHIR, -0.05]]);
  const miringTheo = jadwal([[0, -0.04], [s08, 0.06], [s13, -0.08], [s18, 0.05], [AKHIR, 0.04]]);
  const puntirJune = jadwal([[0, 0.3], [s16 + 0.4, 0.34], [s16 + 1.6, 0], [s17 + 0.9, 0.65], [s17 + 1.9, 0.65], [s17 + 2.6, 0.45], [s18 + 1.2, 0.46], [AKHIR, 0.46]]);
  const puntirTheo = jadwal([[0, -0.3], [s13 + 0.4, -0.45], [s13 + 1.55, -0.45], [s13 + 1.95, -0.3], [s16 + 0.6, 0], [s18 + 2.6, 0], [s19, -0.54], [AKHIR, -0.54]]);

  // ---------- tatapan: bergantian, mata bertemu penuh baru s15-s16 ----------
  const SEPATU_THEO = [0.05, 0.1, 0.46], KERETA = [2.6, 1.3, 3.1], REL_KOSONG = [1.6, 0.7, 3.0];
  const TEMU = [-0.95, 0.85, -1.25];
  const lihatJune = [
    [0, STAY], [s01 + 1.7, [0.28, 1.5, 0.46]], [s04 + 0.7, TITIK.cangkirTheo], [s05 + 0.2, STAY],
    [s05 + 2.7, [0.28, 1.5, 0.46]], [s07 + 0.3, STAY], [s08 + 0.4, [0.28, 1.5, 0.46]],
    [s09 + 1.95, SEPATU_THEO], [s09 + 3.0, [0.28, 1.5, 0.46]], [s10 + 0.4, JARI_T],
    [s11 + 2.7, [0.28, 1.5, 0.46]], [s13 + 0.3, [0.28, 1.5, 0.46]], [s13 + 1.35, [-0.02, 1.18, 0.30]], [s14 + 0.6, [0.28, 1.5, 0.46]],
    [s15 + 0.25, STAY], [s15 + 1.45, [0.28, 1.5, 0.46]], [s16 + 0.3, [0.55, 1.45, 0.42]], [s16 + 3.6, TITIK.gagang], [s17 + 1.9, TITIK.cangkirTheo], [s18 + 0.4, [-0.5, 1.3, -0.47]],
    [s19 + 0.3, TEMU],
  ];
  const lihatTheo = [
    [0, [0.35, 1.52, 0]], [s02 + 1.35, [0.55, 1.45, -0.4]], [s05 + 0.3, [0.55, 1.45, -0.4]], [s05 + 2.6, [0.35, 1.52, 0]],
    [s06 + 0.3, [0.55, 1.45, -0.4]], [s08 + 0.35, [0.35, 1.52, 0]], [s08 + 3.3, [0.55, 1.45, -0.4]],
    [s08 + 4.5, [0.9, 1.45, 0]], [s09 + 1.85, [0.55, 1.45, -0.4]],
    [s10 + 0.55, JARI_J], [s11 + 2.8, [0.55, 1.45, -0.4]], [s12 + 1.5, TITIK.tiket], [s12 + 2.2, [0.8, 1.45, 0]],
    [s13 + 0.45, KERETA], [s13 + 1.6, [0.55, 1.45, -0.4]], [s13 + 2.75, REL_KOSONG],
    [s14 + 1.7, [0.55, 1.45, -0.4]], [s15 + 0.2, [0.35, 1.52, 0]], [s15 + 1.35, [0.55, 1.45, -0.4]],
    [s15 + 2.85, [1.35, 1.55, 0.55]], [s16 + 0.95, TITIK.gagang], [s17 - 0.25, TITIK.cangkirTheo], // tatapan Theo ke pintu sebelum meminta dibuka (kamera s16 timur laut)
    [s17 + 2.15, TITIK.cangkirTheo], [s17 + 3.1, [-0.2, 1.25, -1.9]], [s19 + 0.35, TEMU],
  ];
  const mukaJune = [
    [0, 'netral'], [s03 + 0.2, 'curiga', 0.3], [s06 + 1.6, 'netral', 0.4],
    [s08 + 3.1, 'curiga', 0.35], [s11 + 2.2, 'lega', 0.5], [s13 + 0.6, 'curiga', 0.4], [s14 + 2.1, 'senang', 0.4],
    [s16 + 1.9, 'senang', 0.4], [s18 + 0.6, 'lega', 0.6],
  ];
  const mukaTheo = [
    [0, 'netral'], [s02 + 1.2, 'curiga', 0.3], [s06 + 0.2, 'netral', 0.4],
    [s08 + 1.2, 'senang', 0.3], [s08 + 3.2, 'curiga', 0.35], [s11 + 2.3, 'lega', 0.5],
    [s13 + 0.8, 'curiga', 0.3], [s14 + 2.2, 'senang', 0.4], [s18 + 0.3, 'lega', 0.6],
  ];

  // ---------- data dunia ----------
  const embun = jadwal([[0, 0.92], [s02, 0.93], [s02 + 0.5, 0.7], [s04, 0.7], [s04 + 0.6, 0.95], [s07, 1], [s10 + 0.6, 0.88], [s11 + 0.4, 0.62], [s12 + 0.3, 0.5], [s12 + 2.2, 0.5], [s12 + 3.0, 0.62], [s13, 0.78], [s13 + 0.5, 0.58], [s13 + 2.4, 0.58], [s14 + 0.4, 0.82], [s16, 0.9], [s17, 0.82], [s18 + 0.6, 0.78], [s18 + 2.3, 0.22], [AKHIR, 0.18]]);
  const stay = jadwal([[0, 0], [s01 + 0.45, 0], [s01 + 2.05, 1], [s17 + 1.2, 1], [s18 + 0.35, 0], [AKHIR, 0]]);
  const finally_ = jadwal([[0, 0], [s18 + 0.55, 0], [s18 + 2.35, 1], [AKHIR, 1]]);
  const usap = jadwal([[0, 0], [s18 + 0.45, 0], [s18 + 2.25, 1], [AKHIR, 1]]);
  const pintu = jadwal([[0, 0], [s17 + 0.95, 0], [s17 + 2.05, 1], [s18 + 2.6, 1], [AKHIR, 0.35]]);
  const keretaX = jadwal([[0, -8.5], [s02 + 0.3, -8.5], [s03 + 0.4, -6.8], [s13 + 0.55, -6.8], [s13 + 3.15, 8.5], [AKHIR, 8.5]], true);
  const lampuKereta = jadwal([[0, 0], [s02 + 0.4, 0.3], [s03 + 0.3, 0.55], [s04, 0.18], [s12, 0.12], [s13 + 0.55, 0.6], [s13 + 1.45, 0.8], [s13 + 2.45, 0.15], [s14, 0], [AKHIR, 0]]);
  const uap = jadwal([[0, 0.3], [s04, 0.55], [s12, 0.6], [s17, 0.9], [AKHIR, 1]]);

  return (t) => ({
    tokoh: {
      june: {
        tubuh: tubuhJune, lihat: lihatJune, muka: mukaJune,
        kanan: kananJuneKoridor(t), kiri: kiriJune(t),
        ...(t > s18 + 2.4 ? { tangan: 'paha' } : {}),
        condong: [condongJune(t), 0, 0], puntir: puntirJune(t),
        bahu: bahuJune(t), miring: miringJune(t), tenaga: 0.42, keras: 0.85,
      },
      theo: {
        tubuh: tubuhTheo, lihat: lihatTheo, muka: mukaTheo,
        kanan: kananTheoSisi(t), kiri: kiriTheoSisi(t),
        ...(t > s18 + 2.0 ? { tangan: 'paha' } : {}),
        condong: [condongTheo(t), 0, 0], puntir: puntirTheo(t),
        bahu: bahuTheo(t), miring: miringTheo(t), tenaga: 0.48, keras: 0.85,
      },
    },
    dunia: {
      embun: embun(t), stay: stay(t), finally: finally_(t), usap: usap(t),
      keretaX: keretaX(t), pintu: pintu(t), uap: uap(t), lampuKereta: lampuKereta(t),
    },
    cahaya: { lampu: { kereta: 0.6 * lampuKereta(t) } },
  });
};
