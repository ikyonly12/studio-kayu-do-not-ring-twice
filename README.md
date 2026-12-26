# Studio Kayu

**Gaya:** Boneka Kayu 3D · **Versi:** 6.2.0 · **Hasil:** video pendek tegak 9:16, 24 gambar per detik, bersuara dan berteks

> **ZIP INI ADALAH PANDUAN, MESIN, DAN REFERENSI GAYA. BUKAN TEMPLATE SCENE.**
> Setiap episode dibangun dari pembedahan naskahnya sendiri: tempat, benda, tokoh, blocking, akting, kamera, dan cahaya baru.
> Dua belas aspek penyutradaraan mengikuti genre naskahnya, dan diukur: `panduan/11-DIRECTING-PER-GENRE.md`.

## Tujuan

Mengubah cerita apa pun menjadi film pendek boneka kayu dengan mutu gambar yang sama, tanpa membuat satu episode terlihat seperti episode lain. Muse adalah sutradara dan pembangunnya; paket ini bengkelnya.

**Identitas gambarnya:** kayu telanjang dan cat tangan, baju dari kain sungguhan, kepala dan mata besar, sendi terlihat, cahaya samping yang bersumber jelas, kamera seperti film. Rinciannya terukur di `panduan/1-BIBLE-GAYA.md`.

## Mulai

**Pengguna:** lampirkan ZIP ini ke Muse, lalu kirim Prompt 1 dari `PROMPT-MUSE.md`.

**Muse:** baca README ini, lalu `SKILL.md`. Urutan baca selengkapnya ada di sana.

## Kebutuhan

| | Versi |
|---|---|
| Node.js | 22 atau lebih baru |
| Python | 3.10 atau lebih baru |
| FFmpeg dan ffprobe | dengan libx264; diuji pada 6.1 |
| Peramban, kartu grafis | tidak perlu |
| Memori, ruang kosong | 4 GB; sekitar 5 GB |
| Linux tanpa layar | `xvfb` dan `libgl1-mesa-dri`; tanpa itu tetap jalan, kira-kira enam kali lebih lambat |

Diuji di Linux. macOS dan Windows belum diuji.

## Pasang dari keadaan bersih

Jalankan semua perintah dari folder `studio-kayu`.

    npm install
    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    node alat/doktor.mjs --suara
    node alat/uji.mjs

`doktor` memeriksa program, menggambar satu gambar uji, lalu meminta angka yang hanya bisa dibaca dari gambar itu: `node alat/doktor.mjs --angka <angka>`. `uji` harus berakhir dengan `0 gagal`.

Semua alat menemukan `.venv` sendiri. Perintah `python` di panduan berarti `.venv/bin/python` (di Windows `.venv\Scripts\python.exe`). Bila tidak memakai venv, pasang `requirements.txt` di Python sistem, atau isi variabel `PYTHON`.

Untuk suara Inggris gratis: `.venv/bin/python -m pip install ptts`.

## Perintah

| Untuk | Perintah |
|---|---|
| Memeriksa lingkungan (doctor) | `node alat/doktor.mjs` |
| Memulai cerita | `node alat/baru.mjs --cerita <id> --naskah naskah.txt` |
| Prinsip, pertanyaan, dan patokan satu genre | `node alat/arahan.mjs --genre <nama>` |
| Sudah sampai mana, dan berikutnya apa | `node alat/keadaan.mjs --cerita <id>` |
| Still satu tokoh, tempat, atau shot | `node alat/lihat.mjs --cerita <id> --shot s01 --di 0,1.2` |
| Gerak satu shot, 6 gambar per detik | `node alat/lihat.mjs --cerita <id> --shot s01 --strip` |
| Denah dari atas | `node alat/denah.mjs --cerita <id>` |
| Laporan rencana untuk pengguna | `node alat/rencana.mjs --cerita <id>` |
| Semua salah tulis sekaligus, sekitar 1 detik | `node alat/periksa.mjs --cerita <id> --naskah-saja` |
| Putaran menyusun: bentuk dan gerak semua gambar | `node alat/periksa.mjs --cerita <id> --susunan` |
| Still sheet dan pemeriksaan penuh | `node alat/periksa.mjs --cerita <id>` |
| Matriks naskah dan gambar | `node alat/matriks.mjs --cerita <id>` |
| Penilai yang belum membaca naskah | `node alat/penilai.mjs --cerita <id>` |
| Animatic bersuara | `node alat/pratinjau.mjs --cerita <id>` |
| Draf utuh | `node alat/film.mjs --cerita <id> --mutu draf` |
| Mencicil gambar final selagi menunggu persetujuan | `node alat/film.mjs --cerita <id> --mutu final --cicil --menit 4` |
| Mencatat persetujuan pengguna | `node alat/setuju.mjs --cerita <id> --kutipan "<kata pengguna>"` |
| Final | `node alat/film.mjs --cerita <id> --mutu final` |
| Syarat serah, sebelum render | `node alat/serah.mjs --cerita <id> --cek-saja` |
| Render di GitHub, dari kirim sampai jadi | `node alat/github.mjs --cerita <id> --izin "<kata pengguna>"` |
| Menggabungkan hasil GitHub Actions | `node alat/gabung.mjs --cerita <id> --dari <folder>` |
| Pemeriksaan akhir, master, dan WhatsApp | `node alat/serah.mjs --cerita <id>` |
| Mengosongkan ruang | `node alat/bersih.mjs --cerita <id>` |

## Isi folder

| Folder | Isi |
|---|---|
| `panduan/` | Sebelas panduan bernomor menurut urutan baca |
| `mesin/` | Mesin gambar, rig, gerak, bahan, cahaya, cuaca, suara. Dipakai ulang untuk semua cerita |
| `mesin/tambahan/` | Tempat kemampuan baru buatan Muse |
| `alat/` | Semua perintah di atas, dan pemeriksanya |
| `acuan/` | Lima gambar pembanding mutu. `REFERENCE ONLY` |
| `cerita/` | Kosong. Satu folder per episode dibuat di sini |
| `out/` | Hasil. Dibuat sendiri, boleh dihapus |

Penjelasan tiap berkas: `MANIFEST.md`. Lisensi: `LICENSES.md`. Perubahan: `CHANGELOG.md`.

## Aturan anti-template

1. Tidak ada adegan, tokoh, tempat, atau urutan kamera jadi di paket ini. Jangan mencarinya dan jangan membuat koleksinya.
2. Contoh kode dan gambar di `acuan/` adalah `REFERENCE ONLY`.
3. Episode baru tidak menyalin dunia, tokoh, komposisi, atau urutan shot episode lama, kecuali pengguna meminta sambungannya.
4. Bila mesin belum mampu, mesinnya diperluas (`panduan/8-MEMPERLUAS-MESIN.md`). Ceritanya tidak dipaksa menyesuaikan diri.

## Batasan yang diketahui

- Muse tidak bisa mendengar. Pengguna harus mendengarkan suara, nama, dan emosinya.
- Suara gratis hanya bahasa Inggris. Bahasa lain memerlukan rekaman atau layanan yang disetujui pengguna.
- Muka kayu tidak bisa menangis atau berkerut; emosi halus dibaca dari mata, kepala, dan tangan.
- Tidak ada simulasi cairan, kain bertabrakan, atau keramaian ratusan orang. Bisa dibangun secukupnya untuk satu shot.
- Tulisan di dalam adegan hanya A–Z, angka, dan tanda baca umum.
- Ukuran final tetap 720 × 1280.
- Musik tidak disertakan.
- Patokan genre adalah kebiasaan kerja studio ini, bukan hasil riset penonton.
- Pemeriksa tembus mengukur badan sebagai kapsul: rambut, topi, dan hiasan tidak ikut dihitung.
- Gerak mulut adalah perkiraan dari ejaan dan keras suara, bukan pengukuran fonem.
