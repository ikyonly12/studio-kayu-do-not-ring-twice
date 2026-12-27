// Pra-cek murah sebelum periksa penuh: denah dunia vs koordinat adegan,
// blocking badan vs perabot/dinding (AABB 2,5D), dan lintasan pintu.
// Tujuannya menangkap kesalahan kasar (denah tidak sepakat, badan menembus
// meja/kursi/pintu/dinding, menyeberang dinding di luar lubang pintu) dalam
// hitungan milidetik dari teks berkas saja, tanpa menggambar apa pun, supaya
// periksa.mjs yang mahal tidak dipakai sebagai alat penemu kesalahan denah.
//
// Batas yang disengaja (konservatif, mengutamakan tidak ada positif palsu
// massal pada episode yang sudah final):
// - Badan adalah AABB tegak berjari-jari AMBANG.jariBadan di titik akar
//   segmen (di/dari/lewat/ke). Condong, angguk, tangan, dan ayunan langkah
//   tidak dimodelkan; tembus halus tetap urusan pemeriksa tembus periksa.mjs.
// - Jalur jalan/langkah didekati garis lurus antar titik lewat, disampel
//   tiap ~5 cm. Lengkung langkah mesin bisa menyimpang beberapa cm dari itu.
// - Perabot diturunkan dari TITIK dunia.js dengan ukuran baku (lihat
//   UKURAN_BAKU). Daun meja yang menjorok tidak dihitung padat (ruang lutut
//   di bawahnya memang kosong); yang padat hanya zona laci/kaki meja.
//   Episode yang perabotnya jauh dari baku sebaiknya menulis denah eksplisit
//   di cerita.json: "pracek": { "ruang": {"min":[x,z],"max":[x,z]},
//   "benda": [{"nama":"meja","min":[x,y,z],"max":[x,y,z]}],
//   "pintu": {"z":0,"x":[x0,x1]} } — bila ada, itu yang dipakai.
// - Dinding dan lubang pintu diturunkan dari panggilan dinding(...) bernama
//   'dinding-*' di dunia.js. Tanpa itu, batas ruang didekati kotak TITIK
//   yang diperlebar dan cek pintu dilewati (dilaporkan di "batas").
// - Titik P di adegan adalah sasaran tangan/lihat, jadi selisih y dan
//   geseran xz kecil terhadap TITIK dunia itu wajar; yang ditandai hanya
//   selisih xz besar (denah benar-benar tidak sepakat).
// - Komentar denah di kepala berkas tidak dibaca; komentar basi tidak
//   ditandai, tetapi juga tidak dipakai sebagai sumber kebenaran.
import fs from 'node:fs'; import path from 'node:path';
import { folder } from './_cerita.mjs';

export const AMBANG = {
  tembus: 0.02,      // penetrasi badan ke benda >= ini (m) = berat (TAHAN)
  mepet: 0.02,       // celah badan-benda < ini (m) = perhatian
  jariBadan: 0.17,   // setengah lebar badan tegak yang dipakai AABB
  jariJongkok: 0.16,
  mismatch: 0.25,    // selisih xz TITIK dunia vs P adegan > ini = perhatian
  mismatchBerat: 0.5,
  langkahSampel: 0.05,
};

// Ukuran baku perabot dari titik TITIK-nya: [lebar x, tinggi y, dalam z],
// dan geser pusat padatnya terhadap TITIK. Hanya nama yang dikenal dan
// sungguh menghalangi badan; benda di atas meja/dinding tidak ikut.
const UKURAN_BAKU = {
  // meja: dua blok laci/kaki di sisi, ruang lutut tengah kosong.
  meja: { kotak: [{ geser: [-0.45, -0.40, -0.03], ukuran: [0.34, 0.72, 0.44] }, { geser: [0.48, -0.40, -0.03], ukuran: [0.30, 0.72, 0.44] }] },
  kursi: { kotak: [{ geser: [0, -0.425 + 0.475, 0], ukuran: [0.26, 0.95, 0.30] }] },
  loker: { kotak: [{ geser: [0, 0, 0], ukuran: [0.62, 1.9, 0.42] }] },
  monitor: { kotak: [{ geser: [0, 0, 0], ukuran: [0.58, 0.42, 0.12] }] },
  teleponKoridor: { kotak: [{ geser: [0, 0, 0], ukuran: [0.22, 0.36, 0.12] }] },
  bangku: { kotak: [{ geser: [0, 0.25, 0], ukuran: [1.5, 0.5, 0.45] }] },
  koper: { kotak: [{ geser: [0, 0.19, 0], ukuran: [0.52, 0.38, 0.18] }] },
};
const TINGGI_BADAN = { berdiri: 1.75, jalan: 1.75, langkah: 1.75, putar: 1.75, duduk: 1.3, jongkok: 1.15 };

const r2 = (x) => +x.toFixed(2), cm = (x) => `${Math.round(Math.abs(x) * 100)} cm`;
const angka = (s) => { const v = parseFloat(s); return Number.isFinite(v) ? v : null; };
const titikDari = (s) => { const m = String(s).match(/\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)(?:\s*,\s*(-?[\d.]+))?\s*\]/); return m ? [angka(m[1]), angka(m[2]), m[3] === undefined ? 0 : angka(m[3])] : null; };

// Kotak AABB dari pusat + ukuran. min/max [x,y,z].
export function buatKotak(nama, pusat, ukuran) {
  return { nama, min: pusat.map((v, i) => v - ukuran[i] / 2), max: pusat.map((v, i) => v + ukuran[i] / 2) };
}
export const kotakDariMinMax = (nama, min, max) => ({ nama, min: [...min], max: [...max] });

// Celah bertanda antara AABB badan (pusat xz, jari, tinggi y0..y1) dan kotak
// benda. Positif = jarak bebas terdekat (xz), negatif = kedalaman penetrasi
// terkecil. null bila rentang y tidak tumpang-tindih sama sekali.
export function celahBadanKotak([x, z], jari, [y0, y1], kotak) {
  if (y1 <= kotak.min[1] || y0 >= kotak.max[1]) return null;
  const dx = Math.max(kotak.min[0] - (x + jari), (x - jari) - kotak.max[0]);
  const dz = Math.max(kotak.min[2] - (z + jari), (z - jari) - kotak.max[2]);
  if (dx > 0 || dz > 0) return Math.hypot(Math.max(dx, 0), Math.max(dz, 0));
  return Math.max(dx, dz); // keduanya <= 0: penetrasi = yang paling dangkal
}
// Irisan dua AABB: kedalaman tumpang-tindih terkecil, atau celah negatifnya.
export function irisKotak(a, b) {
  const d = [0, 1, 2].map((i) => Math.min(a.max[i], b.max[i]) - Math.max(a.min[i], b.min[i]));
  return Math.min(...d);
}

// Isi blok { nama: [x, y, z], ... } sesudah pola pembuka (TITIK / const P).
function blokTitik(teks, pola) {
  const m = teks.match(pola); if (!m) return {};
  const awal = teks.indexOf('{', m.index + m[0].length - 1);
  let dalam = 0, akhir = -1;
  for (let i = awal; i < teks.length; i++) { if (teks[i] === '{') dalam++; else if (teks[i] === '}' && !--dalam) { akhir = i; break; } }
  const o = {};
  if (akhir < 0) return o;
  for (const q of teks.slice(awal, akhir).matchAll(/(\w+)\s*:\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/g))
    o[q[1]] = [angka(q[2]), angka(q[3]), angka(q[4])];
  return o;
}
// TITIK dari dunia.js: export const TITIK = { nama: [x, y, z], ... }
export const parseTitik = (teks) => blokTitik(teks ?? '', /TITIK\s*=\s*\{/);
// Tabel titik lokal adegan: const P = { nama: [x, y, z], ... }
export const parseTitikAdegan = (teks) => blokTitik(teks ?? '', /const\s+P\s*=\s*\{/);
// Panggilan dinding(lebar, tinggi, tebal, bahan, [x,y,z], 'nama') di dunia.js.
export function parseDinding(teks) {
  const o = [];
  for (const m of teks.matchAll(/dinding\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,[^,]+,\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]\s*,\s*'([^']+)'\)/g))
    o.push(buatKotak(m[7], [angka(m[4]), angka(m[5]), angka(m[6])], [angka(m[1]), angka(m[2]), angka(m[3])]));
  return o;
}

// Denah dari teks dunia.js (+ denah eksplisit cerita.json bila ada).
// Mengembalikan { titik, ruang:{min:[x,z],max:[x,z]}|null,
//   pintu:{z,x:[x0,x1]}|null, benda:[kotak], batas:[string] }
export function denahDariDunia(teksDunia, eksplisit) {
  const batas = [], titik = parseTitik(teksDunia ?? '');
  if (eksplisit?.benda?.length || eksplisit?.ruang) {
    batas.push('denah eksplisit dari cerita.json "pracek" dipakai, turunan dunia.js dilewati');
    return { titik, ruang: eksplisit.ruang ?? null, pintu: eksplisit.pintu ?? null,
      benda: (eksplisit.benda ?? []).map((b) => kotakDariMinMax(b.nama, b.min, b.max)), batas };
  }
  const dinding = parseDinding(teksDunia ?? '');
  const benda = [...dinding];
  for (const [nama, baku] of Object.entries(UKURAN_BAKU)) {
    const t = titik[nama]; if (!t) continue;
    baku.kotak.forEach((k, i) => benda.push(buatKotak(baku.kotak.length > 1 ? `${nama}-${i + 1}` : nama,
      [t[0] + k.geser[0], t[1] + k.geser[1], t[2] + k.geser[2]], k.ukuran)));
  }
  // Dinding pemisah: segmen-segmen tipis di z yang sama; celah x di antara
  // segmen bawah (yang menyentuh lantai) adalah lubang pintu.
  const pemisah = dinding.filter((d) => /pemisah/.test(d.nama) && d.min[1] < 0.1);
  let pintu = null;
  if (pemisah.length >= 2) {
    const z = (pemisah[0].min[2] + pemisah[0].max[2]) / 2;
    const seg = pemisah.filter((d) => Math.abs((d.min[2] + d.max[2]) / 2 - z) < 0.05)
      .map((d) => [d.min[0], d.max[0]]).sort((a, b) => a[0] - b[0]);
    let celah = null;
    for (let i = 0; i + 1 < seg.length; i++) {
      const g = [seg[i][1], seg[i + 1][0]];
      if (g[1] - g[0] > 0.4 && (!celah || g[1] - g[0] > celah[1] - celah[0])) celah = g;
    }
    if (celah) pintu = { z, x: celah };
  }
  if (pintu) benda.push(kotakDariMinMax('pintu', [pintu.x[0], 0.05, pintu.z - 0.03], [pintu.x[1], 2.06, pintu.z + 0.03]));
  else batas.push('lubang pintu tidak terbaca dari dinding pemisah dunia.js; cek lintasan pintu dilewati');
  // Batas ruang dari dinding luar; tanpa dinding, dari kotak TITIK diperlebar.
  let ruang = null;
  const luar = dinding.filter((d) => !/pemisah/.test(d.nama));
  if (luar.length >= 3) {
    // Muka dalam: dinding barat memberi min x = max-nya, timur max x = min-nya, dst.
    const muka = (sumbu, sisi) => { const L = luar.filter((d) => (sisi < 0 ? d.max[sumbu] <= 0.01 : d.min[sumbu] >= -0.01) && (d.max[sumbu] - d.min[sumbu]) < 0.5);
      return L.length ? (sisi < 0 ? Math.max(...L.map((d) => d.max[sumbu])) : Math.min(...L.map((d) => d.min[sumbu]))) : null; };
    ruang = { min: [muka(0, -1), muka(2, -1)], max: [muka(0, 1), muka(2, 1)] };
    if (ruang.min.includes(null) || ruang.max.includes(null)) ruang = null;
  }
  if (!ruang && Object.keys(titik).length) {
    const xs = Object.values(titik).map((t) => t[0]), zs = Object.values(titik).map((t) => t[2]);
    ruang = { min: [Math.min(...xs) - 0.9, Math.min(...zs) - 0.4], max: [Math.max(...xs) + 0.9, Math.max(...zs) + 0.9] };
    batas.push('batas ruang didekati dari kotak TITIK dunia.js (dinding luar tidak terbaca); cek keluar-ruang longgar');
  }
  if (!Object.keys(titik).length) batas.push('TITIK tidak ditemukan di dunia.js; perabot baku tidak bisa diturunkan');
  return { titik, ruang, pintu, benda, batas };
}

// Segmen badan dari teks adegan: { mulai: S.sXX + n, gerak: jalan('id',
// { dari:[x,z], lewat:[[x,z]], ke:[x,z], lama }) } dan sejenisnya.
export function segmenBadan(teks) {
  const o = [];
  const re = /\{\s*mulai:\s*([^,}]+?)\s*,\s*(?:lebur:\s*[\d.]+\s*,\s*)?gerak:\s*(\w+)\(\s*'([^']+)'\s*,\s*\{([^}]*)\}\s*\)\s*\}/g;
  for (const m of teks.matchAll(re)) {
    const [, mulai, gerak, tokoh, isi] = m;
    const sm = mulai.match(/S\.(\w+)\s*(?:\+\s*([\d.]+))?/);
    const ambil = (k) => { const q = isi.match(new RegExp(`${k}:\\s*\\[\\s*(-?[\\d.]+)\\s*,\\s*(-?[\\d.]+)\\s*\\]`)); return q ? [angka(q[1]), angka(q[2])] : null; };
    const lewat = [...isi.matchAll(/lewat:\s*\[((?:\[[^\]]*\]\s*,?\s*)+)\]/g)]
      .flatMap((q) => [...q[1].matchAll(/\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/g)].map((p) => [angka(p[1]), angka(p[2])]));
    const di = ambil('di'), dari = ambil('dari'), ke = ambil('ke');
    const jalur = dari && ke ? [dari, ...lewat, ke] : di ? [di] : dari ? [dari] : ke ? [ke] : [];
    if (!jalur.length) continue;
    const lama = angka(isi.match(/lama:\s*([\d.]+)/)?.[1]);
    o.push({ tokoh, gerak, shot: sm?.[1] ?? null, geser: sm ? angka(sm[2]) ?? 0 : angka(mulai) ?? 0, jalur, lama });
  }
  return o;
}

// Sampel jalur poligaris tiap ~langkahSampel meter: [{x,z,f}] f = fraksi jarak.
function sampelJalur(jalur) {
  if (jalur.length === 1) return [{ x: jalur[0][0], z: jalur[0][1], f: 0 }];
  const ruas = jalur.slice(1).map((p, i) => Math.hypot(p[0] - jalur[i][0], p[1] - jalur[i][1]));
  const total = ruas.reduce((a, b) => a + b, 0) || 1, o = [];
  let jalan = 0;
  jalur.slice(1).forEach((p, i) => {
    const n = Math.max(1, Math.ceil(ruas[i] / AMBANG.langkahSampel));
    for (let k = i ? 1 : 0; k <= n; k++) { const f = k / n;
      o.push({ x: jalur[i][0] + (p[0] - jalur[i][0]) * f, z: jalur[i][1] + (p[1] - jalur[i][1]) * f, f: (jalan + ruas[i] * f) / total }); }
    jalan += ruas[i];
  });
  return o;
}

// Titik x tempat jalur menyeberangi bidang z=zb (sampel tepat di bidang
// tidak memutus deteksi tanda).
function lintasanBidang(sampel, zb) {
  const o = []; let q = null;
  for (const p of sampel) { const d = p.z - zb;
    if (Math.abs(d) < 1e-9) { if (q && Math.sign(q.z - zb) !== 0) o.push(p.x); continue; }
    if (q && Math.sign(q.z - zb) !== Math.sign(d)) { const f = (zb - q.z) / (p.z - q.z); o.push(q.x + (p.x - q.x) * f); }
    q = p; }
  return o;
}
const temuan = (jenis, berat, shot, objek, koordinat, jarak, teks, tokoh) =>
  ({ jenis, berat, shot, objek, ...(tokoh && { tokoh }), koordinat: koordinat.map(r2), jarak: r2(jarak), teks });

// Cek blocking murni. segmen: hasil segmenBadan (+ shot/waktuMulai terisi),
// benda/ruang/pintu: hasil denahDariDunia, urutanShot: [{id, mulai, lama}]
// untuk menaruh sampel ke shot yang benar. Mengembalikan temuan ter-dedupe
// per (shot, tokoh, objek, jenis) dengan kasus terburuknya.
export function pracekBlocking({ segmen, benda, ruang, pintu, urutanShot = [], ambang = AMBANG }) {
  const mulaiShot = new Map(urutanShot.map((s) => [s.id, s.mulai]));
  const shotDi = (t, cadangan) => urutanShot.find((s) => t >= s.mulai - 0.001 && t < s.mulai + s.lama + 0.001)?.id ?? cadangan ?? urutanShot.at(-1)?.id ?? '*';
  const terburuk = new Map();
  const catat = (t) => { const k = `${t.shot}|${t.tokoh ?? ''}|${t.objek}|${t.jenis}`;
    const lama = terburuk.get(k); if (!lama || t.jarak < lama.jarak) terburuk.set(k, t); };
  // Kursi yang sedang dituju untuk duduk bukan tembus: segmen duduk, dan
  // langkah/jalan yang berakhir di dekat kursi lalu diikuti duduk tokoh sama.
  const dudukDi = segmen.filter((s) => s.gerak === 'duduk').map((s) => ({ tokoh: s.tokoh, di: s.jalur.at(-1) }));
  for (const s of segmen) {
    const t0 = (mulaiShot.get(s.shot) ?? 0) + (s.geser ?? 0);
    const sampel = sampelJalur(s.jalur);
    const jari = s.gerak === 'jongkok' ? ambang.jariJongkok : ambang.jariBadan;
    const y = [0, TINGGI_BADAN[s.gerak] ?? 1.75];
    const lintasan = pintu ? lintasanBidang(sampel, pintu.z) : [];
    const menyeberangPintu = lintasan.some((x) => x > pintu.x[0] - 0.05 && x < pintu.x[1] + 0.05);
    const keKursi = dudukDi.some((d) => d.tokoh === s.tokoh
      && [s.jalur[0], s.jalur.at(-1)].some((p) => Math.hypot(p[0] - d.di[0], p[1] - d.di[1]) < 0.45));
    for (const [i, p] of sampel.entries()) {
      const t = t0 + p.f * (s.lama ?? 0), shot = shotDi(t, s.shot);
      if (ruang) {
        const keluar = Math.max(ruang.min[0] - p.x, p.x - ruang.max[0], ruang.min[1] - p.z, p.z - ruang.max[1]);
        if (keluar > ambang.tembus) catat(temuan('pracek-keluar-ruang', true, shot, 'ruang', [p.x, p.z], -keluar,
          `shot ${shot}: badan ${s.tokoh} di [${r2(p.x)}, ${r2(p.z)}] keluar batas ruang x ${r2(ruang.min[0])}..${r2(ruang.max[0])}, z ${r2(ruang.min[1])}..${r2(ruang.max[1])} sejauh ${cm(keluar)}. Geser blocking-nya ke dalam, atau perbaiki denah dunia.js bila ruangnya memang lebih besar.`, s.tokoh));
      }
      if (pintu && i === 0) for (const x of lintasan) {
        if (x < pintu.x[0] - 0.02 || x > pintu.x[1] + 0.02)
          catat(temuan('pracek-pintu', true, shot, 'dinding-pemisah', [x, pintu.z], -Math.min(Math.abs(x - pintu.x[0]), Math.abs(x - pintu.x[1])),
            `shot ${shot}: jalur ${s.tokoh} menyeberangi dinding pemisah z=${r2(pintu.z)} di x=${r2(x)}, di luar lubang pintu x ${r2(pintu.x[0])}..${r2(pintu.x[1])}. Lewatkan jalurnya melalui pintu, atau geser lubang pintu di dunia.js.`, s.tokoh));
      }
      for (const b of benda) {
        if (b.nama === 'pintu' && menyeberangPintu) continue; // daun sedang dibuka untuknya
        if (/^kursi/.test(b.nama) && (s.gerak === 'duduk' || keKursi)) continue;
        if (/^meja/.test(b.nama) && s.gerak === 'duduk') continue;
        const celah = celahBadanKotak([p.x, p.z], jari, y, b);
        if (celah === null || celah >= ambang.mepet) continue;
        const berat = celah <= -ambang.tembus;
        catat(temuan(berat ? 'pracek-tembus' : 'pracek-mepet', berat, shot, b.nama, [p.x, p.z], celah,
          berat
            ? `shot ${shot}: badan ${s.tokoh} (${s.gerak}) di [${r2(p.x)}, ${r2(p.z)}] menembus ${b.nama} sedalam ${cm(celah)} (kotak x ${r2(b.min[0])}..${r2(b.max[0])}, z ${r2(b.min[2])}..${r2(b.max[2])}). Geser jalur/berdirinya menjauh, atau geser ${b.nama} di dunia.js bila denahnya yang salah.`
            : `shot ${shot}: badan ${s.tokoh} (${s.gerak}) di [${r2(p.x)}, ${r2(p.z)}] mepet ${b.nama}, celah hanya ${cm(celah)} (kotak x ${r2(b.min[0])}..${r2(b.max[0])}, z ${r2(b.min[2])}..${r2(b.max[2])}). Ruang sempit: beri celah atau terima tembus halus di periksa penuh.`, s.tokoh));
      }
    }
  }
  // Dua badan terlalu dekat pada saat yang sama (sampel jalur berwaktu;
  // ujung segmen saja menandai orang yang bergantian menempati titik sama).
  const berwaktu = segmen.map((s) => { const t0 = (mulaiShot.get(s.shot) ?? 0) + (s.geser ?? 0);
    return { s, sampel: sampelJalur(s.jalur).map((p) => ({ ...p, t: t0 + p.f * (s.lama ?? 0) })) }; });
  for (let i = 0; i < berwaktu.length; i++) for (let j = i + 1; j < berwaktu.length; j++) {
    const A = berwaktu[i], B = berwaktu[j];
    if (A.s.tokoh === B.s.tokoh) continue;
    for (const a of A.sampel) {
      let dekat = null;
      for (const b of B.sampel) if (Math.abs(b.t - a.t) < 0.3 && (!dekat || Math.abs(b.t - a.t) < Math.abs(dekat.t - a.t))) dekat = b;
      if (!dekat) continue;
      const d = Math.hypot(a.x - dekat.x, a.z - dekat.z);
      if (d < ambang.jariBadan * 2 - ambang.tembus) {
        const shot = shotDi(a.t, A.s.shot);
        catat(temuan('pracek-mepet', false, shot, B.s.tokoh, [a.x, a.z], d - ambang.jariBadan * 2,
          `shot ${shot}: badan ${A.s.tokoh} di [${r2(a.x)}, ${r2(a.z)}] dan ${B.s.tokoh} di [${r2(dekat.x)}, ${r2(dekat.z)}] hanya berjarak ${cm(d)} pada saat yang sama; dua badan butuh kira-kira ${cm(ambang.jariBadan * 2)}.`, A.s.tokoh));
      }
    }
  }
  return [...terburuk.values()].sort((a, b) => a.jarak - b.jarak);
}

// TITIK dunia vs tabel P adegan: nama sama, koordinat xz harus sepakat.
export function pracekKoordinat({ titikDunia, titikAdegan, ambang = AMBANG }) {
  const o = [];
  for (const [nama, a] of Object.entries(titikAdegan ?? {})) {
    const d = titikDunia?.[nama]; if (!d) continue;
    const selisih = Math.hypot(a[0] - d[0], a[2] - d[2]);
    if (selisih <= ambang.mismatch) continue;
    const berat = selisih > ambang.mismatchBerat;
    o.push(temuan('pracek-koordinat', berat, '*', nama, [a[0], a[2]], -selisih,
      `denah tidak sepakat: ${nama} di adegan [${r2(a[0])}, ${r2(a[2])}] tetapi TITIK dunia.js [${r2(d[0])}, ${r2(d[2])}], selisih xz ${cm(selisih)}. Samakan salah satunya sebelum blocking dibangun di atasnya.`));
  }
  return o.sort((a, b) => a.jarak - b.jarak);
}

// Pintu masuk dari teks (murni, untuk uji dan integrator yang sudah memegang
// berkasnya). C: cerita.json, J: jadwal (boleh null; lama shot dari C).
export function pracekDariTeks({ C, J, teksDunia, teksAdegan }) {
  const denah = denahDariDunia(teksDunia, C?.pracek);
  const batas = [...denah.batas];
  const urutanShot = (J?.shot ?? C?.shot ?? []).map((s, i, L) => ({
    id: s.id, lama: s.lama ?? 0,
    mulai: s.adegan?.waktu ?? L.slice(0, i).reduce((a, q) => a + (q.lama ?? 0), 0),
  }));
  const temuan = [], ringkasSegmen = {};
  for (const [adeganId, teks] of Object.entries(teksAdegan ?? {})) {
    const segmen = segmenBadan(teks);
    ringkasSegmen[adeganId] = segmen.length;
    if (!segmen.length) batas.push(`adegan ${adeganId}: tidak ada segmen badan yang terbaca (gerak ditulis sebagai fungsi?); blocking adegan ini dilewati`);
    temuan.push(...pracekKoordinat({ titikDunia: denah.titik, titikAdegan: parseTitikAdegan(teks) }));
    temuan.push(...pracekBlocking({ segmen, benda: denah.benda, ruang: denah.ruang, pintu: denah.pintu, urutanShot }));
  }
  if (!Object.keys(teksAdegan ?? {}).length) batas.push('tidak ada adegan bersama; blocking per shot tidak diperiksa (posisi badan ada di berkas shot)');
  const unik = [...new Map(temuan.map((t) => [`${t.shot}|${t.tokoh ?? ''}|${t.objek}|${t.jenis}`, t])).values()]
    .sort((a, b) => a.jarak - b.jarak);
  return { temuan: unik, denah, batas,
    ringkas: { berat: unik.filter((t) => t.berat).length, perhatian: unik.filter((t) => !t.berat).length,
      shot: urutanShot.length, segmen: ringkasSegmen, benda: denah.benda.map((b) => b.nama) } };
}

// Pintu masuk dari berkas episode. id: nama folder cerita. C/J boleh
// diberikan integrator (periksa.mjs sudah memegangnya) supaya tidak dibaca dua kali.
export function pracekCerita(id, { C, J } = {}) {
  const d = folder(id), bc = (f) => { try { return fs.readFileSync(path.join(d, f), 'utf8'); } catch { return ''; } };
  C ??= JSON.parse(bc('cerita.json') || '{}');
  const teksAdegan = {};
  for (const a of C.adegan ?? []) teksAdegan[a.id] = bc(path.join('adegan', a.id + '.js'));
  return pracekDariTeks({ C, J, teksDunia: bc('dunia.js'), teksAdegan });
}
