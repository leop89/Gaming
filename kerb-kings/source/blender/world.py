"""The seaside town and trackside kit. The material slot picks a surface texture: 1 plaster 2 stone blocks 3 rock 4 grass 5 asphalt 6 paving 7 planks."""
from kit import *
from drivers import blob, ball, bone
rng = np.random.default_rng(11)
def M(rgb, rough=.85, metal=0, tex=0, glow=0): c = [int(rgb[i:i + 2], 16) / 255 for i in (1, 3, 5)] if isinstance(rgb, str) else rgb; return (*c, rough, metal, tex, glow)
PANE, IRON, TRIM, WOOD, STONE = M('#1c2c38', .05, .25), M('#23252a', .5, .6), M('#f1e9da', .8, 0, 1), M('#8a6a4c', .85, 0, 7), M('#d9cdb8', .9, 0, 2)
LITE = False # simple versions for houses far away
class Q(Part):
    """Flat panels and boxes, straight from corners."""
    def quad(s, a, b, c, d, m):
        P = np.array([a, b, c, d], 'f'); n = np.cross(P[1] - P[0], P[3] - P[0]); n /= max(1e-9, np.linalg.norm(n)); s.raw(P, np.tile(n, (4, 1)), np.tile(srgb(m[:3]), (4, 1)), np.tile(np.array(m[3:7], 'f'), (4, 1)), [[0, 1, 2], [0, 2, 3]])
    def box(s, lo, hi, m, skip=''):
        (a, b, c), (d, e, f) = lo, hi
        if 'l' not in skip: s.quad((a, e, c), (a, b, c), (a, b, f), (a, e, f), m)
        if 'r' not in skip: s.quad((d, b, c), (d, e, c), (d, e, f), (d, b, f), m)
        if 'f' not in skip: s.quad((d, e, c), (a, e, c), (a, e, f), (d, e, f), m)
        if 'b' not in skip: s.quad((a, b, c), (d, b, c), (d, b, f), (a, b, f), m)
        if 't' not in skip: s.quad((a, b, f), (d, b, f), (d, e, f), (a, e, f), m)
        if 'u' not in skip: s.quad((a, e, c), (d, e, c), (d, b, c), (a, b, c), m)
    def turn(s, k, org):
        """Rotate everything added since a mark, about z."""
        pass
def face(q, w, z0, z1, holes, m, put, depth=.20):
    """A wall with real window openings. Holes are (x0, x1, z0, z1); put() maps (x, out, z) into the world."""
    xs = sorted({-w / 2, w / 2, *[h[0] for h in holes], *[h[1] for h in holes]}); zs = sorted({z0, z1, *[h[2] for h in holes], *[h[3] for h in holes], *np.arange(z0, z1, 2.2)})
    for i in range(len(xs) - 1):
        for j in range(len(zs) - 1):
            cx, cz = (xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2
            if any(h[0] < cx < h[1] and h[2] < cz < h[3] for h in holes): continue
            q.quad(put(xs[i + 1], 0, zs[j]), put(xs[i], 0, zs[j]), put(xs[i], 0, zs[j + 1]), put(xs[i + 1], 0, zs[j + 1]), m)
    for a, b, c, d in holes:
        for p in (((a, 0, c), (a, -depth, c), (a, -depth, d), (a, 0, d)), ((b, -depth, c), (b, 0, c), (b, 0, d), (b, -depth, d)), ((b, 0, c), (a, 0, c), (a, -depth, c), (b, -depth, c))[::1], ((a, 0, d), (a, -depth, d), (b, -depth, d), (b, 0, d))): q.quad(*[put(*k) for k in p][::-1], m)
def slab(q, put, x0, x1, o0, o1, z0, z1, m):
    c = lambda x, o, z: put(x, o, z)
    q.quad(c(x1, o1, z0), c(x0, o1, z0), c(x0, o1, z1), c(x1, o1, z1), m); q.quad(c(x0, o1, z0), c(x0, o0, z0), c(x0, o0, z1), c(x0, o1, z1), m); q.quad(c(x1, o0, z0), c(x1, o1, z0), c(x1, o1, z1), c(x1, o0, z1), m); q.quad(c(x1, o1, z1), c(x0, o1, z1), c(x0, o0, z1), c(x1, o0, z1), m); q.quad(c(x1, o0, z0), c(x0, o0, z0), c(x0, o1, z0), c(x1, o1, z0), m)
def window(q, put, h, shut, kind='win'):
    a, b, c, d = h; fr = TRIM if kind != 'door' else WOOD; f = .07
    q.quad(put(b, -.15, c), put(a, -.15, c), put(a, -.15, d), put(b, -.15, d), PANE if kind != 'door' else shut)
    if LITE and kind == 'win': w = (b - a) / 2; [q.quad(put(x1, .05, c), put(x0, .05, c), put(x0, .05, d), put(x1, .05, d), shut) for x0, x1 in ((a - w - .03, a - .03), (b + .03, b + w + .03))]; return
    if LITE: return
    for x0, x1, z0, z1 in ((a, a + f, c, d), (b - f, b, c, d), (a, b, d - f, d), (a, b, c, c + f), ((a + b) / 2 - .03, (a + b) / 2 + .03, c, d), (a, b, c + (d - c) * .62 - .025, c + (d - c) * .62 + .025)): slab(q, put, x0, x1, -.15, -.09, z0, z1, fr)
    slab(q, put, a - .13, b + .13, 0, .05, d, d + .15, TRIM)
    if kind == 'win':
        slab(q, put, a - .12, b + .12, 0, .13, c - .09, c, TRIM); w = (b - a) / 2
        for s, x in ((-1, a), (1, b)):
            x0, x1 = (x - w - .03, x - .03) if s < 0 else (x + .03, x + w + .03); slab(q, put, x0, x1, .015, .06, c, d, shut)
            for k in np.linspace(c + .1, d - .1, 9): slab(q, put, x0 + .06, x1 - .06, .06, .082, k - .03, k + .03, shut)
def tiles(q, x0, x1, y0, z0, y1, z1, m, rows=11, per=.42):
    """A slope of curved clay tiles; each tile has its own shade."""
    if LITE: f = (lambda a, b: q.quad((x0, y0, z0 + .05), (x1, y0, z0 + .05), (x1, y1, z1 + .05), (x0, y1, z1 + .05), M([v * .97 for v in m[:3]], .85, 0, 1))) if (y1 - y0) > 0 else (lambda a, b: q.quad((x1, y0, z0 + .05), (x0, y0, z0 + .05), (x0, y1, z1 + .05), (x1, y1, z1 + .05), M([v * .97 for v in m[:3]], .85, 0, 1))); return f(0, 0)
    n = max(2, round((x1 - x0) / per)); p = (x1 - x0) / n; t = np.array([y1 - y0, z1 - z0]); L = np.linalg.norm(t); t /= L; up = np.array([-t[1], t[0]]) * (1 if t[0] > 0 else -1); up = up if up[1] > 0 else -up; prof = [(0, 0), (.14, .055), (.36, .085), (.58, .055), (.72, 0), (.86, -.02)]; V, C, F = [], [], []; base = np.array(m[:3])
    for r in range(rows):
        for c in range(n):
            tone_ = base * rng.uniform(.74, 1.16) * np.array([1, rng.uniform(.9, 1.08), rng.uniform(.85, 1.1)]); k = len(V)
            for e, lift in ((r / rows - .012, .045), ((r + 1) / rows, .0)):
                for u, h in prof + [(1, 0)]: q2 = np.array([y0, z0]) + t * L * e + up * (h + lift); V.append((x0 + (c + u) * p, q2[0], q2[1])); C.append(tone_ * (.86 if u > .7 or u == 0 else 1))
            for j in range(6): F += [(k + j, k + j + 1, k + 8 + j), (k + j, k + 8 + j, k + 7 + j)]
    V, F = np.array(V, 'f'), np.array(F); fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    if fn[:, 2].sum() < 0: F = F[:, ::-1]; fn = -fn
    N = np.zeros_like(V); [np.add.at(N, F[:, i], fn) for i in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; q.raw(V, N, srgb(np.clip(C, 0, 1)), np.tile(np.array(m[3:7], 'f'), (len(V), 1)), F)
def house(w, d, floors, cols, wall, shut, roof='gable', shop=None, balcony=(), arch=False, seed=0, clay='#c4714a'):
    global rng; rng = np.random.default_rng(seed); q = Q(); W, SH, CL = M(wall, .9, 0, 1), M(shut, .6), M(clay, .85, 0, 1); H = 3.3; top = floors * H + .5
    sides = [(w, lambda x, o, z: (x, d / 2 + o, z), cols), (w, lambda x, o, z: (-x, -d / 2 - o, z), cols), (d, lambda x, o, z: (w / 2 + o, -x, z), max(1, round(d / 3.6))), (d, lambda x, o, z: (-w / 2 - o, x, z), max(1, round(d / 3.6)))]
    for i, (ww, put, n) in enumerate(sides):
        holes, kinds = [], []
        for f in range(floors):
            for c in range(n):
                x = (c + .5) / n * ww - ww / 2; z = f * H + .5
                if f == 0 and i == 0 and shop and c != n // 2: holes.append((x - 1.15, x + 1.15, .55, 2.75)); kinds.append('shop'); continue
                if f == 0 and i < 2 and c == n // 2: holes.append((x - .6, x + .6, .08, 2.6)); kinds.append('door'); continue
                bal = i == 0 and (f, c) in balcony; holes.append((x - .55, x + .55, z + (.05 if bal else .85), z + 2.45)); kinds.append('bal' if bal else 'win')
        face(q, ww, 0, top, holes, W, put); slab(q, put, -ww / 2, ww / 2, 0, .06, -5, .55, STONE); slab(q, put, -ww / 2 - .1, ww / 2 + .1, 0, .16, top - .28, top, TRIM); slab(q, put, -ww / 2, ww / 2, 0, .07, H + .32, H + .46, TRIM)
        for h, k in zip(holes, kinds):
            window(q, put, h, SH, 'win' if k in ('win',) else ('door' if k == 'door' else 'shop'))
            if k == 'bal' and not LITE:
                a, b, z = h[0] - .45, h[1] + .45, h[2] - .05; slab(q, put, a, b, 0, .95, z - .16, z, TRIM); slab(q, put, a, b, .90, .94, z + .98, z + 1.03, IRON); [slab(q, put, x, x + .025, .905, .93, z, z + .98, IRON) for x in np.linspace(a, b - .025, 15)]
                for x in (a, b - .03): slab(q, put, x, x + .03, 0, .94, z + .98, z + 1.03, IRON); [slab(q, put, x, x + .025, o, o + .025, z, z + .98, IRON) for o in np.linspace(.1, .8, 5)]
                slab(q, put, a + .1, b - .1, .94, 1.12, z + .55, z + .75, M('#a8552f', .9))
            if k == 'shop':
                a, b = h[0] - .1, h[1] + .1; n_ = 7
                for s in range(n_): x0, x1 = a + (b - a) * s / n_, a + (b - a) * (s + 1) / n_; c_ = M(shop if s % 2 == 0 else '#fbf6ea', .8); A, B, C_, D = put(x1, .06, 3.2), put(x0, .06, 3.2), put(x0, 1.35, 2.72), put(x1, 1.35, 2.72); q.quad(D, C_, B, A, c_); q.quad(A, B, C_, D, c_); q.quad(put(x1, 1.35, 2.5), put(x0, 1.35, 2.5), put(x0, 1.35, 2.72), put(x1, 1.35, 2.72), c_)
    o = .55; rise = d * .24
    if roof == 'gable':
        for s in (1, -1): tiles(q, -w / 2 - o, w / 2 + o, s * (d / 2 + o), top - o * rise / (d / 2) + .05, 0, top + rise + .05, CL, max(5, int(d / 1.0)))
        for s in (1, -1): P = [(s * w / 2, d / 2, top), (s * w / 2, -d / 2, top), (s * w / 2, 0, top + rise)]; n_ = [s, 0, 0]; q.raw(P, [n_] * 3, [srgb(W[:3])] * 3, [W[3:7]] * 3, [[0, 2, 1]] if s > 0 else [[0, 1, 2]])
        for s in (1, -1): a, b = top - o * rise / (d / 2), top + rise; q.quad((-w / 2 - o, s * (d / 2 + o), a), (w / 2 + o, s * (d / 2 + o), a), (w / 2 + o, 0, b), (-w / 2 - o, 0, b), WOOD); q.quad((-w / 2 - o, 0, b), (w / 2 + o, 0, b), (w / 2 + o, s * (d / 2 + o), a), (-w / 2 - o, s * (d / 2 + o), a), WOOD)
        q.add(tube([(-w / 2 - o, 0, top + rise + .07), (w / 2 + o, 0, top + rise + .07)], .13, 8), CL)
    else: q.box((-w / 2, -d / 2, top - .05), (w / 2, d / 2, top), TRIM, 'lrfbu'); [q.box(a, b, W) for a, b in (((-w / 2 - .08, d / 2 - .22, top), (w / 2 + .08, d / 2 + .08, top + .8)), ((-w / 2 - .08, -d / 2 - .08, top), (w / 2 + .08, -d / 2 + .22, top + .8)), ((-w / 2 - .08, -d / 2, top), (-w / 2 + .22, d / 2, top + .8)), ((w / 2 - .22, -d / 2, top), (w / 2 + .08, d / 2, top + .8)))]
    cx = w * .28; zt = top + rise * .5 if roof == 'gable' else top; q.box((cx - .35, -d * .2 - .3, zt - 1), (cx + .35, -d * .2 + .3, zt + 1.9), W); q.box((cx - .45, -d * .2 - .4, zt + 1.9), (cx + .45, -d * .2 + .4, zt + 2.05), CL); return q
def cards(centres, size, cell, mid, squash=(1, 1, 1), tint=(.8, 1.1), seed=1, aspect=1, up=.35, wind=.5, flat=False):
    """Leaf pictures facing every way, lit as if they were one soft round shape."""
    r = np.random.default_rng(seed); P, N, C, Ms, U, T = [], [], [], [], [], []; cx, cy = cell % 3, cell // 3; pad = .012
    for c in centres:
        c = np.array(c, 'f'); o = (c - mid) / np.array(squash); o = o / max(1e-6, np.linalg.norm(o)); d = o * .7 + r.normal(0, .55, 3); d[2] += up; d /= np.linalg.norm(d); a = np.cross(d, r.normal(size=3)); a /= np.linalg.norm(a); b = np.cross(d, a)
        if flat: a = np.array([math.cos(r.random() * 6.28), math.sin(r.random() * 6.28), 0]); a /= np.linalg.norm(a); b = np.array([0, 0, 1.]) + r.normal(0, .12, 3)
        s = size * r.uniform(.75, 1.2); t = r.uniform(*tint); k = len(P); depth = min(1, np.linalg.norm((c - mid) / np.array(squash)) / np.max(np.linalg.norm((np.array(centres) - mid) / np.array(squash), axis=1)))
        for u, v in ((0, 0), (1, 0), (1, 1), (0, 1)):
            p = c + a * (u - .5) * s + b * (v - .5) * s * aspect; n = (p - mid) / np.array(squash) ** 1.0; n = n / max(1e-6, np.linalg.norm(n)) * .85 + np.array([0, 0, .35]); P.append(p); N.append(n / np.linalg.norm(n)); C.append(np.array([t, t, t]) * .75); Ms.append([.75, 0, 0, wind * v if flat else wind]); U.append([(cx + pad + u * (1 - 2 * pad)) / 3, (cy + 1 - pad - v * (1 - 2 * pad)) / 2])
        T += [[k, k + 1, k + 2], [k, k + 2, k + 3]]; C[-4:] = [q * (.45 + .6 * depth) for q in C[-4:]]
    return [np.array(x, 'f') for x in (P, N, C, Ms)] + [np.array(T, 'i'), np.array(U, 'f')]
def merge(*L):
    k = 0; out = [[] for _ in range(6)]
    for l in L: [out[i].append(l[i]) for i in (0, 1, 2, 3, 5)]; out[4].append(l[4] + k); k += len(l[0])
    return [np.concatenate(o) for o in out]
BARK = M('#7d5c42', .95, 0, 7)
def pine_tree(seed, h=9.5):
    r = np.random.default_rng(seed); q = Q(); lean = r.uniform(-.9, .9, 2); pts = [(lean[0] * (t ** 1.6), lean[1] * (t ** 1.6), t * h - .8 * (t < .01)) for t in np.linspace(0, .86, 9)]; q.add(tube(pts, np.linspace(.34, .17, 9), 9), BARK); top = np.array(pts[-1]); cs = []
    for i in range(9): a = i / 9 * 6.283 + r.uniform(-.3, .3); l = r.uniform(1.9, 3.5); e = top + [math.cos(a) * l, math.sin(a) * l, r.uniform(.5, 1.3)]; m = (top + e) / 2 + [0, 0, -.15]; q.add(tube([top - [0, 0, .6], m, e], [.12, .08, .03], 6), BARK)
    for i in range(150): a, s = r.random() * 6.283, math.sqrt(r.random()); e = 4.0 * s; cs.append(top + [math.cos(a) * e, math.sin(a) * e, 1.0 + (1 - s * s) * 1.5 * r.random() + r.uniform(-.15, .25)])
    return q, cards(cs, 1.9, 0, top + [0, 0, -.5], (1.6, 1.6, 1), (.75, 1.15), seed, up=.8)
def cypress_tree(seed, h=10):
    r = np.random.default_rng(seed); q = Q(); q.add(tube([(0, 0, -.6), (0, 0, 1.6)], .16, 7), BARK); cs = []
    for i in range(130): t = r.random() ** .9; a = r.random() * 6.283; e = 1.05 * (math.sin(math.pi * min(1, t * .82 + .15)) ** .7) * r.uniform(.5, 1); cs.append(np.array([math.cos(a) * e, math.sin(a) * e, .7 + t * (h - 1.4)]))
    L = cards(cs, 1.7, 1, np.array([0, 0, h * .42]), (1, 1, 5), (.7, 1.12), seed, 1.15, wind=.3); return q, L
def palm_tree(seed, h=8.5):
    r = np.random.default_rng(seed); q = Q(); b = r.uniform(-.9, .9); pts = [(b * t * t, 0, t * h - .6 * (t == 0)) for t in np.linspace(0, 1, 14)]; q.add(tube(pts, [.30 - .11 * t + (.035 if i % 2 else 0) for i, t in enumerate(np.linspace(0, 1, 14))], 10), M('#8b7355', .95, 0, 7)); top = np.array(pts[-1]); parts = []
    q.add(subdiv(box((.5, .5, .55), tuple(top + [0, 0, .05]), .1), 1), M('#6f6a35', .9))
    for i in range(20):
        a = i * 2.399; e0 = 1.15 - i * .085; L = r.uniform(2.9, 3.5); w = .62; P, N, C, Ms, U, T = [], [], [], [], [], []; d = np.array([math.cos(a), math.sin(a), 0]); sd = np.array([-d[1], d[0], 0]); n = 7; p = top + [0, 0, .2]; el = e0; t_ = r.uniform(.8, 1.15)
        for j in range(n + 1):
            f = j / n; u_ = -d * math.sin(el) + np.array([0, 0, math.cos(el)])
            for v in (-1, 0, 1): P.append(p + sd * v * w - u_ * abs(v) * w * .38); N.append(u_ * .8 + sd * v * .35 + [0, 0, .2]); C.append(np.ones(3) * .75 * t_ * (.6 + .4 * f)); Ms.append([.6, 0, 0, .7 * f]); U.append([(1 + .012 + f * .97) / 3, (1 + .5 + v * .485) / 2])
            p = p + (d * math.cos(el) + np.array([0, 0, math.sin(el)])) * L / n; el -= .30
        for j in range(n):
            for v in (0, 1): k = j * 3 + v; T += [[k, k + 1, k + 4], [k, k + 4, k + 3]]
        N = np.array(N); N /= np.linalg.norm(N, axis=1)[:, None]; parts.append([np.array(x, 'f') for x in (P, N, C, Ms)] + [np.array(T, 'i'), np.array(U, 'f')])
    return q, merge(*parts)
def bush(seed, cell=2, s=1.0):
    r = np.random.default_rng(seed); cs = [np.array([math.cos(a) * e * 1.05, math.sin(a) * e * 1.05, .15 + .85 * z]) * s for a, e, z in ((r.random() * 6.283, math.sqrt(r.random()), r.random() ** 1.2 * (1 if True else 0)) for _ in range(34))]; L = cards(cs, 1.05 * s, 2, np.array([0, 0, .1]), (1.1, 1.1, 1), (.75, 1.15), seed, wind=.35)
    if cell != 3: return L
    return merge(L, cards([c * 1.06 + [0, 0, .08] for c in cs[:22]], .95 * s, 3, np.array([0, 0, .1]), (1.1, 1.1, 1), (.85, 1.2), seed + 1, wind=.35))
def tuft(seed): r = np.random.default_rng(seed); return cards([np.array([*r.uniform(-.35, .35, 2), .30]) for _ in range(5)], .85, 5, np.array([0, 0, -1.]), (1, 1, 1), (.8, 1.15), seed, .85, flat=True, wind=.9)
def boulder(seed, faces=420):
    import mathutils.noise as mn
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1); r = np.random.default_rng(seed); sc = r.uniform(.75, 1.3, 3) * [1, 1, .8]; pl = [(Vector(v) .normalized(), d) for v, d in ((r.normal(size=3), r.uniform(.62, .9)) for _ in range(11))]
    for v in bm.verts:
        p = v.co.copy()
        for n, d in pl:
            e = p.dot(n) - d
            if e > 0: p -= n * e * .92
        p *= 1 + .16 * mn.fractal(v.co * 1.7 + Vector((seed * 7.1, 0, 0)), 1, 2, 4); v.co = Vector((p.x * sc[0], p.y * sc[1], p.z * sc[2]))
    me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = faces / max(1, len(o.data.polygons)); apply(o); q = Q(); q.add(o, M('#cbb89a', .95, 0, 3), 50); return q
def yacht():
    q = Q(); v, f = [], []; rows = [(t, *r) for t, r in zip(np.linspace(-1, 1, 11), [(1.05, 1.15, -.5), (1.2, 1.15, -.6), (1.32, 1.18, -.7), (1.4, 1.2, -.75), (1.42, 1.25, -.8), (1.4, 1.3, -.8), (1.3, 1.38, -.75), (1.1, 1.48, -.65), (.82, 1.6, -.5), (.45, 1.75, -.25), (.05, 1.95, .6)])]
    for t, w, zt, zb in rows: y = t * 5.5 + (t > 0) * .0; v += [(-w, y, zt), (-w * .88, y, zt * .35), (-w * .45, y, zb * .7), (0, y, zb), (w * .45, y, zb * .7), (w * .88, y, zt * .35), (w, y, zt)]
    for i in range(10): f += [(i * 7 + k, i * 7 + k + 1, i * 7 + 8 + k, i * 7 + 7 + k) for k in range(6)]
    f.append(tuple(range(6, -1, -1))); o = obj_from(v, f); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); q.add(subdiv(o, 1), M('#fbfbf8', .18))
    deck = M('#b98f5f', .7, 0, 7); [q.quad((-rows[i][1] * .97, rows[i][0] * 5.5, rows[i][2] - .10), (rows[i][1] * .97, rows[i][0] * 5.5, rows[i][2] - .10), (rows[i + 1][1] * .97, rows[i + 1][0] * 5.5, rows[i + 1][2] - .10), (-rows[i + 1][1] * .97, rows[i + 1][0] * 5.5, rows[i + 1][2] - .10), deck) for i in range(10)]
    q.add(subdiv(box((1.5, 4.2, .75), (0, .6, 1.45), .25, 3), 1), M('#f6f6f2', .2)); q.add(subdiv(box((1.54, 3.0, .26), (0, .7, 1.52), .1, 2), 1), PANE); q.add(tube([(0, 1.0, 1.2), (0, .8, 12.5)], [.09, .05], 8), M('#e9eaec', .3, .8)); q.add(tube([(0, .95, 2.9), (0, -4.2, 2.75)], .06, 8), M('#e9eaec', .3, .8))
    q.add(tube([(0, .7, 3.1), (0, -4.0, 2.97)], [.18, .14], 8), M('#1f4f9c', .8)); [q.add(tube([(0, .8, 12.4), p], .012, 4), IRON) for p in ((0, 5.3, 1.9), (0, -5.4, 1.2), (1.3, .6, 1.2), (-1.3, .6, 1.2))]
    for s in (1, -1): q.add(tube([(s * r[1] * .97, r[0] * 5.5, r[2] + .55) for r in rows[1:10]], .016, 5), M('#dfe2e6', .2, 1)); [q.add(tube([(s * r[1] * .97, r[0] * 5.5, r[2] - .1), (s * r[1] * .97, r[0] * 5.5, r[2] + .55)], .014, 5), M('#dfe2e6', .2, 1)) for r in rows[1:10]]
    return q
def stand():
    """A covered grandstand, 24 m long. Seats face +y."""
    q = Q(); L = 12; con, blue = M('#cfcbc2', .9, 0, 1), M('#1e63c8', .6)
    for i in range(8):
        y, z = -i * .95, 1.3 + i * .55; q.box((-L, y - .95, z - .55), (L, y, z), con); [q.box((x + .05, y - .52, z), (x + .50, y - .10, z + .42), blue if (k // 5 + i) % 3 else M('#f4f4f0', .6)) for k, x in enumerate(np.arange(-L + .2, L - .4, .62))] if i % 1 == 0 else None
    q.box((-L, -.02, -1.5), (L, .12, 1.9), con); q.box((-L, .12, .2), (L, .16, 1.7), M('#e3122c', .6)); q.box((-L, -7.9, -1.5), (L, -7.6, 7.2), con); [q.add(tube([(x, -7.7, 0), (x, -7.7, 8.6), (x, .6, 9.5)], .13, 8), M('#f2f2f0', .4, .5)) for x in np.linspace(-L + .3, L - .3, 5)]
    for i in range(8):
        x0, x1 = -L + i * L / 4, -L + (i + 1) * L / 4; n = 6
        for j in range(n):
            a, b = j / n, (j + 1) / n; g = lambda u, v: (x0 + (x1 - x0) * u, -8.2 + 9.4 * v, 8.7 + v * .9 + math.sin(math.pi * u) * .55)
            for k in range(4): u0, u1 = k / 4, (k + 1) / 4; m = M('#ffffff' if i % 2 else '#ffd23a', .6); q.quad(g(u0, a), g(u1, a), g(u1, b), g(u0, b), m); q.quad(g(u0, b), g(u1, b), g(u1, a), g(u0, a), m)
    return q
def fan(pose):
    w = np.array([1, 1, 1], 'f'); sk = np.array([.80, .56, .42], 'f') if pose % 2 else np.array([.45, .29, .20], 'f'); j = np.array([.16, .2, .32], 'f'); S = [ball((0, 0, 1.18), (.19, .12, .28), w, k=.05)] + [bone((s * .09, 0, .88), (s * .10, 0, .08), .085, .06, j, .04) for s in (1, -1)]; H = [ball((0, .01, 1.62), (.105, .115, .135), sk, k=.02), bone((0, 0, 1.4), (0, 0, 1.55), .05, .05, sk, .02), ball((0, -.035, 1.675), (.128, .128, .118), np.array([.12, .08, .05]) if pose != 1 else np.array([.55, .35, .14]), k=.015)]
    hand = [((.36, .04, 1.72), (-.36, .04, 1.72)), ((.30, .05, 1.85), (-.24, .22, 1.10)), ((.12, .32, 1.35), (-.12, .32, 1.35))][pose]
    for s, h in zip((1, -1), hand): e = (s * .30, .06, 1.25 + (.12 if h[2] > 1.5 else -.08)); S.append(bone((s * .18, 0, 1.38), e, .055, .045, w, .03)); H.append(bone(e, h, .04, .035, sk, .02))
    p = Q(); blob(S[:1] + S[3:], (-.5, -.3, .8), (.5, .5, 2.05), .04, 170, lambda P, N, C: np.ones_like(C), .8, 3, part=p); blob(S[1:3], (-.3, -.3, 0), (.3, .3, 1.0), .04, 70, None, .8, 0, part=p); blob(H, (-.5, -.3, 1.0), (.5, .5, 2.05), .026, 230, None, .6, 0, part=p)
    for s in (1, -1): p.add(box((.026, .02, .036), (s * .042, .122, 1.64), 0), M('#15100c', .3))
    p.add(box((.07, .02, .03 if pose else .012), (0, .118, 1.565), 0), M('#5a1418', .5)); T = (1, 1, 1, .8, 0, 3, 0)
    if pose == 1: p.add(lathe([(0, .137), (.06, .12), (.10, .05), (.105, 0)], 10, 'z'), T); p.P[-1] = p.P[-1] + np.array([0, -.005, 1.68], 'f'); p.add(box((.17, .14, .015), (0, .16, 1.69), 0), T)
    if pose == 2:
        p.add(tube([(.14, .34, 1.2), (.18, .36, 2.35)], .014, 5), M('#e8e2d4', .6)); wave = lambda i: (.18 + i * .16, .36 + .05 * math.sin(i * 1.6))
        for i in range(4): a, b = wave(i), wave(i + 1); c = [(*a, 1.93), (*b, 1.93), (*b, 2.33), (*a, 2.33)]; p.quad(*c, T); p.quad(*c[::-1], T)
    return p
def tyres():
    q = Q(); prof = [(-.10, .17), (-.11, .26), (-.06, .31), (.06, .31), (.11, .26), (.10, .17)]
    for x in np.arange(-1.55, 1.6, .62):
        for z in range(4): o = lathe(prof, 10, 'z'); c = {0: '#e0182d', 1: '#f3f1ea'}.get(int(round((x + 1.55) / .62)) % 2) if z in (1, 2) else '#1b1b1d'; q.add(o, M(c, .8), 50); q.P[-1] = q.P[-1] + np.array([x, 0, .115 + z * .225], 'f')
    return q
def armco():
    q = Q(); s = M('#c2c6c8', .58, .45); prof = [(0, .30), (.05, .36), (.05, .44), (0, .50), (.05, .56), (.05, .64), (0, .70)]
    for dz in (0, .46):
        for (a, b), (c, d) in zip(prof[:-1], prof[1:]): q.quad((2, a, b + dz), (-2, a, b + dz), (-2, c, d + dz), (2, c, d + dz), s); q.quad((-2, a - .01, b + dz), (2, a - .01, b + dz), (2, c - .01, d + dz), (-2, c - .01, d + dz), s)
    for x in (-1, 1): q.box((x - .06, -.16, -.6), (x + .06, -.01, 1.16), M('#8d9296', .5, .7))
    return q
def lighthouse():
    q = Q(); z = np.linspace(0, 16, 9); R = 2.6 - z * .075
    for i in range(8): q.add(lathe([(z[i], R[i]), (z[i + 1], R[i + 1])], 36, 'z'), M('#f7f3ea' if i % 2 else '#cf2230', .7, 0, 1))
    q.add(lathe([(-3, 3.0), (.5, 3.0), (.5, 2.5)], 36, 'z'), STONE); q.add(lathe([(16, 1.3), (16, 2.1), (16.25, 2.1), (16.25, 1.0)], 36, 'z'), TRIM); q.add(lathe([(16.25, 1.0), (18.2, 1.0)], 16, 'z'), M('#ffe9b0', .1, 0, 0, .5)); q.add(lathe([(18.2, 1.35), (18.4, 1.3), (19.3, .5), (19.9, .12), (20.6, .02)], 24, 'z'), M('#b81d2a', .5)); [q.add(tube([(math.cos(a) * 1.02, math.sin(a) * 1.02, 16.2), (math.cos(a) * 1.02, math.sin(a) * 1.02, 18.25)], .05, 6), IRON) for a in np.arange(0, 6.28, .785)]
    q.add(tube([(math.cos(a) * 2.02, math.sin(a) * 2.02, 17.1) for a in np.linspace(0, 6.283, 33)], .03, 6, False), IRON); [q.add(tube([(math.cos(a) * 2.02, math.sin(a) * 2.02, 16.2), (math.cos(a) * 2.02, math.sin(a) * 2.02, 17.1)], .02, 5), IRON) for a in np.arange(0, 6.28, .26)]; return q
def church():
    q = house(9, 15, 2, 2, '#f6ead2', '#6a4a32', seed=77); w = M('#f4e3c3', .9, 0, 1); q.box((3.2, 3.4, 0), (7.4, 7.6, 17), w); [q.box((3.0, 3.2, z), (7.6, 7.8, z + .35), TRIM) for z in (6, 11.5, 17)]
    for x, y in ((3.25, 3.45), (6.65, 3.45), (3.25, 6.85), (6.65, 6.85)): q.box((x, y, 17.3), (x + .7, y + .7, 20.3), w)
    q.box((3.0, 3.2, 20.3), (7.6, 7.8, 20.7), TRIM); q.add(lathe([(0, 2.0), (.5, 2.05), (1.5, 1.75), (2.4, 1.1), (3.0, .35), (3.7, .12), (5.0, .03)], 28, 'z'), M('#3f8f86', .6, .2)); q.P[-1] = q.P[-1] + np.array([5.3, 5.5, 20.7], 'f'); q.add(lathe([(18.2, .75), (18.35, .62), (19.1, .42), (19.5, .12), (19.6, 0)], 20, 'z'), 'gold'); q.P[-1] = q.P[-1] + np.array([5.3, 5.5, 0], 'f'); return q
def balloon():
    q = Q(); prof = [(0, .9), (1.6, 2.0), (3.6, 3.5), (6, 4.5), (8.2, 4.6), (10.2, 3.9), (11.7, 2.5), (12.5, 1.1), (12.75, 0)]; z = np.linspace(0, 1, 26); pz = np.interp(z, np.linspace(0, 1, 9), [p[0] for p in prof]); pr = np.interp(z, np.linspace(0, 1, 9), [p[1] for p in prof]); G = 16; cols = ['#ffffff', '#ffffff']
    for g in range(G):
        V, F = [], []
        for i in range(26):
            for k in range(5): a = (g + k / 4) / G * 6.28318; r = pr[i] * (1 + .035 * math.sin(math.pi * k / 4)); V.append((math.cos(a) * r, math.sin(a) * r, pz[i] + 3.2))
        F = [(i * 5 + k, i * 5 + k + 1, i * 5 + 6 + k, i * 5 + 5 + k) for i in range(25) for k in range(4)]; q.add(obj_from(V, F), (1, 1, 1, .6, 0, 3 if g % 2 else 0, 0))
    q.add(box((1.5, 1.5, 1.1), (0, 0, .55), .12, 3), M('#8d6236', .9, 0, 7)); [q.add(tube([(x, y, 1.1), (x * 1.2, y * 1.2, 3.3)], .02, 5), IRON) for x in (-.65, .65) for y in (-.65, .65)]; return q
def lamp():
    q = Q(); q.add(tube([(0, 0, -.5), (0, 0, 4.4), (0, .25, 4.95), (0, .8, 5.1), (0, 1.1, 4.95)], [.09, .06, .05, .045, .04], 10), IRON); q.add(lathe([(-.5, .17), (.25, .16), (.4, .09)], 14, 'z'), IRON); q.add(lathe([(0, .05), (-.08, .26), (-.14, .28)], 18, 'z'), IRON); q.P[-1] = q.P[-1] + np.array([0, 1.1, 4.95], 'f'); q.add(lathe([(-.14, .22), (-.26, .16), (-.3, 0)], 14, 'z'), M('#fff1cf', .3, 0, 0, .25)); q.P[-1] = q.P[-1] + np.array([0, 1.1, 4.95], 'f'); return q
def parasol():
    q = Q(); q.add(tube([(0, 0, -.1), (0, 0, 2.6)], .035, 8), M('#e8e2d4', .6)); n = 16
    for g in range(n): a, b = g / n * 6.28318, (g + 1) / n * 6.28318; m = (1, 1, 1, .8, 0, 3 if g % 2 else 0, 0); A, B, C = (0, 0, 2.62), (math.cos(a) * 1.5, math.sin(a) * 1.5, 2.1), (math.cos(b) * 1.5, math.sin(b) * 1.5, 2.1); q.quad(A, B, C, A, m); q.quad(A, C, B, A, m); q.quad(B, (B[0], B[1], 1.92), (C[0], C[1], 1.92), C, m); q.quad(C, (C[0], C[1], 1.92), (B[0], B[1], 1.92), B, m)
    q.add(cyl(.5, .04, 'z', (0, 0, .74), 20), WOOD); q.add(tube([(.0, 0, 0), (0, 0, .74)], .05, 6), IRON)
    for a in (0, 2.1, 4.2): x, y = math.cos(a) * .95, math.sin(a) * .95; q.add(box((.42, .42, .05), (x, y, .46), .02, 1), M('#2a6fb0', .6)); q.add(box((.05, .40, .5), (x * 1.22, y * 1.22, .72), .02, 1, Matrix.Rotation(a, 4, 'Z')), M('#2a6fb0', .6)); q.P[-1] = q.P[-1] if a == 0 else q.P[-1]; [q.add(tube([(x + i * .17, y + j * .17, 0), (x + i * .17, y + j * .17, .45)], .018, 5), IRON) for i in (1, -1) for j in (1, -1)]
    return q
def gantry(w=22):
    """Start arch: two lattice towers and a deep beam. Panels and lights are added in the game."""
    q = Q(); s = M('#e9ebee', .35, .8)
    for x in (-w / 2, w / 2):
        for a, b in ((-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5)): q.add(tube([(x + a, b, -.5), (x + a, b, 8.6)], .07, 8), s)
        for i in range(8): z = i * 1.05; [q.add(tube([(x + a, b, z), (x + c, d, z + 1.05)], .035, 6), s) for a, b, c, d in ((-.5, -.5, .5, -.5), (.5, -.5, .5, .5), (.5, .5, -.5, .5), (-.5, .5, -.5, -.5))]
        q.add(box((1.7, 1.7, .9), (x, 0, .1), .1, 2), M('#d9cdb8', .9, 0, 1))
    for y in (-.5, .5):
        for z in (7.0, 8.6): q.add(tube([(-w / 2, y, z), (w / 2, y, z)], .07, 8), s)
        n = 20; [q.add(tube([(-w / 2 + i * w / n, y, 7.0 if i % 2 else 8.6), (-w / 2 + (i + 1) * w / n, y, 8.6 if i % 2 else 7.0)], .035, 6), s) for i in range(n)]
    return q
def hornet():
    y, k_ = np.array([1, .72, .05], 'f'), np.array([.05, .05, .06], 'f'); q = Q(); blob([ball((0, 0, 0), (.30, .46, .28), y, k=.03), ball((0, .42, .05), (.20, .17, .18), k_, k=.02)], (-.5, -.7, -.5), (.5, .8, .5), .025, 1600, lambda P, N, C: np.where(((np.floor(P[:, 1] * 7.5) % 2 == 0) | (P[:, 1] > .32))[:, None], k_, y), .25, part=q); q.add(lathe([(-.44, .08), (-.80, 0)], 12, 'y'), 'steel')
    for s in (1, -1): q.add(lathe([(0, .09), (.05, .07), (.06, 0)], 16, 'y'), 'led'); q.P[-1] = q.P[-1] + np.array([s * .10, .55, .09], 'f'); q.add(tube([(0, 0, .22), (s * .48, .05, .42)], .03, 8), 'dark_metal'); q.add(lathe([(0, .34), (.012, .34), (.012, .30), (0, .30)], 28, 'z'), 'dark_metal'); q.P[-1] = q.P[-1] + np.array([s * .48, .05, .43], 'f')
    return q
def dolphin():
    g, w = np.array([.42, .56, .68], 'f'), np.array([.93, .95, .96], 'f'); S = [ball((0, .1, 0), (.30, .95, .32), g, k=.1), bone((0, .8, .0), (0, 1.25, -.06), .20, .055, g, .1), bone((0, -.6, .02), (0, -1.45, .10), .19, .05, g, .1), bone((0, .05, .25), (0, -.28, .62), .15, .02, g, .05, (.25, 1, 1))] + [bone((s * .22, .35, -.12), (s * .62, .02, -.34), .11, .025, g, .05, (1, 1, .3)) for s in (1, -1)] + [bone((s * .03, -1.42, .10), (s * .46, -1.68, .10), .10, .02, g, .05, (1, 1, .25)) for s in (1, -1)]
    q = Q(); blob(S, (-.8, -1.9, -.6), (.8, 1.5, .8), .035, 1600, lambda P, N, C: np.where((P[:, 2] < -.06 - .1 * (P[:, 1] < -.5))[:, None] & (abs(P[:, 0]) < .32)[:, None], w, C), .12, part=q)
    for s in (1, -1): q.add(lathe([(0, .035), (.02, .025), (.026, 0)], 10, 'x'), 'black'); q.P[-1] = q.P[-1] * np.array([s, 1, 1], 'f') + np.array([s * .20, .88, .07], 'f')
    return q
def gull():
    """Wings lie flat along x; the game flaps them."""
    w, g = M('#f7f7f4', .7), M('#aab2ba', .7); q = Q(); blob([ball((0, 0, 0), (.09, .28, .09), np.array([.96, .96, .95]), k=.05), ball((0, .27, .05), (.065, .08, .065), np.array([.96, .96, .95]), k=.04), bone((0, .33, .04), (0, .42, .02), .025, .01, np.array([1, .65, .1]), .01)], (-.2, -.4, -.2), (.2, .5, .2), .024, 260, None, .7, part=q)
    for s in (1, -1):
        for (x0, a0, b0), (x1, a1, b1), m in (((.05, .12, -.12), (.42, .17, -.06), w), ((.42, .17, -.06), (.78, .02, -.08), g), ((.78, .02, -.08), (.98, -.12, -.16), M('#2b2d31', .7))): P = [(s * x0, a0, .03), (s * x1, a1, .03), (s * x1, b1, .03), (s * x0, b0, .03)]; q.quad(*P, m); q.quad(*P[::-1], m)
    P = [(-.05, -.24, .01), (.05, -.24, .01), (.09, -.42, .01), (-.09, -.42, .01)]; q.quad(*P, w); q.quad(*P[::-1], w); return q
def chopper():
    q = Q(); r, k_ = M('#e3122c', .25, .1), M('#1c1e24', .4, .4); q.add(subdiv(box((1.7, 3.0, 1.7), (0, .2, 0), .5, 3), 1), r); q.add(subdiv(box((1.5, 1.2, 1.15), (0, 1.35, .10), .45, 3), 1), PANE); q.add(tube([(0, -1.1, .35), (0, -4.6, .75)], [.34, .12], 12), r); q.add(prism(rounded([(-4.3, .6), (-4.9, 1.75), (-5.15, 1.75), (-4.85, .5)], .05), 'x', -.04, .04), M('#ffd21f', .4)); q.add(box((1.3, .35, .06), (0, -4.2, .72), .02), r); q.add(tube([(0, 0, .8), (0, 0, 1.35)], .09, 8), k_); q.add(box((1.74, 1.5, .28), (0, -.1, -.1), .05), M('#ffffff', .3))
    for s in (1, -1): q.add(tube([(s * .85, 1.7, -1.1), (s * .9, 1.45, -1.3), (s * .9, -1.3, -1.3)], .05, 8), k_); [q.add(tube([(s * .55, y, -.7), (s * .9, y, -1.3)], .04, 6), k_) for y in (.8, -.7)]
    q.add(lathe([(0, .16), (.3, .2), (.34, .17), (.34, 0)], 14, 'y'), k_); q.P[-1] = q.P[-1] + np.array([0, 1.75, -.85], 'f'); return q
def rotor():
    q = Q(); k_ = M('#1c1e24', .5)
    for a in range(4): q.add(box((.22, 4.2, .03), (0, 2.1, 0), .01, 1), k_); R = Matrix.Rotation(a * math.pi / 2, 3, 'Z'); q.P[-1] = q.P[-1] @ np.array(R).T.astype('f'); q.N[-1] = q.N[-1] @ np.array(R).T.astype('f')
    return q
def airship():
    q = Q(); z = np.linspace(-1, 1, 28); prof = [(t * 15, 4.3 * max(0, 1 - abs(t) ** 2.3) ** .55) for t in z]; n = 24
    for g in range(6): # lengthwise stripes
        V, F = [], []
        for i, (y, r) in enumerate(prof): V += [(math.cos((g + k / 4) / 6 * 6.28318) * r, y, math.sin((g + k / 4) / 6 * 6.28318) * r) for k in range(5)]
        F = [(i * 5 + k, i * 5 + 5 + k, i * 5 + 6 + k, i * 5 + k + 1) for i in range(27) for k in range(4)]; q.add(obj_from(V, F), M('#ffd21f' if g % 2 else '#fff6e0', .5))
    for a in range(4): o = prism(rounded([(-9.5, 2.2), (-14.5, 5.4), (-16, 5.4), (-14.6, .6)], .2), 'x', -.12, .12); o.data.transform(Matrix.Rotation(a * math.pi / 2 + math.pi / 4, 4, 'Y')); q.add(o, M('#e3122c', .5))
    q.add(subdiv(box((1.7, 5, 1.5), (0, 1, -5.0), .4, 3), 1), M('#12182a', .3)); q.add(box((1.74, 4, .5), (0, 1, -4.9), .1), PANE); return q
def speedboat():
    q = Q(); v, f = [], []; rows = [(-2.6, .95, .55, -.35), (-1, 1.05, .6, -.4), (.8, .95, .68, -.35), (2.1, .55, .82, -.05), (2.9, .05, .95, .5)]
    for y, w, zt, zb in rows: v += [(-w, y, zt), (-w * .8, y, .1), (0, y, zb), (w * .8, y, .1), (w, y, zt)]
    for i in range(4): f += [(i * 5 + k, i * 5 + k + 1, i * 5 + 6 + k, i * 5 + 5 + k) for k in range(4)] + [(i * 5 + 4, i * 5, i * 5 + 5, i * 5 + 9)]
    f.append((4, 3, 2, 1, 0)); o = obj_from(v, f); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); q.add(o, M('#1565ff', .15), 40); q.add(box((1.5, 2.0, .12), (0, -1.2, .62), .04), M('#f4f4f0', .4)); q.add(box((1.3, .08, .45), (0, .35, .95), .03), PANE); q.add(box((.5, .5, .9), (0, -2.7, .55), .1, 3), M('#1c1e24', .4)); return q
def cone():
    q = Q(); o = M('#ff6a12', .6); q.add(box((.46, .46, .05), (0, 0, .025), .015), M('#ff5a08', .6)); z = [(.05, .17), (.22, .13), (.38, .092), (.50, .064), (.66, .028), (.67, 0)]
    for (a, b), m in zip(zip(z[:-1], z[1:]), (o, M('#ffffff', .5), o, M('#ffffff', .5), o)): q.add(lathe([a, b], 18, 'z'), m)
    return q
def nut(): # the coin of this game: a golden wheel nut
    q = Q(); a = np.linspace(0, 2 * math.pi, 7)[:-1] + math.pi / 6; o = prism([(math.cos(t) * .42, math.sin(t) * .42) for t in a], 'y', -.13, .13); boolean(o, cyl(.20, 1, 'y', (0, 0, 0), 28)); m = o.modifiers.new('b', 'BEVEL'); m.width = .035; m.segments = 3; apply(o); q.add(o, (1, .70, .16, .22, 1, 0, .08)); return q

if __name__ == '__main__':
    pk = Pack()
    def put(n, q, rays=18, dist=3, ground=0, floor=.25, **e): P, N, C, Mm, T = q.weld(); pk.put(n, P, N, C, Mm, T, shade(P, N, T, rays=rays, dist=dist, ground=ground, floor=floor) if rays else None, e or None); clean()
    def leaf(n, L): pk.put(n, L[0], L[1], L[2], L[3], L[4], None, None, L[5])
    clean()
    HOMES = [dict(w=9, d=8, floors=3, cols=3, wall='#f2b56b', shut='#2f6b57', balcony=((1, 1), (2, 1)), seed=1), dict(w=7.5, d=8, floors=4, cols=2, wall='#e88a6a', shut='#3d6a8c', balcony=((2, 0), (2, 1)), seed=2), dict(w=12, d=9, floors=2, cols=4, wall='#f6e3b8', shut='#a8432f', shop='#d3262f', balcony=((1, 1), (1, 2)), seed=3), dict(w=8, d=8, floors=3, cols=2, wall='#f4cfc0', shut='#4f7f4a', shop='#1f8a5b', seed=4, balcony=((1, 0),)), dict(w=10, d=9, floors=3, cols=3, wall='#fbf1dc', shut='#2c5f9e', roof='flat', balcony=((1, 0), (1, 2), (2, 1)), seed=5)]
    for LITE in (False, True):
        for i, h in enumerate(HOMES): put(f'house_{i}' + ('_far' if LITE else ''), house(**h), 16, 1.6, floor=.5)
    LITE = False; put('church', church())
    put('dolphin', dolphin(), 0); put('gull', gull(), 0); put('chopper', chopper(), 10, 2, None); put('rotor', rotor(), 0); put('airship', airship(), 8, 6, None, .5); put('speedboat', speedboat(), 10, 1.5, None); put('cone', cone(), 8, .4)
    for i in range(2): q, L = pine_tree(20 + i, 9.5 + i); put(f'pine_{i}', q, 8); leaf(f'pine_{i}_leaf', L)
    for i in range(2): q, L = cypress_tree(30 + i, 9 + i * 2.5); put(f'cypress_{i}', q, 0); leaf(f'cypress_{i}_leaf', L)
    for i in range(2): q, L = palm_tree(40 + i, 7.5 + i * 1.6); put(f'palm_{i}', q, 8); leaf(f'palm_{i}_leaf', L)
    leaf('bush_0_leaf', bush(1)); leaf('bush_1_leaf', bush(2, 3)); leaf('tuft_0_leaf', tuft(3))
    for i in range(3): put(f'rock_{i}', boulder(i + 1), 12, 1.5, -.4)
    put('yacht', yacht(), 12, 1.5, None); put('stand', stand(), 12, 3); [put(f'fan_{i}', fan(i), 10, .5) for i in range(3)]; put('tyres', tyres(), 16, .6); put('armco', armco(), 12, .8); put('lighthouse', lighthouse(), 10); put('balloon', balloon(), 10, 3, None); put('lamp', lamp(), 0); put('parasol', parasol(), 12, 1.5); put('gantry', gantry(), 0); put('hornet', hornet(), 12, .6, None); put('nut', nut(), 0)
    pk.save('../assets/world.bin.gz')
