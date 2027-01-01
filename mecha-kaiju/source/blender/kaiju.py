"""The monsters. Every shape, pattern and colour here is original to this game."""
import numpy as np
from field import *
R = np.random.RandomState
def skel(j):
    o = []
    for n, p in j.items():
        o.append((n, tuple(p)))
        if flip_name(n) != n: o.append((flip_name(n), (-p[0], p[1], p[2])))
    return o
def digits(bone, at, n, spread, d, L, r, c=3, curl=-.5, k=.07):
    """knuckled fingers or toes"""
    o = []
    for i in range(n):
        s = i - (n - 1) / 2; a = np.array(at) + np.array([s * spread, 0, -abs(s) * spread * .35]); e = np.array(d, float) + np.array([s * .16, 0, 0]); e /= np.linalg.norm(e); m = a + e * L * .55; e2 = e + np.array([0, curl, 0]); e2 /= np.linalg.norm(e2); b = m + e2 * L * .45
        o += [cap(bone, a, m, r * 1.02, r * .86, c, k), ball(bone, m, r * 1.06, c, k), cap(bone, m, b, r * .88, r * .7, c, k)]
    return o
def tips(bone, at, n, spread, d, L, r, curl, claw, cr, cd, cb, **o):
    """claws that sit exactly on the ends of those fingers"""
    out = []
    for i in range(n):
        s = i - (n - 1) / 2; a = np.array(at) + np.array([s * spread, 0, -abs(s) * spread * .35]); e = np.array(d, float) + np.array([s * .16, 0, 0]); e /= np.linalg.norm(e); m = a + e * L * .55; e2 = e + np.array([0, curl, 0]); e2 /= np.linalg.norm(e2); b = m + e2 * L * .38; out.append(horn(bone, b, e2 + np.array(cd), claw, cr, cb, **o))
    return out
BONE, DARK = ('#cdbf9c', '#5f4c34'), ('#16161a', '#3d3a3a')
def horn(bone, at, d, L, r, bend=(0, 0, 0), cols=BONE, ridge_=.0, glow=0., rough=.42, flat=1., n=7, seg=5, pow=.8, tipdark=True):
    a, b = hexc(cols[0]), hexc(cols[1]); at = np.array(at, float); dn = np.array(d, float); dn /= np.linalg.norm(dn)
    def paint(V): t = np.clip(np.linalg.norm(V - at, axis=1) / L, 0, 1); q = fbm(V * 9, 3); c = mix(b[None], a[None], (ss(0, .55, t) if tipdark else 1 - ss(0, .9, t))) * (.65 + .7 * q)[:, None]; return c, np.stack([np.full(len(V), glow / 4), np.full(len(V), rough), np.zeros(len(V))], 1)
    return dict(bone=bone, make=lambda res: sweep(at, d, L, r, bend, n if res == 1 else n * 3, seg if res == 1 else seg * 5, flat, pow, ridge_ if res == 3 else 0), paint=paint)
def pair(*ps):
    o = []
    for p in ps:
        o.append(p); m = p['make']; q = p['paint']; M = np.array([-1, 1, 1], np.float32)
        o.append(dict(p, bone=flip_name(p['bone']), make=lambda r, m=m: (lambda vf: (vf[0] * M, [f[::-1] for f in vf[1]]))(m(r)), paint=lambda V, q=q: q(V * M)))
    return o
def orb(bone, at, r, col, glow, sy=1.):
    def make(res):
        n, m = (10, 7) if res == 1 else (20, 14); vs = [np.array(at) + np.array([np.sin(t) * np.cos(a), np.cos(t) * sy, np.sin(t) * np.sin(a)]) * r for t in np.linspace(0, np.pi, m) for a in np.arange(n) / n * 2 * np.pi]; fs = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m - 1) for j in range(n)]; return np.array(vs, np.float32), fs
    return dict(bone=bone, make=make, paint=lambda V: (np.repeat(hexc(col)[None], len(V), 0), np.tile([glow / 4, .15, 0], (len(V), 1))))
def prism(bone, a, b, r, col, n=6):
    a, b = np.array(a, float), np.array(b, float); d = b - a; d /= np.linalg.norm(d); u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u); v = np.cross(d, u)
    def make(res):
        k = [0, .9, 1] if res == 1 else [0, .2, .4, .6, .8, .9, 1]; vs = []
        for t in k:
            for j in range(n): w = r * (.8 if t == 1 else 1) * (1 + (.06 * np.sin(t * 40 + j) if res == 3 else 0)); vs.append(a + (b - a) * t + (u * np.cos(j / n * 6.2832) + v * np.sin(j / n * 6.2832)) * w)
        fs = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(k) - 1) for j in range(n)]; fs.append(tuple((len(k) - 1) * n + j for j in range(n))); return np.array(vs, np.float32), fs
    L = np.linalg.norm(b - a)
    def paint(V): t = ((V - a) @ d) / L; q = fbm(V * 5, 4); c = np.array(col)[None] * (.45 + .9 * q)[:, None]; hot = ss(.34, .0, t) ; return mix(c, hexc('#ff3c06')[None], hot * .9), np.stack([hot * .5, np.full(len(V), .85), np.zeros(len(V))], 1)
    return dict(bone=bone, make=make, paint=paint, smooth=False)
def eyes(at, r, col, glow, bone='head'): return pair(orb(bone, at, r, col, glow))
def teeth(bone, n, x0, x1, z0, z1, y, up, L, r, arc=0., cols=BONE, jit=.35, seed=1):
    q = R(seed); o = []
    for i in range(n): t = i / max(1, n - 1); x = x0 + (x1 - x0) * t ** 1.6; o.append(horn(bone, (x, y + arc * np.sin(t * 3.14), z0 + (z1 - z0) * np.sin(t * 1.57)), (.18 * (1 - t), up, .12), L * (1 - jit + 2 * jit * q.rand()), r, (-.15, 0, -.1), cols, n=5, seg=3))
    return pair(*o)
def reptile(top, side, belly, plate, scale=5.5, big=2.6, amp=.05, glow=None, gcol='#ff3c06', stripes=0., wet=.55, seed=0, limb=None, spots=None):
    T, S, B_, P_ = map(hexc, (top, side, belly, plate)); G = hexc(gcol)
    def skin(P, N, Ch):
        plates, bel, soft = Ch[:, 1], Ch[:, 2], Ch[:, 3]; w1 = np.stack([fbm(P * 1.3, 2, 5), fbm(P * 1.3, 2, 8), fbm(P * 1.3, 2, 11)], 1) * .5
        e1, i1 = cells(P * scale + w1 * 2, seed); e2, i2 = cells(P * big + w1 * 2, seed + 9); e3, i3 = cells(P * scale * 1.9, seed + 4); rel = fbm(P * .9, 4, seed + 2)
        small = ss(0, .35, e1) ** .6; large = ss(0, .28, e2) ** .55; tiny = ss(0, .4, e3) ** .7
        scute = np.abs(((P[:, 1] * 2.3 - np.abs(P[:, 0]) * .5 + P[:, 2] * .8) % 1) - .5) * 2; scute = ss(1., .72, scute); wr = ridge(np.stack([P[:, 0] * 2.2, P[:, 1] * 7.5, P[:, 2] * 2.2], 1) + w1 * 3, 3, 3); fold = ridge(P * np.array([2.6, .8, 2.6]) + w1 * 2, 3, 7)
        body = np.clip(1 - plates - bel - soft, 0, 1); d = body * (small * amp + (fold - .5) * amp * 1.3) + plates * (large * amp * 2.1 + small * amp * .35) + bel * (scute * amp * 1.25 + tiny * amp * .25) + soft * (tiny * amp * .4 + (wr - .5) * amp * 1.2); d = d + (rel - .5) * amp * 2.4
        up = ss(-.5, .7, N[:, 1] * .8 - N[:, 2] * .35 + (rel - .5) * 1.2); c = mix(S[None], T[None], up); c = mix(c, B_[None], np.clip(bel * 1.15 + soft * .25, 0, 1)); c = mix(c, P_[None], np.clip(plates * 1.1, 0, 1)); ident = np.where(plates > .5, i2, i1)
        c = c * (.72 + .56 * ident)[:, None]
        if stripes: st = ss(.52, .66, fbm(np.stack([P[:, 0] * .7, P[:, 1] * 1.1, P[:, 2] * 2.4], 1) + w1, 3, 21)) * (1 - bel); c = mix(c, c * .28, st * stripes)
        groove = body * small + plates * large + bel * scute + soft * tiny; c = c * (.3 + .7 * groove)[:, None] * (.75 + .5 * fbm(P * 11, 3))[:, None]; rough = np.clip(wet + .3 * (1 - groove) + (rel - .5) * .3, .12, .95); g = np.zeros(len(P))
        if glow: g = glow(P, N, Ch, dict(e1=e1, e2=e2, rel=rel, w=w1)); c = mix(c, G[None], np.clip(g * 1.3, 0, 1)); d = d - g * amp * .7
        if spots: q = spots(P, N, Ch); c = mix(c, hexc(spots.col)[None], q); g = np.maximum(g, q * spots.glow)
        return d, c, np.stack([np.clip(g, 0, 1) * .5, rough, np.zeros(len(P))], 1)
    return skin

def caldera():
    bones = skel(dict(hips=(0, 2.35, -.3), chest=(0, 3.3, .35), head=(0, 3.95, 1.75), jaw=(0, 3.66, 1.9), armL=(1.35, 3.55, .75), foreL=(1.95, 2.3, .8), handL=(2., 1.1, 1.15), legL=(.95, 2.1, -.35), shinL=(1.2, 1.15, .05), footL=(1.2, .32, -.25), tail1=(0, 2.05, -1.4), tail2=(0, 1.55, -2.6), tail3=(0, 1.2, -3.7), tail4=(0, 1., -4.7)))
    hand = dict(at=(2.02, .92, 1.45), n=4, spread=.25, d=(.02, -.35, 1), L=.5, r=.14, curl=-.9); foot = dict(at=(1.2, .2, .45), n=3, spread=.34, d=(0, -.1, 1), L=.42, r=.19, curl=-.35)
    prims = [ball('hips', (0, 2.45, -.35), (1.22, 1.08, 1.2)), ball('hips', (0, 2.1, .25), (.95, .75, .7), 2), ball('chest', (0, 3.25, .5), (1.32, 1.12, 1.15)), ball('chest', (0, 2.9, .95), (1.02, .95, .72), 2), ball('chest', (0, 4.2, -.5), (1.72, 1.2, 1.62), 1), ball('hips', (0, 3.25, -1.25), (1.38, 1.05, 1.1), 1),
      cap('chest', (0, 3.75, .9), (0, 3.95, 1.65), .84, .6), cap('chest', (0, 3.25, 1.2), (0, 3.55, 1.85), .5, .36, 2)] + both(cap('chest', (.55, 3.45, 1.0), (.36, 3.85, 1.7), .42, .3), ball('chest', (.62, 3.35, 1.18), (.62, .45, .4), 2, .15)) + [
      ball('head', (0, 4.05, 1.98), (.6, .46, .66)), ball('head', (0, 3.9, 2.55), (.43, .29, .5), 3), ball('head', (0, 3.98, 2.88), (.33, .2, .22), 3, .1), ball('head', (0, 4.34, 1.8), (.52, .2, .55), 1, .12)] + both(ball('head', (.34, 4.24, 2.32), (.23, .12, .32), 1, .07, .25, -.3), ball('head', (.44, 3.92, 2.05), (.26, .3, .36), 3, .12), ball('head', (.16, 4.04, 3.05), (.055, .045, .07), 3, -.05), ball('head', (.43, 4.12, 2.42), (.09, .08, .1), 3, -.05)) + [
      ball('jaw', (0, 3.55, 2.35), (.46, .17, .66), 3, .07), ball('jaw', (0, 3.56, 2.86), (.3, .15, .22), 3, .1), ball('jaw', (0, 3.5, 1.9), (.48, .24, .42), 2, .14)]
    prims += both(ball('armL', (1.45, 3.55, .7), (.7, .72, .7), 1), cap('armL', (1.5, 3.4, .75), (1.93, 2.4, .8), .5, .4), ball('armL', (1.84, 3., .98), (.34, .48, .32)), ball('armL', (1.9, 2.95, .5), (.32, .5, .32)), ball('foreL', (1.98, 2.3, .74), (.4, .36, .42), 1, .12), cap('foreL', (1.97, 2.25, .82), (2., 1.3, 1.1), .42, .42), ball('foreL', (2.14, 1.85, .95), (.42, .58, .44), 1, .15), ball('handL', (2.02, 1.02, 1.2), (.46, .28, .42), 3), cap('handL', (1.68, 1.05, 1.2), (1.5, .85, 1.55), .15, .11, 3, .08),
      cap('legL', (.95, 2.15, -.35), (1.2, 1.25, .05), .78, .52), ball('legL', (1.15, 1.85, .05), (.55, .68, .5)), ball('shinL', (1.22, 1.22, .22), (.42, .36, .36), 1, .12), cap('shinL', (1.2, 1.12, .0), (1.2, .45, -.2), .48, .4), ball('shinL', (1.2, .9, -.28), (.38, .5, .34)), ball('footL', (1.2, .26, .05), (.52, .28, .68), 3))
    prims += both(*digits('handL', hand['at'], 4, .25, hand['d'], .5, .14, curl=-.9), *digits('footL', foot['at'], 3, .34, foot['d'], .42, .19, curl=-.35)) + [cap('tail1', (0, 2.3, -1.1), (0, 1.62, -2.5), .9, .64), cap('tail1', (0, 2.75, -1.1), (0, 2., -2.5), .5, .36, 1), cap('tail2', (0, 1.62, -2.5), (0, 1.22, -3.7), .62, .42), cap('tail2', (0, 1.9, -2.5), (0, 1.42, -3.7), .4, .26, 1), cap('tail3', (0, 1.22, -3.7), (0, 1., -4.6), .42, .33), ball('tail4', (0, 1., -5.1), (.74, .52, .7), 1), ball('tail4', (.45, 1.05, -5.25), (.45, .4, .45), 1, .12), ball('tail4', (-.45, 1.05, -5.25), (.45, .4, .45), 1, .12)]
    def lava(P, N, Ch, k):
        m = ss(.52, .66, fbm(P * .75, 3, 31) + Ch[:, 1] * .1 - Ch[:, 2] * .18 - Ch[:, 3] * .2 + np.exp(-((P[:, 1] - 4.6) ** 2 + P[:, 2] ** 2) * .12) * .12); return ss(.085, .015, np.where(Ch[:, 1] > .5, k['e2'] * .8, k['e1'] * .75)) * m
    q = R(3); parts = []
    for i in range(135):
        a = q.rand() * 6.283; s = .42 + q.rand() ** .5 * 1.42; x, z = np.cos(a) * s * .98, -.62 + np.sin(a) * s * 1.08; rim = np.exp(-((s - .8) ** 2) * 9); y = 4.3 + np.sqrt(max(0, 1 - (s / 2.) ** 2)) * .95; h = .3 + rim * (.8 + q.rand() * .6) + q.rand() * .28; l = .3 * s; g = hexc('#6a6e76') * (.35 + q.rand() * .8); parts.append(prism('hips' if z < -1.35 else 'chest', (x, y - .5, z), (x + np.cos(a) * l * h, y + h * .85, z + np.sin(a) * l * h), .15 + q.rand() * .08, g))
    parts.append(orb('chest', (0, 5.0, -.62), .62, '#ff6a1e', 3.2, .6)); K = ('#8a8076', '#2d2926')
    parts += eyes((.44, 4.13, 2.5), .075, '#ffb734', 4) + pair(horn('head', (.44, 4.34, 1.7), (.75, .35, -.4), 1.35, .21, (.1, 1, .45), K, .12, seg=8), horn('head', (.56, 4.1, 1.55), (1, -.02, -.3), .8, .15, (0, .5, .5), K, .1), horn('head', (.6, 3.9, 1.7), (1, -.35, -.1), .5, .11, (0, .3, .4), K, .1), horn('jaw', (.33, 3.6, 2.72), (.35, 1, .45), .66, .1, (-.25, .4, -.5)), horn('head', (0.12, 4.2, 2.8), (.1, 1, .25), .3, .09, (0, 0, -.4), K, .1))
    parts += teeth('head', 8, .4, .05, 2.05, 3.0, 3.74, -1, .17, .042, seed=2) + teeth('jaw', 7, .38, .08, 2.1, 2.95, 3.66, 1, .15, .04, seed=3)
    parts += pair(*tips('handL', claw=.5, cr=.1, cd=(0, -.1, 0), cb=(0, -.7, -.1), cols=DARK, ridge_=.03, **hand), *tips('footL', claw=.42, cr=.13, cd=(0, .05, 0), cb=(0, -.5, 0), cols=DARK, **foot), horn('handL', (1.5, .86, 1.52), (-.3, -.7, .6), .42, .09, (0, -.4, 0), DARK), *[horn('armL', (1.9 - i * .02, 3.98 - i * .34, .62), (1, .75 - i * .35, -.1), .5 - i * .05, .15, (0, .4, -.2), K, .1) for i in range(3)], horn('foreL', (2.28, 2.2, .55), (.6, .5, -.9), .62, .14, (0, .5, 0), K, .1))
    parts += [horn('tail4', (np.cos(a) * .55, 1 + np.sin(a) * .34, -5.2), (np.cos(a), np.sin(a), -.3), .62, .16, (0, 0, -.3), K, .1) for a in np.arange(9) / 9 * 6.283] + [horn('tail1' if i < 3 else 'tail2', (0, 3.0 - i * .24, -1.75 - i * .4), (0, 1, -.55), .6 - i * .05, .2, (0, 0, -.4), K, .1, flat=.55) for i in range(6)]
    return dict(bones=bones, prims=prims, parts=parts, skin=reptile('#39363a', '#4a3b34', '#a06a44', '#3a3a40', 5.2, 2.3, .055, lava, '#ff3c06', wet=.62), H=6.8, k=.26, meta=dict(glow='#ff5a14'))

def sheet(bones_w, fn, paint, nu, nv, t=.035):
    """a wing skin with two sides and a real edge"""
    def make(res):
        a, b = (nu, nv) if res == 1 else (nu * 4, nv * 5); U, W = np.meshgrid(np.linspace(0, 1, a + 1), np.linspace(0, 1, b + 1), indexing='ij'); P = fn(U.ravel(), W.ravel(), res == 3).reshape(a + 1, b + 1, 3); N = np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1)); N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9; th = (t * (1 - .75 * np.maximum(U, W)))[..., None]; top, bot = (P + N * th).reshape(-1, 3), (P - N * th).reshape(-1, 3); n = (a + 1) * (b + 1); I = lambda i, j: i * (b + 1) + j; fs = []
        for i in range(a):
            for j in range(b): q = (I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1)); fs += [q, tuple(k + n for k in q[::-1])]
        for i in range(a): fs += [(I(i + 1, 0), I(i, 0), I(i, 0) + n, I(i + 1, 0) + n), (I(i, b), I(i + 1, b), I(i + 1, b) + n, I(i, b) + n)]
        for j in range(b): fs += [(I(0, j), I(0, j + 1), I(0, j + 1) + n, I(0, j) + n), (I(a, j + 1), I(a, j), I(a, j) + n, I(a, j + 1) + n)]
        make.uv = (np.tile(U.ravel(), 2), np.tile(W.ravel(), 2), np.repeat([1, 0], n)); return np.concatenate([top, bot]).astype(np.float32), fs
    return dict(bone=None, make=make, paint=lambda V: paint(V, *make.uv), weights=lambda V: bones_w(*make.uv[:2]))
def sheets(w, fn, paint, nu, nv, t=.035):
    a = sheet(w, fn, paint, nu, nv, t); M = np.array([-1, 1, 1], np.float32); m = a['make']
    return [a, dict(a, make=lambda r: (lambda vf: (vf[0] * M, [f[::-1] for f in vf[1]]))(m(r)), weights=lambda V: {flip_name(k): v for k, v in a['weights'](V).items()})]
def tree(bone, at, up, s, col):
    at, up = np.array(at, float), np.array(up, float); q = R(int(abs(at[0] * 97 + at[2] * 131) * 10) % 9999); ph = q.rand() * 6
    def make(res):
        vs, fs = [], []; n = 6
        for j in range(5): vs.append(at + np.array([np.cos(j * 1.257), 0, np.sin(j * 1.257)]) * .05 * s - up * .1)
        vs.append(at + up * s * .7); fs += [(j, 5, (j + 1) % 5) for j in range(5)]
        for k in range(4):
            b = len(vs); y = .22 + k * .2; r = .34 - k * .075; m = n * 2
            for j in range(m): a = j / m * 6.2832 + ph + k; rr = r * (1 if j % 2 else .5); vs.append(at + up * s * (y - (.06 if j % 2 else -.03)) + np.array([np.cos(a), 0, np.sin(a)]) * rr * s)
            vs.append(at + up * s * (y + .34)); vs.append(at + up * s * (y + .05)); fs += [(b + j, b + m, b + (j + 1) % m) for j in range(m)] + [(b + (j + 1) % m, b + m + 1, b + j) for j in range(m)]
        return np.array(vs, np.float32), fs
    def paint(V): t = np.clip(((V - at) @ up) / (s * 1.1), 0, 1); rad = np.linalg.norm((V - at) - np.outer((V - at) @ up, up), axis=1) / s; c = mix((hexc(col) * .45)[None], (hexc(col) * 1.35)[None], ss(.05, .3, rad) * .6 + t * .4); c[t < .12] = hexc('#3a2a1c'); return c * (.7 + .6 * noise(V * 14))[:, None], np.tile([0, .95, 0], (len(V), 1))
    return dict(bone=bone, make=make, paint=paint, smooth=False)

def squall():
    bones = skel(dict(hips=(0, 2.45, -.25), chest=(0, 3.6, .15), head=(0, 4.75, .8), jaw=(0, 4.55, .95), legL=(.5, 2.2, -.15), shinL=(.74, 1.3, .2), footL=(.74, .28, -.1), wingL1=(.75, 4.05, -.1), wingL2=(2.9, 4.55, -.35), tail1=(0, 2.1, -.9), tail2=(0, 1.75, -2), tail3=(0, 1.5, -3.2), tail4=(0, 1.4, -4.4)))
    ft = dict(at=(.74, .14, .2), n=3, spread=.15, d=(0, -.08, 1), L=.36, r=.075, curl=-.3)
    prims = [ball('hips', (0, 2.5, -.25), (.56, .66, .58)), ball('hips', (0, 2.6, .12), (.4, .6, .36), 2), ball('chest', (0, 3.55, .1), (.92, .95, .76)), ball('chest', (0, 3.35, .5), (.6, .8, .42), 2), ball('chest', (0, 3.9, -.25), (.95, .6, .55), 1), cap('chest', (0, 4.05, .3), (0, 4.65, .75), .52, .4), cap('chest', (0, 3.9, .6), (0, 4.45, .95), .3, .24, 2),
      ball('head', (0, 4.86, 1.05), (.46, .32, .6)), ball('head', (0, 4.78, 1.68), (.3, .17, .5)), ball('head', (0, 4.83, 2.05), (.2, .1, .2), 1, .1), ball('head', (0, 5.05, .9), (.32, .16, .5), 1, .1), ball('jaw', (0, 4.5, 1.5), (.28, .1, .6), 3, .05), ball('jaw', (0, 4.52, 1.05), (.34, .17, .3), 3, .1)]
    prims += both(ball('chest', (.42, 3.65, .55), (.46, .42, .34), 0, .14), ball('head', (.3, 5., 1.25), (.17, .09, .34), 1, .06, .15, -.35), ball('head', (.38, 4.9, 1.38), (.08, .07, .12), 3, -.04), cap('head', (.36, 4.95, 1.0), (.85, 5.25, .1), .2, .1, 1), cap('head', (.85, 5.25, .1), (1.05, 5.75, -.7), .1, .03, 1), cap('head', (.38, 4.72, 1.), (.8, 4.6, .25), .15, .05, 1),
      cap('wingL1', (.6, 4., .0), (1.5, 4.25, .05), .4, .27), cap('wingL1', (1.5, 4.25, .05), (2.9, 4.6, -.02), .26, .17), ball('wingL1', (1.1, 4.3, .1), (.5, .3, .3), 0, .15), ball('wingL2', (2.9, 4.6, -.02), (.22, .2, .22), 1, .1), cap('wingL2', (2.9, 4.6, 0), (4.2, 4.6, -.35), .15, .09), cap('wingL2', (4.2, 4.6, -.35), (5.5, 4.2, -1.15), .09, .03),
      cap('legL', (.46, 2.35, -.2), (.74, 1.35, .2), .36, .2), ball('legL', (.58, 2., .05), (.27, .46, .28)), cap('shinL', (.74, 1.3, .2), (.74, .42, -.12), .18, .1), ball('shinL', (.74, 1.02, -.02), (.16, .32, .17)), ball('footL', (.74, .2, .0), (.15, .12, .24), 3))
    prims += both(*digits('footL', ft['at'], 3, .15, ft['d'], .36, .075, curl=-.3, k=.05)) + [cap('tail1', (0, 2.3, -.6), (0, 1.8, -2), .44, .27), cap('tail2', (0, 1.8, -2), (0, 1.52, -3.2), .27, .17), cap('tail3', (0, 1.52, -3.2), (0, 1.42, -4.4), .17, .11), cap('tail4', (0, 1.42, -4.4), (0, 1.42, -6), .11, .04)]
    def sp(P, N, Ch): a = np.abs(P[:, 0]); rows = ss(.07, .03, np.abs((P[:, 2] * 2.6) % 1 - .5) * .38 + np.abs(a - (.5 + .18 * np.sin(P[:, 1] * 2))) * .9); return rows * (N[:, 2] < .35) * ((P[:, 1] > 1.2) & (a < 1)) + ss(.8, .86, noise(P * 9, 3)) * ss(.5, .9, Ch[:, 1]) * .6
    sp.col = '#9fe6ff'; sp.glow = .9
    def wing(U, W, fine): # hangs between the finger bones, scalloped along the back edge
        x = .55 + U * 4.95; y = 4.02 + np.sin(U * 2.3) * .62 - U * U * .55; z = .0 - U * U * 1.15; ch = (2.75 * (1 - U) ** .7 + .04) * (1 - .13 * np.abs(np.sin(U * 3.14 * 4))); bel = np.sin(W * 3.1) * .2 * (1 - U * .5); P = np.stack([x - W * .55 * U, y - W * ch * .68 + bel * .3, z - W * ch * .6 - bel], 1)
        if fine: P[:, 2] += (ridge(np.stack([U * 9 + W * 2, W * 5, U * 0], 1), 3, 2) - .5) * .05 + np.sin((U * 14 + W * 3) * 3.14) * .018 + ss(.16, .02, np.abs((U * 4.5 + W * .35) % 1 - .5)) * .07 * (1 - W * .7)
        return P.astype(np.float32)
    top, mid, lit, und = map(hexc, ('#12263f', '#2f6c9c', '#9fe6ff', '#7f9fb4'))
    def wp(V, U, W, side):
        v = ridge(np.stack([U * 9 + W * 2, W * 5, U * 0], 1), 3, 2); vein = ss(.9, .98, v); q = W * 5 + .6 * np.sin(U * 9); ring = ss(.5, .35, np.hypot((U * 10) % 1 - .5, (W - .52 - .1 * np.sin(U * 6)) * 5.5)) * (U > .08) * (U < .86); eye = ring - ss(.3, .18, np.hypot((U * 10) % 1 - .5, (W - .52 - .1 * np.sin(U * 6)) * 5.5)) * ring * .9; c = mix(top[None], mid[None], ss(.1, 1, W) * .8 + .2 * v); c = np.where(side[:, None] > .5, c, mix(und[None], mid[None], ss(.2, 1, W) * .7)); c = c * (.6 + .6 * fbm(np.stack([U * 20, W * 12, U * 0], 1), 3))[:, None]; g = np.clip(eye * .9 + vein * .12 + ss(.965, 1, W) * .6, 0, 1); return mix(c, lit[None], np.clip(eye + ss(.97, 1, W) * .7 + vein * .25, 0, 1)), np.stack([g * .45, np.full(len(V), .38), np.zeros(len(V))], 1)
    def ww(U, W): b = ss(.3, .62, U); c = (1 - ss(0, .16, U)) * .9; return {'chest': c, 'wingL1': (1 - b) * (1 - c), 'wingL2': b * (1 - c)}
    K = ('#0c1724', '#35516a'); C = ('#bfefff', '#2b5f86')
    parts = sheets(ww, wing, wp, 30, 9) + eyes((.36, 4.92, 1.42), .07, '#fff0a8', 4) + eyes((.33, 4.98, 1.18), .045, '#fff0a8', 3.5) + teeth('head', 9, .22, .03, 1.35, 2.18, 4.66, -1, .13, .024, seed=4, cols=('#e8f2f4', '#8fb0bd')) + teeth('jaw', 8, .2, .03, 1.35, 2.05, 4.58, 1, .12, .022, seed=5, cols=('#e8f2f4', '#8fb0bd'))
    parts += pair(*tips('footL', claw=.32, cr=.055, cd=(0, 0, 0), cb=(0, -.7, 0), cols=K, **ft), horn('wingL2', (2.92, 4.72, .1), (.15, .5, 1), .75, .09, (0, -1, .1), K), horn('wingL2', (3.05, 4.68, .05), (.6, .4, 1), .5, .07, (0, -.8, .1), K), horn('footL', (.74, .2, -.2), (0, -.3, -1), .3, .05, (0, -.5, 0), K))
    parts += [horn('chest' if i < 3 else 'hips' if i < 5 else 'tail1' if i < 9 else 'tail2', p, (0, 1, -1.1), L, .1, (0, .2, -.5), C, glow=.5, flat=.3) for i, (p, L) in enumerate([((0, 4.5, .05), .8), ((0, 4.35, -.45), .95), ((0, 3.85, -.72), .9), ((0, 3.3, -.72), .75), ((0, 2.85, -.75), .65), ((0, 2.6, -.95), .6), ((0, 2.42, -1.25), .55), ((0, 2.26, -1.6), .5), ((0, 2.1, -1.95), .45), ((0, 1.98, -2.35), .4)])] + [orb('tail4', (0, 1.42, -6.1), .12, '#dff6ff', 4, 1), horn('tail4', (.03, 1.45, -5.9), (.5, .5, -1), .55, .05, (0, 0, -.5), C, glow=1), horn('tail4', (-.03, 1.45, -5.9), (-.5, .5, -1), .55, .05, (0, 0, -.5), C, glow=1)]
    return dict(bones=bones, prims=prims, parts=parts, skin=reptile('#142a45', '#24507a', '#8fa9b4', '#0f1f36', 9, 4.2, .024, wet=.3, stripes=.55, spots=sp), H=6.4, k=.18, vox=.85, ext=.04, meta=dict(glow='#9fdcff'))

def mossback():
    bones = skel(dict(hips=(0, 2.35, -.55), chest=(0, 4.15, .1), head=(0, 4.95, 1.35), jaw=(0, 4.72, 1.6), armL=(1.65, 4.6, .35), foreL=(2.3, 2.95, .45), handL=(2.35, 1.25, .8), legL=(.85, 2.15, -.5), shinL=(1.18, 1.2, -.05), footL=(1.18, .3, -.35)))
    hd = dict(at=(2.36, 1.02, 1.15), n=3, spread=.3, d=(0, -.55, 1), L=.48, r=.17, curl=-.9); ft = dict(at=(1.18, .2, .45), n=3, spread=.28, d=(0, -.1, 1), L=.35, r=.15, curl=-.3)
    prims = [ball('hips', (0, 2.4, -.6), (1.12, 1., 1.)), ball('hips', (0, 3.05, -.3), (1.16, 1.05, 1.)), ball('hips', (0, 2.75, .3), (.88, .95, .6), 2), ball('chest', (0, 4.2, .05), (1.5, 1.25, 1.1)), ball('chest', (0, 5.05, -.55), (1.5, .95, 1.1), 1), ball('chest', (0, 5.5, -.35), (.9, .5, .8), 1), cap('chest', (0, 4.8, .5), (0, 5.05, 1.3), .72, .5), ball('head', (0, 5.2, 1.5), (.5, .48, .55)), cap('head', (0, 5.1, 1.75), (0, 4.9, 2.55), .36, .2, 3), ball('head', (0, 4.93, 2.66), (.2, .15, .14), 3, .06), ball('head', (0, 5.5, 1.45), (.42, .2, .42), 1, .1), ball('jaw', (0, 4.68, 2.1), (.25, .11, .55), 3, .06), ball('jaw', (0, 4.66, 1.7), (.34, .2, .35), 0, .12)]
    prims += both(ball('chest', (.62, 4.25, .88), (.66, .5, .4), 0, .16), ball('chest', (.95, 5., -.1), (.85, .68, .8), 1), cap('chest', (.5, 4.5, .9), (.3, 5., 1.4), .34, .26), ball('head', (.29, 5.36, 1.82), (.2, .09, .22), 1, .05, .2, -.35), ball('head', (.34, 5.2, 1.93), (.085, .075, .08), 3, -.04), ball('head', (.36, 5., 1.6), (.2, .28, .3)), ball('head', (.09, 4.98, 2.76), (.05, .045, .06), 3, -.03), ball('armL', (1.72, 4.68, .25), (.82, .82, .78), 1), cap('armL', (1.75, 4.5, .35), (2.27, 3.1, .45), .56, .4), ball('armL', (2.1, 3.85, .68), (.4, .62, .36)), ball('armL', (2.1, 3.75, .1), (.38, .62, .38)), cap('foreL', (2.28, 2.95, .45), (2.35, 1.5, .78), .46, .52), ball('foreL', (2.52, 2.3, .55), (.46, .82, .5)), ball('foreL', (2.3, 2.1, .25), (.42, .8, .36)), ball('handL', (2.36, 1.15, .9), (.52, .34, .42), 3),
      cap('legL', (.85, 2.15, -.5), (1.18, 1.3, -.05), .78, .5), ball('legL', (1.1, 1.85, -.05), (.52, .62, .46)), cap('shinL', (1.18, 1.2, -.05), (1.18, .45, -.32), .48, .36), ball('footL', (1.18, .25, -.02), (.46, .26, .62), 3))
    prims += both(*digits('handL', hd['at'], 3, .3, hd['d'], .48, .17, curl=-.9), *digits('footL', ft['at'], 3, .28, ft['d'], .35, .15, curl=-.3))
    D, B_, L_, M1, M2, SK = map(hexc, ('#2c2016', '#54402a', '#8b6f4a', '#3c5418', '#8fa338', '#3a2e27'))
    def skin(P, N, Ch):
        soft = Ch[:, 3]; w = np.stack([fbm(P * 1.1, 3, 5), fbm(P * 1.1, 3, 8) * .5, fbm(P * 1.1, 3, 11)], 1); S = np.array([5.5, .95, 5.5]); cl = ridge(P * S + w * 3.2, 3, 2); st = ridge(P * S * 3.1 + w * 8, 2, 7); tip = fbm(np.stack([P[:, 0] * 6, P[:, 1] * 1.7, P[:, 2] * 6], 1) + w * 3, 2, 14); ss2 = ridge(P * np.array([30, 3.2, 30]) + w * 14, 2, 17); fur = (cl - .62) * .2 + (st - .6) * .09 + (tip - .5) * .1 + (ss2 - .6) * .045; wr = ridge(P * np.array([4, 9, 4]) + w * 3, 3, 3)
        rel = fbm(P * .8, 4, 2); ms = ss(.28, .66, N[:, 1] * .55 + Ch[:, 1] * .5 + (rel - .5) * 1.5 - np.maximum(N[:, 2], 0) * .25 - soft); mb = fbm(P * 7, 4, 9); d = mix(fur, (wr - .5) * .05, np.clip(soft * 1.2, 0, 1)); d = mix(d, mb * .16 - .02, ms); c = mix(D[None], B_[None], ss(.45, .9, cl * .4 + st * .3 + ss2 * .3)); c = c * (.35 + 1.05 * ss(.3, .95, ss2 * .6 + st * .4))[:, None]; c = mix(c, L_[None], ss(.5, .85, tip) * .55 + Ch[:, 2] * .3); c = mix(c, SK[None] * (.6 + .7 * wr)[:, None], np.clip(soft * 1.3, 0, 1)); c = mix(c, mix(M1[None], M2[None], ss(.35, .7, mb)) * (.45 + .9 * mb)[:, None], ms); return d, c, np.stack([np.zeros(len(P)), np.clip(.92 - soft * .4, .4, .95), np.zeros(len(P))], 1)
    q = R(11); parts = []; n = 0
    while n < 62:
        x, z = q.uniform(-2.35, 2.35), q.uniform(-1.65, .55); pr = np.array([[x, y, z] for y in np.linspace(7, 4, 60)], np.float32); f = np.min([sd(p, pr) for p in prims if p['c'] in (0, 1)], 0); i = np.argmax(f < -.05)
        if f.min() > -.05 or pr[i][1] < 4.95: continue
        n += 1; s = .6 + q.rand() * .85; up = np.array([x * .13, 1, (z + .5) * .18 - .05]); up /= np.linalg.norm(up); parts.append(tree('armL' if x > 1.72 else 'armR' if x < -1.72 else 'chest', pr[i] - [0, .05, 0], up, s, ['#3c5e2c', '#4d6b2e', '#2d4f33', '#6b6a2a'][q.randint(4)]))
    W = ('#a8977a', '#4e3f2c'); parts += eyes((.345, 5.21, 1.96), .07, '#ffcf3a', 3.5)
    parts += pair(horn('head', (.34, 5.6, 1.35), (.75, 1, -.3), 1.55, .13, (.7, .25, .5), W, .1, seg=9), horn('head', (.72, 6.05, 1.24), (.1, 1, .7), .75, .075, (-.2, .5, 0), W, .1), horn('head', (1.08, 6.34, 1.16), (.9, .8, .3), .65, .07, (-.1, .9, 0), W, .1), horn('head', (1.35, 6.52, 1.2), (1, .1, .4), .5, .055, (0, .9, 0), W, .1), horn('jaw', (.2, 4.7, 2.42), (.5, 1, .35), .42, .065, (-.3, .3, -.2)), horn('jaw', (.24, 4.72, 2.15), (.5, 1, .2), .28, .05, (-.3, .3, -.2)))
    parts += teeth('head', 7, .24, .05, 1.85, 2.62, 4.82, -1, .11, .03, seed=7) + pair(*tips('handL', claw=1.25, cr=.13, cd=(0, 0, .1), cb=(0, -.75, -.35), cols=('#1a1614', '#4b4038'), ridge_=.04, seg=7, flat=.8, **hd), *tips('footL', claw=.4, cr=.1, cd=(0, .05, 0), cb=(0, -.5, 0), cols=DARK, **ft))
    return dict(bones=bones, prims=prims, parts=parts, skin=skin, H=7.4, k=.26, ext=.1, meta=dict(glow='#ffd24a'))

def longshore():
    bones = skel(dict(hips=(0, 3.1, -.5), chest=(0, 3.9, .35), head=(0, 4.85, 1.), jaw=(0, 4.5, 1.05), lure1=(0, 5.3, .9), lure2=(0, 6.4, 1.5), armL=(.95, 4.25, .7), foreL=(1.95, 3.15, .85), handL=(2., 1.95, 1.35), legL=(.8, 3.2, .05), shinL=(2.25, 3.3, .55), footL=(2.35, .2, 1.05), legL2=(.8, 3.2, -1.), shinL2=(2.25, 3.3, -1.6), footL2=(2.35, .2, -2.3), tail1=(0, 3.2, -1.5), tail2=(0, 3.3, -2.5)))
    def leg(s, z, f, e): L, S = 'legL' + s, 'shinL' + s; m = (2.34, 1.75, (z + f) * .5 + e * .5); return [cap(L, (.6, 3.2, z), (1.4, 3.42, z + f * .5), .4, .24), cap(L, (1.4, 3.42, z + f * .5), (2.25, 3.35, z + f), .25, .17, 1, .1), ball(S, (2.28, 3.38, z + f), (.26, .28, .27), 1, .08), cap(S, (2.28, 3.3, z + f), m, .2, .13, 1, .08), ball(S, m, (.15, .17, .15), 1, .06), cap(S, m, (2.35, .16, e), .13, .035, 1, .06)]
    prims = [ball('hips', (0, 3.15, -.75), (.8, .6, 1.05)), ball('hips', (0, 2.92, -.5), (.58, .48, .85), 2), ball('hips', (0, 3.55, -.95), (.78, .42, 1.05), 1), ball('chest', (0, 3.95, .3), (.82, .92, .68)), ball('chest', (0, 3.75, .7), (.52, .72, .36), 2), ball('chest', (0, 4.3, -.15), (.8, .68, .6), 1), ball('head', (0, 5., 1.), (.66, .5, .7)), ball('head', (0, 5.2, .7), (.64, .42, .62), 1, .15), ball('head', (0, 4.82, 1.5), (.58, .22, .42), 3, .12), ball('jaw', (0, 4.22, 1.42), (.6, .15, .74), 3, .05), ball('jaw', (0, 4.28, .95), (.52, .28, .42), 3, .12), ball('jaw', (0, 4.4, 1.35), (.46, .14, .6), 4, -.05), cap('lure1', (0, 5.45, .75), (0, 6.5, 1.05), .1, .05, 3), cap('lure2', (0, 6.5, 1.05), (0, 6.35, 2.3), .05, .028, 3)]
    prims += both(ball('head', (.42, 5.18, 1.45), (.2, .15, .2), 3, .08), ball('head', (.62, 5.05, 1.02), (.16, .14, .18), 3, .07), cap('armL', (.8, 4.25, .6), (1.9, 3.2, .85), .32, .2), ball('armL', (1.25, 3.95, .72), (.3, .3, .28)), ball('foreL', (1.95, 3.15, .85), (.24, .25, .24), 1, .08), cap('foreL', (1.95, 3.1, .85), (2., 2.2, 1.28), .2, .3, 1), ball('handL', (2.02, 1.82, 1.4), (.36, .58, .34), 1), *[cap('chest', (.25, 4.4 - i * .24, .82 - i * .03), (.82, 4.2 - i * .24, .25), .055, .05, 0, .07) for i in range(5)], *leg('', .05, .5, 1.05), *leg('2', -1., -.6, -2.3)) + [cap('tail1', (0, 3.25, -1.5), (0, 3.3, -2.5), .5, .3, 1), cap('tail2', (0, 3.3, -2.5), (0, 3.95, -3.5), .28, .07, 1)]
    def sp(P, N, Ch): a = np.abs(P[:, 0]); return ss(.5, .25, np.hypot((P[:, 2] * 3.2) % 1 - .5, (P[:, 1] - 3.28) * 5.)) * (a > .5) * (a < 1.1) * (P[:, 2] < .3) * (P[:, 2] > -1.9)
    sp.col = '#8ff0ff'; sp.glow = .9; C = ('#2b2140', '#6c5c86'); N_ = ('#f1ecf2', '#a79ab0'); parts = []
    for i in range(11): a = (i + .5) / 11 * 1.45; x = np.sin(a) * .56; z = .86 + np.cos(a) * 1.06; q = R(i); parts += pair(horn('jaw', (x, 4.3, z * .93 + .08), (x * .4, 1, .28), .42 + q.rand() * .42, .034, (-x * .4, .1, -.5), N_, n=5, seg=5, rough=.15), horn('head', (x * .97, 4.74, z * .9 + .06), (x * .25, -1, .25), .24 + q.rand() * .3, .03, (0, 0, -.3), N_, n=5, seg=4, rough=.15))
    parts += eyes((.5, 5.2, 1.58), .1, '#f6f2ff', 1.6) + eyes((.74, 5.07, 1.1), .065, '#f6f2ff', 1.6) + eyes((.3, 5.36, 1.45), .05, '#f6f2ff', 1.6)
    parts += pair(horn('handL', (1.84, 1.5, 1.48), (-.4, -.9, .45), 1.35, .2, (.6, -.1, .25), C, .04, seg=8, flat=.5, rough=.25, n=8), horn('handL', (2.24, 1.6, 1.48), (.45, -.9, .45), 1.2, .17, (-.85, -.1, .25), C, .04, seg=8, flat=.5, rough=.25, n=8), *[horn('chest', (.4 + i * .13, 4.82 - i * .3, -.35), (.8, .9 - i * .3, -.8), .75, .08, (0, .3, -.4), C, rough=.3) for i in range(4)], horn('shinL', (2.38, 3.56, .55), (.4, 1, .3), .75, .1, (0, 0, .3), C, rough=.3), horn('shinL2', (2.38, 3.56, -1.6), (.4, 1, -.4), .75, .1, (0, 0, -.3), C, rough=.3), *[horn('shinL' + s, (2.44, 2.9 - i * .42, a + b * i), (1, .3, 0), .3, .045, (0, .4, 0), C, n=5, seg=3) for s, a, b in (('', .6, .06), ('2', -1.65, -.09)) for i in range(4)])
    parts += [horn('hips', (0, 3.98 - i * .05, -.15 - i * .33), (0, 1, -.6), .6 - i * .04, .1, (0, .1, -.4), C, flat=.4, rough=.3) for i in range(6)] + [orb('lure2', (0, 6.2, 2.38), .2, '#d4fcff', 4)] + [horn('lure2', (np.cos(a) * .1, 6.08, 2.38 + np.sin(a) * .1), (np.cos(a) * .45, -1, np.sin(a) * .45), .75, .02, (0, -.2, .1), ('#b99cff', '#8ff0ff'), glow=1.2, n=4) for a in np.arange(7) * .9]
    return dict(bones=bones, prims=prims, parts=parts, skin=reptile('#4b3f68', '#9384a6', '#c9b6bd', '#33284c', 8, 3.4, .03, wet=.2, stripes=.5, spots=sp), H=6.9, k=.16, vox=.9, ext=.045, meta=dict(glow='#a77bff'))

def undertow():
    bones = skel(dict(hips=(0, 4.2, -1.), chest=(0, 6.6, .1), head=(0, 8.6, 1.9), jaw=(0, 8.1, 1.9), armL=(2.4, 7.3, .7), foreL=(3.6, 5., 1.), handL=(3.8, 2.7, 1.7), legL=(1.4, 3.7, -.9), shinL=(1.95, 2., -.2), footL=(1.95, .5, -.7), tail1=(0, 3.4, -2.8), tail2=(0, 2.4, -5.), tail3=(0, 1.7, -7.2), tail4=(0, 1.3, -9.2)))
    hd = dict(at=(3.82, 2.35, 2.2), n=4, spread=.36, d=(.02, -.5, 1), L=1., r=.2, curl=-.7); ft = dict(at=(1.95, .35, .6), n=3, spread=.48, d=(0, -.1, 1), L=.75, r=.27, curl=-.3)
    prims = [ball('hips', (0, 4.2, -.95), (1.85, 1.75, 1.7)), ball('hips', (0, 4.4, .1), (1.3, 1.6, 1.), 2), ball('chest', (0, 6.5, -.05), (2.25, 2.1, 1.65)), ball('chest', (0, 6.1, .85), (1.55, 1.75, 1.), 2), ball('chest', (0, 7.5, -.75), (2.25, 1.35, 1.35), 1), ball('hips', (0, 5.4, -1.2), (1.7, 1.5, 1.2), 1), cap('chest', (0, 7.5, .5), (0, 8.55, 1.75), 1.35, .92), cap('chest', (0, 6.9, 1.2), (0, 8., 2.1), .8, .6, 2), ball('head', (0, 8.95, 2.2), (.98, .68, 1.15)), ball('head', (0, 8.72, 3.5), (.68, .36, 1.15), 3), ball('head', (0, 8.78, 4.4), (.5, .27, .4), 3, .2), ball('head', (0, 9.35, 1.9), (.8, .36, 1.), 1, .2), ball('jaw', (0, 7.98, 3.3), (.72, .25, 1.35), 3, .1), ball('jaw', (0, 7.98, 4.3), (.48, .24, .35), 3, .15), ball('jaw', (0, 7.98, 2.1), (.86, .5, .75), 2, .25)]
    prims += both(ball('chest', (1., 6.95, 1.05), (1.02, .78, .6), 0, .25), cap('chest', (.9, 7.1, .9), (.5, 8.5, 1.9), .62, .45), ball('head', (.62, 9.24, 2.85), (.34, .17, .6), 1, .1, .18, -.35), ball('head', (.78, 9.03, 3.), (.13, .12, .17), 3, -.06), ball('head', (.72, 8.7, 2.3), (.4, .5, .6), 3, .2), ball('head', (.24, 9., 4.55), (.09, .07, .12), 3, -.05), *[cap('chest', (.75 + i * .1, 8.25 - i * .3, 1.75 - i * .22), (1.35 + i * .07, 7.7 - i * .3, .9 - i * .12), .12, .1, 3, .08) for i in range(4)],
      cap('chest', (1.75, 5.9, .55), (2.25, 5., 1.05), .42, .3), ball('chest', (2.25, 5., 1.05), (.34, .34, .34), 1, .1), cap('chest', (2.25, 5., 1.05), (1.6, 5.75, 1.8), .29, .24), ball('chest', (1.55, 5.85, 1.9), (.3, .24, .26), 3), ball('armL', (2.5, 7.35, .55), (1.1, 1.05, 1.05), 1), cap('armL', (2.55, 7.1, .7), (3.55, 5.2, 1.), .8, .55), ball('armL', (3.15, 6.25, 1.25), (.52, .85, .48)), ball('armL', (3.1, 6.15, .45), (.5, .85, .5)), ball('foreL', (3.62, 5., .95), (.6, .55, .6), 1, .15), cap('foreL', (3.6, 4.95, 1.), (3.8, 3.1, 1.6), .58, .6), ball('foreL', (3.95, 4.1, 1.1), (.55, 1., .6), 1), ball('handL', (3.8, 2.55, 1.8), (.66, .42, .6), 3),
      cap('legL', (1.4, 3.7, -.9), (1.95, 2.15, -.2), 1.2, .78), ball('legL', (1.85, 3.1, -.15), (.8, 1.05, .72)), ball('shinL', (1.98, 2.1, .05), (.6, .55, .5), 1, .15), cap('shinL', (1.95, 2., -.2), (1.95, .7, -.6), .7, .55), ball('footL', (1.95, .4, .05), (.76, .4, 1.05), 3))
    prims += both(*digits('handL', hd['at'], 4, .36, hd['d'], 1., .2, curl=-.7, k=.1), *digits('footL', ft['at'], 3, .48, ft['d'], .75, .27, curl=-.3, k=.1)) + [cap('tail1', (0, 3.8, -2.1), (0, 2.5, -5), 1.45, 1.05), cap('tail1', (0, 4.6, -2.2), (0, 3.1, -5), .85, .6, 1), cap('tail2', (0, 2.5, -5), (0, 1.75, -7.2), 1.05, .7), cap('tail2', (0, 3.1, -5), (0, 2.1, -7.2), .6, .42, 1), cap('tail3', (0, 1.75, -7.2), (0, 1.3, -9.2), .7, .42), cap('tail4', (0, 1.3, -9.2), (0, 1.2, -11), .42, .12)]
    def gl(P, N, Ch, k): a = np.abs(P[:, 0]); row = ss(.3, .12, np.hypot((P[:, 1] * 1.15 + P[:, 2] * .8) % 1 - .5, (a - 1.72 + .1 * (P[:, 1] - 6)) * .8)) * (P[:, 1] > 4.4) * (P[:, 1] < 8.) * (P[:, 2] > .0); veins = ss(.045, .005, k['e2'] * .8) * ss(.57, .7, fbm(P * .45, 3, 31) + Ch[:, 1] * .06 - Ch[:, 2] * .2); return np.maximum(row, veins * .0)
    q = R(5); parts = []; n = 0; C = ('#0e191b', '#3f5f60'); ALL = [p for p in prims if p['c'] in (0, 1)]
    while n < 130: # barnacles in clusters
        x, y, z = q.uniform(-3.4, 3.4), q.uniform(4.5, 10), 0; dirn = np.array([q.normal(), .6 + q.rand(), q.normal() - .6]); dirn /= np.linalg.norm(dirn); pr = (np.array([x, y, q.uniform(-2, 1)]) + np.outer(np.linspace(2.5, -2.5, 120), dirn)).astype(np.float32); D = np.stack([sd(p, pr) for p in ALL], 1); f = D.min(1); i = int(np.argmax(f < 0))
        if f.min() > 0 or i == 0 or pr[i][1] < 4.4: continue
        b = ALL[int(D[i].argmin())]['bone']
        if b in ('jaw', 'head', 'handL', 'handR') or 'leg' in b: continue
        for j in range(q.randint(2, 5)): s = .07 + q.rand() * .13; o = np.cross(dirn, q.normal(size=3)) * .22; parts.append(horn(b, pr[i] + o - dirn * .08, dirn, s * 2, s, (0, 0, 0), ('#b9b6a0', '#55594d'), .3, rough=.9, n=6, seg=2, pow=.35))
        n += 3
    parts += eyes((.8, 9.05, 3.06), .125, '#7dffe0', 4.5) + eyes((.82, 8.98, 2.55), .085, '#7dffe0', 4) + eyes((.8, 8.9, 2.15), .07, '#7dffe0', 4) + teeth('head', 12, .68, .1, 2.6, 4.72, 8.48, -1, .5, .085, seed=9, jit=.5) + teeth('jaw', 11, .64, .1, 2.6, 4.55, 8.14, 1, .5, .085, seed=10, jit=.5)
    parts += pair(*tips('handL', claw=.95, cr=.145, cd=(0, 0, .1), cb=(0, -.8, -.2), cols=C, ridge_=.03, **hd), *tips('footL', claw=.6, cr=.18, cd=(0, .05, 0), cb=(0, -.5, 0), cols=C, **ft), *[horn('head', (.45 + i * .12, 9.5 - i * .14, 1.45 - i * .12), (.45 + i * .2, .9 - i * .2, -1), 2.2 - i * .25, .17, (0, .35, -.4), C, .06, flat=.5, seg=8) for i in range(5)], *[horn('foreL', (4.25, 5.1 - i * .5, .8 + i * .1), (1, .7, -.6), 1. - i * .12, .15, (0, .4, -.2), C, .06, flat=.45) for i in range(4)])
    F_ = ('#c0705c', '#2c2a2c'); parts += pair(*[horn('chest', (.9 + .35 * np.sin(i * .5), 8.9 - i * .42, .25 - i * .05), (1, .75 - i * .32, -.75), 2.3 - abs(i - 2) * .22, .34, (.1, .1, -.5), F_, .14, glow=.0, flat=.16, n=8, seg=7) for i in range(6)], *[horn('chest', (1.62 - i * .1, 5.9 - i * .05, 1.98 + i * .06), (-.35 + i * .25, -.55, 1), .55, .085, (0, -.8, -.2), C, seg=5) for i in range(3)])
    parts += [horn('tail4', (0, 1.25, -10 - .2 * i), (sx, .12, -1), 2.1 - i * .2, .4, (-sx * .5, 0, -.5), F_, .12, flat=2.2, n=8, seg=6) for i in range(2) for sx in (.55, -.55)]
    parts += [horn('chest', (x, 7.6, z), (x * .1, -1, .1), 1.6 + q.rand() * 1.5, .1, (q.normal() * .2, -.3, .1), ('#5b6f2c', '#2b3a1a'), .2, rough=.35, flat=.25, n=5, seg=8) for x, z in [(s * (1.3 + q.rand()), .9 - q.rand() * .6) for s in (-1, 1) for _ in range(7)]]
    return dict(bones=bones, prims=prims, parts=parts, skin=reptile('#3a4a48', '#70807a', '#c2b9a4', '#4a5550', 3.3, 1.45, .075, gl, '#38f0cc', wet=.24, stripes=.75), H=10.5, k=.42, vox=1.75, ext=.13, meta=dict(glow='#2fd9b6'))
