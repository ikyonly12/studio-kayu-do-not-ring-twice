"""--muka (JSON dari stdin: [[berkas, x, y, tinggi], ...]): [{terang, pisah}] tiap muka; pisah = beda warna dan terang antara muka dan latar di sekelilingnya (0 sama persis).
Terang, ragam, dan perubahan antar-gambar. --pasang a b c d: beda tiap pasang sesudah dikaburkan. --titik f x y tinggi: terang rata-rata di sekitar muka."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
baca = lambda f: np.asarray(Image.open(f).convert('L'), float) / 255
def lab(a):
    a = np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92); m = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]]); q = a @ m.T / np.array([0.9505, 1.0, 1.089]); f = np.where(q > 0.008856, np.cbrt(q), 7.787 * q + 16 / 116); return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def muka(f, x, y, t):
    a = baca(f); h, w = a.shape; r = max(3, int(t * h * 0.28)); cx, cy = int(x * w), int(y * h); p = a[max(0, cy - r):cy + r, max(0, cx - r):cx + r]
    b = lab(np.asarray(Image.open(f).convert('RGB'), float) / 255); Y, X = np.mgrid[0:h, 0:w]; ry = t * h / 2; rx = ry * 0.78; d = np.hypot((X - x * w) / rx, (Y - y * h) / ry); dalam = (d > 0.72) & (d < 0.95); beda = []
    # Tepi muka dibandingkan dengan latar tepat di luarnya, per arah; rambut dan leher membuat atas dan bawah tidak dipakai
    for sisi in (-1, 1):
        s = np.sign(X - x * w) == sisi; z = np.abs(Y - y * h) < ry * 0.6; m, l = dalam & s & z, (d > 1.3) & (d < 1.75) & s & z
        if m.sum() > 8 and l.sum() > 8: beda.append(float(np.linalg.norm(np.median(b[m], 0) - np.median(b[l], 0))))
    return {'terang': float(np.percentile(p, 65)) if p.size else 1.0, 'pisah': max(beda) if beda else 99.0}
if sys.argv[1] == '--muka': print(json.dumps([muka(*q) for q in json.load(sys.stdin)]))
elif sys.argv[1] == '--pasang':
    kecil = lambda f: np.asarray(Image.open(f).convert('RGB').resize((18, 32), Image.BOX), float) / 255; F = sys.argv[2:]; print(json.dumps([float(np.abs(kecil(a) - kecil(b)).mean()) for a, b in zip(F[::2], F[1::2])]))
else:
    o, lama, sb = {}, None, None
    for f in sys.argv[1:]:
        n = Path(f).stem; a = baca(f); k = n.rsplit('-', 1)[0]; o[n] = {'terang': float(np.percentile(a, 75)), 'ragam': float(a.std()), 'rata': float(a.mean()), 'gelap': float((a < 0.1).mean()), 'kontras': float(np.percentile(a, 90) - np.percentile(a, 10))}
        if k == sb: o[n]['beda'] = float(np.abs(a - lama).mean())
        else: o[n]['beda'] = 0.0
        lama, sb = a, k
    print(json.dumps(o))
