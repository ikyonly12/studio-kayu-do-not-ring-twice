// Segmen rentang frame [mulai, selesai) untuk render shard efisien.
//
// Satu shard me-render HANYA frame rentangnya (shot boleh terpotong di batas
// shard), menumpangkan teks terbakar untuk rentang itu, lalu meng-encode SATU
// segmen klip bermutu final. Semua segmen memakai parameter encode yang sama
// persis (SEGMEN di bawah), sehingga perakitan lokal cukup concat demuxer
// -c:v copy + mux audio/subtitle, tanpa decode PNG dan tanpa re-encode video.
//
// Parameter dikunci dari benchmark frame asli Warning s09 (125 frame, gerak
// tertinggi, teks terbakar): lihat render-efficiency/studio-kayu/PRASYARAT.md.
// Mengubah satu parameter saja membuat segmen lama tidak bisa di-concat dengan
// segmen baru; sidikParams ikut manifest dan perakit menolak campuran.
//
// Teks: susunan teks film penuh dibuat SEKALI oleh plan job (teks.json), shard
// hanya mengirisnya dengan teksRentang(). Bila tiap shard menghitung susunan
// teksnya sendiri, tinggi teks (pilihY) bisa beda antar-segmen untuk shot yang
// sama dan teks melompat di sambungan. Tanpa --teks-json, film.mjs menghitung
// dari shot rentang saja (cukup untuk uji kecil, bukan untuk shard final).
import crypto from 'node:crypto';

export const SEGMEN = Object.freeze({
  codec: 'libx264',
  crf: 16,
  preset: 'medium',
  pixFmt: 'yuv420p',
  profile: 'high',
  level: '4.0',
  // Satu keyframe di awal segmen, tidak ada keyframe scenecut di tengah:
  // batas segmen adalah satu-satunya titik sambung concat.
  gop: 9999,
  scenecut: 0,
  // B-frame dimatikan: segmen MP4 ber-B-frame membawa offset DTS/edit-list
  // yang membuat concat -c copy berisiko geser di sambungan. Biaya ukurannya
  // terukur di benchmark dan diterima demi sambungan bersih.
  bf: 0,
  // Timescale dipin fps*1000 supaya semua segmen identik berapa pun fps-nya.
  timescalePerFps: 1000,
  colorspace: 'bt709',
  colorPrimaries: 'bt709',
  colorTrc: 'bt709',
  colorRange: 'tv',
});

export const sidikParams = (p = SEGMEN) =>
  crypto.createHash('sha256').update(JSON.stringify(p)).digest('hex').slice(0, 16);

// "--rentang 795:920" -> { mulai: 795, selesai: 920 } untuk frame [795, 920).
export function parseRentang(teks, totalFrames) {
  const m = typeof teks === 'string' && teks.match(/^(\d+):(\d+)$/);
  if (!m) throw new Error(`--rentang "${teks}": tulis seperti 795:920 (frame global [mulai, selesai))`);
  const mulai = +m[1], selesai = +m[2];
  if (!(mulai < selesai)) throw new Error(`--rentang ${teks}: mulai harus lebih kecil dari selesai`);
  if (selesai > totalFrames) throw new Error(`--rentang ${teks}: selesai melewati total ${totalFrames} frame`);
  return { mulai, selesai };
}

// Shot yang tersentuh rentang, dengan potongannya di dalam shot itu.
// Shot di luar rentang tidak disebut sama sekali: tidak dirender, tidak dihitung.
export function shotRentang(J, mulai, selesai) {
  const hasil = [];
  for (const s of J.shot) {
    const a = Math.max(mulai, s.dari), b = Math.min(selesai, s.dari + s.frame);
    if (a < b) hasil.push({ shot: s, id: s.id, mulaiGlobal: a, selesaiGlobal: b, mulaiDiShot: a - s.dari, jumlah: b - a });
  }
  return hasil;
}

// Daftar frame rentang: [{ s, f, global }] berurutan, hanya frame rentang itu.
export function bingkaiRentang(J, mulai, selesai) {
  const hasil = [];
  for (const p of shotRentang(J, mulai, selesai))
    for (let i = 0; i < p.jumlah; i++)
      hasil.push({ s: p.shot, f: p.mulaiDiShot + i, global: p.mulaiGlobal + i });
  return hasil;
}

// Iris susunan teks film penuh ke rentang: in/out/kata digeser -mulai.
// in boleh negatif (frasa mulai sebelum rentang): teks.py menggambar dari
// frame 0 dengan umur kata yang benar, jadi animasi masuk tidak terulang
// di sambungan segmen. Frasa yang seluruhnya di luar rentang dibuang.
export function teksRentang(teks, mulai, selesai) {
  return (teks ?? [])
    .filter((t) => t.out > mulai && t.in < selesai)
    .map((t) => ({
      ...t,
      in: t.in - mulai,
      out: t.out - mulai,
      kata: (t.kata ?? []).map((k) => ({ ...k, in: k.in - mulai })),
    }));
}

// Argumen ffmpeg encode satu segmen. gambarPola: urutan PNG frame rentang
// (mis. kerja/g%06d.png), teksPola: urutan PNG overlay teks rentang atau null,
// teksY: offset vertikal overlay dari teks.py. Tanpa audio: suara di-mux lokal
// saat perakitan, tidak ikut shard.
export function argumenEncodeSegmen({ gambarPola, teksPola = null, teksY = 0, fps, jumlah, hasil, params = SEGMEN }) {
  const skala = 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=' + params.pixFmt;
  const a = ['-v', 'error', '-y', '-framerate', String(fps), '-i', gambarPola];
  if (teksPola) a.push('-framerate', String(fps), '-i', teksPola);
  a.push('-filter_complex', teksPola ? `[0:v][1:v]overlay=0:${teksY}:format=auto,${skala}[v]` : `[0:v]${skala}[v]`);
  a.push('-map', '[v]', '-frames:v', String(jumlah), '-r', String(fps),
    '-video_track_timescale', String(fps * params.timescalePerFps),
    '-c:v', params.codec, '-profile:v', params.profile, '-level', params.level,
    '-pix_fmt', params.pixFmt, '-crf', String(params.crf), '-preset', params.preset,
    '-g', String(params.gop), '-keyint_min', String(params.gop),
    '-sc_threshold', String(params.scenecut), '-bf', String(params.bf),
    '-color_primaries', params.colorPrimaries, '-color_trc', params.colorTrc,
    '-colorspace', params.colorspace, '-color_range', params.colorRange,
    '-an', hasil);
  return a;
}

// Manifest pendamping satu segmen (<berkas>.mp4.json): cukup untuk perakit
// memverifikasi urutan, versi gambar/teks, parameter, dan checksum sebelum
// concat. parsial = rentang bukan film penuh (uji/ukur, bukan final).
export function manifestSegmen({ cerita, mutu, mulai, selesai, totalFrames, fps, w, h, sidikGambar, sidikTeks, berkas, sha256, shot }) {
  return {
    jenis: 'segmen-rentang', versi: 1, cerita, mutu,
    rentang: [mulai, selesai], frames: selesai - mulai, totalFrames,
    parsial: !(mulai === 0 && selesai === totalFrames),
    fps, w, h, params: SEGMEN, sidikParams: sidikParams(),
    sidikGambar, sidikTeks, berkas, sha256, shot,
  };
}

// Periksa sekumpulan manifest sebelum concat: rentang berurutan tanpa celah/
// tumpang, cerita/mutu/fps/ukuran/parameter/sidik sama semua. Mengembalikan
// { galat, urut, mulai, selesai, frames, lengkap } — lengkap berarti menutup
// [0, totalFrames). Perakit menolak bila galat tidak kosong; re-encode bukan
// jalan keluar diam-diam untuk segmen yang parameternya beda.
export function validasiManifestSegmen(daftar) {
  const galat = [];
  if (!daftar?.length) return { galat: ['tidak ada manifest segmen'], urut: [], lengkap: false };
  const urut = [...daftar].sort((a, b) => a.rentang[0] - b.rentang[0]);
  const acuan = urut[0];
  for (const m of urut) {
    if (m.jenis !== 'segmen-rentang') galat.push(`${m.berkas}: jenis "${m.jenis}" bukan segmen-rentang`);
    if (m.frames !== m.rentang[1] - m.rentang[0] || m.frames <= 0) galat.push(`${m.berkas}: frames ${m.frames} tidak cocok rentang ${m.rentang}`);
    for (const k of ['cerita', 'mutu', 'fps', 'w', 'h', 'totalFrames', 'sidikParams', 'sidikGambar', 'sidikTeks'])
      if (m[k] !== acuan[k]) galat.push(`${m.berkas}: ${k} "${m[k]}" beda dari segmen pertama "${acuan[k]}" (versi/parameter lain, tidak bisa concat copy)`);
    if (!/^[0-9a-f]{64}$/.test(m.sha256 ?? '')) galat.push(`${m.berkas}: sha256 tidak sah`);
  }
  for (let i = 1; i < urut.length; i++)
    if (urut[i].rentang[0] !== urut[i - 1].rentang[1])
      galat.push(`rentang putus/tumpang: ${urut[i - 1].berkas} selesai ${urut[i - 1].rentang[1]}, ${urut[i].berkas} mulai ${urut[i].rentang[0]}`);
  const mulai = urut[0].rentang[0], selesai = urut.at(-1).rentang[1];
  return {
    galat, urut, mulai, selesai,
    frames: urut.reduce((n, m) => n + m.frames, 0),
    lengkap: mulai === 0 && selesai === acuan.totalFrames,
  };
}
