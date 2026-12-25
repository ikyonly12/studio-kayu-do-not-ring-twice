"""python alat/lembar.py keluar.png kolom a.png b.png ... ; teks di bawah gambar dari a.txt bila ada"""
import sys, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
def buat(keluar, kolom, F, lebar=240):
    G = []
    for f in F:
        a = Image.open(f).convert('RGB'); a = a.resize((lebar, round(a.height * lebar / a.width))); t = Path(f).with_suffix('.txt'); G.append((a, t.read_text('utf8') if t.exists() else Path(f).stem))
    font = ImageFont.load_default(12); tt = max(1 + len(textwrap.wrap(t, 38)) for _, t in G) * 15 + 4; h = max(a.height for a, _ in G) + tt; n = -(-len(G) // kolom); L = Image.new('RGB', (kolom * (lebar + 6), n * (h + 6)), '#1b1b1d'); d = ImageDraw.Draw(L)
    for i, (a, t) in enumerate(G): x, y = (i % kolom) * (lebar + 6) + 3, (i // kolom) * (h + 6) + 3; L.paste(a, (x, y)); d.multiline_text((x + 2, y + a.height + 2), '\n'.join(textwrap.wrap(t, 38)), font=font, fill='#e8e6e0')
    Path(keluar).parent.mkdir(parents=True, exist_ok=True); L.save(keluar)
if __name__ == '__main__': buat(sys.argv[1], int(sys.argv[2]), sys.argv[3:])
