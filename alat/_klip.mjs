// Pembagian gambar ke beberapa mesin, klip bermutu tinggi untuk mengirim gambarnya,
// dan unduhan artefak yang bisa dilanjutkan. Dipakai film.mjs, gabung.mjs, github.mjs.
//
// Unduhan artefak (unduhArtefak) dirancang supaya satu artefak yang gagal tidak
// menggagalkan semuanya: tiap artefak dicoba sendiri dengan jeda membesar
// (backoff), paralelnya dibatasi, artefak yang sudah ada dan valid dilewati,
// dan hasil tiap percobaan diverifikasi (isi-*.json + checksum klip/PNG)
// sebelum menggantikan folder lama. Kegagalan dilaporkan per artefak.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { jalan } from './_umum.mjs';
import { berkasPeriksa } from './_bukti.mjs';

export const sidikBerkas = (f, algo = 'sha1') =>
  crypto.createHash(algo).update(fs.readFileSync(f)).digest('hex');
const sha = (f) => sidikBerkas(f, 'sha1');
const namaAman = (n) =>
  typeof n === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(n) && !n.includes('..');

// K: [{ s, f }] berurutan. Dibagi menurut berat tiap shot dari cerita/<id>/bukti/periksa.json, bukan jumlah gambarnya saja; semua mesin membaca berkas yang sama sehingga batasnya sama
export function bagianKe(id, K, bagian) {
  if (typeof bagian !== 'string') return K;
  const [i, n] = bagian.split('/').map(Number);
  if (!(n >= 1 && i >= 0 && i < n)) throw new Error(`--bagian ${bagian}: tulis seperti 0/8`);
  let o = {};
  try { o = JSON.parse(fs.readFileSync(berkasPeriksa(id), 'utf8')).ongkos ?? {}; } catch {}
  const V = Object.values(o).filter((x) => x > 0).sort((a, b) => a - b);
  const t = V[Math.floor(V.length / 2)] ?? 1;
  const w = K.map((k) => Math.min(3, Math.max(0.4, (o[k.s.id] || t) / t)));
  const jumlah = w.reduce((a, b) => a + b, 0);
  let v = 0;
  return K.filter((_, k) => {
    const m = Math.min(n - 1, Math.floor(((v + w[k] / 2) / jumlah) * n));
    v += w[k];
    return m === i;
  });
}

// Satu klip untuk tiap deret gambar yang bersambung dalam satu shot.
// sha1 dipertahankan untuk artefak lama; sha256 ditambahkan sebagai checksum utama.
export function klipBuat(K, fr, tuju, fps) {
  fs.mkdirSync(tuju, { recursive: true });
  const L = [];
  for (const k of K) {
    const a = L.at(-1);
    if (a && a.s === k.s && a.mulai + a.jumlah === k.f) a.jumlah++;
    else L.push({ s: k.s, mulai: k.f, jumlah: 1 });
  }
  return L.map(({ s, mulai, jumlah }) => {
    const asal = path.dirname(fr(s, mulai));
    const folder = path.basename(asal);
    const berkas = `${folder}-${String(mulai).padStart(5, '0')}.mkv`;
    jalan('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-start_number', String(mulai),
      '-i', `${asal}/%05d.png`, '-frames:v', String(jumlah),
      '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv444p',
      '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast',
      '-colorspace', 'bt709', '-color_range', 'tv', `${tuju}/${berkas}`]);
    const f = `${tuju}/${berkas}`;
    return { berkas, folder, mulai, jumlah, sha1: sha(f), sha256: sidikBerkas(f, 'sha256') };
  });
}

// Klip kembali menjadi PNG. Mengembalikan pesan galat, atau null
export function klipBuka(k, asal, tuju) {
  if (!namaAman(k?.berkas) || !namaAman(k?.folder)) {
    return `${k?.berkas ?? '?'}: nama berkas/folder klip tidak aman`;
  }
  if (!Number.isInteger(k.jumlah) || k.jumlah < 0 || !Number.isInteger(k.mulai) || k.mulai < 0) {
    return `${k.berkas}: jumlah/mulai klip tidak sah (${k.jumlah}/${k.mulai})`;
  }
  const f = path.join(asal, k.berkas);
  if (!fs.existsSync(f)) return `${k.berkas} tidak ada`;
  const algo = k.sha256 ? 'sha256' : 'sha1';
  const harap = k[algo];
  if (!harap) return `${k.berkas} rusak di jalan: tidak ada checksum pembanding di isi-*.json`;
  const nyata = sidikBerkas(f, algo);
  if (nyata !== harap) {
    return `${k.berkas} rusak di jalan: checksum ${algo} tidak cocok ` +
      `(isi ${String(harap).slice(0, 12)}…, berkas ${nyata.slice(0, 12)}…); unduh ulang artefaknya`;
  }
  const d = path.join(tuju, k.folder);
  const t = path.join(tuju, `.buka-${k.berkas}`);
  fs.rmSync(t, { recursive: true, force: true });
  fs.mkdirSync(t, { recursive: true });
  fs.mkdirSync(d, { recursive: true });
  jalan('ffmpeg', ['-v', 'error', '-y', '-i', f, '-fps_mode', 'passthrough',
    '-vf', 'scale=in_range=tv:in_color_matrix=bt709:out_range=full:flags=accurate_rnd+full_chroma_int,format=rgb24',
    '-compression_level', '1', '-start_number', String(k.mulai), `${t}/%05d.png`]);
  const L = fs.readdirSync(t);
  if (L.length === k.jumlah) {
    for (const e of L) {
      if (!fs.existsSync(path.join(d, e))) fs.renameSync(path.join(t, e), path.join(d, e));
    }
  }
  fs.rmSync(t, { recursive: true, force: true });
  return L.length === k.jumlah
    ? null
    : `${k.berkas} berisi ${L.length} gambar, seharusnya ${k.jumlah}`;
}

// --- Verifikasi satu artefak yang sudah terekstrak ---------------------------
// Artefak render berisi isi-*.json (daftar klip + checksum, atau hash PNG)
// dan berkasnya. Valid berarti: isi terbaca, semua berkas yang didaftarkan
// ada, jumlahnya masuk akal, dan checksum yang tersedia cocok. Artefak lama
// yang hanya punya sha1 tetap diterima; yang punya sha256 diperiksa sha256-nya.
export function validasiArtefak(dir, { nama = path.basename(String(dir)), jumlahKlip, jumlahGambar } = {}) {
  const galat = [];
  const catatan = [];
  let klip = 0;
  let gambar = 0;
  const isi = [];
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    return { ok: false, nama, galat: [`${nama}: folder artefak tidak ada`], catatan, klip, gambar, isi, berkas: 0 };
  }
  const daftarIsi = [];
  const telusur = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) telusur(p);
      else if (/^isi-.*\.json$/.test(e.name)) daftarIsi.push(p);
    }
  };
  telusur(dir);
  if (!daftarIsi.length) {
    galat.push(`${nama}: tidak ada isi-*.json; unduhan belum lengkap atau artefak kosong`);
  }
  const terlihat = new Set();
  for (const fIsi of daftarIsi.sort()) {
    const dasar = path.dirname(fIsi);
    let I;
    try {
      I = JSON.parse(fs.readFileSync(fIsi, 'utf8'));
    } catch (e) {
      galat.push(`${nama}: ${path.basename(fIsi)} bukan JSON yang sah (${e.message})`);
      continue;
    }
    isi.push(path.relative(dir, fIsi));
    for (const k of I.klip ?? []) {
      klip++;
      if (!namaAman(k?.berkas)) { galat.push(`${nama}: nama klip tidak aman "${k?.berkas}"`); continue; }
      if (terlihat.has(k.berkas)) galat.push(`${nama}: klip ${k.berkas} terdaftar dua kali`);
      terlihat.add(k.berkas);
      if (!Number.isInteger(k.jumlah) || k.jumlah < 0) {
        galat.push(`${nama}: klip ${k.berkas} jumlah gambarnya tidak sah (${k.jumlah})`);
        continue;
      }
      gambar += k.jumlah;
      const f = path.join(dasar, k.berkas);
      if (!fs.existsSync(f)) { galat.push(`${nama}: klip ${k.berkas} tidak ada`); continue; }
      if (k.jumlah > 0 && fs.statSync(f).size === 0) {
        galat.push(`${nama}: klip ${k.berkas} kosong (0 byte) untuk ${k.jumlah} gambar`);
        continue;
      }
      const algo = k.sha256 ? 'sha256' : k.sha1 ? 'sha1' : null;
      if (!algo) {
        galat.push(`${nama}: klip ${k.berkas} tidak punya checksum di ${path.basename(fIsi)}`);
      } else {
        const nyata = sidikBerkas(f, algo);
        if (nyata !== k[algo]) {
          galat.push(`${nama}: klip ${k.berkas} checksum ${algo} rusak ` +
            `(isi ${String(k[algo]).slice(0, 12)}…, berkas ${nyata.slice(0, 12)}…)`);
        }
      }
    }
    // Mode PNG: hash per gambar, kunci "folder/00001.png"
    for (const [rel, harap] of Object.entries(I.hash ?? {})) {
      gambar++;
      const bagian = rel.split('/');
      if (bagian.some((x) => !namaAman(x))) { galat.push(`${nama}: jalur gambar tidak aman "${rel}"`); continue; }
      const f = path.join(dasar, ...bagian);
      if (!fs.existsSync(f)) { galat.push(`${nama}: gambar ${rel} tidak ada`); continue; }
      const algo = String(harap).length >= 64 ? 'sha256' : 'sha1';
      const nyata = sidikBerkas(f, algo);
      if (nyata !== harap) {
        galat.push(`${nama}: gambar ${rel} checksum ${algo} rusak ` +
          `(isi ${String(harap).slice(0, 12)}…, berkas ${nyata.slice(0, 12)}…)`);
      }
    }
    if (!(I.klip?.length) && !Object.keys(I.hash ?? {}).length) {
      catatan.push(`${nama}: ${path.basename(fIsi)} tidak mendaftarkan klip/gambar (bagian kosong)`);
    }
  }
  if (jumlahKlip !== undefined && klip !== jumlahKlip) {
    galat.push(`${nama}: jumlah klip ${klip}, seharusnya ${jumlahKlip}`);
  }
  if (jumlahGambar !== undefined && gambar !== jumlahGambar) {
    galat.push(`${nama}: jumlah gambar ${gambar}, seharusnya ${jumlahGambar}`);
  }
  return { ok: galat.length === 0, nama, galat, catatan, klip, gambar, isi, berkas: terlihat.size };
}

// --- Unduhan artefak: retry per artefak, paralel terbatas, bisa dilanjutkan --
// daftar: ["gambar-0", ...] atau [{ nama, ...meta }]
// unduhSatu(artefak, folderTujuan, percobaanKe): unduh+ekstrak SATU artefak ke
//   folderTujuan (folder sementara). Kembalikan { ok:false, err } atau lempar
//   Error bila gagal; hasil tetap diverifikasi sebelum diterima.
// Yang sudah ada di tujuan/<nama> dan valid dilewati (resume). Unduhan baru
// masuk folder sementara dulu; folder lama hanya diganti sesudah yang baru
// valid, jadi percobaan yang putus di tengah tidak merusak yang sudah ada.
// Satu artefak gagal tidak menghentikan yang lain; ringkasannya per artefak.
export async function unduhArtefak({
  daftar,
  tujuan,
  unduhSatu,
  paralel = 4,
  percobaan = 4,
  jedaDasarMs = 1500,
  jedaMaksMs = 30000,
  batasWaktu = Infinity,
  tidur = (ms) => new Promise((y) => setTimeout(y, ms)),
  acak = Math.random,
  catat = () => {},
  validasi = validasiArtefak,
  berkasStatus = null,
  statusAwal = {},
} = {}) {
  if (!Array.isArray(daftar)) throw new TypeError('unduhArtefak: daftar harus array');
  if (typeof unduhSatu !== 'function') throw new TypeError('unduhArtefak: unduhSatu wajib fungsi');
  const artefak = daftar.map((a) => (typeof a === 'string' ? { nama: a } : a));
  const namaSemua = artefak.map((a) => a?.nama);
  if (namaSemua.some((n) => !namaAman(n))) {
    throw new TypeError(`unduhArtefak: nama artefak tidak aman: ${namaSemua.filter((n) => !namaAman(n)).join(', ')}`);
  }
  if (new Set(namaSemua).size !== namaSemua.length) {
    throw new TypeError('unduhArtefak: nama artefak duplikat');
  }
  const batasParalel = Math.min(8, Math.max(1, Math.floor(paralel) || 1));
  const batasCoba = Math.min(8, Math.max(1, Math.floor(percobaan) || 1));
  fs.mkdirSync(tujuan, { recursive: true });

  // Status per artefak ditulis atomik sesudah tiap artefak selesai, supaya
  // proses yang dihentikan tetap meninggalkan catatan siapa yang sudah valid
  // dan siapa yang gagal karena apa. Isi folder valid tetap sumber kebenaran.
  const status = { ...statusAwal, artefak: { ...(statusAwal.artefak ?? {}) } };
  const simpanStatus = () => {
    if (!berkasStatus) return;
    status.diperbarui = new Date().toISOString();
    const tmp = `${berkasStatus}.tmp-${process.pid}`;
    fs.mkdirSync(path.dirname(berkasStatus), { recursive: true });
    fs.writeFileSync(tmp, JSON.stringify(status, null, 1));
    fs.renameSync(tmp, berkasStatus);
  };

  const hasil = new Array(artefak.length);
  let berikutnya = 0;

  async function kerjakan(a) {
    const dest = path.join(tujuan, a.nama);
    const lama = fs.existsSync(dest) ? validasi(dest, { nama: a.nama }) : null;
    if (lama?.ok) {
      catat({ jenis: 'lewati', nama: a.nama, klip: lama.klip, gambar: lama.gambar });
      return { nama: a.nama, status: 'dilewati', percobaan: 0, klip: lama.klip, gambar: lama.gambar, galat: [] };
    }
    const galatLama = lama ? lama.galat : [];
    let galatTerakhir = galatLama;
    for (let coba = 1; coba <= batasCoba; coba++) {
      if (Date.now() > batasWaktu) {
        catat({ jenis: 'tertunda', nama: a.nama, percobaan: coba - 1 });
        return {
          nama: a.nama, status: 'tertunda', percobaan: coba - 1, klip: 0, gambar: 0,
          galat: [...galatTerakhir, `${a.nama}: batas waktu tercapai sebelum percobaan ${coba}`],
        };
      }
      const tmp = path.join(tujuan, `.tmp-${a.nama}-${process.pid}-${coba}`);
      fs.rmSync(tmp, { recursive: true, force: true });
      fs.mkdirSync(tmp, { recursive: true });
      catat({ jenis: 'coba', nama: a.nama, percobaan: coba });
      try {
        const r = await unduhSatu(a, tmp, coba);
        if (r && r.ok === false) throw new Error(r.err || r.galat || 'unduhan gagal tanpa pesan');
        const v = validasi(tmp, { nama: a.nama });
        if (!v.ok) throw new Error(v.galat.join('; '));
        fs.rmSync(dest, { recursive: true, force: true });
        fs.renameSync(tmp, dest);
        catat({ jenis: 'berhasil', nama: a.nama, percobaan: coba, klip: v.klip, gambar: v.gambar });
        return { nama: a.nama, status: 'berhasil', percobaan: coba, klip: v.klip, gambar: v.gambar, galat: [] };
      } catch (e) {
        galatTerakhir = [`${a.nama} percobaan ${coba}/${batasCoba}: ${String(e?.message ?? e).split('\n')[0]}`];
        fs.rmSync(tmp, { recursive: true, force: true });
        if (coba < batasCoba) {
          const jedaMs = Math.min(jedaMaksMs, jedaDasarMs * 2 ** (coba - 1)) +
            Math.floor(acak() * Math.min(1000, jedaDasarMs));
          catat({ jenis: 'ulang', nama: a.nama, percobaan: coba, jedaMs, galat: galatTerakhir });
          await tidur(jedaMs);
        }
      }
    }
    catat({ jenis: 'gagal', nama: a.nama, percobaan: batasCoba, galat: galatTerakhir });
    return {
      nama: a.nama, status: 'gagal', percobaan: batasCoba, klip: 0, gambar: 0,
      galat: [...galatLama.map((g) => `${g} (yang lama di folder)`), ...galatTerakhir],
    };
  }

  async function pekerja() {
    while (berikutnya < artefak.length) {
      const i = berikutnya++;
      hasil[i] = await kerjakan(artefak[i]);
      const h = hasil[i];
      status.artefak[h.nama] = {
        status: h.status, percobaan: h.percobaan, klip: h.klip, gambar: h.gambar,
        galat: h.galat, pada: new Date().toISOString(),
      };
      simpanStatus();
    }
  }
  await Promise.all(Array.from({ length: Math.min(batasParalel, artefak.length || 1) }, pekerja));

  const pilih = (s) => hasil.filter((h) => h.status === s);
  const berhasil = pilih('berhasil');
  const dilewati = pilih('dilewati');
  const gagal = pilih('gagal');
  const tertunda = pilih('tertunda');
  return {
    hasil,
    berhasil: berhasil.map((h) => h.nama),
    dilewati: dilewati.map((h) => h.nama),
    gagal,
    tertunda,
    jumlah: {
      diminta: artefak.length,
      berhasil: berhasil.length,
      dilewati: dilewati.length,
      gagal: gagal.length,
      tertunda: tertunda.length,
      klip: hasil.reduce((n, h) => n + h.klip, 0),
      gambar: hasil.reduce((n, h) => n + h.gambar, 0),
    },
    lengkap: gagal.length === 0 && tertunda.length === 0 &&
      berhasil.length + dilewati.length === artefak.length,
  };
}

// Ringkasan kegagalan yang spesifik per artefak, untuk pesan berhenti.
export function ringkasGagalUnduhan(r) {
  const baris = [];
  for (const h of [...(r.gagal ?? []), ...(r.tertunda ?? [])]) {
    baris.push(`- ${h.nama} (${h.status}, ${h.percobaan} percobaan):`);
    for (const g of h.galat) baris.push(`    ${g}`);
  }
  return baris.join('\n');
}
