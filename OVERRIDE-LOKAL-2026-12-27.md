# Override Lokal Studio Kayu — catatan gabungan 2026-12-27

Status: dokumentasi saja, tidak mengubah engine. Berlaku di atas ZIP 6.2.0 dan di atas
prompt eksternal `PROMPT-MUSE.md` / `PROMPT-MANEKIN.md` yang diunggah ulang 2026-12-27
(keduanya byte-identik dengan `PROMPT-MUSE_4.md` / `PROMPT-MANEKIN_3.md`; ZIP juga
byte-identik dengan 6.2.0 sebelumnya, SHA256
`7e21dfe2e5f70803ffa701ffdb7bd2ba9e267f5d59ee38d9058a6b150b5d0fb1`).

## Jangan timpa folder ini dengan ZIP

Folder ini memuat perbaikan lokal yang tidak ada di ZIP (lihat
`~/workspace/your_files/perbaikan-mesin-studio-kayu-6.2.0-lokal.md`):
pracek denah/blocking, cache checker dependency per shot, lock/coalescing/telemetri,
unduhan GitHub retry paralel, matriks per baris, still P0, bypass `--shot`/`--cicil`
ditutup, penilai "pembuat sendiri" ditolak, directing override.
Mengekstrak ZIP di atas folder ini menghapus semua itu. ZIP baru selalu diekstrak ke
folder terpisah lalu di-diff dulu.

## Konflik prompt eksternal vs aturan pengguna (yang menang: aturan pengguna)

1. Suara: prompt menawarkan `mesin.suara.phonon` — **ditolak**. Hanya TTS bawaan Muse;
   Phonon dan ElevenLabs dilarang. Satu suara per tokoh, cocok gender/umur/watak.
2. Gerbang STOP still sheet dan animatic (Prompt 3/4/3 Cepat) — **dihapus sesudah
   cerita/naskah disetujui**: swarm jalan terus sampai video jadi, still/animatic tetap
   dibuat dan dinilai internal. Persetujuan cerita di awal dan perintah upload terpisah
   tetap wajib.
3. `--cicil` final selagi menunggu persetujuan (Prompt 4/3 Cepat) — **dikunci**:
   frame final tidak dibuat sebelum matriks + penilai + gerbang internal lulus untuk
   versi gambar yang sama.
4. Penilai "pembuat sendiri" bila sesi terpisah tidak bisa (Prompt 4) — **ditolak**
   oleh `alat/_bukti.mjs`; penilai harus orang lain / sesi terpisah.
5. Render final lokal `film.mjs --menit 4` berulang (Prompt 5) — diganti GitHub
   Actions 40 shard, antre lintas-produksi, worker lain tidak idle.
6. Target 40–60 menit Prompt 3 Cepat dipertahankan sebagai sasaran, dengan stop-90
   memotong non-P0; bukan janji.

## Yang diambil dari prompt (sudah sejalan, dipertahankan)

- ZIP = panduan/mesin/referensi, bukan template scene; semua dibangun baru dari
  pembedahan naskah; kemampuan mesin yang kurang dibangun, bukan cerita dipaksa.
- Directing 12 aspek per genre; genre prinsip, bukan preset. ZIP lantai minimum,
  loop sutradara aktif di atasnya (rasa genre, hook, orientasi ruang, ritme, payoff).
- Matriks bukti per baris narasi/dialog; PERHATIAN dijawab dengan alasan dari gambar,
  bukan alasan lolos; pemeriksa tidak dilemahkan.
- Tabel "Kalau hasilnya kurang" dipakai sebagai checklist kritik sutradara internal.
- Tidak mengaku melihat/mendengar/merender yang tidak dijalankan; upload hanya atas
  perintah eksplisit; bahasa chat Indonesia santai, isi video native English.

## Kandidat episode uji: The Fifth Mannequin (belum disetujui produksi)

Dari `PROMPT-MANEKIN.md`: naskah horor terkunci 65 detik (60–70), id `manekin`.
Beat terkunci: lonceng 0, bel sepeda 17, lampu mati 45, tangis bayi 59.
Rahasia tidak boleh bocor sebelum detik 41; petunjuk tonton-ulang tidak disorot kamera
(tidak berkedip/bernapas vs berkedip, label harga, tulisan alas tertutup sepatu).
Suara yang dibutuhkan (TTS bawaan saja): GUARD laki-laki ~50 datar ramah,
RADIO perempuan ~40 santai lewat saringan radio, NARRATOR tenang dekat sedikit geli,
terpotong tepat saat lampu mati; WALTER tidak bicara, akting mata saja.
Catatan alat di prompt (`nyawa: 0`, senter `sorot` berbayangan, `cahaya.padam`,
`putus`, `hening`, matikan bunyi sendi) adalah arahan episode, bukan perubahan engine;
verifikasi keberadaan tiap kemampuan saat produksi, bangun yang belum ada.
Episode ini cocok jadi uji pertama perbaikan lokal karena satu ruang, hitungan sosok
harus nyambung antar potongan (menguji pracek denah + sambungan), gelap sesudah
detik 45 menguji keterbacaan P0, dan rahasia visual menguji loop sutradara.
Produksi hanya sesudah pengguna menyetujui cerita ini secara eksplisit.
