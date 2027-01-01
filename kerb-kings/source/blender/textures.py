"""Surface textures. Scans come from Poly Haven (CC0), already in ../../../rampage; rock, grass and leaves are made here."""
import re, base64, io, numpy as np, math, os
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = '../assets/tex/'; S = 1024; rng = np.random.default_rng(5)
src = {}
for f in ('assets_tex.js', 'assets_hd.js'):
    for m in re.finditer(r'"([\w]+)"\s*:\s*"([A-Za-z0-9+/=]{2000,})"', open('../../../rampage/' + f).read()): src[m.group(1)] = m.group(2)
def scan(n): return Image.open(io.BytesIO(base64.b64decode(src[n]))).convert('RGB').resize((S, S), Image.LANCZOS)
def even(a, r=90, k=.75): # take out big light and dark patches so repeats don't show
    a = a.astype('f'); low = np.stack([gaussian_filter(a[..., i], r, mode='wrap') for i in range(3)], -1); return np.clip(a - (low - low.mean((0, 1))) * k, 0, 255)
def noise(cells, seed):
    r = np.random.default_rng(seed); g = r.random((cells, cells)); y, x = np.mgrid[0:S, 0:S] / S * cells; return map_coordinates(g, [y, x], order=3, mode='grid-wrap')
def fbm(c, n, seed, gain=.5): return sum(noise(c * 2 ** i, seed + i) * gain ** i for i in range(n)) / sum(gain ** i for i in range(n))
def normal(h, k): dx = np.roll(h, -1, 1) - np.roll(h, 1, 1); dy = np.roll(h, -1, 0) - np.roll(h, 1, 0); n = np.stack([-dx * k, dy * k, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return ((n * .5 + .5) * 255).astype('u1')
def save(n, col, nor): Image.fromarray(np.clip(col, 0, 255).astype('u1')).save(OUT + n + '_col.webp', quality=82, method=6); (nor if isinstance(nor, Image.Image) else Image.fromarray(nor)).save(OUT + n + '_nor.webp', quality=80, method=6); print(n, os.path.getsize(OUT + n + '_col.webp') // 1024, 'KB')
def rock():
    w1, w2 = fbm(4, 5, 1), fbm(4, 5, 30); y, x = np.mgrid[0:S, 0:S].astype('f'); h = np.zeros((S, S)); base = fbm(5, 7, 60, .55)
    for i, (c, a) in enumerate(((3, 1), (6, .55), (13, .3), (27, .16))): r = 1 - abs(noise(c, 80 + i) * 2 - 1); r = map_coordinates(r, [y + (w1 - .5) * 190, x + (w2 - .5) * 190], order=1, mode='grid-wrap'); h += a * np.clip(r, 0, 1) ** 2.2
    st = map_coordinates(fbm(16, 4, 9), [(y * 2.0 + (w1 - .5) * 260) % S, x * .22 % S], order=1, mode='grid-wrap'); h = h / 2 * .6 + st * .5 + base * .5; h = (h - h.min()) / np.ptp(h); cav = np.clip((h - gaussian_filter(h, 7, mode='wrap')) * 5 + .5, 0, 1); t = fbm(4, 4, 200)[..., None]
    c = (np.array([178, 160, 134]) * (1 - t) + np.array([138, 124, 110]) * t) * (.50 + .75 * cav[..., None]) * (.72 + .5 * h[..., None]); c += (rng.random((S, S, 1)) - .5) * 16; save('rock', even(c, 120, .6), normal(h, 30))
def grass():
    n = 2; im = Image.new('RGB', (S * n, S * n), (62, 74, 30)); d = ImageDraw.Draw(im); h = Image.new('L', im.size, 30); dh = ImageDraw.Draw(h); p = fbm(5, 4, 300)
    for i in range(95000):
        k = i / 95000; x, y = rng.random(2) * S * n; a = rng.normal(0, .9) - math.pi / 2; l = rng.uniform(16, 46); w = rng.integers(2, 5); g = p[int(y / n) % S, int(x / n) % S]; dry = rng.random() < .10 + .35 * max(0, g - .5); v = (.50 + .62 * k) * rng.uniform(.82, 1.2); c = np.array([176, 160, 84] if dry else [92 + 34 * rng.random(), 124 + 20 * rng.random(), 40 + 14 * rng.random()]) * v; c = tuple(int(min(255, q)) for q in c)
        for ox in (0, -S * n, S * n):
            for oy in (0, -S * n, S * n):
                if not (-60 < x + ox < S * n + 60 and -60 < y + oy < S * n + 60): continue
                q = (x + ox, y + oy, x + ox + math.cos(a) * l, y + oy + math.sin(a) * l); d.line(q, fill=c, width=int(w)); dh.line(q, fill=int(40 + 200 * k), width=int(w))
    c = np.array(im.resize((S, S), Image.LANCZOS)); hh = np.array(h.resize((S, S), Image.LANCZOS)) / 255.; save('grass', even(c, 60, .8), normal(gaussian_filter(hh, .8, mode='wrap'), 2.2))
def scans():
    for n, s, k in (('plaster', 'concrete_wall_008', .8), ('blocks', 'white_sandstone_blocks_02', .7), ('asphalt', 'asphalt_04', .9), ('pavers', 'square_concrete_pavers', .7), ('planks', 'weathered_planks', .5)): save(n, even(np.array(scan(s + '_diff')), 110, k), scan(s + '_nor_gl'))

# ---- leaves, on one 1536 x 1024 sheet: pine, cypress, broadleaf / blossom, palm, tall grass ----
C = 512; K = 3
def cell(draw, dark):
    im = Image.new('RGBA', (C * K, C * K), (*dark, 0)); draw(ImageDraw.Draw(im)); a = np.array(im.resize((C, C), Image.LANCZOS)).astype('f'); al = a[..., 3]; rgb = a[..., :3].copy(); m = al > 8; fill = np.stack([gaussian_filter(np.where(m, rgb[..., i], 0), 9) / np.maximum(gaussian_filter(m.astype('f'), 9), .002) for i in range(3)], -1); rgb[~m] = np.clip(fill[~m], 0, 255); rgb[gaussian_filter(m.astype('f'), 9) < .003] = dark; return np.concatenate([rgb, al[..., None]], -1)
def tone(c, v): return tuple(int(np.clip(q * v, 0, 255)) for q in c) + (255,)
def pine(d):
    R = C * K / 2
    for i in range(1500): k = i / 1500; a, r = rng.random() * 6.283, math.sqrt(rng.random()) * R * .62; x, y = R + math.cos(a) * r, R + math.sin(a) * r; b = a + rng.normal(0, .8); l = rng.uniform(.18, .36) * R; c = tone((88, 122, 52) if rng.random() > .12 else (128, 142, 64), (.45 + .75 * k) * rng.uniform(.85, 1.15)); [d.line((x, y, x + math.cos(b + e) * l, y + math.sin(b + e) * l), fill=c, width=5) for e in (-.16, -.05, .06, .17)]
def cypress(d):
    R = C * K / 2
    for i in range(1300): k = i / 1300; t = rng.random(); y = R * 1.9 * (1 - t) + R * .04; w = R * .62 * (1 - t ** 1.6) * (.4 + .6 * min(1, (1.02 - t) * 4) * min(1, t * 5 + .35)); x = R + rng.uniform(-1, 1) * w; s = (x - R) / R; l = rng.uniform(.10, .2) * R; c = tone((62, 92, 46), (.45 + .8 * k) * rng.uniform(.8, 1.2)); [d.line((x, y, x + math.sin(s * .9 + e) * l, y - math.cos(s * .9 + e) * l), fill=c, width=9) for e in (-.35, 0, .35)]
def leaves(col, n, big, alt=None):
    def f(d):
        R = C * K / 2
        for i in range(n):
            k = i / n; a, r = rng.random() * 6.283, math.sqrt(rng.random()) * R * .78; x, y = R + math.cos(a) * r, R + math.sin(a) * r; b = rng.random() * 6.283; l = rng.uniform(.10, .17) * R * big; w = l * .42; c0 = alt if alt and rng.random() < .25 else col; c = tone(c0, (.45 + .7 * k) * rng.uniform(.82, 1.18)); ux, uy = math.cos(b), math.sin(b); p = [(x + ux * l * t - uy * w * math.sin(math.pi * t ** .8) * s, y + uy * l * t + ux * w * math.sin(math.pi * t ** .8) * s) for s, ts in ((1, np.linspace(0, 1, 8)), (-1, np.linspace(1, 0, 8))) for t in ts]; d.polygon(p, fill=c); d.line((x, y, x + ux * l * .9, y + uy * l * .9), fill=tone(c0, (.62 + .75 * k)), width=3)
    return f
def palm(d):
    W = C * K; d.line((0, W / 2, W * .97, W / 2), fill=(150, 150, 80, 255), width=18)
    for i in range(52):
        for s in (-1, 1): t = i / 52; x = W * (.03 + .94 * t); l = W * .47 * math.sin(math.pi * min(1, t * .9 + .13)) ** .6 * rng.uniform(.9, 1.05); ex, ey = x + l * .55, W / 2 + s * l; c = tone((104, 136, 54), rng.uniform(.65, 1.15) * (1 if s < 0 else .82)); nx, ny = -(ey - W / 2), ex - x; q = math.hypot(nx, ny); nx, ny = nx / q * 9, ny / q * 9; d.polygon([(x - nx, W / 2 - ny), ((x + ex) / 2 - nx * 1.2, (W / 2 + ey) / 2 - ny * 1.2), (ex, ey), ((x + ex) / 2 + nx * 1.2, (W / 2 + ey) / 2 + ny * 1.2), (x + nx, W / 2 + ny)], fill=c)
def tall(d):
    W = C * K
    for i in range(260):
        k = i / 260; x = W * rng.uniform(.12, .88); h = W * rng.uniform(.45, .95); b = rng.normal(0, .22) * W; w = rng.uniform(7, 14); c = tone((150, 150, 70) if rng.random() < .3 else (104, 132, 48), .5 + .7 * k); pts = [(x + b * t * t, W - h * t) for t in np.linspace(0, 1, 8)]; d.polygon([(p[0] - w * (1 - t), p[1]) for p, t in zip(pts, np.linspace(0, 1, 8))] + [(p[0] + w * (1 - t), p[1]) for p, t in reversed(list(zip(pts, np.linspace(0, 1, 8))))], fill=c)
def atlas():
    cells = [cell(pine, (50, 70, 32)), cell(cypress, (36, 54, 28)), cell(leaves((94, 130, 52), 900, 1, (132, 150, 70)), (48, 68, 28)), cell(leaves((226, 44, 128), 1000, .85, (250, 120, 176)), (130, 24, 74)), cell(palm, (80, 106, 42)), cell(tall, (82, 98, 38))]
    a = np.concatenate([np.concatenate(cells[:3], 1), np.concatenate(cells[3:], 1)], 0); Image.fromarray(np.clip(a, 0, 255).astype('u1'), 'RGBA').save(OUT + 'leaves.webp', quality=84, method=6, exact=True); print('leaves', os.path.getsize(OUT + 'leaves.webp') // 1024, 'KB')
if __name__ == '__main__': os.makedirs(OUT, exist_ok=True); rock(); grass(); scans(); atlas()
