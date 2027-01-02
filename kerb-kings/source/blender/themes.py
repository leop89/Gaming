"""Scenery for the ten extra tracks, one small pack each. Uses the same tools and texture slots as world.py."""
import world as W
from world import *
from drivers import blob, ball, bone, step, mixc, hexc
WOODP, DARKW, LOG = M('#a9764a', .85, 0, 7), M('#5c4030', .9, 0, 7), M('#7b5638', .9, 0, 7)
def at(q, x=0, y=0, z=0, i=-1): q.P[i] = q.P[i] + np.array([x, y, z], 'f'); return q
def sphere(r, seg=20, squash=(1, 1, 1)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg // 2), radius=r); bmesh.ops.scale(bm, vec=squash, verts=bm.verts); me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('s', me); bpy.context.scene.collection.objects.link(o); return o
def rough_ball(r, seed, amt=.12, freq=1.6, sub=4, squash=(1, 1, 1)):
    import mathutils.noise as mn
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    for v in bm.verts: k = 1 + amt * mn.fractal(v.co * freq + Vector((seed * 5.3, 1, 2)), 1, 2, 4); v.co = Vector((v.co.x * r * k * squash[0], v.co.y * r * k * squash[1], v.co.z * r * k * squash[2]))
    me = bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('r', me); bpy.context.scene.collection.objects.link(o); return o
# ---- trees ----
def oak(seed, h=8):
    r = np.random.default_rng(seed); q = Q(); pts = [(r.normal(0, .12) * i, r.normal(0, .12) * i, t * h * .5 - .5 * (t == 0)) for i, t in enumerate(np.linspace(0, 1, 5))]; q.add(tube(pts, [.38, .28, .24, .2, .16], 8), BARK); top = np.array(pts[-1]); cs = []
    for i in range(7): a = i / 7 * 6.283; e = top + [math.cos(a) * r.uniform(1.3, 2.4), math.sin(a) * r.uniform(1.3, 2.4), r.uniform(.8, 2.6)]; q.add(tube([top - [0, 0, .5], (top + e) / 2 + [0, 0, .1], e], [.13, .08, .03], 5), BARK)
    for i in range(130): d = r.normal(size=3); d /= np.linalg.norm(d); cs.append(top + [0, 0, 1.9] + d * [2.9, 2.9, 2.3] * r.uniform(.55, 1))
    return q, cards(cs, 1.9, 2, top + [0, 0, 1.2], (1.25, 1.25, 1), (.75, 1.15), seed, up=.4)
def fir(seed, h=10):
    r = np.random.default_rng(seed); q = Q(); q.add(tube([(0, 0, -.6), (0, 0, h * .9)], [.26, .04], 7), BARK); P, N, C, Ms, U, T = [], [], [], [], [], []
    for L in range(9):
        f = L / 8; z = h * (.13 + .80 * f); R = (1 - f) ** .8 * 2.7 + .35; n = 9 if L < 6 else 6
        for i in range(n): # drooping boughs made of folded cards
            a = (i + r.random() * .6) / n * 6.283 + L; d = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-d[1], d[0], 0]); k = len(P); w = R * .62; t_ = r.uniform(.72, 1.1) * (.6 + .5 * f)
            for u, v in ((0, 0), (1, 0), (1, 1), (0, 1)): p = d * R * v * 1.05 + s * (u - .5) * w * 2 + np.array([0, 0, z + .5 - v * R * .42 - abs(u - .5) * .3]); P.append(p); nn = d * .55 + np.array([0, 0, .8]); N.append(nn / np.linalg.norm(nn)); C.append(np.ones(3) * .75 * t_ * (.55 + .5 * v)); Ms.append([.8, 0, 0, .25 * v]); U.append([(1 + .03 + u * .94) / 3, (1 - .02 - v * .95) / 2])
            T += [[k, k + 1, k + 2], [k, k + 2, k + 3]]
    return q, [np.array(x, 'f') for x in (P, N, C, Ms)] + [np.array(T, 'i'), np.array(U, 'f')]
def dead(seed, h=6.5, mat=None):
    r = np.random.default_rng(seed); q = Q(); m = mat or M('#4a3f3a', .95, 0, 7)
    def grow(p, d, L, R, lvl):
        pts = [p]; 
        for i in range(4): d = d + r.normal(0, .22, 3) + [0, 0, .05]; d /= np.linalg.norm(d); pts.append(pts[-1] + d * L / 4)
        q.add(tube(pts, np.linspace(R, R * .45, 5), 7 if lvl == 0 else 5), m)
        if lvl < 3:
            for i in range(3 if lvl < 2 else 2): b = d + r.normal(0, .75, 3) + [0, 0, .15]; b /= np.linalg.norm(b); grow(pts[r.integers(2, 5)], b, L * r.uniform(.5, .72), R * .48, lvl + 1)
    grow(np.array([0, 0, -.5]), np.array([0, 0, 1.]), h * .5, .30, 0); return q
def jungle(seed, h=14):
    r = np.random.default_rng(seed); q = Q(); pts = [(math.sin(t * 3 + seed) * .5, math.cos(t * 2) * .4, t * h * .8 - .6 * (t == 0)) for t in np.linspace(0, 1, 8)]; q.add(tube(pts, [.62, .42, .36, .33, .31, .29, .26, .2], 9), M('#8a7558', .95, 0, 7)); top = np.array(pts[-1]); cs = []
    for a in np.arange(0, 6.28, 1.05): q.add(tube([(math.cos(a) * 1.3, math.sin(a) * 1.3, -.5), (math.cos(a) * .5, math.sin(a) * .5, .8), (0, 0, 2.6)], [.2, .16, .05], 5), M('#8a7558', .95, 0, 7))
    for i in range(140): a, s = r.random() * 6.283, math.sqrt(r.random()); cs.append(top + [math.cos(a) * 4.6 * s, math.sin(a) * 4.6 * s, .6 + (1 - s * s) * 2.4 * r.random()])
    return q, cards(cs, 2.5, 2, top + [0, 0, -1], (1.5, 1.5, 1), (.6, 1.1), seed, up=.7)
def fern(seed):
    parts = []; r = np.random.default_rng(seed)
    for i in range(9):
        a = i * .698 + r.random() * .4; P, N, C, Ms, U, T = [], [], [], [], [], []; d = np.array([math.cos(a), math.sin(a), 0]); sd = np.array([-d[1], d[0], 0]); p = np.array([0, 0, .05]); el = 1.15; L = r.uniform(1.1, 1.6); t_ = r.uniform(.8, 1.2); n = 5
        for j in range(n + 1):
            f = j / n; u_ = -d * math.sin(el) + np.array([0, 0, math.cos(el)])
            for v in (-1, 0, 1): P.append(p + sd * v * .26); N.append(u_ * .8 + [0, 0, .3]); C.append(np.ones(3) * .75 * t_ * (.5 + .5 * f)); Ms.append([.6, 0, 0, .6 * f]); U.append([(1 + .012 + f * .97) / 3, (1 + .5 + v * .485) / 2])
            p = p + (d * math.cos(el) + np.array([0, 0, math.sin(el)])) * L / n; el -= .36
        for j in range(n):
            for v in (0, 1): k = j * 3 + v; T += [[k, k + 1, k + 4], [k, k + 4, k + 3]]
        N = np.array(N); N /= np.linalg.norm(N, axis=1)[:, None]; parts.append([np.array(x, 'f') for x in (P, N, C, Ms)] + [np.array(T, 'i'), np.array(U, 'f')])
    return merge(*parts)
# ---- barriers, 4 m long, facing +y ----
def fence(c='#a9764a', rails=(.45, .95)):
    q = Q(); m = M(c, .85, 0, 7); [q.add(box((.14, .14, 1.9), (x, -.1, .3), .02, 1), m) for x in (-1.9, 0, 1.9)]; [q.add(box((4.06, .06, .17), (0, 0, z), .015, 1), m) for z in rails]; return q
def posts():
    q = Q(); m = M('#c79a63', .85, 0, 7); rope = M('#e9dcc0', .9)
    for x in (-1, 1): q.add(tube([(x, 0, -.5), (x, 0, 1.05)], [.12, .10], 9), m); q.add(lathe([(0, .10), (.05, .07), (.06, 0)], 9, 'z'), M('#e3122c', .6)); at(q, x, 0, 1.05)
    for z in (.5, .85): q.add(tube([(t, 0, z - .10 * math.cos((t % 2) * math.pi - math.pi / 2 - math.pi / 2 + math.pi / 2) ** 2) for t in np.linspace(-2, 2, 13)], .03, 5), rope)
    return q
def iron():
    q = Q(); m = M('#1b1a20', .55, .5); [q.add(tube([(-2, 0, z), (2, 0, z)], .025, 5), m) for z in (.25, 1.15)]
    for x in np.linspace(-1.8, 1.8, 13): q.add(tube([(x, 0, .05), (x, 0, 1.35)], .016, 4), m); q.add(lathe([(0, .04), (.12, 0)], 4, 'z'), m); at(q, x, 0, 1.35)
    q.add(box((.36, .36, 1.5), (2, 0, .55), .04, 1), M('#6d6a74', .9, 0, 2)); q.add(box((.48, .48, .12), (2, 0, 1.33), .03, 1), M('#7b7883', .9, 0, 2)); return q
def rocks(c):
    q = Q(); r = np.random.default_rng(8)
    for x in np.linspace(-1.7, 1.7, 5): o = rough_ball(.55, r.integers(99), .5, 1.3, 2, (1.1, .8, .95)); q.add(o, M(c, .95, 0, 3), 40); at(q, x + r.normal(0, .08), -.25 + r.normal(0, .08), .25)
    return q
# ---- snow ----
def chalet(seed):
    q = Q(); w, d, h = 9.5, 8, 4.6; W_ = M('#8a5a38', .85, 0, 7); St = M('#b9b2a6', .9, 0, 2); q.box((-w / 2, -d / 2, -5), (w / 2, d / 2, 1.5), St); q.box((-w / 2, -d / 2, 1.5), (w / 2, d / 2, h), W_); rise = 3.0
    for s in (1, -1): q.raw([(s * w / 2, d / 2, h), (s * w / 2, -d / 2, h), (s * w / 2, 0, h + rise)], [[s, 0, 0]] * 3, [srgb(W_[:3])] * 3, [W_[3:7]] * 3, [[0, 2, 1]] if s > 0 else [[0, 1, 2]]); o = prism([(s * (d / 2 + 1.1), h - .82), (0, h + rise + .02), (0, h + rise + .4), (s * (d / 2 + 1.1), h - .42)], 'x', -w / 2 - 1.1, w / 2 + 1.1); q.add(o, M('#5a3c28', .9, 0, 7))
    glow = M('#ffcf7a', .3, 0, 0, .30)
    for s, ax in ((1, 'y'), (-1, 'y')):
        for x in (-3, 0, 3): q.add(box((1.3, .12, 1.3), (x, s * d / 2, 3.1), .02, 1), glow); q.add(box((1.5, .08, .12), (x, s * d / 2, 3.1), 0), DARKW); q.add(box((.12, .1, 1.5), (x, s * d / 2, 3.1), 0), DARKW)
    for s in (1, -1): [q.add(box((.1, 1.2, 1.3), (s * w / 2, y, z), .02, 1), glow) for y, z in ((-1.8, 3.1), (1.8, 3.1), (0, 5.4))]
    q.add(box((w + 1.2, 1.5, .18), (0, d / 2 + .7, 2.05), .03, 1), WOODP); [q.add(box((.10, .08, .9), (x, d / 2 + 1.38, 2.55), 0), DARKW) for x in np.linspace(-w / 2 - .5, w / 2 + .5, 15)]; q.add(box((w + 1.2, .12, .12), (0, d / 2 + 1.38, 3.0), .02, 1), DARKW); q.box((2.4, -1.6, h), (3.4, -.6, h + rise + 1.2), St); return q
def snowman():
    q = Q(); s = M('#f4f8ff', .8); [(q.add(rough_ball(r, i, .05, 2, 3), s), at(q, 0, 0, z)) for i, (r, z) in enumerate(((.75, .6), (.55, 1.55), (.38, 2.3)))]; q.add(lathe([(0, .06), (.42, 0)], 8, 'y'), M('#ff7a1a', .6)); at(q, 0, .34, 2.3)
    for x in (-.14, .14): q.add(sphere(.05, 8), 'black'); at(q, x, .34, 2.42)
    for z in (1.4, 1.65): q.add(sphere(.05, 8), 'black'); at(q, 0, .53, z)
    q.add(lathe([(0, .46), (.04, .46), (.04, .27), (.46, .25), (.46, 0)], 16, 'z'), M('#e3122c', .7)); at(q, 0, 0, 2.58); q.add(tube([(math.cos(a) * .36, math.sin(a) * .36, 2.02) for a in np.linspace(0, 6.283, 17)], .085, 7, False), M('#1565ff', .8)); [q.add(tube([(x * .5, 0, 1.6), (x * 1.0, .1, 1.95), (x * 1.3, .2, 2.15)], [.035, .025, .01], 5), DARKW) for x in (-1, 1)]; return q
def pylon():
    q = Q(); s = M('#3f4d5c', .5, .6); q.add(tube([(0, 0, -3), (0, 0, 16)], [.55, .34], 12), s); q.add(box((5.4, .4, .4), (0, 0, 16), .06, 1), s); [q.add(tube([(x, -.8, 15.7), (x, .8, 15.7)], .18, 8), M('#ffc21a', .5)) for x in (-2.4, 2.4)]; return q
def gondola(): q = Q(); q.add(subdiv(box((2.0, 2.3, 2.1), (0, 0, -2.6), .5, 2), 1), M('#e3122c', .25)); q.add(subdiv(box((2.04, 2.34, .9), (0, 0, -2.35), .3, 2), 1), PANE); q.add(tube([(0, 0, -1.6), (0, 0, 0)], .06, 6), 'steel'); return q
# ---- canyon ----
def cactus(seed):
    r = np.random.default_rng(seed); q = Q(); m = M('#5d8a4a', .8); h = r.uniform(3.4, 5)
    def arm(pts, R):
        o = tube(pts, R, 14); [setattr(v, 'co', v.co) for v in o.data.vertices[:0]]; q.add(o, m, 180); k = np.array(q.P[-1]); a = np.arange(len(k)); q.C[-1] = q.C[-1] * (.75 + .35 * (np.abs(np.sin(np.arctan2(q.N[-1][:, 1], q.N[-1][:, 0]) * 7)) ** .5))[:, None]; q.add(sphere(R, 12, (1, 1, .8)), m); at(q, *pts[-1])
    arm([(0, 0, -.4), (0, 0, h)], .34)
    for s in (1, -1): z = h * r.uniform(.35, .6); L = r.uniform(.8, 1.1); arm([(0, 0, z), (s * L * .6, 0, z + .05), (s * L, 0, z + .4), (s * L, 0, z + r.uniform(1.1, 1.8))], .22)
    return q
def strata(w, d, h, seed, c1='#c2552b', c2='#e39a5a'):
    """A flat-topped red rock with bands, built ring by ring."""
    import mathutils.noise as mn
    n, m = 56, 26; V, C = [], []; A, B, D = hexc(c1), hexc(c2), hexc('#8f3a20'); r = np.random.default_rng(seed); ledge = np.cumsum(r.random(m + 1) < .3) * .035
    for j in range(m + 1):
        f = j / m; z = h * f - 2; k = 1.18 - f * .22 - ledge[j] + .10 * (1 - f) ** 4
        for i in range(n): a = i / n * 6.283; p = Vector((math.cos(a) * 1.4 + seed, math.sin(a) * 1.4, z * .03)); e = k * (1 + .30 * mn.fractal(p, 1, 2, 3) + .06 * mn.fractal(Vector((math.cos(a) * 5, math.sin(a) * 5 + seed, z * .25)), 1, 2, 3)); V.append((math.cos(a) * w * e, math.sin(a) * d * e, z)); t = .5 + .5 * math.sin(z * .9 + mn.noise(p * 2) * 2 + seed); C.append((A * (1 - t) + B * t) * (1 if (j + seed) % 5 else .8))
    F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m) for i in range(n)]; V.append((0, 0, h - 1.6)); C.append(B); F += [(m * n + i, m * n + (i + 1) % n, len(V) - 1) for i in range(n)]
    o = obj_from(V, F); q = Q(); p, nn, t = arrays(o, 50); tree = {}; K = np.array(V); idx = np.array([np.argmin(((K - x) ** 2).sum(1)) for x in p]) if len(p) < 30000 else None; q.raw(p, nn, srgb(np.array(C)[idx]), np.tile(np.array([.95, 0, 3, 0], 'f'), (len(p), 1)), t); bpy.data.objects.remove(o); return q
def arch():
    import mathutils.noise as mn
    q = Q(); P = []; R = []
    for t in np.linspace(0, 1, 26): a = math.pi * t; P.append((math.cos(a) * 15.5, math.sin(a * 2) * .8, math.sin(a) ** .8 * 14 - 2)); R.append(4.6 - 1.9 * math.sin(a) + .5 * math.sin(t * 17))
    o = tube(P, R, 20); 
    for v in o.data.vertices: k = mn.fractal(v.co * .22, 1, 2, 4); n_ = v.normal.copy(); v.co += n_ * k * 1.3
    q.add(o, M('#cf6a38', .95, 0, 3), 60); z = q.P[-1][:, 2]; t = .5 + .5 * np.sin(z * 1.1 + q.P[-1][:, 0] * .15); q.C[-1] = srgb(hexc('#bb4f29') * (1 - t[:, None]) + hexc('#e8a468') * t[:, None]); return q
def saloon(seed, c, w=8):
    q = Q(); W_ = M(c, .9, 0, 7); q.box((-w / 2, -6, -3), (w / 2, 0, 4.2), W_); q.box((-w / 2 - .15, -.1, 0), (w / 2 + .15, .12, 6.4), W_); q.box((-w / 2 - .3, -.15, 6.3), (w / 2 + .3, .25, 6.6), DARKW); q.add(box((w + .6, 2.6, .16), (0, 1.3, 3.1), .03, 1), DARKW); q.add(box((w + .6, 2.6, .2), (0, 1.3, .1), .03, 1), WOODP); [q.add(box((.16, .16, 3), (x, 2.4, 1.6), .02, 1), DARKW) for x in np.linspace(-w / 2, w / 2, 4)]
    q.add(box((1.5, .1, 2.2), (0, .14, 1.3), .02, 1), M('#3c2a1e', .8)); [q.add(box((1.3, .1, 1.3), (x, .14, 1.7), .02, 1), PANE) for x in (-w * .32, w * .32)]; [q.add(box((1.1, .1, 1.2), (x, .14, 4.4), .02, 1), PANE) for x in (-w * .3, 0, w * .3)]; q.add(box((w * .7, .1, .8), (0, .2, 5.7), .02, 1), M('#f0dfb8', .8)); return q
def tower():
    q = Q(); [q.add(tube([(x * 1.9, y * 1.9, -2), (x * 1.5, y * 1.5, 7)], .14, 7), DARKW) for x in (-1, 1) for y in (-1, 1)]; [q.add(tube([(x * 1.75, -1.75, z), (x * -1.65, -1.65, z + 2.6)], .05, 5), DARKW) for x in (-1, 1) for z in (.5, 3.4)]; q.add(lathe([(7, 0), (7, 2.2), (11, 2.2), (11.1, 2.4), (12.8, .1), (13.1, 0)], 22, 'z'), WOODP, 30); [q.add(tube([(math.cos(a) * 2.22, math.sin(a) * 2.22, z) for a in np.linspace(0, 6.283, 25)], .05, 5, False), M('#3a3a3e', .5, .6)) for z in (7.6, 9, 10.4)]; return q
def tumble():
    r = np.random.default_rng(4); q = Q()
    for i in range(46):
        a = r.normal(size=3); a /= np.linalg.norm(a); b = np.cross(a, r.normal(size=3)); b /= np.linalg.norm(b); R = r.uniform(.75, 1.15); s = r.random() * 6; q.add(tube([(a * math.cos(t) + b * math.sin(t)) * R * (1 + .08 * math.sin(t * 5)) for t in np.linspace(s, s + 2.6, 9)], .028, 4, False), M('#b08a52' if i % 3 else '#8a6636', .95))
    return q
# ---- jungle ruins ----
OLD, MOSS = M('#a79f86', .95, 0, 2), M('#7f8a5c', .95, 0, 2)
def pyramid():
    q = Q(); n = 7
    for i in range(n): s = 20 - i * 2.5; z = i * 3.1; q.box((-s, -s, z - (6 if i == 0 else 0)), (s, s, z + 3.1), OLD if i % 2 else MOSS, 'u')
    for i in range(44): y = 20.4 + 3 - i * .53; q.box((-3, y - 1.1 - .6, i * .5), (3, y, i * .5 + .5), OLD, 'u')
    for s in (1, -1): q.box((s * 3.7 - .7, 3, 0), (s * 3.7 + .7, 22.9, 1.2), MOSS); [q.box((s * 3.7 - .7, 22 - i * 3.3, i * 3.1), (s * 3.7 + .7, 24.5 - i * 3.3, i * 3.1 + 1.6), OLD) for i in range(7)]
    z = n * 3.1; q.box((-4.6, -4.6, z), (4.6, 4.6, z + 5), OLD); q.box((-5.2, -5.2, z + 5), (5.2, 5.2, z + 6.2), MOSS); q.box((-1.3, 4.5, z), (1.3, 4.75, z + 3.3), M('#14110c', 1)); q.box((-2, -2, z + 6.2), (2, 2, z + 8), OLD); [(q.add(sphere(.5, 10), M('#ffb13a', .3, 0, 0, .6)), at(q, s * 3.2, 5.6, z + .5)) for s in (1, -1)]; return q
def idol():
    g, m = np.array([.60, .57, .48]), np.array([.42, .47, .30]); S = [ball((0, 0, 2.4), (1.5, 1.35, 2.1), g, k=.2), ball((0, .95, 3.1), (1.35, .5, .35), g, k=.15), ball((0, 1.35, 2.2), (.42, .5, .55), g, k=.12), ball((0, 1.1, 1.3), (.85, .45, .3), g, k=.1)] + [ball((s * 1.5, 0, 2.3), (.28, .5, .8), g, k=.1) for s in (1, -1)]
    def paint(P, N, C): C = mixc(C, m, step(.3, .9, N[:, 2]) * .8); e = np.minimum(np.hypot((abs(P[:, 0]) - .62) / .34, (P[:, 2] - 2.72) / .2), np.hypot(P[:, 0] / .6, (P[:, 2] - 1.33) / .09)); return mixc(C, (.1, .09, .07), (1 - step(.8, 1, e)) * (P[:, 1] > .5))
    q = Q(); blob(S, (-2.2, -1.8, -.4), (2.2, 2.2, 4.9), .075, 2600, paint, .95, 2, part=q); q.box((-2, -1.8, -3), (2, 2, .3), OLD); return q
def column(broken): q = Q(); h = 2.6 if broken else 6; q.box((-.9, -.9, -2), (.9, .9, .5), OLD); q.add(lathe([(.5, .62), (h * .5, .58), (h, .55), (h + .02, 0)], 14, 'z'), MOSS if broken else OLD, 30); (q.box((-.95, -.95, h), (.95, .95, h + .7), OLD) if not broken else None); return q
def torch(): q = Q(); q.add(tube([(0, 0, -.6), (0, 0, 2.2)], .09, 7), DARKW); q.add(lathe([(2.0, .12), (2.4, .3), (2.42, .22), (2.3, 0)], 10, 'z'), M('#4b4138', .8)); q.add(lathe([(2.3, .2), (2.55, .24), (2.9, .12), (3.2, 0)], 9, 'z'), M('#ff9a2a', .3, 0, 0, .9)); return q
# ---- volcano ----
def basalt(seed):
    r = np.random.default_rng(seed); q = Q()
    for i in range(-3, 4):
        for j in range(-3, 4):
            x, y = (i + j * .5) * .96, j * .84
            if math.hypot(x, y) > 2.9 + r.normal(0, .3): continue
            h = (3.4 - math.hypot(x, y)) * r.uniform(1, 2.3) + .4; o = prism([(math.cos(a) * .55 + x, math.sin(a) * .55 + y) for a in np.arange(0, 6.2, math.pi / 3) + math.pi / 6], 'z', -2, h); q.add(o, M(tuple(np.array([.20, .18, .19]) * r.uniform(.8, 1.3)), .85, 0, 3), 20)
    return q
def crystal(seed):
    r = np.random.default_rng(seed); q = Q()
    for i in range(7): h = r.uniform(1.2, 3.4); o = lathe([(-.6, .3), (h * .8, .34), (h, 0)], 6, 'z'); R = Matrix.Rotation(r.uniform(0, .6), 4, 'X'); o.data.transform(Matrix.Translation((r.normal(0, .5), r.normal(0, .5), 0)) @ Matrix.Rotation(r.random() * 6.28, 4, 'Z') @ R); q.add(o, M('#ff5a1a', .1, 0, 0, .25), 20)
    return q
# ---- tropical ----
def hut(seed, c):
    q = Q(); [q.add(tube([(x, y, -4), (x, y, 1.4)], .14, 7), LOG) for x in (-2.6, 0, 2.6) for y in (-2.2, 2.2)]; q.add(box((6.4, 6.6, .2), (0, .6, 1.4), .03, 1), WOODP); q.box((-2.6, -2.3, 1.5), (2.6, 2.1, 4), M(c, .85, 0, 7)); q.add(box((1.1, .1, 2), (0, 2.14, 2.5), .02, 1), M('#2c5f6e', .7)); [q.add(box((1, .1, .9), (x, 2.14, 2.9), .02, 1), PANE) for x in (-1.7, 1.7)]; [q.add(tube([(x, 3.7, 1.4), (x, 3.7, 3.9)], .08, 6), LOG) for x in (-2.9, 2.9)]
    r = np.random.default_rng(seed); T_ = np.array(hexc('#c9a25c'))
    for lay in range(4): # thatch in shaggy rings
        R0, z0, R1, z1 = 5.0 - lay * 1.15, 3.5 + lay * .85, 3.3 - lay * 1.0, 4.9 + lay * .85; n = 44
        for i in range(n): a, b = i / n * 6.283, (i + 1.3) / n * 6.283; k = r.uniform(.92, 1.06); P = [(math.cos(a) * R0 * k, math.sin(a) * R0 * k + .5, z0 - r.random() * .2), (math.cos(b) * R0 * k, math.sin(b) * R0 * k + .5, z0 - r.random() * .2), (math.cos(b) * max(.05, R1), math.sin(b) * max(.05, R1) + .5, z1), (math.cos(a) * max(.05, R1), math.sin(a) * max(.05, R1) + .5, z1)]; q.quad(*P, M(tuple(T_ * r.uniform(.7, 1.15)), .95))
    return q
def board(c): q = Q(); q.add(subdiv(box((.62, .09, 2.5), (0, 0, 1.25), .04, 2), 2), (1, 1, 1, .2, 0, 3, 0)); q.add(box((.1, .1, 2.2), (0, 0, 1.25), .02, 1), M(c, .3)); return q
def crab():
    r_ = np.array([.86, .20, .10]); S = [ball((0, 0, .75), (1.15, .8, .55), r_, k=.1)] + [bone((s * .9, .5, .7), (s * 1.5, .95, .9), .16, .14, r_, .08) for s in (1, -1)] + [ball((s * 1.6, 1.25, 1.0), (.36, .46, .3), r_ * 1.1, k=.06) for s in (1, -1)] + [bone((s * .8, y, .6), (s * 1.6, y * 1.3, .05), .11, .05, r_ * .85, .05) for s in (1, -1) for y in (-.5, -.15, .2)] + [bone((s * .3, .55, 1.1), (s * .34, .62, 1.5), .07, .06, r_, .04) for s in (1, -1)]
    q = Q(); blob(S, (-2.2, -1.2, -.15), (2.2, 2, 1.8), .05, 2600, None, .35, part=q)
    for s in (1, -1): q.add(sphere(.17, 12), M('#ffffff', .1)); at(q, s * .35, .64, 1.58); q.add(sphere(.09, 10), 'black'); at(q, s * .36, .76, 1.60)
    return q
# ---- farm ----
def barn():
    q = Q(); R = M('#b5301f', .85, 0, 7); wh = M('#f4efe2', .7); w, d, h = 11, 15, 5; q.box((-w / 2, -d / 2, -3), (w / 2, d / 2, h), R); prof = [(-w / 2 - .6, h - .5), (-w * .30, h + 2.9), (0, h + 4.4), (w * .30, h + 2.9), (w / 2 + .6, h - .5)]
    o = prism([(-w / 2, h), (-w * .30, h + 2.8), (0, h + 4.2), (w * .30, h + 2.8), (w / 2, h)], 'y', -d / 2, d / 2); q.add(o, R, 20)
    for a, b in zip(prof[:-1], prof[1:]): dx, dz = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dz); n_ = (-dz / L * .22, dx / L * .22); o = prism([a, b, (b[0] + n_[0], b[1] + n_[1]), (a[0] + n_[0], a[1] + n_[1])], 'y', -d / 2 - .7, d / 2 + .7); q.add(o, M('#4f5560', .6, .3), 20)
    y = d / 2 + .06; q.add(box((4.4, .12, 4.2), (0, y, 2.1), .02, 1), M('#96261a', .85, 0, 7)); 
    for (x0, z0, x1, z1) in ((-2.2, 0, 2.2, 4.2), (-2.2, 4.2, 2.2, 0), (-2.2, 4.2, 2.2, 4.2), (-2.2, 0, -2.2, 4.2), (2.2, 0, 2.2, 4.2), (0, 0, 0, 4.2)): q.add(tube([(x0, y + .1, z0), (x1, y + .1, z1)], .12, 4), wh)
    q.add(box((1.7, .12, 1.7), (0, y, 7), .02, 1), wh); q.add(box((1.3, .16, 1.3), (0, y, 7), .02, 1), M('#3a1a14', .8)); [q.add(box((.12, .12, h + 3), (x, y - .02, h / 2 - 1.5), 0), wh) for x in (-w / 2, w / 2)]; return q
def mill(): q = Q(); q.add(lathe([(-3, 3.5), (1, 3.3), (11, 2.3), (11.05, 2.7), (11.5, 2.7)], 24, 'z'), M('#f4ead4', .9, 0, 1), 30); q.add(lathe([(11.5, 2.6), (13, 2.1), (14.2, 1.1), (14.6, 0)], 24, 'z'), M('#8a4a2c', .85, 0, 7)); q.add(tube([(0, 1.5, 12.2), (0, 3.4, 12.2)], .28, 10), DARKW); q.add(box((1.3, .2, 2.3), (0, 3.28, 1.1), .03, 1), DARKW); [q.add(box((.9, .2, 1.1), (0, 3.05 - z * .09, z), .03, 1), PANE) for z in (4.8, 8.2)]; return q
def sails():
    q = Q()
    for a in range(4):
        R = np.array(Matrix.Rotation(a * math.pi / 2, 3, 'Y')).T.astype('f'); parts = [box((.16, .16, 8.4), (0, 0, 4.2), .02, 1)] + [box((1.9, .05, .07), (.95, 0, z), 0) for z in np.arange(1.6, 8.3, .75)] + [box((.07, .05, 6.8), (x, 0, 4.9), 0) for x in (.95, 1.9)]
        for o in parts: q.add(o, DARKW); q.P[-1] = q.P[-1] @ R; q.N[-1] = q.N[-1] @ R
        P = np.array([(0, .03, 1.6), (1.9, .03, 1.6), (1.9, .03, 8.2), (0, .03, 8.2)], 'f') @ R; c = M('#fbf3e0', .9); q.quad(*P, c); q.quad(*P[::-1], c)
    return q
def bale():
    q = Q(); o = lathe([(-.75, 0), (-.75, .3), (-.77, .6), (-.74, .95), (-.68, 1.15), (0, 1.2), (.68, 1.15), (.74, .95), (.77, .6), (.75, .3), (.75, 0)], 36, 'x'); q.add(o, M('#d9b04a', .95, 0, 7), 50); r = np.random.default_rng(1); q.C[-1] = q.C[-1] * (.75 + .35 * np.abs(np.sin(np.linalg.norm(q.P[-1][:, 1:], axis=1) * 22)))[:, None]; return q
def pumpkin(face):
    q = Q(); V = []; n, m = 40, 14
    o = sphere(1, 40); 
    for v in o.data.vertices: a = math.atan2(v.co.y, v.co.x); k = 1 - .10 * abs(math.cos(a * 5)) ** 6; v.co = Vector((v.co.x * .62 * k, v.co.y * .62 * k, v.co.z * .48 + .44))
    q.add(o, M('#f07a14', .5), 180); q.add(tube([(0, 0, .86), (.05, 0, 1.05), (.14, 0, 1.14)], [.08, .06, .05], 6), M('#5c7a2c', .8))
    if face:
        g = M('#ffd24a', .3, 0, 0, .9); R = lambda x, z: math.sqrt(max(0, .62 ** 2 - x * x)) * (1 - ((z - .44) / .48) ** 2) ** .5 + .012
        for tri in ([(-.34, .5), (-.10, .5), (-.22, .72)], [(.10, .5), (.34, .5), (.22, .72)], [(-.07, .38), (.07, .38), (0, .5)], [(-.38, .34), (-.2, .24), (-.14, .33)], [(-.2, .24), (0, .2), (-.05, .31)], [(0, .2), (.2, .24), (.06, .31)], [(.2, .24), (.38, .34), (.16, .33)]): P = [(x, R(x, z), z) for x, z in tri]; q.quad(P[0], P[1], P[2], P[0], g); q.quad(P[2], P[1], P[0], P[2], g)
    return q
def scarecrow(): q = Q(); q.add(tube([(0, 0, -.5), (0, 0, 2.3)], .06, 6), DARKW); q.add(tube([(-1, 0, 1.6), (1, 0, 1.6)], .05, 6), DARKW); blob([ball((0, 0, 1.35), (.26, .17, .42), np.array([.16, .35, .62]), k=.05)] + [bone((s * .2, 0, 1.6), (s * .8, 0, 1.58), .12, .10, np.array([.16, .35, .62]), .05) for s in (1, -1)], (-1.1, -.4, .7), (1.1, .4, 2), .04, 700, None, .9, part=q); q.add(sphere(.24, 14), M('#e2c48a', .9)); at(q, 0, 0, 2.15); q.add(lathe([(0, .5), (.03, .5), (.05, .26), (.34, .17), (.36, 0)], 14, 'z'), M('#8a6a3a', .9)); at(q, 0, 0, 2.3); return q
# ---- speedway ----
def flood():
    q = Q(); s = M('#c9ced6', .4, .7); [q.add(tube([(x, y, -1), (x * .55, y * .55, 26)], .13, 6), s) for x in (-.9, .9) for y in (-.9, .9)]; [q.add(tube([(.9 * (1 - z / 58), -.9 * (1 - z / 58), z), (-.9 * (1 - z / 58), .9 * (1 - z / 58), z + 2.6)], .06, 4), s) for z in np.arange(0, 24, 2.6)]; q.add(box((8, .5, 4.6), (0, .2, 28), .05, 1), M('#2a2f3a', .5, .4)); [(q.add(lathe([(0, .44), (.12, .40), (.14, 0)], 12, 'y'), M('#fff6dc', .2, 0, 0, .9)), at(q, x, .5, z)) for x in np.linspace(-3.3, 3.3, 6) for z in (26.6, 28, 29.4)]; return q
def control(): q = Q(); q.add(lathe([(-1, 3.4), (0, 3.2), (17, 2.3), (17.2, 5.2), (18, 5.6)], 28, 'z'), M('#eef1f5', .5, 0, 1), 30); q.add(lathe([(18, 5.5), (21.2, 6.2)], 28, 'z'), PANE, 30); q.add(lathe([(21.2, 6.5), (21.9, 6.5), (22.6, 3), (22.7, 0)], 28, 'z'), M('#1565ff', .4), 30); q.add(tube([(0, 0, 22), (0, 0, 30)], [.14, .03], 6), 'steel'); return q
def bus(c):
    q = Q(); q.add(subdiv(box((2.6, 9.5, 2.5), (0, 0, 1.75), .35, 2), 1), M(c, .25)); q.add(box((2.64, 8.2, .8), (0, 0, 2.15), .1, 2), PANE); q.add(box((2.0, .1, .9), (0, 4.72, 2.05), .05, 1), PANE); [(q.add(lathe([(-.16, 0), (-.16, .5), (.16, .5), (.16, 0)], 18, 'x'), 'tyre', 30), at(q, s * 1.2, y, .5)) for s in (1, -1) for y in (-3.2, 3.1)]; [(q.add(sphere(.17, 10), 'led'), at(q, s * .95, 4.68, 1.15)) for s in (1, -1)]; return q
# ---- space ----
HULL, PANEL = M('#dfe5ee', .35, .5), M('#123a8a', .2, .5)
def station():
    q = Q(); q.add(lathe([(-22, 0), (-22, 3), (-14, 5), (14, 5), (20, 3.5), (26, 1), (26.1, 0)], 28, 'z'), HULL, 30)
    for z in (-6, 6): q.add(tube([(math.cos(a) * 24, math.sin(a) * 24, z) for a in np.linspace(0, 6.2832, 65)], 2.5, 12, False), HULL); [q.add(tube([(0, 0, z), (math.cos(a) * 24, math.sin(a) * 24, z)], .7, 8), HULL) for a in np.arange(0, 6.2, math.pi / 3)]; [(q.add(box((.9, .5, .9), (0, 0, 0), .05, 1), M('#ffe2a0', .2, 0, 0, .7)), at(q, math.cos(a) * 26.4, math.sin(a) * 26.4, z)) for a in np.arange(0, 6.28, .26)]
    for s in (1, -1): q.add(box((34, .3, 9), (s * 46, 0, 0), .05, 1), PANEL); [q.add(box((.25, .5, 9.3), (s * 46 + x, 0, 0), 0), HULL) for x in np.linspace(-17, 17, 9)]; q.add(tube([(0, 0, 0), (s * 46, 0, 0)], .6, 8), HULL)
    return q
def satellite(): q = Q(); q.add(box((2.2, 2.2, 3), (0, 0, 0), .15, 2), M('#d9a93a', .3, .8)); [q.add(box((6, .12, 2.2), (s * 5, 0, 0), .02, 1), PANEL) for s in (1, -1)]; q.add(tube([(-2, 0, 0), (2, 0, 0)], .12, 6), HULL); q.add(lathe([(0, .1), (.3, 1.2), (.9, 2), (.95, 2), (.35, 1.2), (.06, 0)], 22, 'z'), HULL, 40); at(q, 0, 0, 1.8); return q
def beacon(): q = Q(); q.add(tube([(0, 0, -.5), (0, 0, 5)], [.2, .12], 8), HULL); q.add(lathe([(5, .3), (5.9, .3)], 12, 'z'), M('#35d6ff', .2, 0, 0, .8)); q.add(lathe([(5.9, .42), (6.1, .3), (6.15, 0)], 12, 'z'), HULL); return q
def deck(): q = Q(); q.box((-15, -12, -1.2), (15, 0, 0), M('#8f9bb0', .5, .5)); [q.add(tube([(x, -6, -1), (x * .3, -6, -12)], .5, 8), HULL) for x in (-11, 11)]; return q
# ---- haunted ----
def manor():
    w, g = M('#5b5468', .95, 0, 2), M('#ffb84a', .3, 0, 0, .55); q = Q(); rf = M('#2b2735', .8, 0, 7)
    def block(x, y, sx, sy, h, roof):
        q.box((x - sx, y - sy, -4), (x + sx, y + sy, h), w); q.box((x - sx - .3, y - sy - .3, h - .4), (x + sx + .3, y + sy + .3, h), M('#6e667c', .9, 0, 1)); A = [(x - sx - .5, y - sy - .5, h), (x + sx + .5, y - sy - .5, h), (x + sx + .5, y + sy + .5, h), (x - sx - .5, y + sy + .5, h)]; T = (x, y, h + roof)
        for i in range(4): q.quad(A[i], A[(i + 1) % 4], T, T, rf)
        for f in range(int(h // 4)):
            for s in (1, -1):
                for k in np.arange(-sx + 1.6, sx - 1, 2.7): lit = rng.random() < .55; q.add(box((1.1, .16, 1.9), (x + k, y + s * sy, 2.4 + f * 4), .05, 1), g if lit else PANE); q.add(box((1.3, .2, .12), (x + k, y + s * sy, 2.4 + f * 4), 0), M('#1d1a26', .8))
                for k in np.arange(-sy + 1.6, sy - 1, 2.7): lit = rng.random() < .5; q.add(box((.16, 1.1, 1.9), (x + s * sx, y + k, 2.4 + f * 4), .05, 1), g if lit else PANE)
    block(0, 0, 9, 6, 9, 6); block(-10, 2, 3.2, 3.2, 15, 9); block(10, 2, 3.2, 3.2, 12, 8); block(0, 5, 3, 2.6, 12, 7); q.add(box((2, .3, 3.2), (0, 7.7, 1.6), .1, 2), M('#2a1a14', .8)); return q
def grave(k):
    q = Q(); s = M('#8b8896', .95, 0, 2)
    if k == 0: q.add(prism([(-.45, -.5), (.45, -.5), (.45, .9), *[(math.cos(a) * .45, .9 + math.sin(a) * .45) for a in np.linspace(0, math.pi, 9)], (-.45, .9)], 'y', -.1, .1), s, 30)
    else: q.add(box((.22, .2, 1.9), (0, 0, .5), .03, 1), s); q.add(box((.95, .2, .22), (0, 0, .95), .03, 1), s); q.add(box((.7, .5, .3), (0, 0, 0), .04, 1), s)
    return q
def ghost():
    c = np.array([.86, .92, 1.]); S = [ball((0, 0, 1.9), (.95, .85, 1.0), c, k=.2), ball((0, 0, 1.1), (1.05, .95, .9), c, k=.3)] + [ball((math.cos(a) * .72, math.sin(a) * .66, .35), (.34, .34, .5), c, k=.12) for a in np.arange(0, 6.2, 1.047)] + [bone((s * .8, .3, 1.5), (s * 1.3, .9, 1.9), .22, .16, c, .15) for s in (1, -1)]
    q = Q(); blob(S, (-1.7, -1.3, -.3), (1.7, 1.5, 3.1), .06, 2400, None, .5, part=q); q.M[-1][:, 3] = .10
    for x, y, z, sq in ((-.33, .80, 2.12, (.16, .10, .25)), (.33, .80, 2.12, (.16, .10, .25)), (0, .93, 1.55, (.20, .10, .27))): q.add(sphere(1, 16, sq), M('#0b0b14', .4)); at(q, x, y, z)
    return q
def drone():
    q = Q(); d = M('#1d2236', .25, .5); q.add(subdiv(box((2.1, 1.5, 1.1), (0, 0, .95), .35, 2), 1), M('#f4f6fb', .2)); q.add(box((1.7, .2, .5), (0, .70, 1.05), .1, 2), d); [(q.add(sphere(.13, 10), M('#2fd0ff', .2, 0, 0, .9)), at(q, s * .42, .84, 1.07)) for s in (1, -1)]; q.add(subdiv(box((2.3, 1.7, .25), (0, 0, .42), .1, 1), 1), M('#ff2f9a', .2, 0, 0, .8))
    for s in (1, -1): q.add(lathe([(-.2, .0), (-.2, .46), (.2, .46), (.2, 0)], 16, 'x'), d, 30); at(q, s * .95, 0, .46)
    q.add(tube([(.6, -.4, 1.4), (.6, -.4, 2.3)], .03, 5), d); q.add(sphere(.1, 8), M('#ffd21f', .2, 0, 0, .9)); at(q, .6, -.4, 2.35); return q
def skycar(): q = Q(); q.add(subdiv(box((2.2, 5, .9), (0, 0, 0), .4, 2), 1), M('#232a44', .2, .6)); [(q.add(box((.7, .12, .2), (s * .7, 2.45, 0), .03, 1), M('#fff2d0', .2, 0, 0, .95)), q.add(box((.7, .12, .16), (s * .7, -2.45, .05), .03, 1), M('#ff2a3a', .2, 0, 0, .95))) for s in (1, -1)]; q.add(box((1.9, 3.6, .1), (0, 0, -.45), .03, 1), M('#2fd0ff', .2, 0, 0, .8)); return q
def lantern(): q = lamp(); return q

PACKS = {
    'cove': lambda: dict(hut_0=(hut(1, '#3fb8c4'), 12), hut_1=(hut(2, '#f2a65a'), 12), board=(board('#12182a'), 0), posts=(posts(), 0), crab=(crab(), 10), fern_0=(None, fern(1)), island=(boulder(5, 700), 0)),
    'harvest': lambda: dict(oak_0=oak(1), oak_1=oak(2, 9), barn=(barn(), 14), mill=(mill(), 10), sails=(sails(), 0), bale=(bale(), 8), pumpkin=(pumpkin(False), 8), scarecrow=(scarecrow(), 0), fence=(fence(), 8)),
    'thunder': lambda: dict(flood=(flood(), 0), control=(control(), 8), bus_0=(bus('#ffc21a'), 10), bus_1=(bus('#e3122c'), 10), bus_2=(bus('#1565ff'), 10)),
    'frost': lambda: dict(fir_0=fir(1), fir_1=fir(2, 12), chalet=(chalet(1), 14), snowman=(snowman(), 10), pylon=(pylon(), 0), gondola=(gondola(), 0), snowball=(Q().add(rough_ball(1.9, 3, .12, 1.4, 4), M('#eef5ff', .85, 0, 1)), 0)),
    'canyon': lambda: dict(cactus_0=(cactus(1), 8), cactus_1=(cactus(5), 8), butte_0=(strata(17, 13, 44, 1), 0), butte_1=(strata(10, 11, 62, 2), 0), butte_2=(strata(26, 16, 28, 3), 0), arch=(arch(), 0), saloon_0=(saloon(1, '#b98a5a'), 12), saloon_1=(saloon(2, '#8f5b3f', 7), 12), saloon_2=(saloon(3, '#d0b58a', 9), 12), tower=(tower(), 8), tumble=(tumble(), 0), rocks=(rocks('#d07a48'), 8)),
    'neon': lambda: dict(drone=(drone(), 8), skycar=(skycar(), 0)),
    'temple': lambda: dict(jungle_0=jungle(1), jungle_1=jungle(2, 17), fern_0=(None, fern(1)), pyramid=(pyramid(), 10), idol=(idol(), 12), column_0=(column(False), 8), column_1=(column(True), 8), torch=(torch(), 0), boulder=(boulder(9, 900), 0)),
    'hollow': lambda: dict(dead_0=(dead(1), 0), dead_1=(dead(4, 8), 0), manor=(manor(), 12), grave_0=(grave(0), 0), grave_1=(grave(1), 0), lanternpumpkin=(pumpkin(True), 6), ghost=(ghost(), 0), iron=(iron(), 0)),
    'magma': lambda: dict(basalt_0=(basalt(1), 8), basalt_1=(basalt(3), 8), crystal_0=(crystal(2), 0), dead_0=(dead(2, 6, M('#2a2422', .95, 0, 7)), 0), rocks=(rocks('#4a4040'), 8)),
    'orbit': lambda: dict(station=(station(), 0), satellite=(satellite(), 0), beacon=(beacon(), 0), deck=(deck(), 0), asteroid=(boulder(7, 900), 0)),
}
if __name__ == '__main__':
    import sys
    for name, make in PACKS.items():
        if sys.argv[1:] and name not in sys.argv[1:]: continue
        clean(); pk = Pack(); items = make()
        for n, v in items.items():
            a, b = v
            if isinstance(b, list): # a tree: trunk, then leaves
                if a is not None: P, N, C, Mm, T = a.weld(); pk.put(n, P, N, C, Mm, T)
                pk.put(n + '_leaf', b[0], b[1], b[2], b[3], b[4], None, None, b[5]); continue
            P, N, C, Mm, T = a.weld(); pk.put(n, P, N, C, Mm, T, shade(P, N, T, rays=b, dist=2, ground=0, floor=.4) if b else None)
        pk.save(f'../assets/lv_{name}.bin.gz')
