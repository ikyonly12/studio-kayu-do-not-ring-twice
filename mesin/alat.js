import { tulisan } from './huruf.js';
import { kainLepas } from './boneka/busana.js';
import * as THREE from 'three';
import { V, taper, Form, rbox, rng } from './inti/util.js';
import { surface } from './gambar/bahan.js';
import { mesh, ell } from './boneka/rig.js';
import { jalan as jalanG, berdiri as berdiriG, duduk as dudukG, jongkok as jongkokG, tangga as tanggaG } from './gerak/gerak.js';
import * as aksi from './gerak/aksi.js';
import { alatBingkai } from './adegan.js';
import { irama } from './gerak/langkah.js';
import { halus, lembut, jepit, campur, kunci } from './gerak/tapak.js';
import { pegas, hidup } from './gerak/pegas.js';
import { alatSusul } from './gerak/susulan.js';
import { saklar } from './gambar/lampu.js';
import { campurWarna } from './gambar/suasana.js';
import { rinci } from './gambar/rinci.js';
// Perkakas yang diterima dunia.js dan setiap berkas shot. Isinya cara membuat dan menggerakkan; tidak ada tempat, tokoh, atau shot jadi.
export const perkakas = { THREE, V, mesh, tulisan, bola: ell, kotak: rbox, tabung: taper, Bentuk: Form, acak: rng, bahan: (warna, o = {}) => { const m = surface(o.jenis ?? 'kayu', warna, { fixed: true, wear: 0.12, ...o }); return o.rinci ? rinci(m, o.rinci) : m; }, rinci, saklar, campurWarna, halus, lembut, jepit, campur, kunci, pegas, hidup };
perkakas.kain = kainLepas; // lembaran kain berketebalan untuk tirai, taplak, bendera: lihat mesin/boneka/busana.js
const v2 = (p, apa) => { if (!Array.isArray(p) || p.length !== 2 || p.some((x) => !Number.isFinite(x))) throw new Error(`${apa} harus [x, z] dalam meter`); return p; };
// Lintasan lantai yang mulus lewat titik-titik [x, z]; s = jarak tempuh
function lintasan(titik) { const c = new THREE.CatmullRomCurve3(titik.map(([x, z]) => V(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 400; const L = c.getLength(), yaw = (u) => { const d = c.getTangentAt(jepit(u)); return Math.atan2(d.x, d.z); };
  let q0 = yaw(0); const Q = Array.from({ length: 201 }, (_, i) => { let q = yaw(i / 200); while (q - q0 > Math.PI) q -= 2 * Math.PI; while (q - q0 < -Math.PI) q += 2 * Math.PI; return (q0 = q); }), sudut = (u) => { const x = jepit(u) * 200, i = Math.min(199, Math.floor(x)); return Q[i] + (Q[i + 1] - Q[i]) * (x - i); };
  return { L, J: (s) => { const u = s / L, p = c.getPointAt(jepit(u)), q = sudut(u), lebih = s < 0 ? s : s > L ? s - L : 0; return { x: p.x + Math.sin(q) * lebih, z: p.z + Math.cos(q) * lebih, yaw: q }; } }; }
export function perkakasGerak(ukuranTokoh) { const u = (id) => { const x = ukuranTokoh(id); if (!x) throw new Error(`tokoh "${id}" tidak punya tubuh boneka di shot ini. Cek daftar tokoh di cerita.json.`); return x; };
  return {
    ukuran: u,
    berdiri: (id, { di, hadap = 0, y = 0, ...o }) => { const [x, z] = v2(di, 'di'); return berdiriG(u(id), { x, z, yaw: hadap, y, ...o }); },
    // Berjalan dari titik ke titik selama `lama` detik, lalu berhenti. Cepat atau lambatnya ditentukan jarak dan waktu dari ceritamu.
    // awal: 'jalan' bila ia sudah berjalan sebelum gerak ini mulai. gaya: { condong, rendah, ayun, angkat, langkah } angka, dari orang dan keadaannya
    jalan: (id, { dari, ke, lewat = [], lama, awal = 'diam', gaya = {} }) => { const U = u(id), { L, J } = lintasan([v2(dari, 'dari'), ...lewat.map((p) => v2(p, 'lewat')), v2(ke, 'ke')]), I = irama(U), v0 = I.tapak / I.H, biasa = L / v0 + 0.45, T = lama ?? biasa, rem = Math.min(0.55, T * 0.4), aw = awal === 'jalan' ? 0 : Math.min(0.36, T * 0.25), v = L / (T - rem / 2 - aw / 2), lk = gaya.langkah ?? 1, k = Math.sqrt(v / v0);
      if (!(T > 0.3)) throw new Error('jalan: lama harus lebih dari 0,3 detik'); for (const n of Object.keys(gaya)) if (!['condong', 'rendah', 'ayun', 'angkat', 'langkah'].includes(n) || !Number.isFinite(gaya[n])) throw new Error(`jalan ${id}: gaya.${n} tidak dikenal atau bukan angka`); if (k > 1.6 || k < 0.42) throw new Error(`jalan ${id}: ${L.toFixed(2)} m dalam ${T.toFixed(2)} dtk terlalu ${k > 1 ? 'cepat' : 'lambat'} untuk tubuhnya; yang wajar ${(L / v0 / 2.4 + 0.4).toFixed(1)} sampai ${(L / v0 / 0.2).toFixed(1)} dtk${k > 1 ? '. Beri waktu lebih, dekatkan titiknya, atau pakai lari' : '. Kurangi waktunya, atau berhenti di tengah jalan'}`);
      const G = jalanG(U, { jalur: J, H: (I.H / k) * lk, tapak: I.tapak * k * lk, henti: T - rem, rem, awal: aw, angkat: I.angkat * k, gaya, bawa: 0 }); return { ...G, lama: T, jarak: L }; },
    duduk: (id, { di, hadap = 0, tinggi, mulai = -9, lama = 1, bangun }) => { const [x, z] = v2(di, 'di'); return dudukG(u(id), { x, z, yaw: hadap, ...(tinggi && { tinggi }), mulai, lama, ...(bangun !== undefined && { bangun }) }); },
    jongkok: (id, { di, hadap = 0, mulai = -9, lama = 0.9, bangun, dalam }) => { const [x, z] = v2(di, 'di'); return jongkokG(u(id), { x, z, yaw: hadap, mulai, lama, ...(bangun !== undefined && { bangun }), ...(dalam !== undefined && { dalam }) }); },
    tangga: (id, { di, hadap = 0, anak = 3, naik = 0.12, lebarAnak = 0.26, mulai = 0.2, irama: H = 0.68 }) => { const [x, z] = v2(di, 'di'); return tanggaG(u(id), { x, z, yaw: hadap, n: anak, naik, lebarAnak, mulai, H }); },
    // ---- Aksi: tulis saat dan tempat kejadiannya; ancang-ancang dan pulihnya mengikuti ----
    putar: (id, { di, hadap, y = 0, mulai, lama }) => { const [x, z] = v2(di, 'di'); if (!Array.isArray(hadap) || hadap.length !== 2) throw new Error('putar: hadap harus [dari, ke] dalam radian'); return aksi.putar(u(id), { x, z, y, dari: hadap[0], ke: hadap[1], mulai, lama, nama: `putar ${id}` }); },
    // Pindah dekat tanpa berbalik: ke samping, mundur, serong; y: [dari, ke] untuk satu undakan
    langkah: (id, { dari, ke, hadap = 0, y, mulai, lama }) => aksi.langkahDekat(u(id), { dari: v2(dari, 'dari'), ke: v2(ke, 'ke'), hadap, ...(y && { y }), mulai, lama, nama: `langkah ${id}` }),
    lari: (id, { dari, ke, lewat = [], lama, awal, akhir, y = 0 }) => { const { L, J } = lintasan([v2(dari, 'dari'), ...lewat.map((p) => v2(p, 'lewat')), v2(ke, 'ke')]); return aksi.lari(u(id), { J, L, lama, awal, akhir, y, nama: `lari ${id}` }); },
    lompat: (id, { dari, ke, ...o }) => aksi.lompat(u(id), { dari: v2(dari, 'dari'), ke: v2(ke, 'ke'), ...o, nama: `lompat ${id}` }),
    jatuh: (id, { di, hadap = 0, kena, ...o }) => { const [x, z] = v2(di, 'di'); saat(kena, 'jatuh'); return aksi.jatuh(u(id), { x, z, yaw: hadap, kena, ...o }); },
    pukul: (id, { di, hadap = 0, kena, ...o }) => { const [x, z] = v2(di, 'di'); saat(kena, 'pukul'); return aksi.hantam(u(id), { x, z, yaw: hadap, kena, ...o, nama: `pukul ${id}` }); },
    dorong: (id, { di, hadap = 0, kena, ...o }) => { const [x, z] = v2(di, 'di'); saat(kena, 'dorong'); return aksi.hantam(u(id), { x, z, yaw: hadap, kena, tangan: 'dua', telapak: true, tempel: 0.28, ancang: 0.34, ...o, nama: `dorong ${id}` }); },
    terhuyung: (id, { di, hadap = 0, kena, arah, ...o }) => { const [x, z] = v2(di, 'di'); saat(kena, 'terhuyung'); return aksi.terhuyung(u(id), { x, z, yaw: hadap, kena, arah: v2(arah, 'arah'), ...o }); },
    hindar: (id, { di, hadap = 0, kena, ...o }) => { const [x, z] = v2(di, 'di'); saat(kena, 'hindar'); return aksi.hindar(u(id), { x, z, yaw: hadap, kena, ...o }); },
    lempar: (id, { di, hadap = 0, ...o }) => { const [x, z] = v2(di, 'di'); return aksi.lempar(u(id), { x, z, yaw: hadap, ...o, nama: `lempar ${id}` }); },
    tangkap: (id, { di, hadap = 0, ...o }) => { const [x, z] = v2(di, 'di'); return aksi.tangkap(u(id), { x, z, yaw: hadap, ...o, nama: `tangkap ${id}` }); },
    rangkai: (id, daftar, o) => aksi.rangkai(u(id), daftar, { ...o, nama: id }) }; }
const saat = (t, apa) => { if (!Number.isFinite(t)) throw new Error(`${apa}: "kena" (detik terjadinya) wajib diisi`); };
// Jadwal satu tangan: [{ mulai, tiba, lepas?, ke, jari, telapak, genggam?, ... }]. Diam sampai saatnya, ancang-ancang kecil, sampai tepat waktu, menggenggam sesudah menyentuh, lepas jari dulu.
// ke boleh titik atau fungsi waktu (benda yang ikut bergerak). Hasilnya fungsi waktu untuk x.kanan atau x.kiri.
// Titik dan arah dari badan: x ke kiri badan, y tinggi dari lantai, z ke depan. akar dari <tubuh>.at(t).akar. Dipakai untuk benda yang didekap atau dibawa sambil berjalan: kiri: { ...A.dariBadan(T.at(t).akar, { ke, jari, telapak }), genggam: 0.6 }
perkakas.dariBadan = (r, { ke, jari = [0, 0, 1], telapak = [0, -1, 0] }) => { const c = Math.cos(r.yaw), s = Math.sin(r.yaw), p = (v) => [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c], k = p(ke); return { ke: [r.x + k[0], (r.y ?? 0) + k[1], r.z + k[2]], jari: p(jari), telapak: p(telapak) }; };
perkakas.jadwalTangan = (L) => { L.forEach((a, i) => { for (const k of ['mulai', 'tiba', 'ke', 'jari', 'telapak']) if (a[k] === undefined) throw new Error(`jadwalTangan ke-${i + 1}: "${k}" belum diisi`); if (!(a.tiba > a.mulai + 0.1)) throw new Error(`jadwalTangan ke-${i + 1}: beri paling sedikit 0,1 dtk untuk meraih`); if (a.lepas !== undefined && !(a.lepas > a.tiba)) throw new Error(`jadwalTangan ke-${i + 1}: lepas harus sesudah tiba`); if (i && !(a.mulai >= (L[i - 1].lepas ?? L[i - 1].tiba))) throw new Error(`jadwalTangan ke-${i + 1}: mulai sebelum yang ke-${i} lepas`); });
  const ar = (v, t) => { const p = typeof v === 'function' ? v(t) : v; return p?.isVector3 ? p.toArray() : p; }, cm = (a, b, k) => a.map((x, j) => campur(x, b[j], k));
  return (t) => { let i = -1; for (let j = 0; j < L.length; j++) if (t >= L[j].mulai - 0.12) i = j; if (i < 0) return { ke: ar(L[0].ke, t), jari: L[0].jari, telapak: L[0].telapak, genggam: 0.2, k: 0 };
    const a = L[i], p = L[i - 1], G = a.genggam ?? 0.35, D = a.tiba - a.mulai, bersambung = p && p.lepas === undefined, w = (t - a.mulai) / D, e = halus(w ** 0.9 || 0), lewat = w > 1 ? 0.014 * Math.exp(-(t - a.tiba) * 9) * Math.sin((t - a.tiba) * 17) : 0, ancang = t < a.mulai + 0.1 ? -0.035 * Math.sin(Math.PI * jepit((t - a.mulai + 0.12) / 0.22)) : 0, g = campur(Math.min(G, 0.16), G, halus((t - a.tiba) / 0.09)), lp = a.lepas ?? Infinity, buka = halus((t - lp) / 0.1), keluar = lembut((t - lp - 0.05) / (a.pulang ?? 0.5));
    const { mulai, tiba, lepas, pulang, ke, jari, telapak, genggam, ...lain } = a, T = ar(ke, t), A = bersambung ? ar(p.ke, t) : T, d = T.map((x, j) => x - A[j]);
    return { ...lain, ke: bersambung ? A.map((x, j) => x + d[j] * jepit(w <= 1 ? e + ancang : 1 + lewat, -0.1, 1.1)) : T, jari: bersambung ? cm(p.jari, jari, e) : jari, telapak: bersambung ? cm(p.telapak, telapak, e) : telapak, genggam: campur(g, 0.1, buka), k: (bersambung ? 1 : w <= 1 ? jepit(e + ancang, 0, 1) : 1) * (1 - keluar) }; }; };
Object.assign(perkakas, alatSusul); // susul, rantai, miringkan, lengkungkan
Object.assign(perkakas, alatBingkai, { lemparan: aksi.lemparan }); // bidik, jalurKamera, tahan, goyang, lemparan
