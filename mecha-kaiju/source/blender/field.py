"""Builds a smooth body from simple shapes, then sculpts the surface. Works in game space: x left, y up, z forward."""
import numpy as np
def V(*a): return np.array(a, np.float32)
def cap(bone, a, b, r1, r2=None, c=0, k=None): return dict(t=0, bone=bone, a=V(*a), b=V(*b), r1=r1, r2=r1 if r2 is None else r2, c=c, k=k)
def ball(bone, a, r, c=0, k=None, rx=0., rz=0.): return dict(t=1, bone=bone, a=V(*a), r=V(*(r if hasattr(r, '__len__') else (r, r, r))), c=c, k=k, rx=rx, rz=rz)
def flip_name(n):
    import re; return re.sub(r'L(\d?)$', r'R\1', n)
def flip(p):
    q = dict(p); q['bone'] = flip_name(p['bone']); m = V(-1, 1, 1); q['a'] = p['a'] * m
    if p['t'] == 0: q['b'] = p['b'] * m
    else: q['rz'] = -p['rz']
    return q
def both(*ps): return [x for p in ps for x in (p, flip(p))]
def sd(p, P):
    if p['t'] == 0:
        ab = p['b'] - p['a']; h = np.clip(((P - p['a']) @ ab) / max(float(ab @ ab), 1e-6), 0, 1); return np.linalg.norm(P - p['a'] - h[..., None] * ab, axis=-1) - (p['r1'] + (p['r2'] - p['r1']) * h)
    q = P - p['a']
    if p['rx']: c, s = np.cos(p['rx']), np.sin(p['rx']); q = np.stack([q[..., 0], q[..., 1] * c + q[..., 2] * s, -q[..., 1] * s + q[..., 2] * c], -1)
    if p['rz']: c, s = np.cos(p['rz']), np.sin(p['rz']); q = np.stack([q[..., 0] * c + q[..., 1] * s, -q[..., 0] * s + q[..., 1] * c, q[..., 2]], -1)
    k0 = np.linalg.norm(q / p['r'], axis=-1); k1 = np.linalg.norm(q / (p['r'] * p['r']), axis=-1); return np.where(k1 > 1e-6, k0 * (k0 - 1) / np.maximum(k1, 1e-6), -p['r'].min())
def box_of(p, m):
    if p['t'] == 0: return np.minimum(p['a'] - p['r1'], p['b'] - p['r2']) - m, np.maximum(p['a'] + p['r1'], p['b'] + p['r2']) + m
    r = p['r'].copy()
    if p['rx'] or p['rz']: r[:] = r.max()
    return p['a'] - r - m, p['a'] + r + m
def grid(prims, vox, K):
    lo = np.min([box_of(p, vox * 3)[0] for p in prims], 0); hi = np.max([box_of(p, vox * 3)[1] for p in prims], 0); n = np.ceil((hi - lo) / vox).astype(int) + 1; F = np.full(n, 9, np.float32)
    for p in prims:
        k = K if p['k'] is None else abs(p['k']); cut = p['k'] is not None and p['k'] < 0; a, b = box_of(p, k + vox * 2); i0 = np.maximum(0, np.floor((a - lo) / vox).astype(int)); i1 = np.minimum(n, np.ceil((b - lo) / vox).astype(int) + 1); s = tuple(slice(x, y) for x, y in zip(i0, i1))
        P = np.stack(np.meshgrid(*[lo[i] + np.arange(i0[i], i1[i], dtype=np.float32) * vox for i in range(3)], indexing='ij'), -1); d = sd(p, P); f = F[s]
        if cut: h = np.maximum(k - np.abs(-d - f), 0) / k; F[s] = np.maximum(-d, f) + h * h * k * .25   # carves a hollow
        else: h = np.maximum(k - np.abs(d - f), 0) / k; F[s] = np.minimum(d, f) - h * h * k * .25
    return F, lo
def nets(F, lo, vox):
    S = F < 0; C = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; sl = lambda o: tuple(slice(a, (a - 1) or None) for a in o); cnt = sum(S[sl(c)].astype(np.int8) for c in C); act = (cnt > 0) & (cnt < 8); idx = np.argwhere(act); ID = np.full(act.shape, -1, np.int32); ID[act] = np.arange(len(idx)); acc = np.zeros((len(idx), 3), np.float32); w = np.zeros(len(idx), np.float32); vals = [F[sl(c)][act] for c in C]
    for i in range(8):
        for ax in range(3):
            if C[i][ax]: continue
            d = list(C[i]); d[ax] = 1; j = C.index(tuple(d)); a, b = vals[i], vals[j]; m = (a < 0) != (b < 0); t = np.where(m, a / np.where(m, a - b, 1), 0); p = np.array(C[i], np.float32)[None] + np.zeros((len(a), 3), np.float32); p[:, ax] += t; acc[m] += p[m]; w[m] += 1
    vert = lo + (idx + acc / w[:, None]) * vox; faces = []
    for ax in range(3):
        u, v = [(1, 2), (2, 0), (0, 1)][ax]; a = S; s0 = [slice(1, -1)] * 3; s0[ax] = slice(0, -1); s1 = [slice(1, -1)] * 3; s1[ax] = slice(1, None); A, B = S[tuple(s0)], S[tuple(s1)]; e = np.argwhere(A != B); base = e.copy()
        for q in (u, v): base[:, q] += 1
        g = lambda du, dv: ID[tuple((base - np.eye(3, dtype=int)[u] * du - np.eye(3, dtype=int)[v] * dv).T)]
        q = np.stack([g(1, 1), g(0, 1), g(0, 0), g(1, 0)], 1); inside = A[tuple(e.T)]; q[~inside] = q[~inside][:, ::-1]; faces.append(q)
    f = np.concatenate(faces); return vert.astype(np.float32), f[(f >= 0).all(1)]
# ---- patterns, all evaluated per point
def _h(i, s=0):
    i = i.astype(np.int64); n = i[..., 0] * 374761393 + i[..., 1] * 668265263 + i[..., 2] * 2147483647 + s * 974634777; n = (n ^ (n >> 13)) * 1274126177; return (((n ^ (n >> 16)) & 0xffffff) / 16777216.).astype(np.float32)
def noise(P, s=0):
    i = np.floor(P); f = P - i; f = f * f * (3 - 2 * f); o = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): o = o + _h(i + np.array([a, b, c]), s) * (f[:, 0] if a else 1 - f[:, 0]) * (f[:, 1] if b else 1 - f[:, 1]) * (f[:, 2] if c else 1 - f[:, 2])
    return o
def fbm(P, n=4, s=0):
    o, a, t = 0, .5, 0
    for i in range(n): o = o + a * noise(P, s + i); t += a; a *= .5; P = P * 2.03 + 7.3
    return o / t
def ridge(P, n=3, s=0): return 1 - np.abs(fbm(P, n, s) * 2 - 1)
def cells(P, s=0, jit=.85):
    """distance to the nearest plate edge (0 at the groove), and a random number per plate"""
    i = np.floor(P); d1 = np.full(len(P), 9, np.float32); d2 = d1.copy(); ident = np.zeros(len(P), np.float32)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for c in (-1, 0, 1):
                j = i + np.array([a, b, c]); q = j + .5 + (np.stack([_h(j, s), _h(j, s + 1), _h(j, s + 2)], -1) - .5) * jit - P; d = np.linalg.norm(q, axis=1); n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); ident = np.where(n, _h(j, s + 3), ident); d1 = np.where(n, d, d1)
    return d2 - d1, ident
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): return a + (b - a) * (t[:, None] if np.ndim(t) == 1 and np.ndim(a) != 1 or (np.ndim(t) == 1 and np.ndim(b) == 1 and len(np.shape(b)) == 1 and len(b) == 3) else t)
def hexc(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(np.float32)
def weights(prims, bones, P, channels=6, sharp=7):
    ix = {b: i for i, b in enumerate(bones)}; B = np.zeros((len(P), len(bones)), np.float32); Ch = np.zeros((len(P), channels), np.float32)
    for s in range(0, len(P), 60000):
        Q = P[s:s + 60000]; D = np.stack([sd(p, Q) for p in prims], 1); d = D - D.min(1, keepdims=True); W = np.exp(-d * sharp); C = np.exp(-d * 11)
        for i, p in enumerate(prims):
            if p['k'] is not None and p['k'] < 0: continue
            B[s:s + 60000, ix[p['bone']]] += W[:, i]; Ch[s:s + 60000, p['c']] += C[:, i]
    return B, Ch / Ch.sum(1, keepdims=True)
# ---- horns, claws, teeth: one sweep made twice, fine for the bake and light for the game
def sweep(at, d, L, r, bend=(0, 0, 0), n=8, seg=6, flat=1., pow=.8, ridge_=0., base=True):
    d = np.array(d, float); d /= np.linalg.norm(d); p = np.array(at, float); bend = np.array(bend, float); pts = []
    for i in range(seg + 1): pts.append((p.copy(), d.copy())); p = p + d * L / seg; d = d + bend / seg; d /= np.linalg.norm(d)
    up = np.array([1., 0, 0]) if abs(pts[0][1][1]) > .9 else np.array([0, 1., 0]); vs, fs = [], []
    for i, (q, e) in enumerate(pts):
        u = np.cross(e, up); u /= np.linalg.norm(u); v = np.cross(e, u); t = i / seg; rr = r * (1 - t) ** pow + .003; rr *= 1 + ridge_ * (abs(np.sin(t * 24)) - .5) * (1 - t)
        for j in range(n): a = j / n * 2 * np.pi; vs.append(q + u * np.cos(a) * rr * flat + v * np.sin(a) * rr)
    for i in range(seg):
        for j in range(n): a = i * n + j; b = i * n + (j + 1) % n; fs.append((a, b, b + n, a + n))
    if base: fs.append(tuple(range(n))[::-1])
    return np.array(vs, np.float32), fs
