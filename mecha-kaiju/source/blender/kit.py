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
