"""python3 tools/sheet.py out.png cols a.png b.png ...   Puts pictures side by side for review."""
import sys; from PIL import Image
o, c, f = sys.argv[1], int(sys.argv[2]), [Image.open(x).convert('RGB') for x in sys.argv[3:]]; w, h = f[0].size; r = -(-len(f) // c); s = Image.new('RGB', (w * c, h * r))
for i, x in enumerate(f): s.paste(x.resize((w, h)), (w * (i % c), h * (i // c)))
k = min(1, 1900 / s.width); s.resize((int(s.width * k), int(s.height * k)), Image.LANCZOS).save(o)
