// Matriks naskah-visual: tiap baris narasi, dialog, dan kejadian di naskah
// dipasangkan dengan gambar yang membuktikannya.
//
// Dua perbaikan terhadap versi lama:
// 1. Validasi awal rumusan aksi/benda/reaksi terhadap metadata frame shot
//    (tokoh, tempat, jendela ucapan, detik/frame, kata kunci benda di metadata
//    tempat/shot) SEBELUM lembar bukti digambar. Mismatch yang pasti salah
//    (tokoh/tempat yang disebut tidak ada di shot itu) menahan; yang mungkin
//    salah menjadi catatan spesifik per baris/shot/kata kunci.
// 2. Hash per baris: bukti gambar satu baris hanya di-reset bila rumusan atau
//    frame baris ITU berubah (naskah/aksi/benda/reaksi/shot/detik/sidik shot),
//    bukan baris lain. Kunci lama tanpa hash baris diterima sebagai warisan dan
//    dicap hash-nya oleh matriks.mjs tanpa me-reset bukti yang sudah ada.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { folder, kalimat, rata, termuat } from './_cerita.mjs';
import { sidikShot } from './_teks.mjs';
import { cocok } from './_kode.mjs';

export const berkas = (id) => `${folder(id)}/matriks.json`;
export const kunci = (id) => `${folder(id)}/bukti/matriks.json`;

const baca = (f, d) => {
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (e) {
    if (fs.existsSync(f)) throw new Error(`${f} bukan JSON yang sah: ${e.message}`);
    return d;
  }
};

// Semua ucapan, lalu semua kalimat naskah yang bukan ucapan (petunjuk adegan)
export function barisWajib({ naskah, C, J }) {
  const U = new Map(C.ucapan.map((u) => [u.id, u]));
  const O = [];
  for (const s of J.shot) {
    for (const u of s.ucapan) {
      const x = U.get(u.id);
      O.push({
        id: u.id, naskah: x.teks, siapa: x.siapa, shot: s.id,
        detik: +Math.min(s.lama - 0.05, Math.max(0, u.di) + u.detik * 0.6).toFixed(2),
      });
    }
  }
  const teks = C.ucapan.map((u) => u.teks);
  const lewat = (C.dilewati ?? []).map((x) => x.kutipan);
  kalimat(naskah).forEach((k, i) => {
    if (termuat(k, teks) >= 0.6 || termuat(k, lewat) >= 0.6) return;
    const s = J.shot.map((s) => [termuat(k, s.kutipan ?? []), s]).sort((a, b) => b[0] - a[0])[0]?.[1];
    if (s) {
      O.push({
        id: `k${String(i + 1).padStart(2, '0')}`, naskah: k, siapa: 'kejadian',
        shot: s.id, detik: +(s.lama * 0.5).toFixed(2),
      });
    }
  });
  const n = new Map(J.shot.map((s, i) => [s.id, i]));
  return O.sort((a, b) => n.get(a.shot) - n.get(b.shot) || a.detik - b.detik);
}

// Sidik frame baris (lama, dipertahankan): sidik shot + detik yang dipilih.
export const sidikBaris = (id, J, b) => {
  const s = J.shot.find((x) => x.id === b.shot);
  return s ? `${sidikShot(id, s)}@${b.detik}` : null;
};

// --- Hash per baris -----------------------------------------------------------
// Dipecah per bagian supaya sebab reset bisa disebut spesifik ("aksi berubah"),
// bukan sekadar "berubah". kode/tampak/cocok sengaja TIDAK ikut: itu bukti
// hasil melihat gambar, bukan rumusan/frame yang dibuktikan.
const sidikTeks = (x) => crypto.createHash('sha256').update(String(x ?? '')).digest('hex').slice(0, 16);

export function bagianBaris(b, sidikFrame) {
  return {
    naskah: sidikTeks(rata(b.naskah)),
    aksi: sidikTeks(rata(b.aksi)),
    benda: sidikTeks(rata(b.benda)),
    reaksi: sidikTeks(rata(b.reaksi)),
    shotDetik: sidikTeks(`${b.shot}@${Number(b.detik).toFixed(2)}`),
    frame: sidikTeks(sidikFrame ?? ''),
  };
}

export function hashBaris(b, sidikFrame) {
  const bagian = bagianBaris(b, sidikFrame);
  return sidikTeks(Object.entries(bagian).map(([k, v]) => `${k}=${v}`).join('|'));
}

const NAMA_BAGIAN = {
  naskah: 'naskah', aksi: 'aksi', benda: 'benda', reaksi: 'reaksi',
  shotDetik: 'shot/detik', frame: 'frame shot (kode/tempat/tokoh shot)',
};

// Bagian mana yang berubah dibanding kunci tersimpan; [] bila sama/tidak tahu.
export function bagianBerubah(b, sidikFrame, kunciBaris) {
  if (!kunciBaris?.bagian) return [];
  const kini = bagianBaris(b, sidikFrame);
  return Object.keys(kini).filter((k) => kunciBaris.bagian[k] !== kini[k])
    .map((k) => NAMA_BAGIAN[k] ?? k);
}

// --- Kata kunci & validasi awal rumusan vs metadata frame ---------------------
const BUANG = new Set((
  'yang dan di ke dari untuk dengan pada adalah itu ini atau tidak ada akan sudah ' +
  'sambil lalu kemudian saat ketika karena tetapi juga hanya saja masih sedang telah ' +
  'para seorang sebuah suatu dalam atas bawah depan belakang samping dekat jauh ' +
  'the a an and or of to in on at is are was were be with for from into over under ' +
  'tidak ada orang lain'
).split(' '));

const token = (x) => rata(x).split(' ').filter(Boolean);

// Akar kata kasar untuk pencocokan kata kunci Indonesia/Inggris:
// menunduk->tunduk? (men- dibuang), terbaca->baca, diulang/terulang->ulang.
export function akarKata(w) {
  let x = String(w ?? '');
  x = x.replace(/(nya|lah|kah)$/, '');
  x = x.replace(/^(meng|meny|men|mem|me|ber|ter|per|di|ke|se|pe)/, (m) =>
    (x.length - m.length >= 3 ? '' : m));
  x = x.replace(/(kan|an|i)$/, (m) => (x.length - m.length >= 4 ? '' : m));
  return x;
}

export function kataKunci(x) {
  const keluar = [];
  for (const w of token(x)) {
    if (w.length < 3 || BUANG.has(w)) continue;
    if (!keluar.includes(w)) keluar.push(w);
  }
  return keluar;
}

const cocokKata = (a, b) => {
  const x = akarKata(a);
  const y = akarKata(b);
  return x === y || (Math.min(x.length, y.length) >= 4 && (x.startsWith(y) || y.startsWith(x)));
};
const adaKata = (kata, daftar) => daftar.some((w) => cocokKata(kata, w));

// Frasa id seperti "elias_luar"/"ruang-keamanan" muncul sebagai urutan token?
const frasaAda = (frasaToken, daftarToken) => {
  if (!frasaToken.length) return false;
  for (let i = 0; i + frasaToken.length <= daftarToken.length; i++) {
    if (frasaToken.every((w, j) => daftarToken[i + j] === w)) return true;
  }
  return false;
};

// Validasi awal satu baris. s = shot jadwal (J), C = cerita.json,
// korpus = teks metadata frame (wujud tempat, sebab/kamera shot, denah, kode shot).
// Mengembalikan { tahan: [...], catatan: [...] } berisi pesan spesifik
// "baris shot kata kunci ...". tahan = pasti tidak cocok dengan frame shot itu.
export function validasiAksi({ b, w, s, C, korpus = '', fps = 24 }) {
  const tahan = [];
  const catatan = [];
  const awal = `${b.id} shot ${s.id}`;
  const frame = Math.round(Number(b.detik) * fps);
  const tokohShot = s.tokoh ?? [];
  const teksAksi = token(`${b.aksi} ${b.reaksi}`);
  const teksSemua = token(`${b.aksi} ${b.benda} ${b.reaksi}`);

  // Tokoh yang disebut di aksi/reaksi tetapi tidak ada di metadata shot:
  // ia tidak mungkin terlihat di frame itu. Pengecualian suara/telepon
  // (tokoh di luar layar) hanya menjadi catatan.
  const pemilikToken = new Map();
  for (const t of C?.tokoh ?? []) {
    for (const x of String(t.id).split(/[-_]/)) {
      if (!pemilikToken.has(x)) pemilikToken.set(x, []);
      pemilikToken.get(x).push(t.id);
    }
  }
  for (const t of C?.tokoh ?? []) {
    if (tokohShot.includes(t.id)) continue;
    const frasa = String(t.id).split(/[-_]/).filter(Boolean);
    const khas = frasa.filter((x) => x.length >= 3 && pemilikToken.get(x)?.length === 1);
    const disebut = frasaAda(frasa, teksAksi) || khas.some((x) => teksAksi.includes(x));
    if (!disebut) continue;
    const kata = frasa.join(' ');
    const suaraLuar = /suara|telepon|phone|voice/.test(rata(`${b.aksi} ${b.reaksi}`));
    const pesan = `${awal}: kata kunci tokoh "${kata}" disebut di aksi/reaksi, tetapi tokoh ` +
      `di frame shot ${s.id} hanya [${tokohShot.join(', ') || 'tidak ada'}]; ` +
      `ganti shot/detik atau rumusan aksinya`;
    (suaraLuar ? catatan : tahan).push(suaraLuar ? `${pesan} (mungkin suara luar layar)` : pesan);
  }

  // Tempat yang disebut penuh tetapi bukan tempat shot ini.
  for (const t of C?.tempat ?? []) {
    if (!s.tempat || t.id === s.tempat) continue;
    const frasa = String(t.id).split(/[-_]/).filter(Boolean);
    if (frasa.length >= 2 && frasaAda(frasa, teksSemua)) {
      tahan.push(`${awal}: kata kunci tempat "${frasa.join(' ')}" disebut di rumusan, ` +
        `tetapi tempat shot ${s.id} adalah "${s.tempat}"; ganti shot atau rumusan`);
    }
  }

  // Pembicara tidak ada di shot (bisa suara luar layar, jadi catatan saja).
  const siapa = w?.siapa ?? b.siapa;
  if (siapa && !['narator', 'kejadian'].includes(siapa) && tokohShot.length &&
      !tokohShot.includes(siapa)) {
    catatan.push(`${awal}: pembicara "${siapa}" tidak ada di tokoh shot ${s.id} ` +
      `[${tokohShot.join(', ')}]; pastikan memang suara luar layar atau ganti shot`);
  }

  // Detik pilihan di luar jendela ucapannya di shot ini: aksi mungkin belum/
  // sudah terjadi pada frame itu.
  const u = (s.ucapan ?? []).find((x) => x.id === b.id);
  if (u && (b.detik < u.di - 0.05 || b.detik > u.di + u.detik + 0.35)) {
    catatan.push(`${awal}: detik ${Number(b.detik).toFixed(2)} (frame ${frame}) di luar jendela ` +
      `ucapan ${b.id} ${u.di.toFixed(2)}–${(u.di + u.detik).toFixed(2)} dtk; ` +
      `aksi "${String(b.aksi).slice(0, 60)}" mungkin belum/sudah terjadi di frame itu`);
  }

  // Kata kunci benda yang tidak ditemukan di metadata frame mana pun.
  if (rata(b.benda) !== 'tidak ada') {
    const kunciBenda = kataKunci(b.benda);
    const tokenKorpus = token(korpus);
    const hilang = kunciBenda.filter((k) => !adaKata(k, tokenKorpus));
    if (kunciBenda.length && hilang.length > kunciBenda.length / 2) {
      catatan.push(`${awal}: kata kunci benda [${hilang.join(', ')}] tidak ditemukan di metadata ` +
        `frame shot ${s.id} (tempat ${s.tempat ?? '?'}, sebab/kamera/denah/kode shot); ` +
        `periksa rumusan benda "${b.benda}" sebelum lembar bukti digambar`);
    }
  }

  // Bukti tampak sudah diisi tetapi tidak memuat kata kunci aksi/benda sama
  // sekali: rumusan dan frame kemungkinan tidak sejalan.
  if (kataKunci(b.tampak).length >= 3) {
    const kunciAksi = [...kataKunci(b.aksi), ...kataKunci(b.benda)];
    const tokenTampak = token(b.tampak);
    if (kunciAksi.length && !kunciAksi.some((k) => adaKata(k, tokenTampak))) {
      catatan.push(`${awal}: kata kunci aksi/benda [${kunciAksi.join(', ')}] tidak ada satu pun ` +
        `di tampak "${String(b.tampak).slice(0, 80)}"; samakan rumusan aksi dengan yang terlihat di frame`);
    }
  }
  return { tahan, catatan };
}

// Korpus metadata frame satu shot dari cerita.json + berkas kode shot/adegan.
function korpusShot(id, C, s) {
  const mentah = (C?.shot ?? []).find((x) => x.id === s.id) ?? {};
  const tempat = (C?.tempat ?? []).find((x) => x.id === s.tempat) ?? {};
  const adegan = (C?.adegan ?? []).find((x) => x.id === (s.adegan?.id ?? mentah.adegan)) ?? {};
  const tokoh = (C?.tokoh ?? []).filter((t) => (s.tokoh ?? []).includes(t.id));
  const bagian = [
    s.tempat, tempat.wujud, adegan.denah, mentah.sebab, mentah.kamera, mentah.sambung,
    mentah.mukaTertutup, ...(mentah.kutipan ?? []),
    ...tokoh.map((t) => `${t.id} ${t.wujud ?? ''}`),
    ...(s.ucapan ?? []).map((u) => u.teks ?? ''),
  ];
  if (id) {
    for (const f of [`shot/${s.id}.js`, s.adegan?.id ? `adegan/${s.adegan.id}.js` : null]) {
      if (!f) continue;
      try { bagian.push(fs.readFileSync(path.join(folder(id), f), 'utf8').slice(0, 20000)); } catch {}
    }
  }
  return bagian.filter(Boolean).join(' ');
}

const jumlahKata = (x) => rata(x).split(' ').filter(Boolean).length;

// matriks/kunciBukti/sidikDari bisa disuntik untuk pengujian tanpa berkas cerita.
export function periksaMatriks({ id, naskah, C, J, matriks, kunciBukti, sidikDari }) {
  const W = barisWajib({ naskah, C, J });
  const M = matriks ?? baca(berkas(id), []);
  const A = new Map((Array.isArray(M) ? M : []).map((b) => [b.id, b]));
  const K = kunciBukti ?? baca(kunci(id), {});
  const belum = [];
  const gambar = [];
  const lihat = [];
  const salah = [];
  const mismatch = [];
  const catatanAksi = [];
  const reset = []; // [{ id, shot, sebab: [...] }] hanya baris yang digambar ulang
  const warisan = []; // baris kunci lama tanpa hash baris; buktinya tetap sah
  const sidik = sidikDari ?? ((b) => sidikBaris(id, J, b));

  for (const w of W) {
    const b = A.get(w.id);
    if (!b) { belum.push(`${w.id}: belum ada di matriks`); continue; }
    if (rata(b.naskah) !== rata(w.naskah)) {
      belum.push(`${w.id}: naskah di matriks berubah ("${String(b.naskah).slice(0, 60)}" ` +
        `seharusnya "${w.naskah.slice(0, 60)}"); jalankan matriks.mjs untuk menyusun ulang baris ini saja`);
      continue;
    }
    const s = J.shot.find((x) => x.id === b.shot);
    if (!s) { belum.push(`${w.id}: shot "${b.shot}" tidak ada`); continue; }
    if (!(b.detik >= 0 && b.detik < s.lama)) {
      belum.push(`${w.id} shot ${s.id}: "detik" ${b.detik} harus di dalam shot ` +
        `(0 sampai ${s.lama.toFixed(2)} dtk, frame 0–${Math.max(0, s.frame - 1)})`);
      continue;
    }
    const kurang = [['aksi', 3], ['benda', 1], ['reaksi', 2]]
      .filter(([k, n]) => jumlahKata(b[k]) < n).map(([k]) => k);
    if (kurang.length) { belum.push(`${w.id} shot ${s.id}: isi ${kurang.join(', ')}`); continue; }

    const v = validasiAksi({ b, w, s, C, korpus: korpusShot(id, C, s), fps: J.fps ?? 24 });
    mismatch.push(...v.tahan);
    catatanAksi.push(...v.catatan);
    if (v.tahan.length) continue; // jangan gambar lembar untuk rumusan yang pasti salah

    const k = K[w.id];
    const sidikFrame = sidik(b, s);
    if (!k) {
      gambar.push(b);
      reset.push({ id: w.id, shot: s.id, sebab: ['belum pernah digambar'] });
      continue;
    }
    if (k.baris && k.baris !== hashBaris(b, sidikFrame)) {
      const berubah = bagianBerubah(b, sidikFrame, k);
      gambar.push(b);
      reset.push({
        id: w.id, shot: s.id,
        sebab: berubah.length ? berubah.map((x) => `${x} berubah`) : ['rumusan/frame baris ini berubah'],
      });
      continue;
    }
    if (k.sidik !== sidikFrame) {
      gambar.push(b);
      reset.push({ id: w.id, shot: s.id, sebab: ['frame shot/detik berubah'] });
      continue;
    }
    if (!k.baris) warisan.push(w.id);
    if (!b.kode || !cocok(w.id, b.kode, k)) {
      lihat.push(`${w.id} shot ${s.id}: ${b.kode ? 'kode tidak cocok dengan gambarnya' : 'kode belum diisi'}`);
      continue;
    }
    if (jumlahKata(b.tampak) < 4) {
      lihat.push(`${w.id} shot ${s.id}: isi "tampak", apa yang benar-benar terlihat di gambarnya`);
      continue;
    }
    if (b.cocok !== true) {
      salah.push(`${w.id} shot ${s.id}: gambarnya belum membuktikan "${w.naskah.slice(0, 80)}" ` +
        `(aksi: ${b.aksi}; tampak: ${b.tampak})`);
    }
  }
  return {
    W, M, K, belum, gambar, lihat, salah, mismatch, catatanAksi, reset, warisan,
    lulus: !belum.length && !gambar.length && !lihat.length && !salah.length && !mismatch.length,
  };
}
