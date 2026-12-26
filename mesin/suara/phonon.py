"""Suara Inggris gratis yang jalan di CPU, lewat paket ptts (model Phonon 31M Inggris, Apache 2.0). Tidak bisa bahasa Indonesia.
pip install ptts
python -m mesin.suara.phonon --daftar                                             nama suara dan gambarannya
python -m mesin.suara.phonon --cerita x --suara "narator=NamaA,ana=NamaB@8"       satu WAV per ucapan, langsung dipasang ke mulut. Angka setelah @ = seed
python -m mesin.suara.phonon --cerita x --suara "l03=NamaB@12" --hanya l03        ulangi satu ucapan
Model (sekitar 65 MB) diunduh dari huggingface.co saat pertama dipakai."""
import argparse, json, re, subprocess, sys, urllib.error, urllib.request
from pathlib import Path
import numpy as np, soundfile as sf
def terbuka(h):
    try: urllib.request.urlopen(f'https://{h}/', timeout=15).close()
    except urllib.error.HTTPError: pass
    except Exception: return False
    return True
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('--cerita'); p.add_argument('--suara', default=''); p.add_argument('--hanya', default=''); p.add_argument('--daftar', action='store_true'); p.add_argument('--model'); p.add_argument('--katalog'); a = p.parse_args()
    try: import ptts
    except ImportError: sys.exit('Paket ptts belum ada. Jalankan: pip install ptts')
    if a.daftar:
        r = subprocess.run([sys.executable, '-m', 'ptts', '--lang', 'en', '--list-voices'], capture_output=True, text=True); print('\n'.join(f'{q[0]:14} {q[3]}' for q in (k.split('\t') for k in r.stdout.splitlines()) if len(q) > 3 and q[1] == 'en') or r.stderr[-500:]); sys.exit(r.returncode)
    if not a.cerita: sys.exit('Isi --cerita dan --suara, atau --daftar')
    C = json.loads((Path('cerita') / a.cerita / 'cerita.json').read_text('utf8'))
    if C['bahasa'] != 'en': sys.exit(f'Suara ini hanya untuk bahasa Inggris; cerita ini berbahasa "{C["bahasa"]}". Pakai rekaman pengguna atau layanan suara yang ia setujui.')
    peta = dict(q.strip().split('=', 1) for q in a.suara.split(',') if '=' in q); U = [u for u in C['ucapan'] if not a.hanya or u['id'] in a.hanya.split(',')]; kurang = sorted({u['siapa'] for u in U if u['id'] not in peta} - set(peta))
    if kurang or not U: sys.exit(f'Belum ada suara untuk: {", ".join(kurang) or "ucapan itu"}')
    if not a.model:
        tutup = [h for h in ('huggingface.co', 'cas-server.xethub.hf.co', 'us.aws.cdn.hf.co') if not terbuka(h)]
        if tutup: sys.exit(f'Situs ini tidak terbuka dari sini: {", ".join(tutup)}. Minta pengguna mengizinkannya, atau pakai rekaman.')
    tts = ptts.TTS(a.model or 'hf://gradium/phonon-31m-en', lang='en', quant='q8', **({'voice_catalog': a.katalog} if a.katalog else {})); k = Path('cache/suara') / a.cerita; k.mkdir(parents=True, exist_ok=True)
    for u in U:
        nama, _, seed = (peta.get(u['id']) or peta[u['siapa']]).partition('@'); x = np.asarray(tts.synth(re.sub(r'\s+', ' ', u['teks']), voice=nama, seed=int(seed or 7)), np.float32)
        if len(x) < tts.sample_rate * 0.15 or np.abs(x).max() < 0.01: sys.exit(f'Hasil {u["id"]} kosong. Ganti angka setelah @.')
        f = k / f'{u["id"]}.wav'; sf.write(f, x, tts.sample_rate); subprocess.run([sys.executable, '-m', 'mesin.suara.pasang', '--cerita', a.cerita, '--ucapan', u['id'], '--berkas', str(f), '--asal', f'phonon-31m/{nama}/seed {int(seed or 7)}'], check=True)
    print('Dengarkan semuanya: nama asing dan emosi sering perlu seed lain.')
if __name__ == '__main__': main()
