// Lihat satu hal sebelum menyusun video. Hasil: out/<cerita>/lihat/*.png
// node alat/lihat.mjs --cerita x --tokoh a            empat arah, muka dekat, dan tangan terangkat
// node alat/lihat.mjs --cerita x --tempat b --kamera "0,1.6,6;0,1,0"    tempat kosong dari posisi dan arah kamera itu
// node alat/lihat.mjs --cerita x --shot s01 --di 0,1.2,2.5
// node alat/lihat.mjs --cerita x --shot s01 --strip [mulai]   enam gambar per detik, untuk menilai gerak
// node alat/lihat.mjs --cerita x --p0 [N]             still P0 AWAL (murah): shot berisiko saja, 3 gambar/shot + checklist p0.md/p0.json
// node alat/lihat.mjs --polos dewasa|anak             boneka gundul bawaan
//
// Still P0 dijalankan BEGITU semua shot berdiri kasar, SEBELUM periksa penuh dan sebelum
// rincian: cacat tembus, orientasi pintu, catatan terbalik, dan monitor kekecilan harus
// ketahuan di sini, bukan sesudah animatic. Pemilihan shot murni dari metadata cerita.json
// (peran/sebab/kutipan/teks/bunyi). Alat ini TIDAK menilai isi gambar (bukan vision):
// temuan otomatis hanya yang terukur dari metadata dan berkas PNG (ukuran, byte);
// sisanya checklist spesifik yang WAJIB dijawab mata yang membuka lembar-p0.png.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { arg, idCerita, mati, tulis, jalan, python } from './_umum.mjs'; import { jalankan } from './_render.mjs'; import { baca, jadwal } from './_cerita.mjs';

// Kategori risiko P0: pola dicocokkan ke peran+sebab+kutipan+kamera+nama bunyi shot.
// `cek` = pertanyaan spesifik untuk mata; jangan diganti klaim otomatis.
export const KATEGORI_P0 = [
  { id: 'pintu', bobot: 5, pola: /\b(pintu|door|gagang|handle|engsel|hinge|kunci|lock|kusen)\b/i, cek: [
    'Engsel dan gagang di sisi yang benar dan konsisten antar gambar (tidak berpindah sisi)?',
    'Arah ayun daun pintu menjauhi tokoh, tidak menabrak/menembus tokoh, dinding, atau kusen?',
    'Daun pintu tidak tembus kusen/lantai; celah bawah pintu masuk akal dan konsisten?',
    'Tokoh yang membuka/menutup berada di sisi pintu yang benar untuk gerakannya?' ] },
  { id: 'catatan-teks', bobot: 5, pola: /\b(catatan|note|kertas|paper|tulisan|menulis|membaca|logbook|surat|letter|tanda|sign|papan|poster|buku|book)\b/i, cek: [
    'Tulisan pada catatan/kertas TIDAK terbalik (mirror) dan sisi kertas yang benar menghadap kamera?',
    'Tulisan terbaca pada ukuran lembar kecil ini, bukan hanya saat diperbesar?',
    'Tangan/jari tidak menutupi kata kunci dan tidak tembus kertasnya?',
    'Catatan tidak melayang: menempel di meja/dinding/tangan dengan bayangan kontak?' ] },
  { id: 'monitor', bobot: 5, pola: /\b(monitor|layar|screen|cctv|kamera keamanan|security camera|televisi|tv)\b/i, cek: [
    'Monitor cukup BESAR di frame: isi layarnya terbaca di lembar kecil, bukan sekadar kotak menyala?',
    'Isi monitor tidak terbalik dan tokoh/benda di dalamnya dikenali sebagai yang dimaksud naskah?',
    'Bezel/stand monitor tidak tembus dinding, meja, atau tokoh di depannya?',
    'Pantulan/cahaya layar tidak menelan muka tokoh yang harus terbaca?' ] },
  { id: 'kontak-tembus', bobot: 4, pola: /\b(sentuh|menyentuh|pegang|memegang|genggam|tekan|menekan|angkat|mengangkat|duduk|berdiri|memeluk|menarik|mendorong|memukul|jatuh|melangkah|menyelipkan|memasukkan|mengunci|membuka)\b/i, cek: [
    'Tangan benar-benar menyentuh bendanya: tidak melayang (celah terlihat) dan tidak tembus ke dalamnya?',
    'Badan, lengan, dan benda tidak saling tembus; tidak ada anggota badan masuk meja/dinding/lantai?',
    'Kaki menapak lantai/dudukan yang benar, tidak melayang dan tidak tenggelam?',
    'Benda yang dipegang mengikuti tangan, tidak tertinggal atau menembus jari?' ] },
  { id: 'hook', bobot: 6, pola: /\bhook\b/i, cek: [
    'Terbaca dalam 1 detik pada ukuran sekecil lembar ini: siapa, di mana, apa yang aneh?',
    'Muka dan benda kunci tidak terpotong tepi frame dan tidak tertutup teks?' ] },
  { id: 'payoff', bobot: 6, pola: /\b(payoff|penutup)\b/i, cek: [
    'Perubahan terbesar cerita TERLIHAT di gambar ini, bukan hanya diceritakan suara?',
    'Sebab-akibatnya terbaca tanpa teks: penonton tahu apa yang baru saja berubah dan kenapa?' ] },
];

// Pilih shot P0: tiap kategori risiko yang ada di film wajib terwakili minimal satu shot,
// lalu sisa kuota diisi skor tertinggi. Hasil urut cerita. Murni metadata, tanpa gambar.
export function pilihP0(shot, maks = 6) {
  const dinilai = shot.map((s, i) => {
    const teks = [s.peran?.join(' '), s.sebab, s.kutipan?.join(' '), s.kamera, s.bunyi?.map((b) => b.nama).join(' ')].filter(Boolean).join(' ');
    const kategori = KATEGORI_P0.filter((k) => k.pola.test(teks) || (k.id === 'catatan-teks' && s.teks));
    return { s, i, kategori, skor: kategori.reduce((a, k) => a + k.bobot, 0) };
  }).filter((x) => x.kategori.length);
  const terpilih = new Map();
  for (const k of KATEGORI_P0) { // wakil tiap kategori dulu: skor tertinggi, seri = paling awal
    const w = dinilai.filter((x) => x.kategori.includes(k)).sort((a, b) => b.skor - a.skor || a.i - b.i)[0];
    if (w) terpilih.set(w.s.id, w);
  }
  for (const x of [...dinilai].sort((a, b) => b.skor - a.skor || a.i - b.i)) {
    if (terpilih.size >= maks) break;
    terpilih.set(x.s.id, x);
  }
  // Kuota bisa memotong wakil kategori bila maks < jumlah kategori: hook/payoff dipertahankan lebih dulu.
  let hasil = [...terpilih.values()].sort((a, b) => a.i - b.i);
  if (hasil.length > maks) {
    const wajib = hasil.filter((x) => x.kategori.some((k) => k.id === 'hook' || k.id === 'payoff'));
    const sisa = hasil.filter((x) => !wajib.includes(x)).sort((a, b) => b.skor - a.skor || a.i - b.i);
    hasil = [...wajib, ...sisa].slice(0, maks).sort((a, b) => a.i - b.i);
  }
  return hasil.map(({ s, kategori, skor }) => {
    const lama = s.lama > 0 ? s.lama : 3;
    return { id: s.id, skor, kategori: kategori.map((k) => k.id), sebab: s.sebab ?? '', peran: s.peran ?? [],
      // Tiga saat murah: awal (orientasi), tengah (kontak), akhir (akibat/payoff).
      saat: [0.1, 0.5, 0.9].map((f) => +(lama * f).toFixed(2)),
      cek: [...new Set(kategori.flatMap((k) => k.cek))],
      // Temuan metadata terukur saja; bukan penilaian gambar.
      metadata: [s.teks ? `teks layar di y=${s.teks.y} — pastikan tidak menutupi catatan/monitor/muka` : null,
        s.mukaTertutup ? 'mukaTertutup terisi — pastikan alasannya memang terlihat di gambar' : null,
        lama < 1.2 ? `shot pendek ${lama} dtk — risiko tidak terbaca` : null].filter(Boolean) };
  });
}

// Ukuran PNG dari header IHDR (terukur, tanpa membuka piksel).
export function ukuranPng(buf) {
  if (!buf || buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { lebar: buf.readUInt32BE(16), tinggi: buf.readUInt32BE(20), byte: buf.length };
}

// Checklist P0 sebagai markdown + data. `gambar` opsional: [{shot, saat, berkas, png}]
export function checklistP0(id, pilihan, gambar = []) {
  const baris = [`# Still P0 awal — ${id}`, '',
    'Dijalankan begitu shot berdiri kasar, sebelum periksa penuh/animatic. Alat ini tidak menilai isi gambar:',
    'temuan otomatis hanya dari metadata dan ukuran berkas PNG. Setiap kotak di bawah dijawab mata yang membuka lembar-p0.png.', ''];
  for (const p of pilihan) {
    baris.push(`## ${p.id} — risiko: ${p.kategori.join(', ')} (skor ${p.skor})`, p.sebab ? `Sebab: ${p.sebab}` : '',
      `Saat: ${p.saat.map((t) => t + ' dtk').join(', ')}`, '');
    for (const m of p.metadata) baris.push(`- METADATA: ${m}`);
    for (const g of gambar.filter((x) => x.shot === p.id))
      baris.push(`- BERKAS ${g.berkas}: ${g.png ? `${g.png.lebar}x${g.png.tinggi}, ${g.png.byte} byte${g.png.byte < 8000 ? ' — SANGAT KECIL, dugaan gambar kosong/polos, wajib dibuka' : ''}` : 'PNG tidak terbaca'}`);
    for (const c of p.cek) baris.push(`- [ ] ${c}`);
    baris.push('');
  }
  baris.push('Keputusan: shot yang gagal satu kotak saja diperbaiki blocking/kamera/bendanya SEKARANG, lalu still P0 shot itu diulang. Jangan lanjut ke rincian/animatic dengan P0 terbuka.');
  return baris.filter((x) => x !== null).join('\n') + '\n';
}

async function utama() {
  python(); const polos = arg('polos'), id = polos ? null : idCerita(), out = polos ? 'out/polos' : `out/${id}/lihat`;
  const p0 = arg('p0'); const modeP0 = p0 !== undefined && !polos;
  // P0 murah: 270x480, 4 sampel, kecuali pengguna menimpa --k/--s.
  const k = +arg('k', modeP0 ? 0.375 : 0.5), w = Math.round(360 * k) * 2, h = Math.round(640 * k) * 2, sampel = +arg('s', modeP0 ? 4 : 8), tugas = [], berkas = [];
  const kosong = (n, tempat, tokoh) => ({ id: n, tempat, tokoh, lama: 1, ucapan: [] });
  let pilihan = null;
  if (modeP0) {
    const B = baca(id); if (!B.C) mati(B.G.join('\n')); const J = jadwal(B);
    pilihan = pilihP0(J.shot, Math.max(1, +(typeof p0 === 'string' ? p0 : 6) || 6));
    if (!pilihan.length) mati('Tidak ada shot berisiko P0 terdeteksi dari metadata; pakai --shot manual.');
    for (const p of pilihan) {
      const x = J.shot.find((q) => q.id === p.id);
      const g = p.saat.map((t) => ({ t, nama: `p0/${p.id}-${t.toFixed(2)}` }));
      tugas.push({ shot: x, sampel, gambar: g }); berkas.push(...g.map((q) => q.nama));
    }
    console.log(`P0 awal ${id}: ${pilihan.map((p) => `${p.id}(${p.kategori.join('+')})`).join(' ')} — ${berkas.length} gambar ${w}x${h}, sampel ${sampel}`);
  }
  else if (polos || arg('tokoh')) { const n = polos || arg('tokoh'); const V = [['depan', { putar: 0 }], ['kanan', { putar: Math.PI / 2 }], ['belakang', { putar: Math.PI }], ['kiri', { putar: -Math.PI / 2 }], ['muka', { putar: 0.35, dekat: true, muka: 'senang' }], ['tangan', { putar: -0.6, tangan: true, muka: 'kaget' }]]; for (const [v, o] of V) { const nama = `${n}-${v}`; tugas.push({ shot: kosong('meja', 'meja', [n]), meja: { id: n, polos: !!polos, ...o }, cek: true, sampel, gambar: [{ t: 0.5, nama }] }); berkas.push(nama); } }
  else if (arg('tempat')) { const [p, l] = String(arg('kamera', '0,1.6,6;0,1,0')).split(';').map((x) => x.split(',').map(Number)); if (![p, l].every((x) => x?.length === 3 && x.every(Number.isFinite))) mati('--kamera "x,y,z;x,y,z"'); const nama = `tempat-${arg('tempat')}`; tugas.push({ shot: kosong('meja', arg('tempat'), []), meja: { jenis: 'tempat', kamera: { pos: p, lihat: l, lensa: +arg('lensa', 40) } }, cek: true, sampel, gambar: [{ t: 0.5, nama }] }); berkas.push(nama); }
  else if (arg('shot')) { const B = baca(id); if (!B.C) mati(B.G.join('\n')); const J = jadwal(B); for (const s of String(arg('shot')).split(',')) { const x = J.shot.find((q) => q.id === s); if (!x) mati(`shot "${s}" tidak ada`); const D = arg('strip') ? Array.from({ length: Math.min(24, Math.floor(x.lama * 6)) }, (_, i) => +((typeof arg('strip') === 'string' ? +arg('strip') : 0) + i / 6).toFixed(3)).filter((t) => t < x.lama) : arg('di') ? String(arg('di')).split(',').map(Number) : [0, x.lama / 2, x.lama - 1 / J.fps]; const g = D.map((t) => ({ t, nama: `${s}-${t.toFixed(2)}` })); tugas.push({ shot: x, sampel, gambar: g }); berkas.push(...g.map((q) => q.nama)); } }
  else mati('Pilih --p0, --tokoh, --tempat, --shot, atau --polos');
  let galat = 0; const gambar = [];
  await jalankan({ cerita: id, w, h, tugas, terima: (j, n, d, ms) => { if (j === 'gambar') { tulis(path.join(out, n + '.png'), d); console.log(path.join(out, n + '.png'), ms + ' ms'); if (modeP0) gambar.push({ shot: path.basename(n).split('-')[0], berkas: n + '.png', png: ukuranPng(Buffer.isBuffer(d) ? d : Buffer.from(d)) }); } else { galat++; console.error(d); } } });
  if (!galat && berkas.length > 1) { const l = path.join(out, modeP0 ? 'lembar-p0.png' : `lembar-${polos || arg('tokoh') || arg('shot')}.png`.replaceAll(',', '-')); jalan(python(), ['alat/lembar.py', l, String(Math.min(berkas.length, 6)), ...berkas.map((b) => path.join(out, b + '.png'))]); console.log('Buka dan lihat:', l); }
  if (modeP0 && !galat) {
    tulis(path.join(out, 'p0.json'), JSON.stringify({ cerita: id, ukuran: [w, h], sampel, pilihan, gambar }, null, 1));
    tulis(path.join(out, 'p0.md'), checklistP0(id, pilihan, gambar));
    console.log(`Checklist P0: ${path.join(out, 'p0.md')} — jawab tiap kotak dari lembar-p0.png sebelum lanjut.`);
  }
  process.exit(galat ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await utama();
