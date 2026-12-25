// Angka acak yang digambar di pojok gambar. Yang disimpan hanya sidiknya, jadi angkanya hanya bisa diketahui dengan membuka gambarnya.
import crypto from 'node:crypto'; import { jalan, python } from './_umum.mjs';
const sidik = (n, k, g) => crypto.scryptSync(`${n}|${k}`, g, 16).toString('hex');
export const kodeBaru = () => String(crypto.randomInt(100, 1000)), kunciDari = (nama, k) => { const g = crypto.randomBytes(8).toString('hex'); return { g, s: sidik(nama, k, g) }; };
export const cocok = (nama, k, x) => !!x && sidik(nama, String(k).trim(), x.g) === x.s;
export function buatKode(nama, png) { const k = kodeBaru(); jalan(python(), ['alat/kode.py', 'cap', png], { input: k, stdio: ['pipe', 'inherit', 'inherit'] }); return kunciDari(nama, k); }
