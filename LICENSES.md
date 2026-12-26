# Lisensi

Tidak ada bagian paket ini yang melarang pemakaian komersial. Yang perlu diperiksa sendiri ditandai di bawah.

## Disertakan di dalam ZIP

| Bagian | Asal | Lisensi |
|---|---|---|
| `mesin/`, `alat/`, `panduan/` | Dibuat khusus untuk pemilik paket ini | Milik pemilik paket |
| `acuan/*.jpg` | Dirender dengan mesin ini | Milik pemilik paket |
| Pola kayu, cat, tenunan, noda | Dihitung oleh kode; tidak ada berkas tekstur | Milik pemilik paket |
| Bunyi langkah, sentuhan, derit | Dihitung oleh kode; tidak ada rekaman | Milik pemilik paket |
| Fon teks layar, `alat/fon/teks.txt` | Londrina Solid 1.002, utuh, disimpan sebagai teks | SIL Open Font License 1.1, `alat/fon/OFL.txt`. Boleh komersial; fonnya sendiri tidak boleh dijual terpisah |

## Diunduh saat memasang

| Paket | Versi | Lisensi |
|---|---|---|
| three | 0.188.0 | MIT |
| gl (headless-gl) | 10.0.0-rc.3 | BSD-2-Clause; memuat ANGLE (BSD) dan SwiftShader (Apache-2.0); lihat `LICENSES` di paketnya |
| Paket turunan npm | terkunci di `package-lock.json` | MIT, ISC, BSD, Apache-2.0 |
| NumPy, SciPy, SoundFile | terbaru | BSD-3-Clause. SoundFile memakai libsndfile, LGPL-2.1 |
| Pillow | terbaru | MIT-CMU |
| ptts (pilihan) | 0.10.1 saat diuji | MIT atau Apache-2.0 |
| Model suara phonon-31m-en (pilihan) | huggingface.co/gradium | Apache-2.0 |
| FFmpeg, Node, Python, Mesa | dari sistem | FFmpeg LGPL atau GPL menurut rakitannya; dipakai sebagai program, tidak dibagikan |

**Hati-hati dengan model suara lain dari pembuat yang sama:** phonon-40m (Inggris, Prancis, Jerman, Spanyol, Portugis, dan multibahasa) berlisensi CC BY-NC 4.0, **tidak boleh komersial**. Jangan menggantinya lewat `--model`.

## Yang kamu tambahkan sendiri

Rekaman, musik, fon, dan suara dari layanan lain tidak tercakup di sini. Sebelum dipakai, catat asal, lisensi, dan izin komersialnya di `cerita/<id>/lisensi.txt`. Yang tidak jelas asalnya jangan dipakai. Meniru suara orang nyata memerlukan izinnya.
