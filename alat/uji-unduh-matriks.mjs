// Uji unduhan artefak + matriks per baris. Mock lokal di folder temp,
// tanpa jaringan dan tanpa ffmpeg: node alat/uji-unduh-matriks.mjs
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { klipBuka, ringkasGagalUnduhan, unduhArtefak, validasiArtefak } from './_klip.mjs';
import { bagianBaris, hashBaris, periksaMatriks, validasiAksi } from './_matriks.mjs';
import { kunciDari } from './_kode.mjs';

let lulus = 0;
async function uji(nama, fn) {
  await fn();
  lulus++;
  console.log(`ok ${lulus} - ${nama}`);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kayu-uji-unduh-matriks-'));
const sha256 = (isi) => crypto.createHash('sha256').update(isi).digest('hex');
const sha1 = (isi) => crypto.createHash('sha1').update(isi).digest('hex');

// Tulis artefak palsu yang valid: satu klip + isi-0-1.json ber-checksum.
function tulisArtefak(dir, { rusak = false, lama = false } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const isi = Buffer.from(`klip-palsu-${path.basename(dir)}`);
  fs.writeFileSync(path.join(dir, 's01-abc123-00000.mkv'), rusak ? Buffer.from('rusak') : isi);
  const klip = {
    berkas: 's01-abc123-00000.mkv', folder: 's01-abc123', mulai: 0, jumlah: 12,
    ...(lama ? { sha1: sha1(isi) } : { sha1: sha1(isi), sha256: sha256(isi) }),
  };
  fs.writeFileSync(path.join(dir, 'isi-0-1.json'), JSON.stringify({ gambar: 'x', klip: [klip] }));
}
const tanpaTidur = async () => {};

try {
  await uji('validasiArtefak: valid, artefak lama sha1 saja, dan checksum rusak spesifik', () => {
    const a = path.join(tmp, 'a'); tulisArtefak(a);
    const v = validasiArtefak(a, { nama: 'gambar-0' });
    assert.equal(v.ok, true); assert.equal(v.klip, 1); assert.equal(v.gambar, 12);
    const b = path.join(tmp, 'b'); tulisArtefak(b, { lama: true });
    assert.equal(validasiArtefak(b).ok, true, 'sha1 lama diterima');
    const c = path.join(tmp, 'c'); tulisArtefak(c, { rusak: true });
    const vc = validasiArtefak(c, { nama: 'gambar-2' });
    assert.equal(vc.ok, false);
    assert.match(vc.galat[0], /gambar-2: klip s01-abc123-00000\.mkv checksum sha256 rusak/);
    assert.equal(validasiArtefak(a, { jumlahGambar: 99 }).ok, false, 'jumlah gambar diverifikasi');
    assert.match(validasiArtefak(path.join(tmp, 'tidak-ada')).galat[0], /folder artefak tidak ada/);
  });

  await uji('klipBuka: checksum rusak disebut spesifik, nama tidak aman ditolak', () => {
    const dir = path.join(tmp, 'klip'); tulisArtefak(dir);
    const k = JSON.parse(fs.readFileSync(path.join(dir, 'isi-0-1.json'))).klip[0];
    fs.appendFileSync(path.join(dir, k.berkas), 'x');
    assert.match(klipBuka(k, dir, path.join(tmp, 'buka')), /rusak di jalan: checksum sha256 tidak cocok/);
    assert.match(klipBuka({ ...k, berkas: '../jahat.mkv' }, dir, tmp), /tidak aman/);
  });

  await uji('unduh: retry sukses setelah gagal, backoff membesar', async () => {
    const tujuan = path.join(tmp, 'retry');
    const jeda = [];
    let coba = 0;
    const r = await unduhArtefak({
      daftar: ['gambar-0'], tujuan, percobaan: 4, jedaDasarMs: 100, acak: () => 0,
      tidur: async (ms) => { jeda.push(ms); },
      unduhSatu: async (a, dir) => {
        coba++;
        if (coba < 3) return { ok: false, err: 'jaringan putus' };
        tulisArtefak(dir);
        return { ok: true };
      },
    });
    assert.equal(r.lengkap, true);
    assert.equal(coba, 3);
    assert.deepEqual(jeda, [100, 200]);
    assert.equal(r.hasil[0].percobaan, 3);
    assert.equal(validasiArtefak(path.join(tujuan, 'gambar-0')).ok, true);
  });

  await uji('unduh: yang sudah valid dilewati (resume), yang rusak diunduh ulang', async () => {
    const tujuan = path.join(tmp, 'resume');
    tulisArtefak(path.join(tujuan, 'gambar-0'));
    tulisArtefak(path.join(tujuan, 'gambar-1'), { rusak: true });
    const dipanggil = [];
    const r = await unduhArtefak({
      daftar: ['gambar-0', 'gambar-1'], tujuan, tidur: tanpaTidur, acak: () => 0,
      berkasStatus: path.join(tujuan, '.unduhan.json'), statusAwal: { run: 123 },
      unduhSatu: async (a, dir) => { dipanggil.push(a.nama); tulisArtefak(dir); },
    });
    assert.equal(r.lengkap, true);
    assert.deepEqual(dipanggil, ['gambar-1'], 'gambar-0 valid tidak diunduh ulang');
    assert.deepEqual(r.dilewati, ['gambar-0']);
    assert.equal(validasiArtefak(path.join(tujuan, 'gambar-1')).ok, true, 'yang rusak terganti valid');
    const status = JSON.parse(fs.readFileSync(path.join(tujuan, '.unduhan.json')));
    assert.equal(status.run, 123);
    assert.equal(status.artefak['gambar-0'].status, 'dilewati');
    assert.equal(status.artefak['gambar-1'].status, 'berhasil');
  });

  await uji('unduh: satu checksum rusak terus tidak menggagalkan yang lain', async () => {
    const tujuan = path.join(tmp, 'sebagian');
    const r = await unduhArtefak({
      daftar: ['gambar-0', 'gambar-1', 'gambar-2'], tujuan,
      percobaan: 2, jedaDasarMs: 1, tidur: tanpaTidur, acak: () => 0,
      unduhSatu: async (a, dir) => { tulisArtefak(dir, { rusak: a.nama === 'gambar-1' }); },
    });
    assert.equal(r.lengkap, false);
    assert.deepEqual(r.berhasil, ['gambar-0', 'gambar-2']);
    assert.equal(r.gagal.length, 1);
    assert.equal(r.gagal[0].nama, 'gambar-1');
    assert.equal(r.gagal[0].percobaan, 2);
    assert.match(ringkasGagalUnduhan(r), /gambar-1 \(gagal, 2 percobaan\)[\s\S]*checksum sha256 rusak/);
    assert.equal(fs.existsSync(path.join(tujuan, 'gambar-0', 'isi-0-1.json')), true,
      'artefak valid tetap disimpan untuk resume');
    assert.equal(fs.readdirSync(tujuan).some((e) => e.startsWith('.tmp-')), false,
      'folder sementara dibersihkan');
  });

  await uji('unduh: paralel terbatas dan batas waktu menunda, bukan menggagalkan', async () => {
    let aktif = 0; let maks = 0;
    const r = await unduhArtefak({
      daftar: ['gambar-0', 'gambar-1', 'gambar-2', 'gambar-3', 'gambar-4'],
      tujuan: path.join(tmp, 'paralel'), paralel: 2, tidur: tanpaTidur,
      unduhSatu: async (a, dir) => {
        aktif++; maks = Math.max(maks, aktif);
        await new Promise((y) => setTimeout(y, 15));
        aktif--; tulisArtefak(dir);
      },
    });
    assert.equal(r.lengkap, true);
    assert.ok(maks <= 2 && maks > 1, `paralel maks ${maks}`);
    const t = await unduhArtefak({
      daftar: ['gambar-0'], tujuan: path.join(tmp, 'tertunda'),
      batasWaktu: Date.now() - 1, tidur: tanpaTidur,
      unduhSatu: async () => { throw new Error('tidak boleh dipanggil'); },
    });
    assert.equal(t.tertunda.length, 1);
    assert.equal(t.gagal.length, 0);
  });

  // --- Matriks ---------------------------------------------------------------
  const C = {
    ucapan: [
      { id: 'l01', siapa: 'ana', teks: 'Open the red gate.' },
      { id: 'l02', siapa: 'ana', teks: 'The key is under the mat.' },
      { id: 'l03', siapa: 'budi', teks: 'I hear the bell.' },
    ],
    tokoh: [{ id: 'ana', wujud: 'perempuan berjaket merah' }, { id: 'budi', wujud: 'laki-laki bertopi' }],
    tempat: [
      { id: 'gerbang-merah', wujud: 'gerbang merah dan keset di tanah' },
      { id: 'ruang-dapur', wujud: 'dapur dengan meja kayu' },
    ],
    shot: [
      { id: 's01', sebab: 'Ana membuka gerbang merah', kutipan: ['Open the red gate.'] },
      { id: 's02', sebab: 'Ana mengambil kunci di bawah keset', kutipan: ['The key is under the mat.'] },
      { id: 's03', sebab: 'Budi mendengar lonceng', kutipan: ['I hear the bell.'] },
    ],
  };
  const J = {
    fps: 24,
    shot: [
      { id: 's01', lama: 4, frame: 96, tokoh: ['ana'], tempat: 'gerbang-merah', kutipan: ['Open the red gate.'], ucapan: [{ id: 'l01', siapa: 'ana', di: 0.5, detik: 1 }] },
      { id: 's02', lama: 4, frame: 96, tokoh: ['ana'], tempat: 'gerbang-merah', kutipan: ['The key is under the mat.'], ucapan: [{ id: 'l02', siapa: 'ana', di: 0.5, detik: 1 }] },
      { id: 's03', lama: 4, frame: 96, tokoh: ['budi'], tempat: 'gerbang-merah', kutipan: ['I hear the bell.'], ucapan: [{ id: 'l03', siapa: 'budi', di: 0.5, detik: 1 }] },
    ],
  };
  const naskah = 'Open the red gate. The key is under the mat. I hear the bell.';
  const sidikDari = (b) => `sidik-${b.shot}@${b.detik}`;
  const baris = () => ([
    { id: 'l01', naskah: 'Open the red gate.', siapa: 'ana', shot: 's01', detik: 1.1, aksi: 'Ana membuka gerbang merah', benda: 'gerbang merah', reaksi: 'tidak ada orang lain', kode: '111', tampak: 'Ana membuka gerbang merah lebar', cocok: true },
    { id: 'l02', naskah: 'The key is under the mat.', siapa: 'ana', shot: 's02', detik: 1.1, aksi: 'Ana mengambil kunci bawah keset', benda: 'kunci dan keset', reaksi: 'tidak ada orang lain', kode: '222', tampak: 'Ana memegang kunci di atas keset', cocok: true },
    { id: 'l03', naskah: 'I hear the bell.', siapa: 'budi', shot: 's03', detik: 1.1, aksi: 'Budi menoleh mendengar lonceng', benda: 'lonceng gerbang', reaksi: 'tidak ada orang lain', kode: '333', tampak: 'Budi menoleh ke lonceng gerbang', cocok: true },
  ]);
  const kunciPenuh = (M) => Object.fromEntries(M.map((b) => [b.id, {
    sidik: sidikDari(b), baris: hashBaris(b, sidikDari(b)),
    bagian: bagianBaris(b, sidikDari(b)), ...kunciDari(b.id, b.kode),
  }]));
  const periksa = (M, K) => periksaMatriks({
    id: 'uji-tidak-ada', naskah, C, J, matriks: M, kunciBukti: K, sidikDari,
  });

  await uji('matriks: semua baris terbukti lulus tanpa catatan berisik', () => {
    const M = baris();
    const X = periksa(M, kunciPenuh(M));
    assert.equal(X.lulus, true, JSON.stringify(X, null, 1));
    assert.deepEqual(X.gambar, []);
    assert.deepEqual(X.mismatch, []);
  });

  await uji('matriks: satu baris berubah hanya baris itu yang di-reset', () => {
    const M = baris();
    const K = kunciPenuh(M);
    M[1] = { ...M[1], aksi: 'Ana berjongkok meraih kunci di bawah keset' };
    const X = periksa(M, K);
    assert.equal(X.lulus, false);
    assert.deepEqual(X.gambar.map((b) => b.id), ['l02'], 'hanya l02 digambar ulang');
    assert.deepEqual(X.reset, [{ id: 'l02', shot: 's02', sebab: ['aksi berubah'] }]);
    assert.deepEqual(X.lihat, []);
    assert.deepEqual(X.salah, []);
    // Detik baris lain berubah: hanya baris itu juga.
    const M2 = baris(); M2[2] = { ...M2[2], detik: 1.4 };
    const X2 = periksa(M2, kunciPenuh(baris()));
    assert.deepEqual(X2.gambar.map((b) => b.id), ['l03']);
    assert.match(X2.reset[0].sebab.join(' '), /shot\/detik berubah/);
  });

  await uji('matriks: kunci lama tanpa hash baris adalah warisan, bukan reset luas', () => {
    const M = baris();
    const K = Object.fromEntries(M.map((b) => [b.id, {
      sidik: sidikDari(b), ...kunciDari(b.id, b.kode),
    }]));
    const X = periksa(M, K);
    assert.equal(X.lulus, true);
    assert.deepEqual(X.gambar, []);
    assert.deepEqual(X.warisan, ['l01', 'l02', 'l03']);
  });

  await uji('matriks: mismatch spesifik per baris/shot/kata kunci', () => {
    const M = baris();
    // Budi disebut di aksi shot s01 yang tokohnya hanya Ana.
    M[0] = { ...M[0], aksi: 'Budi membuka gerbang merah' };
    const X = periksa(M, kunciPenuh(baris()));
    assert.equal(X.lulus, false);
    assert.equal(X.mismatch.length, 1);
    assert.match(X.mismatch[0], /l01 shot s01: kata kunci tokoh "budi"/);
    assert.match(X.mismatch[0], /tokoh di frame shot s01 hanya \[ana\]/);
    assert.deepEqual(X.gambar, [], 'rumusan mismatch tidak digambar lembarnya');

    // Tempat lain disebut penuh.
    const v = validasiAksi({
      b: { ...baris()[0], benda: 'meja di ruang dapur' },
      w: { id: 'l01', siapa: 'ana' }, s: J.shot[0], C, korpus: 'gerbang merah keset',
    });
    assert.match(v.tahan[0], /l01 shot s01: kata kunci tempat "ruang dapur".*tempat shot s01 adalah "gerbang-merah"/);

    // Benda tak dikenal metadata + detik di luar jendela ucapan: catatan spesifik.
    const M2 = baris();
    M2[1] = { ...M2[1], detik: 3.8, benda: 'pesawat kertas ungu' };
    const X2 = periksa(M2, kunciPenuh(baris()));
    assert.ok(X2.catatanAksi.some((c) => /l02 shot s02: kata kunci benda \[pesawat, kertas, ungu\]/.test(c)),
      X2.catatanAksi.join('\n'));
    assert.ok(X2.catatanAksi.some((c) => /l02 shot s02: detik 3\.80 \(frame 91\) di luar jendela ucapan l02/.test(c)),
      X2.catatanAksi.join('\n'));
  });

  console.log(`\n${lulus} uji lulus.`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
