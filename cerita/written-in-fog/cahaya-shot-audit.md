# Audit cahaya per shot — Written in Fog (snapshot)

- **Snapshot:** 2026-12-26 00:06:05 WIB (Asia/Jakarta)
- **Paket:** `~/workspace/studio-kayu-6.0.0-work/studio-kayu/`, episode `cerita/written-in-fog/`
- **Sifat:** read-only. Tidak ada file episode yang diedit, checker/render/`--help` tidak dijalankan. Satu-satunya file yang ditulis adalah audit ini.
- **Resep embun yang diaudit:** s02 kunci 4.9 · s03 tepi 2.2 · s05 tepi 2.0 · s06 kunci 4.9 + tepi 1.9.

> ⚠️ **File berubah di tengah audit (pekerja paralel).** Pada pembacaan pertama (~00:05:32 WIB) belum ada override `cahaya` di shot mana pun. Pada **00:05:46 WIB** file `shot/s02.js`, `s03.js`, `s05.js`, `s06.js` (juga `s08/s10/s12/s13/s16/s17/s18.js`, `dunia.js`, `adegan/kafe-malam.js`) berubah — resep embun terpasang saat itu, dan jadwal embun di adegan ikut berubah (celah embun 0.70 di s02+0.5…s04). Tabel di bawah adalah keadaan **sesudah** perubahan itu, sesuai snapshot di atas. Kalau ada pekerja lain masih jalan, angka ini bisa basi lagi.

## Cahaya dasar (semua shot, dari `dunia.js:477-498`)

| Komponen | Nilai |
|---|---|
| kunci | pos [-1.9, 2.6, -1.6], sasar [0.1, 1.15, 0.25], warna `#ffd9a8`, **kuat 3.7**, sudut 0.72, lembut 0.06 |
| tepi | warna `#8fb7ff`, **kuat 1.55**, arah [2.5, 2.2, 3.5] |
| kubah | atas `#33465e`, bawah `#1c1a22`, kubah 0.44, pantulLangit 0.25 |
| pantulLantai | `#6b4a33`, kuat 0.16 |
| lampu gantungMeja | bola [-0.95, 2.08, -1.25], `#ffc98a`, kuat 4.2, jangkau 5 |
| lampu gantungCounter | bola [0.85, 2.18, -2.15], `#ffc98a`, kuat 3.6, jangkau 5 |
| lampu lenteraPintu | bola [2.12, 2.05, 0.22], `#ffab52`, kuat 1.8, jangkau 3.5 |
| lampu stasiun | bola [-1.9, 2.44, 1.6], `#7fb2ff`, kuat 1.9, jangkau 4.5 |
| lampu kereta | sorot ikut kereta, `#ffd98a`, kuat 10, jangkau 9, sudut 0.32, nyala awal 0 — dinyalakan adegan lewat `cahaya.lampu.kereta = 0.75 × lampuKereta(t)` (`adegan/kafe-malam.js:210`) |
| kabut / udara | jauh 0.016, rendah 0.35, `#1c2b3a`/`#16283e` · udara `#22344a` kuat 0.18 |
| warna | exposure 1.02, bloom 0.32, sat 1.05, vignette 0.54 |

Satu-satunya cahaya yang digerakkan adegan adalah lampu kereta; tidak ada override kubah/warna/lampu lain di shot mana pun. Bentuk override di shot sudah sesuai mesin: `kunci: { kuat: … }` digabung per-kunci (`mesin/adegan.js:28`), `tepi` harus angka (`mesin/panggung.js:73`).

## Tabel cahaya tiap shot

Waktu = kumulatif `lama` di `cerita.json`. Embun & nyala kereta dihitung dari jadwal `adegan/kafe-malam.js:180,186` (interpolasi halus; nilai awal→akhir shot, puncak dalam kurung bila beda). Kunci/tepi efektif = dasar dunia.js kecuali ada override di file shot.

| Shot | Waktu (dtk) | Override `cahaya` di `shot/sXX.js` | Kunci efektif | Tepi efektif | Embun | Nyala lampu kereta (×0.75) | Resep embun |
|---|---|---|---:|---:|---|---|---|
| s01 | 0.00–2.44 | — (kamera saja) | 3.7 | 1.55 | 0.92→0.93 | 0.00→0.21 | — |
| s02 | 2.44–5.20 | `kunci: { kuat: 4.9 }` (baris 19) | **4.9** | 1.55 | 0.93→0.70 | 0.21→0.41 | ✅ kunci 4.9 terpasang |
| s03 | 5.20–7.07 | `tepi: 2.2` (baris 19) | 3.7 | **2.2** | 0.70→0.70 | 0.41→0.14 | ✅ tepi 2.2 terpasang |
| s04 | 7.07–9.82 | — | 3.7 | 1.55 | 0.70→0.95 | 0.14→0.13 | — |
| s05 | 9.82–15.02 | `tepi: 2.0` (baris 19) | 3.7 | **2.0** | 0.95→0.99 | 0.13→0.13 | ✅ tepi 2.0 terpasang |
| s06 | 15.02–18.94 | `kunci: { kuat: 4.9 }, tepi: 1.9` (baris 19) | **4.9** | **1.9** | 0.99→1.00 | 0.13→0.12 | ✅ kunci 4.9 + tepi 1.9 terpasang |
| s07 | 18.94–21.52 | — | 3.7 | 1.55 | 1.00→1.00 | 0.12→0.12 | — |
| s08 | 21.52–26.40 | — | 3.7 | 1.55 | 1.00→0.98 | 0.12→0.11 | — |
| s09 | 26.40–30.40 | — | 3.7 | 1.55 | 0.98→0.97 | 0.11→0.10 | — |
| s10 | 30.40–34.29 | — | 3.7 | 1.55 | 0.97→0.96 | 0.10→0.09 | — |
| s11 | 34.29–38.75 | — | 3.7 | 1.55 | 0.96→0.96 | 0.09→0.09 | — |
| s12 | 38.75–43.33 | — | 3.7 | 1.55 | 0.96→0.95 | 0.09→0.44 | — |
| s13 | 43.33–46.54 | — | 3.7 | 1.55 | 0.95→0.85 (turun ke 0.70 di tengah) | 0.44→0.00 (puncak 0.75) | — |
| s14 | 46.54–50.94 | — | 3.7 | 1.55 | 0.85→0.90 | 0.00 | — |
| s15 | 50.94–54.06 | — | 3.7 | 1.55 | 0.90→0.90 | 0.00 | — |
| s16 | 54.06–58.14 | — | 3.7 | 1.55 | 0.90→0.82 | 0.00 | — |
| s17 | 58.14–61.97 | — | 3.7 | 1.55 | 0.82→0.78 | 0.00 | — |
| s18 | 61.97–66.60 | — | 3.7 | 1.55 | 0.78→0.20 | 0.00 | — |
| s19 | 66.60–68.98 | — | 3.7 | 1.55 | 0.20→0.18 | 0.00 | — |

## Yang belum terpasang

- **Resep embun: tidak ada yang belum terpasang** pada snapshot ini. Keempat shot resep (s02, s03, s05, s06) sudah memuat kelima nilai persis seperti resep, di baris 19 masing-masing file, dengan bentuk sintaks yang benar untuk mesin. (Sebelum 00:05:46 WIB kelimanya belum ada sama sekali — terpasang oleh pekerja paralel di tengah audit ini.)
- Di luar resep, tidak ada override cahaya per-shot lain di s01–s19: 15 shot sisanya kamera-saja dan memakai cahaya dasar dunia.js apa adanya (kunci 3.7, tepi 1.55). Tidak ada penyesuaian kubah, exposure/warna, atau lampu praktis per shot.
- Catatan samping (bukan resep, tidak diubah): nyala lampu kereta sudah naik di akhir s12 (0.09→0.44) karena jadwal menginterpolasi menuju puncak s13, dan embun s13 turun ke 0.70 di tengah shot — keduanya perilaku jadwal adegan saat ini, bukan override shot.
