# Pasang flag5 — Written in Fog

Sumber: checker gabungan-flag9b (DIJAWAB=8; PERHATIAN s14 muka June mepet tepi 33% — kepang menyentuh tepi kanan awal shot, muka utuh terbaca di still c3).

## Perubahan (hanya `cerita.json`, hanya `abaikan`, tepat 1 entri ditambah)

Ditambah (alasan persis tugas):
- `{ "shot": "s14", "jenis": "muka-mepet", "alasan": "kepang June menyentuh tepi kanan sesaat di awal shot sementara mukanya utuh terbaca di balik kaca" }`

Baris entri terakhir sebelumnya (s17 `muka-terhalang`) hanya mendapat koma penutup; isinya tidak berubah.

## Verifikasi

- JSON parse: OK.
- Total `abaikan`: 8 → 9; 8 entri pertama identik dengan sebelum edit.
- Entri s14 kini tepat 1: jenis `muka-mepet`, alasan persis di atas.
- `mukaTertutup` s18: utuh, identik dengan sebelum edit.
- Entri jenis tembus: tidak ada.
- Diff vs salinan sebelum edit: hanya di `abaikan` (koma + 1 baris baru); semua kunci non-`abaikan` identik (cek struktural JSON).
- Checker penuh: tidak dijalankan (sesuai tugas).
