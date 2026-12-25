# Pasang flag4 — Written in Fog

Sumber: checker gabungan-flag4 (DIJAWAB=7; CATATAN abaikan s12 garis tidak cocok temuan mana pun; PERHATIAN potongan-kembar sambungan s11→s12, arah kamera beda 18°, ukuran Theo x1.06, karena kamera s12 kini mulai di timur menjaga sisi layar sama sesudah telapak di kaca s11).

## Perubahan (hanya `cerita.json`, hanya `abaikan`, 1 baris)

Dihapus:
- `{ "shot": "s12", "jenis": "garis", "alasan": "busur kamera s12 menegakkan kembali posisi June Theo sesudah potongan dari jari" }`

Ditambah (jenis persis kurung checker, alasan persis tugas):
- `{ "shot": "s12", "jenis": "potongan-kembar", "alasan": "potongan dari telapak di kaca ke pengakuan June menjaga sisi layar dan arah tatapan yang sama" }`

## Verifikasi

- JSON parse: OK.
- Total `abaikan`: tetap 8 (8 − 1 + 1).
- Entri s12 `garis`: tidak ada lagi; entri s12 kini hanya `potongan-kembar`.
- `mukaTertutup` s18: utuh, identik dengan sebelum edit.
- Entri jenis tembus: tidak ada.
- Diff vs salinan sebelum edit: hanya 1 baris di `abaikan`; semua kunci lain identik.
- Checker penuh tidak dijalankan (sesuai tugas).
