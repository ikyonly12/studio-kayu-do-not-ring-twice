"""Mencoba semua bunyi satu cerita tanpa merakit apa pun, supaya nama yang belum ada dan bunyi yang rusak ketahuan sejak awal. python -m mesin.suara.cek <cerita>  (daftar [nama, detik] lewat stdin)"""
import importlib.util, json, sys, traceback, zlib
from pathlib import Path
import numpy as np
SR = 48000
def cek(cerita, daftar):
    f = Path('cerita') / cerita / 'bunyi.py'; mod = None; salah = []; belum = []
    if f.exists():
        try: sp = importlib.util.spec_from_file_location('bunyi_cerita', f); mod = importlib.util.module_from_spec(sp); sp.loader.exec_module(mod)
        except Exception as e: b = e.lineno if isinstance(e, SyntaxError) else traceback.extract_tb(e.__traceback__)[-1].lineno; return {'belum': [], 'salah': [f'bunyi.py baris {b}: {type(e).__name__}: {e}']}
    for nama, detik in daftar:
        g = getattr(mod, nama, None) if mod else None
        if not callable(g): belum.append(nama); continue
        try:
            x = np.asarray(g(np.random.default_rng(zlib.crc32(nama.encode())), max(480, int(detik * SR))), float)
            if x.ndim not in (1, 2) or not len(x): salah.append(f'bunyi.py {nama}: harus mengembalikan deret angka')
            elif not np.isfinite(x).all(): salah.append(f'bunyi.py {nama}: menghasilkan angka tak hingga')
            elif np.abs(x).max() < 1e-6: salah.append(f'bunyi.py {nama}: hasilnya sunyi')
        except Exception as e:
            L = [q.lineno for q in traceback.extract_tb(e.__traceback__) if q.filename.endswith('bunyi.py')]; salah.append(f"bunyi.py {nama}{f' baris {L[-1]}' if L else ''}: {type(e).__name__}: {e}")
    return {'belum': belum, 'salah': salah}
if __name__ == '__main__': print(json.dumps(cek(sys.argv[1], json.load(sys.stdin)), ensure_ascii=False))
