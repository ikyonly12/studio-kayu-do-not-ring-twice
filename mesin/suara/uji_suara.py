"""Ujian singkat suasana suara, dipanggil alat/uji.mjs. python -m mesin.suara.uji_suara"""
import numpy as np
from . import campur, kayu, ruang
SR = 48000; r = lambda: np.random.default_rng(3); pita = lambda x, a, b: (lambda m, f: m[(f >= a) & (f < b)].sum() / m.sum())(np.abs(np.fft.rfft(x)) ** 2, np.fft.rfftfreq(len(x), 1 / SR))
kecil, besar = {'ukuran': [4, 3, 2.6], 'bahan': 'kayu'}, {'ukuran': [30, 18, 12], 'bahan': 'batu'}
assert ruang.dengung(besar)[0][1] > 3 * ruang.dengung(kecil)[0][1], 'aula batu harus lebih lama bergema'
assert np.array_equal(ruang.tanggapan(kecil, r()), ruang.tanggapan(kecil, r())), 'gema harus selalu sama'
x = r().standard_normal(SR); y = ruang.saring(x, 'telepon', r()); assert pita(y, 0, 250) < 0.01 and pita(y, 5000, 24000) < 0.01, 'saringan telepon bocor'
e = ruang.selubung(3 * SR, [(1, 2, 0, 0.5, -60)]); assert e[SR - 1] == 1 and e[int(1.006 * SR)] < 0.002 and e[-1] == 1 and np.abs(np.diff(e)).max() < 0.01, 'hening harus tepat waktu dan tanpa klik'
z = campur.putus(np.ones(SR), 5000); assert len(z) == 5000 and z[-1] == 0 and np.abs(np.diff(z)).max() < 0.01, 'putus harus berhenti tepat tanpa klik'
for j in kayu.KERAS:
    for l in ('kayu', 'batu', 'tanah'): q = kayu.bunyi({'jenis': j, 'besar': 1, 'kuat': 0.6}, l, r()); assert np.isfinite(q).all() and abs(np.abs(q).max() - 1) < 1e-3 and q[0] == 0 and q[-1] == 0
