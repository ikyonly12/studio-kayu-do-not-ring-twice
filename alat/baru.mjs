// Mulai cerita dari naskah pengguna. node alat/baru.mjs --cerita x --naskah berkas.txt
// Membuat cerita/x/ berisi salinan utuh naskah dan daftar kalimatnya. Dunia, tokoh, dan shot sengaja TIDAK dibuatkan: semuanya harus lahir dari naskah.
import fs from 'node:fs'; import { arg, idCerita, mati, tulis } from './_umum.mjs'; import { kalimat } from './_cerita.mjs';
const id = idCerita(), n = arg('naskah'), d = `cerita/${id}`; if (typeof n !== 'string' || !fs.existsSync(n)) mati('Isi --naskah <berkas teks naskah pengguna>'); if (fs.existsSync(`${d}/naskah.txt`)) mati(`${d} sudah ada`);
const s = fs.readFileSync(n, 'utf8'); tulis(`${d}/naskah.txt`, s); fs.mkdirSync(`${d}/shot`, { recursive: true }); console.log(`${d}/naskah.txt disimpan. ${kalimat(s).length} kalimat yang harus sampai ke layar atau telinga penonton:\n`); kalimat(s).forEach((k, i) => console.log(String(i + 1).padStart(3), k));
console.log(`\nBerikutnya: bedah naskah ini, lalu tulis ${d}/cerita.json, tokoh.js, dunia.js, adegan/<id>.js, dan shot/<id>.js. Urutannya ada di panduan/4-MEMBANGUN-ADEGAN.md. Bentuk berkasnya ada di panduan/6-TEKNIS.md.`);
