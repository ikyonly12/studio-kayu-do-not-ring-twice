"""Angka bukti di gambar. python alat/kode.py cap a.png (angka dari stdin) ; python alat/kode.py lembar keluar.png kolom (isi JSON dari stdin: [{png, kode, teks}])"""
import json, sys, textwrap
from PIL import Image, ImageDraw, ImageFont
def cap(a, k):
    d = ImageDraw.Draw(a); s = max(14, a.width // 11); f = ImageFont.load_default(s); b = d.textbbox((0, 0), k, font=f); w, h = b[2] - b[0] + s // 2, b[3] - b[1] + s // 2
    d.rectangle([4, 4, 4 + w, 4 + h], fill='#111111'); d.text((4 + s // 4 - b[0], 4 + s // 4 - b[1]), k, font=f, fill='#ffd83d'); return a
if sys.argv[1] == 'cap': cap(Image.open(sys.argv[2]).convert('RGB'), sys.stdin.read().strip()).save(sys.argv[2])
else:
    G = json.load(sys.stdin); kol = int(sys.argv[3]); L = 260; f = ImageFont.load_default(13); G = [(cap((lambda a: a.resize((L, round(a.height * L / a.width))))(Image.open(g['png']).convert('RGB')), g['kode']), [b for p in g['teks'] for b in (textwrap.wrap(p, 36) or [''])]) for g in G]
    t = max(len(x) for _, x in G) * 17 + 8; h = max(a.height for a, _ in G) + t; n = -(-len(G) // kol); K = Image.new('RGB', (kol * (L + 8), n * (h + 8)), '#1b1b1d'); d = ImageDraw.Draw(K)
    for i, (a, x) in enumerate(G): p, q = (i % kol) * (L + 8) + 4, (i // kol) * (h + 8) + 4; K.paste(a, (p, q)); d.multiline_text((p + 2, q + a.height + 4), '\n'.join(x), font=f, fill='#e8e6e0')
    K.save(sys.argv[2])
