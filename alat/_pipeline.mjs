// Gerbang pipeline 10 poin: terukur, bukan prosa. Dipakai keadaan.mjs dan uji-pipeline.mjs.
import fs from 'node:fs';
import crypto from 'node:crypto';

export const BATAS = { md: 15, checkerPenuh: 2, draftShot: 2, stopMenit: 90, targetMenit: 75 };

export function hitungMd(folder) {
  if (!fs.existsSync(folder)) return 0;
  let n = 0;
  for (const e of fs.readdirSync(folder, { withFileTypes: true })) {
    if (e.isDirectory()) n += hitungMd(`${folder}/${e.name}`);
    else if (e.name.endsWith('.md')) n++;
  }
  return n;
}

export function sidikScope(C) {
  const inti = JSON.stringify({ judul: C?.judul, genre: C?.genre, shot: (C?.shot ?? []).map((s) => [s.id, s.tempat, s.tokoh, s.kutipan]), ucapan: (C?.ucapan ?? []).map((u) => [u.id, u.siapa, u.teks]) });
  return crypto.createHash('sha1').update(inti).digest('hex').slice(0, 16);
}

export function klasterApplyEarly(shot, ukuran = 4) {
  const L = [];
  for (let i = 0; i < shot.length; i += ukuran) L.push(shot.slice(i, i + ukuran).map((s) => s.id ?? s));
  return L;
}

export function nilaiPipeline({ folder, C, telemetri = [], mulaiMs = null, sekarangMs = Date.now(), draftShot = null } = {}) {
  const md = folder ? hitungMd(folder) : 0;
  const checkerPenuh = telemetri.filter((t) => t.jenis === 'checker' && t.penuh).length;
  const menit = mulaiMs ? (sekarangMs - mulaiMs) / 60000 : null;
  const poin = [
    { no: 1, nama: 'still P0 di depan', status: 'alat', bukti: 'alat/lihat.mjs --p0 + pratinjau --p0' },
    { no: 2, nama: 'apply-early per klaster', status: 'alat', bukti: `klaster ${klasterApplyEarly(C?.shot ?? []).map((k) => k.join('+')).join(' | ') || '-'}` },
    { no: 3, nama: 'checker per-shot/cache, penuh maks 2x', status: checkerPenuh <= BATAS.checkerPenuh ? 'lulus' : 'lewat', bukti: `checker penuh tercatat ${checkerPenuh}/${BATAS.checkerPenuh}` },
    { no: 4, nama: 'integrator hanya merge', status: 'workflow', bukti: 'kepemilikan file per worker; integrator merge + gerbang akhir' },
    { no: 5, nama: 'dry-run checkout bersih', status: 'alat', bukti: 'alat/github.mjs --cek-saja sebelum dispatch' },
    { no: 6, nama: 'draft maks 2 shot, artefak ringan', status: draftShot == null || draftShot <= BATAS.draftShot ? 'lulus' : 'lewat', bukti: `draftShot=${draftShot ?? 'tidak dinyatakan'}/${BATAS.draftShot}; klip _klip.mjs` },
    { no: 7, nama: 'scope beku maks 15 md', status: md <= BATAS.md ? 'lulus' : 'lewat', bukti: `${md}/${BATAS.md} md; sidikScope=${C ? sidikScope(C) : '-'}` },
    { no: 8, nama: 'suara TTS bawaan dikunci sebelum produksi', status: 'workflow', bukti: 'override SKILL/PROMPT/panduan 9; Phonon/ElevenLabs dilarang' },
    { no: 9, nama: 'stop rule 90 potong non-P0', status: menit == null ? 'tidak tercatat' : menit <= BATAS.stopMenit ? 'lulus' : 'lewat', bukti: menit == null ? 'mulaiMs tidak tercatat' : `${menit.toFixed(1)}/${BATAS.stopMenit} menit` },
    { no: 10, nama: 'jalan cepat alternatif wajib', status: 'workflow', bukti: jalanCepat({ checkerPenuh, menit, md }) },
  ];
  return { poin, md, checkerPenuh, menit, sidikScope: C ? sidikScope(C) : null };
}

export function jalanCepat({ checkerPenuh = 0, menit = null, md = 0 } = {}) {
  if (menit != null && menit > BATAS.stopMenit) return 'STOP90: potong non-P0, bekukan shot lulus, sederhanakan shot loop, render/assembly sekarang';
  if (checkerPenuh >= BATAS.checkerPenuh) return 'checker per-shot/cache saja; checker penuh berikutnya hanya gerbang final';
  if (md > BATAS.md) return 'bekukan dokumen: tidak ada md baru, gabung ke telemetri/laporan akhir';
  return 'jalur normal: still P0 -> klaster apply-early -> checker per-shot -> dry-run -> render 40 shard antre';
}
