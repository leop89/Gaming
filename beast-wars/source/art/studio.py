"""Turns a list of shapes into a game-ready beast: skin from a distance field, hair/horn/cloth as separate
pieces, one unwrapped mesh, and two painted textures (colour; and ink line, shade, shine).
Game space: x is the beast's left, y up, z forward."""
import bpy, numpy as np, os, json, time
from field import V, cap, ball, noise, fbm, ridge, sd, nets, grid
BONE = dict(hips=0, chest=1, head=2, uaL=3, faL=4, uaR=5, faR=6, thL=7, shL=8, ftL=9, thR=10, shR=11, ftR=12, t1=13, t2=14, exL=15, exR=16, jaw=17)
MIR = {3: 5, 4: 6, 5: 3, 6: 4, 7: 10, 8: 11, 9: 12, 10: 7, 11: 8, 12: 9, 15: 16, 16: 15}
M3 = np.array([-1, 1, 1], np.float32)
def flip(p):
    q = dict(p); q['bone'] = MIR.get(p['bone'], p['bone']); q['a'] = p['a'] * M3
    if p['t'] == 0: q['b'] = p['b'] * M3
    else: q['rz'] = -p['rz']
    return q
def both(*ps): return [x for p in ps for x in (p, flip(p))]
norm = lambda v: np.asarray(v, float) / (np.linalg.norm(v) + 1e-9)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
class Parts:
    """pieces laid on top of the skin. Every point keeps where it is along the piece (u) and across it (w)"""
    def __init__(s): s.V, s.F, s.B, s.M, s.U, s.T = [], [], [], [], [], []; s.n = 0
    def add(s, v, f, bone, mat, u, tip=None):
        v = np.asarray(v, np.float32); s.T.append(np.zeros_like(v) if tip is None else np.asarray(tip, np.float32)); s.V.append(v); s.F.append(np.asarray(f, int) + s.n); s.B.append(np.full(len(v), bone)); s.M.append(np.full(len(v), mat)); s.U.append(np.asarray(u, np.float32).reshape(len(v), 2)); s.n += len(v)
    def tube(s, pts, rad, bone, mat, flat=1., up=(0, 1, 0), n=8, twist=0., ridge_=0., soft=0):
        P = np.asarray(pts, float); R = np.asarray(rad, float); K = len(P); vs, us = [], []
        if soft: # a smooth curve through the given points
            x = np.linspace(0, K - 1, (K - 1) * soft + 1); i = np.minimum(x.astype(int), K - 2); f = (x - i)[:, None]; E = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); a, b, c, d = E[i], E[i + 1], E[i + 2], E[i + 3]; P = .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3); R = np.interp(x, np.arange(K), R); K = len(P)
        for k in range(K):
            t = norm(P[min(k + 1, K - 1)] - P[max(k - 1, 0)]); a = norm(np.cross(t, up)); b = np.cross(a, t); q = twist * k / (K - 1)
            for j in range(n):
                f = j / n * 2 * np.pi + q; rr = R[k] * (1 + ridge_ * np.cos(f * 3)); vs.append(P[k] + a * np.cos(f) * rr + b * np.sin(f) * rr * flat); us.append((k / (K - 1), np.sin(f)))
        fs = [(k * n + j, k * n + (j + 1) % n, (k + 1) * n + (j + 1) % n, (k + 1) * n + j) for k in range(K - 1) for j in range(n)]
        for e, k in ((0, 0), (1, K - 1)):
            if R[k] > 1e-3: vs.append(P[k]); us.append((e, 0)); c = len(vs) - 1; fs += [((c, k * n + (j + 1) % n, k * n + j, c) if e == 0 else (c, k * n + j, k * n + (j + 1) % n, c)) for j in range(n)]
        tip = np.zeros((len(vs), 3)); 
        if R[-1] < 2.5e-3: tip[(K - 1) * n:K * n] = norm(P[-1] - P[-2])
        s.add(vs, fs, bone, mat, us, tip)
    def both(s, fn): fn(1); fn(-1)
    def spike(s, a, d, L, w, bone, mat, bend=(0, -.2, 0), flat=.6, up=(0, 1, 0), K=6, n=6, belly=.25):
        a, d, bend = np.asarray(a, float), norm(d), np.asarray(bend, float); t = np.linspace(0, 1, K); pts = a + np.outer(t, d) * L + np.outer(t * t, bend) * L
        r = w * np.where(t < belly, .72 + .28 * t / belly, (1 - (t - belly) / (1 - belly)) ** .85); r[-1] = .0006; s.tube(pts, r, bone, mat, flat, up, n)
    def ribbon(s, pts, wid, side, bone, mat, th=.006, n=5):
        P = np.asarray(pts, float); K = len(P); vs, us = [], []; S = np.asarray(side, float); S = S if S.ndim > 1 else np.tile(S, (K, 1))
        for k in range(K):
            t = norm(P[min(k + 1, K - 1)] - P[max(k - 1, 0)]); nn = norm(np.cross(t, S[k]))
            for f in (1, -1):
                for j in range(n): x = j / (n - 1) * 2 - 1; vs.append(P[k] + norm(S[k]) * x * wid[k] + nn * (f * th + .25 * wid[k] * .3 * np.sin(x * 4 + k * .7))); us.append((k / (K - 1), x))
        fs = []; w = 2 * n
        for k in range(K - 1):
            for j in range(n - 1): a = k * w + j; b = a + n; fs += [(a, a + 1, a + w + 1, a + w), (b + 1, b, b + w, b + w + 1)]
            a = k * w; fs += [(a + n, a, a + w, a + w + n), (a + n - 1, a + w - 1, a + 2 * w - 1, a + w + n - 1)]
        a = (K - 1) * w; fs += [(a + j, a + j + 1, a + n + j + 1, a + n + j) for j in range(n - 1)]; s.add(vs, fs, bone, mat, us)
    def blob(s, c, r, bone, mat, axes=None, seg=16, cut=None):
        """an ellipsoid whose u, w are its own x and y, for eyes and beads"""
        A = np.eye(3) if axes is None else np.asarray(axes, float); vs, us = [], []; h = seg // 2 + 2
        for i in range(h + 1):
            t = i / h * np.pi
            for j in range(seg): f = j / seg * 2 * np.pi; d = np.array([np.sin(t) * np.cos(f), np.cos(t), np.sin(t) * np.sin(f)]); vs.append(np.asarray(c) + A.T @ (d * np.asarray(r))); us.append((d[0], d[1]))
        s.add(vs, [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(h) for j in range(seg)], bone, mat, us)
    def lathe(s, c, prof, bone, mat, n=20, rib=0, ribs=10):
        vs, us = [], []; K = len(prof)
        for k, (r, y) in enumerate(prof):
            for j in range(n): f = j / n * 2 * np.pi; q = r * (1 - rib * (1 - abs(np.cos(f * ribs / 2)) ** .5)); vs.append((c[0] + np.cos(f) * q, c[1] + y, c[2] + np.sin(f) * q)); us.append((k / (K - 1), np.cos(f * ribs / 2)))
        s.add(vs, [(k * n + j, (k + 1) * n + j, (k + 1) * n + (j + 1) % n, k * n + (j + 1) % n) for k in range(K - 1) for j in range(n)], bone, mat, us)
    def chain(s, pts, r, bone, mat):
        P = np.asarray(pts, float); seg = np.linalg.norm(np.diff(P, axis=0), axis=1); tot = seg.sum(); N = max(2, int(tot / (r * 2.15))); cum = np.r_[0, np.cumsum(seg)]
        for i in range(N + 1):
            x = i / N * tot; p = np.array([np.interp(x, cum, P[:, k]) for k in range(3)]); q = np.array([np.interp(min(x + .01, tot), cum, P[:, k]) for k in range(3)]) - np.array([np.interp(max(x - .01, 0), cum, P[:, k]) for k in range(3)]); d = norm(q); u = norm(np.cross(d, (.1, 1, .2) if i % 2 else (1, .1, .3))); L = []
            for k in range(11): a = k / 10 * 2 * np.pi; L.append(p + d * np.cos(a) * r * 1.55 + u * np.sin(a) * r)
            s.tube(L, [r * .33] * 11, bone, mat, n=6, up=np.cross(d, u))
    def pack(s): return np.concatenate(s.V), np.concatenate(s.F), np.concatenate(s.B), np.concatenate(s.M), np.concatenate(s.U), np.concatenate(s.T)

def fist(wr, d, size, bone, mat, parts, claw, spur=.3):
    """a closed fist: four fingers folded over, thumb locked across them, a spur on every knuckle"""
    D = norm(d); W = norm(np.array([0, 0, 1.]) - D * D[2]); U = np.cross(W, D); U = U if U[0] * d[0] > 0 else -U; s = size; o = np.asarray(wr, float); pr = []
    at = lambda x, u, w: tuple(o + (D * x + U * u + W * w) * s); c = lambda a, b, r1, r2, k=.01: pr.append(cap(bone, a, b, r1 * s, r2 * s, mat, k * s))
    c(at(-.08, 0, 0), at(.3, .02, 0), .31, .35, .12); c(at(.3, .1, -.24), at(.66, .16, -.26), .22, .19, .1); c(at(.3, .1, .22), at(.68, .18, .24), .23, .19, .1); c(at(.3, -.15, .2), at(.44, -.2, .22), .22, .19, .1)
    for i in range(4):
        w = .37 - i * .235; g = [1, 1.06, 1.02, .9][i]; a, b, e, f = at(.68, .2, w), at(.68 + .32 * g, .1, w * 1.03), at(.68 + .26 * g, -.27, w * 1.02), at(.5, -.32, w); pr.append(ball(bone, a, (.15 * s,) * 3, mat, .04 * s)); c(a, b, .135, .132, .03); c(b, e, .133, .122, .03); c(e, f, .118, .1, .03)
        q = np.array(at(.7, .27, w)); t = norm(U * .75 + D * .8); parts.both(lambda z, q=q, t=t: parts.spike(q * (z, 1, 1), t * (z, 1, 1), spur * s, .085 * s, bone if z > 0 else MIR[bone], claw, bend=(0, 0, 0), flat=.85, K=5, n=7, belly=.1))
    a, b, e = at(.22, -.14, .36), at(.6, -.33, .42), at(.72, -.46, .08); c(a, b, .17, .145, .05); c(b, e, .14, .115, .04); return both(*pr)
def hand(wr, d, size, bone, mat, parts, claw, spread=1., curl=1.):
    """left hand; fingers half closed, claws out"""
    D = norm(d); W = np.array([0, 0, 1.]); W = norm(W - D * (W @ D)); U = np.cross(W, D); U = U if U[0] * d[0] > 0 else -U; s = size; o = np.asarray(wr, float); pr = []
    at = lambda x, u, w: tuple(o + (D * x + U * u + W * w) * s); c = lambda a, b, r1, r2, k=.006: pr.append(cap(bone, a, b, r1 * s, r2 * s, mat, k))
    c(at(-.05, 0, 0), at(.35, .04, 0), .3, .33, .02); c(at(.3, .06, -.22), at(.72, .1, -.26), .22, .2, .02); c(at(.3, .06, .2), at(.74, .12, .24), .24, .2, .02); c(at(.3, -.14, .22), at(.5, -.2, .3), .2, .17, .02)   # palm and heel
    for i in range(4):
        w = (.36 - i * .235) * spread; L = [1, 1.1, 1.04, .84][i]; a, b = at(.72, .14, w), at(.72 + .4 * L, .1 - .05 * curl, w * 1.06); e = at(.72 + (.4 + .2) * L, .08 - .34 * L * curl, w * 1.1); f = at(.72 + (.4 + .14) * L, .06 - .6 * L * curl, w * 1.1)
        pr.append(ball(bone, a, (.155 * s,) * 3, mat, .01)); c(a, b, .135, .125); c(b, e, .128, .11); c(e, f, .11, .085)
        q = np.array(f); t = norm(np.array(f) - np.array(e)); parts.both(lambda z, q=q, t=t: parts.spike((q - t * .05 * s) * (z, 1, 1), t * (z, 1, 1), .36 * s, .088 * s, bone if z > 0 else MIR[bone], claw, bend=tuple(np.array(-D * .45) * (z, 1, 1)), flat=.8, K=5, n=7, belly=.1))
    a, b, e = at(.28, -.06, .36), at(.56, -.2, .56), at(.86, -.36, .5); c(a, b, .17, .145); c(b, e, .14, .1); q, t = np.array(e), norm(np.array(e) - np.array(b)); parts.both(lambda z: parts.spike((q - t * .04 * s) * (z, 1, 1), t * (z, 1, 1), .34 * s, .095 * s, bone if z > 0 else MIR[bone], claw, bend=tuple(-U * .3 * (z, 1, 1)), flat=.8, K=5, n=7, belly=.1)); return both(*pr)

def sample(F, lo, vox, P):
    q = (P - lo) / vox; q = np.clip(q, 0, np.array(F.shape) - 1.001); i = q.astype(int); f = (q - i).astype(np.float32); o = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): o = o + F[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c] * (f[:, 0] if a else 1 - f[:, 0]) * (f[:, 1] if b else 1 - f[:, 1]) * (f[:, 2] if c else 1 - f[:, 2])
    return o
def grad(F, lo, vox, P, h):
    return np.stack([sample(F, lo, vox, P + np.eye(3)[k] * h) - sample(F, lo, vox, P - np.eye(3)[k] * h) for k in range(3)], 1)
to_b = lambda P: np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)
def bmesh_of(name, Vv, Fa):
    m = bpy.data.meshes.new(name); m.from_pydata(to_b(Vv).tolist(), [], [tuple(dict.fromkeys(int(i) for i in f)) for f in Fa]); m.update(); m.shade_smooth(); o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o
def active(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o

def raster(uv, tri, n):
    """for every texel: which triangle and where in it"""
    T = np.full((n, n), -1, np.int32); B = np.zeros((n, n, 3), np.float32); Q = uv[tri] * n - .5
    for t, q in enumerate(Q):
        lo = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int), n - 1); d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
        if abs(d) < 1e-9 or (hi < lo).any(): continue
        y, x = np.mgrid[lo[1]:hi[1] + 1, lo[0]:hi[0] + 1]; a = ((q[1, 1] - q[2, 1]) * (x - q[2, 0]) + (q[2, 0] - q[1, 0]) * (y - q[2, 1])) / d; b = ((q[2, 1] - q[0, 1]) * (x - q[2, 0]) + (q[0, 0] - q[2, 0]) * (y - q[2, 1])) / d; c = 1 - a - b; e = .9 / max(1., np.sqrt(abs(d)) ** .5) * .35; m = (a > -e) & (b > -e) & (c > -e); inn = (a >= 0) & (b >= 0) & (c >= 0); s = (slice(lo[1], hi[1] + 1), slice(lo[0], hi[0] + 1)); m &= inn | (T[s] < 0); T[s][m] = t; B[s][m] = np.stack([a[m], b[m], c[m]], 1)
    return T, B
def bleed(img, mask, k=6):
    for _ in range(k):
        acc = np.zeros_like(img); w = np.zeros(mask.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): r = np.roll(mask, (dy, dx), (0, 1)); acc += np.roll(img, (dy, dx), (0, 1)) * r[..., None]; w += r
        g = ~mask & (w > 0); img[g] = acc[g] / w[g][:, None]; mask = mask | g
    return img
def save(img, path, q=88):
    h, w = img.shape[:2]; im = bpy.data.images.new('o', w, h); im.colorspace_settings.name = 'Non-Color'; px = np.ones((h, w, 4), np.float32); px[..., :3] = np.clip(img, 0, 1); im.pixels.foreach_set(px.ravel()); s = bpy.context.scene; f = s.render.image_settings; f.file_format = 'WEBP'; f.color_mode = 'RGB'; f.quality = q; s.view_settings.view_transform = 'Raw' if 'Raw' in [i.identifier for i in s.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'; im.save_render(path, scene=s); bpy.data.images.remove(im)

def make(name, prims, parts, paint, vox, K, tris, size, out, wblend=.05, line=(.07, .2), extra=None, rig=None, flex={}):
    """paint(P, N, mat, info) -> colour, shine, for points on the body; paint(..., part) for pieces"""
    t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); F, lo = grid(prims, vox, K)
    if extra: g = [lo[i] + np.arange(F.shape[i]) * vox for i in range(3)]; F = extra(F, g)
    v, f = nets(F, lo, vox); print(name, 'skin', len(v), f'{time.time()-t0:.0f}s', flush=True)
    o = bmesh_of('skin', v, f); active(o); m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 2; bpy.ops.object.modifier_apply(modifier='s'); pv, pf, pb, pm, pu, ptip = parts.pack(); pt = sum(2 if len(set(q)) > 3 else 1 for q in pf.tolist()); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, max(.05, (tris - pt) / (len(f) * 2))); bpy.ops.object.modifier_apply(modifier='d')
    get = lambda q: (lambda a: (q.data.vertices.foreach_get('co', a), np.stack([a[0::3], a[2::3], -a[1::3]], 1))[1])(np.empty(len(q.data.vertices) * 3, np.float32)); ns = len(o.data.vertices); w = bmesh_of('bits', pv, pf); bpy.ops.object.select_all(action='DESELECT'); w.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.join()
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.uv.smart_project(angle_limit=1.2, island_margin=.0016, area_weight=.4); bpy.ops.object.mode_set(mode='OBJECT'); me = o.data; P = get(o); L = len(me.loops); li = np.empty(L, np.int32); me.loops.foreach_get('vertex_index', li); uv = np.empty(L * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); tri = np.arange(L).reshape(-1, 3); isp = li >= ns; print(name, 'tris', len(tri), 'pieces', pt, f'{time.time()-t0:.0f}s', flush=True)
    # smooth shading directions: the body's own slope, so light falls in clean shapes
    N = np.zeros_like(P); a = P[li[tri]]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); [np.add.at(N, li[tri[:, k]], fn) for k in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; g = grad(F, lo, vox, P[:ns], vox * 1.6); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-9; N[:ns] = g; tp = np.linalg.norm(ptip, axis=1) > .5; N[ns:][tp] = ptip[tp]
    W = np.full((len(P), 18), 0, np.float32); D = np.full((ns, 18), 9., np.float32)
    for p in prims:
        if p['k'] is None or p['k'] >= 0: D[:, p['bone']] = np.minimum(D[:, p['bone']], sd(p, P[:ns]))
    D = D - D.min(1, keepdims=True); W[:ns] = np.exp(-(D / wblend) ** 1.25 * 2.2); W[ns:][np.arange(len(pb)), pb] = 1; J = np.argsort(-W, 1)[:, :4]; w4 = np.take_along_axis(W, J, 1); w4[w4 < .04] = 0; w4 /= w4.sum(1, keepdims=True)
    FX = np.zeros(len(P), np.float32)
    for k, a_ in flex.items(): m_ = pm == k; FX[ns:][m_] = a_ * np.clip(pu[m_, 0], 0, 1) ** 1.5
    # paint
    T, B = raster(uv, tri, size); mask = T >= 0; tt, bb = T[mask], B[mask]; bb = np.clip(bb, 0, 1); bb /= bb.sum(1, keepdims=True); cor = li[tri[tt]]; X = (P[cor] * bb[..., None]).sum(1); Nn = (N[cor] * bb[..., None]).sum(1); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-9; part = cor[:, 0] >= ns; col = np.zeros((len(X), 3), np.float32); ink = np.zeros(len(X), np.float32); shine = np.zeros(len(X), np.float32); glow = np.zeros(len(X), np.float32)
    ao = np.ones(len(X), np.float32)
    for h, k in ((vox * 3, .5), (vox * 7, .45), (vox * 15, .4)): ao -= k * np.clip(1 - sample(F, lo, vox, X + Nn * h) / h, 0, 1.2)
    ao = np.clip(ao, 0, 1); b = ~part; Xb = X[b]; s0 = sample(F, lo, vox, Xb); s0 *= 0
    for _ in range(2): q = sample(F, lo, vox, Xb); Xb = Xb - Nn[b] * q[:, None]
    mats = sorted({p['c'] for p in prims if p['k'] is None or p['k'] >= 0}); dm = np.full((len(Xb), len(mats)), 9., np.float32); bones = np.full((len(Xb), 18), 9., np.float32)
    for p in prims:
        if p['k'] is not None and p['k'] < 0: continue
        r = np.linalg.norm(Xb - (p['a'] if p['t'] else (p['a'] + p['b']) / 2), axis=1) < (p['r'].max() * 1.5 if p['t'] else np.linalg.norm(p['a'] - p['b']) / 2 + max(p['r1'], p['r2']) * 1.5) + .05
        if r.any(): q = sd(p, Xb[r]); i = mats.index(p['c']); dm[r, i] = np.minimum(dm[r, i], q); bones[r, p['bone']] = np.minimum(bones[r, p['bone']], q)
    k = dm.argmin(1); two = np.partition(dm, 1, 1)[:, :2] if len(mats) > 1 else dm; seam = two[:, 1] - two[:, 0]; H = vox * 1.35; c0 = sample(F, lo, vox, Xb); crease = -(sum(sample(F, lo, vox, Xb + np.eye(3)[i] * H * z) for i in range(3) for z in (1, -1)) / 6 - c0) / H
    info = dict(bone=bones.argmin(1), crease=crease, seam=seam, ao=ao[b], dm=dm, mats=mats); cc, sh, li_, gl = paint(Xb, Nn[b], np.array(mats)[k], info); col[b] = cc; shine[b] = sh; glow[b] = gl; ink[b] = np.maximum(ss(line[0], line[1], crease), li_)
    if part.any():
        cp = cor[part] - ns; u = (pu[cp] * bb[part][..., None]).sum(1); cc, sh, li_, gl = paint(X[part], Nn[part], pm[cp[:, 0]], None, u); col[part] = cc; shine[part] = sh; ink[part] = li_; glow[part] = gl; ao[part] = .35 + .65 * ao[part]
    srgb = lambda c: np.where(c < .0031308, c * 12.92, 1.055 * np.clip(c, 1e-6, 1) ** (1 / 2.4) - .055); A = np.zeros((size, size, 3), np.float32); A[mask] = srgb(np.clip(col, 0, 1)); E = np.zeros_like(A); E[mask] = np.stack([1 - ink, ao, np.where(glow > 0, .6 + .4 * glow, shine * .5)], 1); A, E = bleed(A, mask.copy()), bleed(E, mask.copy())
    os.makedirs(out, exist_ok=True); save(A, f'{out}/{name}_c.webp'); save(E, f'{out}/{name}_l.webp', 78); print(name, 'painted', f'{mask.mean():.0%} used', f'{time.time()-t0:.0f}s', flush=True)
    key = np.concatenate([li[:, None].astype(np.int64), np.round(uv * 8192).astype(np.int64)], 1); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); vi = li[first]; lo_, hi_ = P.min(0), P.max(0)
    arr = [('pos', np.round((P[vi] - lo_) / (hi_ - lo_) * 65535).astype(np.uint16)), ('nor', np.round(N[vi] * 127).astype(np.int8)), ('uv', np.round(np.clip(uv[first], 0, 1) * 65535).astype(np.uint16)), ('ji', J[vi].astype(np.uint8)), ('jw', np.round(w4[vi] * 255).astype(np.uint8)), ('fx', np.round(np.clip(FX[vi], 0, 1) * 255).astype(np.uint8)), ('ix', inv[tri.ravel()].astype(np.uint32 if len(vi) > 65535 else np.uint16))]; head = dict(name=name, lo=lo_.tolist(), hi=hi_.tolist(), n=len(vi), tris=len(tri), arrays=[], rig=rig); blob = b''
    for k_, a in arr: q = a.tobytes(); q += b'\0' * (-len(q) % 4); head['arrays'].append([k_, len(blob), int(a.size), a.dtype.name]); blob += q
    json.dump(head, open(f'{out}/{name}.json', 'w')); open(f'{out}/{name}.bin', 'wb').write(blob); print(name, 'verts', len(vi), 'kb', len(blob) // 1024, [os.path.getsize(f'{out}/{name}_{q}.webp') // 1024 for q in 'cl'], f'{time.time()-t0:.0f}s', flush=True)
