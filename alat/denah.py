"""Gambar denah dari atas. python alat/denah.py isi.json keluar.png"""
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
o = json.load(open(sys.argv[1], encoding='utf8')); W, B = 1100, 90; WARNA = ['#ffb454', '#6fc3ff', '#9be17a', '#ff8fa3', '#cfa6ff', '#f2e07b']
T = [p for L in o['orang'].values() for p in L] + [(k['pos'][0], k['pos'][2]) for s in o['shot'] for k in s['kamera']] + [b['pada'] for b in o['benturan']]
x0, x1, z0, z1 = min(p[0] for p in T) - 0.5, max(p[0] for p in T) + 0.5, min(p[1] for p in T) - 0.5, max(p[1] for p in T) + 0.5
sk = min((W - 2 * B) / (x1 - x0), (W - 2 * B) / (z1 - z0)); H = int((z1 - z0) * sk) + 2 * B + 26 * len(o['shot']) + 20; P = lambda x, z: (B + (x - x0) * sk, B + (z - z0) * sk)
g = Image.new('RGB', (W, H), '#17181b'); d = ImageDraw.Draw(g, 'RGBA'); f, fb = ImageFont.load_default(18), ImageFont.load_default(24)
for i in range(math.ceil(x0), math.floor(x1) + 1): d.line([P(i, z0), P(i, z1)], fill='#2a2c31'); d.text(P(i, z0), str(i), font=f, fill='#666a72')
for i in range(math.ceil(z0), math.floor(z1) + 1): d.line([P(x0, i), P(x1, i)], fill='#2a2c31'); d.text(P(x0, i), str(i), font=f, fill='#666a72')
for b in o.get('benda', []):
    q = [min(max(v, lo), hi) for v, lo, hi in ((b['x'][0], x0, x1), (b['z'][0], z0, z1), (b['x'][1], x0, x1), (b['z'][1], z0, z1))]
    if q[2] > q[0] and q[3] > q[1]: d.rectangle([P(q[0], q[1]), P(q[2], q[3])], fill=(150, 130, 100, 46), outline=(170, 150, 120, 150))
nama = {}
for n, s in enumerate(o['shot']):
    w = ['#ffffff', '#ff7a59', '#4fd1c5', '#f6ad55', '#90cdf4', '#fbb6ce', '#c6f6d5', '#e9d8fd'][n % 8]
    for j, k in enumerate(s['kamera']):
        a = math.atan2(k['lihat'][0] - k['pos'][0], k['lihat'][2] - k['pos'][2]); h = math.atan(math.tan(math.radians(k['lensa'] / 2)) * 9 / 16); r = min(1.6, 0.9 * math.hypot(k['lihat'][0] - k['pos'][0], k['lihat'][2] - k['pos'][2])); c = (k['pos'][0], k['pos'][2]); T3 = [P(*c)] + [P(c[0] + r * math.sin(a + e), c[1] + r * math.cos(a + e)) for e in (-h, h)]
        rgb = tuple(int(w[i:i + 2], 16) for i in (1, 3, 5)); d.polygon(T3, fill=rgb + (26 if j else 48,), outline=rgb + (90 if j else 220,))
        if not j: d.text((T3[0][0] + 6, T3[0][1] - 10), s['id'], font=f, fill=w)
    d.line([P(s['kamera'][0]['pos'][0], s['kamera'][0]['pos'][2]), P(s['kamera'][1]['pos'][0], s['kamera'][1]['pos'][2])], fill=w, width=3)
for n, (id, L) in enumerate(o['orang'].items()):
    nama[id] = WARNA[n % 6]; d.line([P(*p) for p in L], fill=nama[id], width=4)
for s in o['shot']:
    for id, (x, z, y) in s['orang'].items(): a, b = P(x, z); r = 0.28 * sk; d.ellipse([a - r, b - r, a + r, b + r], outline=nama[id]); d.ellipse([a - 9, b - 9, a + 9, b + 9], fill=nama[id]); d.line([(a, b), (a + 24 * math.sin(y), b + 24 * math.cos(y))], fill=nama[id], width=4)
for b in o['benturan']: x, y = P(*b['pada']); d.line([(x - 10, y - 10), (x + 10, y + 10)], fill='#ff4040', width=4); d.line([(x - 10, y + 10), (x + 10, y - 10)], fill='#ff4040', width=4)
d.text((B, 18), o['judul'] + '   ' + '   '.join(nama), font=fb, fill='#ffffff'); y = H - 26 * len(o['shot']) - 10
for s in o['shot']: d.text((B, y), f"{s['id']}  mulai {s['dari']:.2f}, {s['lama']:.2f} dtk", font=f, fill='#d8d6d0'); y += 26
g.save(sys.argv[2])
