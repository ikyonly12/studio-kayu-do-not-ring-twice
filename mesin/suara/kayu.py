"""Bunyi kayu dari gerak tubuh. Setiap bunyi dirakit dari benihnya sendiri; daftar kejadiannya dari mesin/suara/kejadian.mjs."""
import json, subprocess, sys, zlib
import numpy as np
from .perkakas import SR, waktu, pita, rendah, tinggi, desis, pukul, tepi, taruh, rata
LANTAI = {'kayu', 'batu', 'tembok', 'kaca', 'logam', 'kain', 'tanah', 'terbuka'}
KERAS = {'langkah': -21, 'duduk': -20, 'sentuh': -25, 'sendi': -30, 'derit': -31, 'benturan': -11} # puncak dalam dB; ucapan rata-rata -20 dengan puncak sekitar -5
def derit(r, n, kuat, besar=1):
    """Kayu yang saling menggesek: lengket lalu lepas berulang, makin cepat di tengah."""
    t = waktu(n); u = t / t[-1]; f = (55 + 95 * np.sin(np.pi * u) ** 1.5 * (0.7 + 0.5 * kuat)) / besar; p = np.cumsum(f * (1 + 0.12 * np.interp(t, np.linspace(0, t[-1], 24), r.standard_normal(24)))) / SR; y = np.zeros(n); i = np.flatnonzero(np.diff(np.floor(p)) > 0); y[i] = 0.5 + r.random(len(i)); a = [(430, 60, 1), (1050, 110, 0.7), (2300, 260, 0.35)]
    return sum(k * pita(y, (c - b) / besar, (c + b) / besar, 1) for c, b, k in a) * np.sin(np.pi * u) ** 0.8 + 0.004 * pita(desis(r, n), 600, 3000) * np.sin(np.pi * u)
def langkah(r, k, lantai):
    n = int(0.34 * SR); b = k['besar']; y = np.zeros(n); jeda = np.clip(0.085 / max(0.6, k.get('cepat', 1.2)), 0.035, 0.12)
    def tok(f, g): m = int(0.2 * SR); return pukul(r, m, [(150 / b, 0.9 * g, 0.035), (f / b, 1, 0.02), (f * 2.35 / b, 0.55, 0.011), (f * 4.9 / b, 0.25, 0.006)]) + 0.35 * tinggi(desis(r, m), 1800) * np.exp(-waktu(m) * 520)
    taruh(y, tok(390, 1), 0, 1); taruh(y, tok(560, 0.5), jeda, 0.45)
    if lantai in ('kayu', 'terbuka'): y += 0.5 * pukul(r, n, [(92, 1, 0.055), (171, 0.5, 0.04)])
    elif lantai in ('batu', 'tembok', 'kaca'): y = tinggi(y, 220) + 0.2 * pukul(r, n, [(3100, 0.6, 0.008), (1750, 1, 0.012)])
    elif lantai == 'logam': y += 0.35 * pukul(r, n, [(610, 1, 0.09), (1430, 0.7, 0.07), (2710, 0.4, 0.05)])
    elif lantai == 'kain': y = rendah(y, 700)
    elif lantai == 'tanah': y = rendah(y, 900) + 0.5 * pita(desis(r, n), 500, 3800) * np.exp(-waktu(n) * 38) * (0.5 + 0.5 * r.random(n))
    return y
def bunyi(k, lantai, r):
    j, b = k['jenis'], k['besar']
    if j == 'langkah': y = langkah(r, k, lantai)
    elif j == 'derit': y = derit(r, int(k.get('lama', 0.25) * SR), k['kuat'], b)
    elif j == 'sendi': n = int(0.13 * SR); y = pukul(r, n, [(720 / b, 1, 0.012), (1540 / b, 0.6, 0.009), (3200 / b, 0.25, 0.005)]); taruh(y, 0.5 * pukul(r, int(0.06 * SR), [(910 / b, 1, 0.01), (2100 / b, 0.5, 0.006)]), 0.028 + 0.02 * r.random()); y += 0.06 * pita(desis(r, n), 900, 4000) * np.exp(-((waktu(n) - 0.03) / 0.025) ** 2)
    elif j == 'sentuh': n = int(0.16 * SR); y = pukul(r, n, [(260 / b, 0.6, 0.022), (640 / b, 1, 0.014), (1480 / b, 0.45, 0.009)]) + 0.12 * pita(desis(r, n), 700, 5000) * np.exp(-waktu(n) * 90)
    elif j == 'duduk': n = int(0.5 * SR); y = pukul(r, n, [(84 / b, 1, 0.07), (163 / b, 0.8, 0.045), (410 / b, 0.7, 0.02), (980 / b, 0.3, 0.01)]); taruh(y, rata(derit(r, int(0.2 * SR), 0.4, b)), 0.09, 0.12)
    elif j == 'benturan': # gedebuk badan, retak kayu, lalu serpihan yang berjatuhan
        g = k['kuat']; n = int((0.55 + 0.35 * g) * SR); y = pukul(r, n, [(62 / b, 1.1, 0.09), (118 / b, 1, 0.06), (263 / b, 0.8, 0.035), (590 / b, 0.55, 0.018), (1420 / b, 0.3, 0.01)]); m = int(0.06 * SR); taruh(y, tinggi(desis(r, m), 900) * np.exp(-waktu(m) * 85), 0, 0.35 + 0.2 * g)
        for _ in range(int(3 + 7 * g)): m = int(0.05 * SR); f = 900 + 2600 * r.random(); taruh(y, pukul(r, m, [(f, 1, 0.006), (f * 2.3, 0.5, 0.004)]), 0.12 + 0.6 * r.random() ** 1.4 * (n / SR - 0.2), 0.05 + 0.09 * r.random())
        if k.get('bahan') == 'kain': y = rendah(y, 420)
        elif k.get('bahan') == 'logam': y += 0.4 * pukul(r, n, [(540, 1, 0.16), (1270, 0.8, 0.12), (2890, 0.5, 0.08)])
    else: raise SystemExit(f'kejadian gerak "{j}" tidak dikenal')
    return rata(tepi(y, 0.0008, 0.02), 1.0)
def daftar(cerita, jadwal):
    """Kejadian dari Node. Kegagalan tidak menggagalkan film; bunyi gerak saja yang tidak ada."""
    try: q = subprocess.run(['node', 'mesin/suara/kejadian.mjs', cerita, str(jadwal)], capture_output=True, text=True, encoding='utf8', errors='replace', timeout=240)
    except (OSError, subprocess.TimeoutExpired) as e: print(f'PERHATIAN bunyi gerak dilewati: {e}', file=sys.stderr); return []
    if q.returncode: print('PERHATIAN bunyi gerak dilewati: ' + q.stderr.strip()[-300:], file=sys.stderr); return []
    H = json.loads(q.stdout[q.stdout.index('{"kejadian"'):])
    for c in H['catatan']: print('PERHATIAN bunyi gerak dilewati di ' + c, file=sys.stderr)
    return H['kejadian']
def susun(K, C, J, taruh_ke):
    """taruh_ke(gelombang mono, detik film, penguat, pan, id shot). Bunyi yang ditulis cerita tetap utama: bunyi gerak di dekatnya mengalah."""
    G = C.get('bunyiGerak', True)
    if G is False: return 0
    G = G if isinstance(G, dict) else {}; tanpa = set(G.get('tanpa', [])); jadwal = {s['id']: s for s in J['shot']}; S = {s['id']: {'tempat': jadwal.get(s['id'], {}).get('tempat'), **s} for s in C['shot']}; T = {t['id']: t for t in C['tempat']}; m = 0
    for i, k in enumerate(K):
        s = S.get(k['shot'], {}); g = s.get('bunyiGerak', True)
        if g is False or k['siapa'] in tanpa or k['jenis'] in tanpa: continue
        g = g if isinstance(g, dict) else {}
        if k['siapa'] in g.get('tanpa', []) or k['jenis'] in g.get('tanpa', []): continue
        R = T.get(s.get('tempat'), {}).get('ruang') or {}; b = R.get('bahan', 'kayu'); lantai = R.get('lantai') or (b.get('lantai', 'kayu') if isinstance(b, dict) else b)
        if lantai not in LANTAI: raise SystemExit(f'lantai "{lantai}" tidak ada. Yang ada: {", ".join(sorted(LANTAI))}')
        d = KERAS[k['jenis']] + float(G.get('db', 0)) + float(g.get('db', 0)) + 12 * np.log10(max(0.1, k['kuat'])) + np.clip(-20 * np.log10(max(0.3, k['jauh']) / 2.5), -10, 4) - (4 if k['luar'] else 0)
        if any(-0.15 < k['di'] - b.get('di', 0) < 0.25 for b in jadwal[k['shot']]['bunyi']): d -= 9
        x = bunyi(k, lantai, np.random.default_rng(zlib.crc32(f"{k['shot']}{k['siapa']}{k['jenis']}{i}".encode()))); taruh_ke(x, k['t'], 10 ** (d / 20), k['pan'], k['shot']); m += 1
    return m
