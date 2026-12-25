# Written in Fog — SFX final check (read-only)

- Waktu cek: **2026-12-26 00:04 WIB** (Asia/Jakarta)
- Lingkup: cek saja; tidak ada edit `bunyi.py`/`cerita.json`, tidak ada render audio.
- Berkas diperiksa:
  - `bunyi.py` — mtime 2026-12-25 22:57:42 WIB, sha256 `add1c386dad696e3d4b54e8a81834afe4ffa5cf76c5e9052f1e31349e89ccb57`
  - `cerita.json` — mtime 2026-12-25 23:36:11 WIB, sha256 `e2c7f36fa4b77429c6af9aea0ac7e3d14b394da2daf2d1e6275acbd91c189949`
- Catatan sumber jadwal: `bunyi.py` hanya memuat fungsi generator (`finger_glass`, `train_arrive`, `train_leave`, `door_bell`, `cup_set`, `cafe_hum` — semua ada); nilai `di`/`lama`/`db` per shot terpasang di `cerita.json` (`shot[].bunyi` + `latar`), dan `mesin/suara/campur.py` memanggil generator berdasarkan nama lalu menjumlahkan trek efek + latar. Jadi vonis di bawah menilai jadwal terpasang di `cerita.json` terhadap keputusan tabrakan.

## Vonis per item

| # | Keputusan | Terpasang | Vonis |
|---|---|---|---|
| 1 | `door_bell` s17, di 0, lama 1.2, db -29 | s17 `door_bell` di 0.0, lama 1.2, db -29 | ✅ LOLOS — persis |
| 2 | `train_arrive` s02, di 0.3, lama 2.2, db -26 | s02 `train_arrive` di 0.3, lama 2.2, db -26 | ✅ LOLOS — persis |
| 3 | `finger_glass` s01, db -25 | s01 `finger_glass` di 0.3, lama 0.9, db -25 | ✅ LOLOS |
| 4 | `train_leave` s11, di 0.05 | s11 `train_leave` di 0.05, lama 3.5, db -30 | ✅ LOLOS |
| 5 | `cafe_hum` s17–s19, db -32 | Per-shot: s17 di 0 lama 3.83 db -32; s18 di 0 lama 4.63 db -32; s19 di 0 lama 2.38 db -32. **Tetapi** `latar` juga masih memuat `cafe_hum` dari s17 sampai s19 db **-30** | ❌ BELUM BERSIH — dobel lapis (lihat catatan) |
| 6 | `finger_glass` s05 ×2 tetap | s05 dua entri: di 0.4 lama 0.9 db -24; di 2.8 lama 0.9 db -26 | ✅ LOLOS — tetap dua |
| 7 | `train_leave` s13 tetap | s13 `train_leave` di 0.1, lama 2.8, db -20 | ✅ LOLOS — tetap ada |
| 8 | `cup_set` s19 tetap | s19 `cup_set` di 0.5, lama 0.6, db -22 | ✅ LOLOS — tetap ada |
| 9 | Tidak ada `cup_set` s17 | s17 hanya `door_bell` + `cafe_hum`; tidak ada `cup_set` | ✅ LOLOS |

## Catatan item 5 (satu-satunya yang belum lolos bersih)

`cafe_hum` s17–s19 terpasang **dua kali**: sebagai bunyi per-shot db -32 (trek efek) dan sebagai `latar` s17–s19 db -30 (trek latar). Di `campur.py` kedua trek dijumlahkan (`total = vo + efek + latar + …`), jadi hum efektif di s17–s19 bukan -32 — lapis -30 mendominasi dan lapis -32 menambah di atasnya; peredaman saat dialog pun berbeda (efek turun 2 dB, latar turun 7 dB), jadi hasilnya juga tidak setara satu lapis -32.

Perbaikan yang dibutuhkan (keputusan koordinator, tidak dieksekusi di cek ini): pilih satu lapis saja — misalnya hapus entri `latar` s17–s19 db -30 dan pertahankan per-shot -32, atau ubah `latar` menjadi -32 dan hapus tiga entri per-shot. `latar` s01–s16 db -34 tidak termasuk keputusan ini dan tidak dinilai.

## Catatan docstring `bunyi.py`

Contoh pemasangan di docstring `bunyi.py` masih nilai lama dan **tidak** sama dengan keputusan final (mis. `door_bell` db -20, `train_arrive` di 0.1/lama 2.6/db -20, `finger_glass` db -22, `cup_set` s17/s19 db -16, latar `cafe_hum` s01–s19 db -30). Contoh itu tidak dipakai mesin (yang dipakai jadwal `cerita.json`), jadi tidak mengubah bunyi render, tetapi bisa menyesatkan pembaca berikutnya.

## Kesimpulan

**8 dari 9 item LOLOS persis; 1 item (cafe_hum s17–s19) BELUM BERSIH** karena dobel lapis -32 (per-shot) + -30 (latar). Belum aman disebut final sampai salah satu lapis dihapus/diubah oleh koordinator.
