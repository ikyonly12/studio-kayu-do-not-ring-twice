"""Terang, ragam, dan perubahan antar-gambar. --pasang a b c d: beda tiap pasang sesudah dikaburkan. --titik f x y tinggi: terang rata-rata di sekitar muka."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
baca = lambda f: np.asarray(Image.open(f).convert('L'), float) / 255
if sys.argv[1] == '--titik':
    a = baca(sys.argv[2]); x, y, t = map(float, sys.argv[3:6]); h, w = a.shape; r = max(3, int(t * h * 0.28)); cx, cy = int(x * w), int(y * h); p = a[max(0, cy - r):cy + r, max(0, cx - r):cx + r]; print(json.dumps(float(np.percentile(p, 65)) if p.size else 1.0))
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
