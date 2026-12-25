# Memperluas mesin

Mesin ini titik mulai, bukan batas. Bila naskah membutuhkan sesuatu yang belum ada, **bangun kemampuannya**. Dilarang mengganti ceritanya diam-diam, memaksanya ke gerak atau benda yang sudah ada, atau menempelkan video buatan generator.

Bila sudah dicoba dua cara dan tetap gagal, berhenti, tunjukkan gambarnya, dan tawarkan dua pilihan kepada pengguna: perubahan kalimat yang tepat, atau waktu tambahan.

## Urutan mencari jalan

1. **Isian yang ada.** Cari di `6-TEKNIS.md` dan `7-RINCIAN.md`.
2. **Tulis di cerita.** `buat()`, `hias()`, `mentah()`, `set()`, dan THREE lengkap. Sembilan dari sepuluh kebutuhan selesai di sini.
3. **Jadikan alat bersama** di `mesin/tambahan/` bila cerita lain juga akan memerlukannya.
4. **Ubah mesin inti** hanya bila tidak ada jalan lain. Lihat aturannya di bawah.

## Di mana menulisnya

| Yang baru | Tempat | Contoh kebutuhan |
|---|---|---|
| Benda, mekanisme | `dunia.js`, gerakkan di `set(t, data)` | jungkat-jungkit, jam, perahu |
| Hewan, makhluk, kendaraan | `tokoh.js` dengan `buat(k)` | burung, mesin yang berbicara |
| Gerak badan | fungsi yang mengembalikan `mentah(P)` | menari, memanjat, menggigil |
| Ekspresi | `raut` | menahan tawa, jijik |
| Permukaan | `bahan(..., { pola })`, atau bahan THREE apa pun | es, karat, marmer |
| Partikel, cairan | `InstancedMesh` yang letaknya fungsi dari `t` | uap, percikan, konfeti |
| Bunyi | `bunyi.py` | peluit, gemuruh |

`mentah(P)` menerima pose akhir dan mengembalikannya sesudah diubah. Bidang yang paling sering dipakai: `P.badan` (`[depan, putar, samping]`), `P.puntir`, `P.bahu`, `P.kepala`, `P.hands[0]` tangan kanan dan `P.hands[1]` kiri. Cetak `Object.keys(P)` sekali untuk melihat semuanya.

## Bentuk alat bersama

`mesin/tambahan/<nama>.js` berisi fungsi murni. Terima `A`, jangan mengimpor dari cerita, jangan memuat nama tokoh, tempat, atau urutan kejadian. Ia membuat **kemampuan**, bukan adegan.

```js
// mesin/tambahan/uap.js : uap tipis dari satu titik. Semua letak dihitung dari t.
export function uap(A, { di, jumlah = 14, tinggi = 0.35, lama = 2.4, warna = '#f4f0e8' }) {
  const { THREE, acak } = A, r = acak(11), g = new THREE.Group(), B = Array.from({ length: jumlah }, () => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: warna, transparent: true, opacity: 0, depthWrite: false, roughness: 1 }));
    m.castShadow = false; g.add(m); return { m, geser: r(), x: r() - 0.5, z: r() - 0.5 }; });
  g.position.set(...di);
  return { root: g, atur(t, kuat = 1) { for (const b of B) { const u = (t / lama + b.geser) % 1; b.m.position.set(b.x * 0.06 + 0.04 * Math.sin(u * 7 + b.geser * 9), u * tinggi, b.z * 0.06); b.m.scale.setScalar(0.012 + 0.035 * u); b.m.material.opacity = 0.16 * kuat * Math.sin(Math.PI * u); } } };
}
```

Dipakai dari `dunia.js`: `import { uap } from '../../mesin/tambahan/uap.js';`, tambahkan `root`-nya, lalu panggil `atur(t)` di dalam `set(t)`.

## Aturan

- **Murni dari `t`.** Tanpa `Math.random`, jam, atau keadaan yang disimpan antargambar. Acak memakai `A.acak(benih)`.
- **Uji sendirian dulu** dengan `alat/lihat.mjs --shot ... --di 0,0.5,1,1.5`. Buka gambarnya. Jalankan dua kali; berkasnya harus sama persis.
- **Catat** di `mesin/tambahan/BACA.md`: nama, gunanya, isian, dibuat untuk cerita apa, batasnya.
- Menambah atau mengubah apa pun di `mesin/` membuat gambar semua cerita dihitung ulang. Kerjakan sebelum render final, bukan di tengahnya.
- Paket ZIP yang baru dari pengguna akan menimpa `mesin/`. Simpan `mesin/tambahan/` dan `cerita/` sebelum memperbarui.

### Mengubah mesin inti

Boleh, dengan syarat: katakan kepada pengguna berkas dan alasannya, simpan salinan aslinya, lalu `node alat/uji.mjs` harus tetap lulus semua dan satu shot lama digambar ulang untuk memastikan tidak ada yang berubah tanpa sengaja.

**Pemeriksa tidak boleh dilemahkan.** Jangan mengubah `alat/periksa.mjs`, `alat/matriks.mjs`, `alat/serah.mjs`, `alat/uji.mjs`, atau berkas `alat/_*.mjs` supaya sebuah cerita lulus. Bila kamu yakin pemeriksanya keliru, tunjukkan pesan dan gambarnya kepada pengguna.
