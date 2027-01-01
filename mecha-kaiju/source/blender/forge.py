"""A small workshop for machines: lofted armour, cut plates, turned parts, hoses, fists. Every part has real bevels and inset panels.
Game space: x left, y up, z forward."""
import bpy, bmesh, math, os, time
import numpy as np
from mathutils import Vector, Matrix
import build as B
from field import hexc, flip_name
A = lambda *v: np.array(v, float)
def unit(v): v = np.array(v, float); return v / np.linalg.norm(v)
def frame(n, up=(0, 1, 0)):
    n = unit(n); u = np.cross(up, n)
    if np.linalg.norm(u) < 1e-3: u = np.cross((0, 0, 1.), n)
    u = unit(u); return u, np.cross(n, u), n
def rot(ax, deg): return np.array(Matrix.Rotation(math.radians(deg), 3, Vector(ax)))
def cr(w, d, c=.25, zf=0., n=0):
    """chamfered rectangle, 8 points, in (x, z)"""
    w, d = w / 2, d / 2; a, b = min(w, d) * c * 2, min(w, d) * c * 2; return [(w, -d + b + zf), (w, d - b + zf), (w - a, d + zf), (-w + a, d + zf), (-w, d - b + zf), (-w, -d + b + zf), (-w + a, -d + zf), (w - a, -d + zf)]
class Forge:
    def __init__(s, bones, pal): s.bones = bones; s.ix = {b[0]: i for i, b in enumerate(bones)}; s.pal = pal; s.obs = []; s.rng = np.random.RandomState(5); s.mir = False; s.P = {k: np.array(v, float) for k, v in bones}; s.text = []; s.keep = 1
    def both(s, fn): fn(); s.mir = True; fn(); s.mir = False
    def m(s, k): return list(s.pal).index(k)
    def put(s, bone, V, F, mat, bevel=.03, seg=2, inset=None, smooth=True, mats=None, ang=28, bw=None):
        """V, F: shape. inset=(width, depth, colour, smallest area, chance): sinks or lifts a panel in the larger faces"""
        V = np.asarray(V, float)
        if s.mir: V = V * (-1, 1, 1); F = [tuple(f)[::-1] for f in F]; bone = flip_name(bone)
        bm = bmesh.new(); vs = [bm.verts.new(Vector(B.to_b(v[None])[0])) for v in V]; mi = s.m(mat)
        for i, f in enumerate(F):
            if len(set(f)) < 3: continue
            try: q = bm.faces.new([vs[j] for j in f]); q.material_index = s.m(mats[i]) if mats and mats[i] else mi
            except ValueError: pass
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
        if inset:
            sets = inset if isinstance(inset, list) else [inset]
            for w, dp, col, amin, ch in sets:
                st = np.random.RandomState(int(abs(V[:, 1].sum() * 91 + len(V))) % 9999); fs = [f for f in bm.faces if f.calc_area() > amin and min(e.calc_length() for e in f.edges) > w * 2.6 and st.rand() < ch]
                if fs:
                    bmesh.ops.inset_individual(bm, faces=fs, thickness=w, depth=0, use_even_offset=True); r = bmesh.ops.inset_individual(bm, faces=fs, thickness=min(w * .35, .02), depth=dp, use_even_offset=True)
                    if col:
                        for f in fs: f.material_index = s.m(col)
        if bevel:
            bm.normal_update(); es = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(ang) and e.calc_length() > bevel * .5]
            if es: bmesh.ops.bevel(bm, geom=es, offset=bevel, segments=seg, profile=.6, affect='EDGES', clamp_overlap=True, offset_type='OFFSET', material=-1)
        bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); s.finish(me, bone, smooth); return s
    def finish(s, me, bone, smooth=True):
        n = len(me.polygons); mi = np.empty(n, np.int32); me.polygons.foreach_get('material_index', mi); tot = np.empty(n, np.int32); me.polygons.foreach_get('loop_total', tot); li = np.repeat(mi, tot); keys = list(s.pal); C = np.array([np.append(hexc(s.pal[k][0]), 1) for k in keys], np.float32); O = np.array([[s.pal[k][3] / 4 if len(s.pal[k]) > 3 else 0, s.pal[k][1], s.pal[k][2], 1] for k in keys], np.float32); pid = np.append(s.rng.rand(3), 1)
        for nm, Z in (('Col', C[li]), ('Orm', O[li]), ('Part', np.tile(pid, (len(li), 1)))): a = me.attributes.new(nm, 'FLOAT_COLOR', 'CORNER'); a.data.foreach_set('color', Z.astype(np.float32).ravel())
        nv = len(me.vertices); J = np.zeros((nv, 4), np.float32); J[:, 0] = s.ix[bone]; W = np.zeros((nv, 4), np.float32); W[:, 0] = 1
        for nm, Z in (('J', J), ('W', W)): a = me.attributes.new(nm, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', Z.ravel())
        me.materials.clear(); me.polygons.foreach_set('material_index', np.zeros(n, np.int32)); me.shade_smooth() if smooth else me.shade_flat(); o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o); s.obs.append(o)
    # ---- shapes
    def loft(s, bone, secs, mat, at=(0, 0, 0), R=None, cap=True, **k):
        """secs: [(y, [(x, z)...], dx, dz)...] stacked upward, rotated by R, moved to at"""
        n = len(secs[0][1]); V = [(x + (q[2] if len(q) > 2 else 0), q[0], z + (q[3] if len(q) > 3 else 0)) for q in secs for x, z in q[1]]; V = np.array(V, float)
        if R is not None: V = V @ np.asarray(R).T
        V = V + A(*at); F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(secs) - 1) for j in range(n)]
        if cap: F += [tuple(range(n))[::-1], tuple((len(secs) - 1) * n + j for j in range(n))]
        return s.put(bone, V, F, mat, **k)
    def slab(s, bone, pts, t, mat, at=(0, 0, 0), n=(0, 0, 1), up=(0, 1, 0), taper=.0, bow=0., face=None, **k):
        """a cut plate: outline pts (u, v) in the plane facing n, thickness t; bow curves it round v"""
        u, v, w = frame(n, up); P = np.array(pts, float); c = P.mean(0); Q = c + (P - c) * (1 - taper); u0, v0, _ = frame((n[0], 0, n[2]), up) if abs(n[1]) < .7 and tuple(up) == (0, 1, 0) else (u, v, w); at = A(*at) + u0 * c[0] + v0 * c[1] - u * c[0] - v * c[1]; mx = np.abs(P[:, 0]).max() + 1e-6; zz = lambda q: -bow * (q[:, 0] / mx) ** 2
        V = np.concatenate([P[:, :1] * u + P[:, 1:] * v + zz(P)[:, None] * w, Q[:, :1] * u + Q[:, 1:] * v + (t + zz(Q))[:, None] * w]) + A(*at); m = len(P); F = [tuple(range(m))[::-1], tuple(range(m, 2 * m))] + [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]; mats = [None, face] + [None] * m; return s.put(bone, V, F, mat, mats=mats, **k)
    def box(s, bone, at, size, mat, R=None, taper=(1, 1), **k):
        x, y, z = np.array(size) / 2; V = np.array([(a * x * (taper[0] if b > 0 else 1), b * y, c * z * (taper[1] if b > 0 else 1)) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)], float); V = (V @ np.asarray(R).T if R is not None else V) + A(*at); return s.put(bone, V, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat, **k)
    def turn(s, bone, prof, at, ax, mat, n=20, mats=None, **k):
        """turned part: prof [(distance along ax, radius)...]"""
        u, v, w = frame(ax, (0, 1, 0) if abs(unit(ax)[1]) < .9 else (0, 0, 1)); V = [A(*at) + w * d + (u * math.cos(a) + v * math.sin(a)) * max(r, 1e-3) for d, r in prof for a in np.arange(n) / n * 2 * np.pi]; m = len(prof); F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m - 1) for j in range(n)]; M = [mats[i] if mats else None for i in range(m - 1) for j in range(n)]; F += [tuple(range(n))[::-1], tuple((m - 1) * n + j for j in range(n))]; M += [mats[0] if mats else None, mats[-1] if mats else None]; k.setdefault('bevel', .012); k.setdefault('seg', 1); k.setdefault('ang', 35); return s.put(bone, V, F, mat, mats=M, **k)
    def rod(s, bone, a, b, r, mat, n=12, **k): a, b = A(*a), A(*b); L = np.linalg.norm(b - a); return s.turn(bone, [(0, r), (L, r)], a, b - a, mat, n, **k)
    def piston(s, bone, a, b, r): a, b = A(*a), A(*b); m = a + (b - a) * .55; s.rod(bone, a, m, r, 'dark', 12); s.turn(bone, [(0, r * 1.25), (.06, r * 1.25)], m - unit(b - a) * .06, b - a, 'steel', 12); return s.rod(bone, m, b, r * .55, 'chrome', 10)
    def hose(s, bone, pts, r, mat='rubber', n=8, seg=7, ribs=True):
        P = np.array(pts, float); t = np.linspace(0, 1, seg * 3 if ribs else seg); m = len(P) - 1; C = sum(math.comb(m, i) * ((1 - t) ** (m - i) * t ** i)[:, None] * P[i] for i in range(m + 1)); D = np.gradient(C, axis=0); V = []
        up = A(.3, .5, .81)
        for i, (c, d) in enumerate(zip(C, D)): d = unit(d); u = unit(np.cross(d, up)); v = np.cross(d, u); rr = r * (1 + (.22 if i % 2 else 0) * ribs); V += [c + (u * math.cos(a) + v * math.sin(a)) * rr for a in np.arange(n) / n * 2 * np.pi]
        F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(C) - 1) for j in range(n)]; return s.put(bone, V, F, mat, bevel=0)
    def bolts(s, bone, pts, n, r=.035, mat='steel'):
        for p in pts: s.turn(bone, [(0, r), (r * .7, r), (r * 1.1, r * .6)], p, n, mat, 6, bevel=0)
        return s
    def vent(s, bone, at, n, w, h, k=5, mat='dark', slat='steel', up=(0, 1, 0), glow=None):
        u, v, q = frame(n, up); c = A(*at); R = np.stack([u, v, q], 1); s.box(bone, c, (w, h, .05), slat, R, bevel=.012, seg=1); s.box(bone, c + q * .012, (w * .86, h * .84, .05), glow or mat, R, bevel=0); tilt = R @ rot((1, 0, 0), 38)
        for i in range(k): s.box(bone, c + q * .045 + v * ((i + .5) / k - .5) * h * .82, (w * .86, h / k * .62, .018), slat, tilt, bevel=0)
        return s
    def thruster(s, bone, at, d, r, L=.5, glow='flame'): return s.turn(bone, [(0, r * .55), (L * .15, r * .8), (L * .3, r * .72), (L * .36, r * .95), (L, r), (L, r * .84), (L * .55, r * .62), (L * .5, .001)], at, d, 'steel', 18, mats=['dark', 'steel', 'dark', 'steel', 'steel', 'dark', glow])
    def joint(s, bone, at, ax, r, w, mat='steel'): a = unit(ax); c = A(*at); s.turn(bone, [(-w, r * .5), (-w, r * .8), (-w * .8, r), (-w * .3, r), (-w * .25, r * .86), (w * .25, r * .86), (w * .3, r), (w * .8, r), (w, r * .8), (w, r * .5)], c, a, mat, 22, mats=['dark', mat, mat, mat, 'dark', mat, mat, mat, 'dark']); return s.bolts(bone, [c + a * w + (np.cross(a, (0, 1, 0) if abs(a[1]) < .9 else (1, 0, 0)) * math.cos(t) + np.cross(a, np.cross(a, (0, 1, 0) if abs(a[1]) < .9 else (1, 0, 0))) * math.sin(t)) * r * .62 for t in np.arange(6) / 6 * 6.283], a, r * .1)
    def lames(s, bone, n, w0, w1, h, at, nrm, mat, trim, step, tilt=0., bow=.12, lace='lace', t=.07, drop=None, notch=0.):
        """overlapping strips of samurai armour with a trimmed edge and silk lacing"""
        u, v, q = frame(nrm); c = A(*at)
        for i in range(n):
            k = i / max(1, n - 1); w = w0 + (w1 - w0) * k; o = c - v * step * i + q * tilt * i * step; hh = h; P = [(-w / 2, 0), (-w / 2, -hh * .8), (-w / 2 + hh * .2, -hh), (-w * .17, -hh), (w * .17, -hh), (w / 2 - hh * .2, -hh), (w / 2, -hh * .8), (w / 2, 0), (w * .17, 0), (-w * .17, 0)]; s.slab(bone, P, t, mat, o, q + v * tilt * .55, v, .03, bow, bevel=.016, seg=2); nn = unit(q + v * tilt * .55)
            uu, vv, ww = frame(nn, v); z = lambda x: -bow * (x / (w / 2)) ** 2
            X = np.linspace(-w / 2, w / 2, 7); V = [o + uu * x - vv * (hh * yy) + ww * (z(x) + tt) for yy, tt in ((.86, t), (.86, t + .03), (1.03, t + .03), (1.03, t * .2)) for x in X]; s.put(bone, V, [(a * 7 + j, a * 7 + j + 1, (a + 1) * 7 + j + 1, (a + 1) * 7 + j) for a in range(3) for j in range(6)], trim, bevel=0)
            if lace:
                m = max(3, int(w / .17))
                for j in range(m): x = (j + .5) / m * w * .9 - w * .45; a = o + uu * x - vv * hh * .1 + ww * (z(x) + t); b = o + uu * x - vv * hh * .74 + ww * (z(x) + t); s.box(bone, (a + b) / 2, (.055, np.linalg.norm(b - a), .03), lace, np.stack([uu, vv, ww], 1), bevel=.008, seg=1)
        return s
    def fist(s, side_bone, at, k=1., mat='plate', grip=False, claw=False, down=(0, -1, 0)):
        """a real hand: palm, back plate, four fingers of three pieces, a thumb. x is outwards"""
        c = A(*at); s.box(side_bone, c + A(0, -.12, 0) * k, (.3 * k, .5 * k, .56 * k), 'dark', bevel=.05 * k); s.slab(side_bone, [(-.27 * k, .2 * k), (.27 * k, .2 * k), (.3 * k, -.16 * k), (.2 * k, -.3 * k), (-.2 * k, -.3 * k), (-.3 * k, -.16 * k)], .09 * k, mat, c + A(.14, -.1, 0) * k, (1, 0, 0), taper=.12, bevel=.025 * k, inset=(.05 * k, -.015, None, .02, 1))
        for i in range(4):
            z = (i - 1.5) * .145 * k; p = c + A(.08, -.36, z / k) * k; a = [(.0, -1, 0), (-.95, -.35, 0), (-.5, .85, 0)] if not claw else [(.1, -1, .1), (-.25, -1, .1), (-.6, -.8, .1)]; L = [.25, .22, .17] if not claw else [.27, .25, .36]; r = .068 * k * (1 if i < 3 else .88)
            for j in range(3):
                e = p + unit(a[j]) * L[j] * k; d = unit(a[j]); mid = (p + e) / 2; u_, v_, w_ = frame(d, (0, 0, 1)); s.rod(side_bone, p - A(0, 0, r * .8), p + A(0, 0, r * .8), r * .95, 'steel', 10, bevel=0)
                if claw and j == 2: s.loft(side_bone, [(0, cr(r * 1.9, r * 1.6)), (L[j] * k * .6, cr(r * 1.2, r * 1.)), (L[j] * k, cr(.02, .02))], 'chrome', p, np.stack([u_, w_, -v_], 1), bevel=.008, seg=1)
                else: s.loft(side_bone, [(.02, cr(r * 2, r * 1.9)), (L[j] * k * .9, cr(r * 1.75, r * 1.7))], mat if j < 2 else 'steel', p, np.stack([u_, w_, -v_], 1), bevel=.014 * k, seg=1)
                p = e
        p = c + A(-.08, -.12, .3) * k
        for d, L in (((-.35, -.6, .5), .24), ((-.55, -.75, -.1), .2)): e = p + unit(d) * L * k; u_, v_, w_ = frame(unit(d), (0, 0, 1)); s.loft(side_bone, [(0, cr(.16 * k, .15 * k)), (L * k, cr(.13 * k, .12 * k))], mat, p, np.stack([u_, w_, -v_], 1), bevel=.014 * k, seg=1); p = e
        return s
    def limb(s, a, b, c, r=.3, w=.34):
        """joint and inner frame between two bones"""
        P = s.P; s.joint(a, P[a], (1, 0, 0), r, w); s.rod(a, P[a], P[b], r * .55, 'dark', 12); d = unit(P[b] - P[a]); s.piston(a, P[a] + d * .25 + A(0, 0, -r * .75), P[b] - d * .15 + A(0, 0, -r * .75), r * .2); return s.piston(a, P[a] + d * .25 + A(0, 0, r * .7), P[b] - d * .15 + A(0, 0, r * .7), r * .17)
    def mark(s, txt, at, n, size, col, bone, up=(0, 1, 0)): s.text.append((txt, at, n, size, col, bone, up, s.mir)); return s
def wear_material(W):
    m = bpy.data.materials.new('wear'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new
    def node(k, **v):
        n = N(k); [setattr(n, a, b) for a, b in v.items()]; return n
    def math_(op, a, b=None, clampit=False):
        n = node('ShaderNodeMath', operation=op, use_clamp=clampit)
        for i, x in enumerate((a, b)):
            if x is None: continue
            if isinstance(x, (int, float)): n.inputs[i].default_value = x
            else: L(x, n.inputs[i])
        return n.outputs[0]
    mul, add, sub = (lambda a, b: math_('MULTIPLY', a, b)), (lambda a, b: math_('ADD', a, b)), (lambda a, b: math_('SUBTRACT', a, b))
    def rng(x, a, b, c=0., d=1.): n = node('ShaderNodeMapRange', clamp=True); L(x, n.inputs[0]); [setattr(n.inputs[i + 1], 'default_value', q) for i, q in enumerate((a, b, c, d))]; return n.outputs[0]
    def mixc(f, a, b, blend='MIX'):
        n = node('ShaderNodeMix', data_type='RGBA', blend_type=blend); L(f, n.inputs[0]) if not isinstance(f, (int, float)) else setattr(n.inputs[0], 'default_value', f)
        for s, x in ((6, a), (7, b)): L(x, n.inputs[s]) if not isinstance(x, tuple) else setattr(n.inputs[s], 'default_value', (*x, 1))
        return n.outputs[2]
    geo, tc = node('ShaderNodeNewGeometry'), node('ShaderNodeTexCoord'); col, orm, pid = (node('ShaderNodeAttribute', attribute_name=a) for a in ('Col', 'Orm', 'Part')); so, sp = node('ShaderNodeSeparateColor'), node('ShaderNodeSeparateColor'); L(orm.outputs[0], so.inputs[0]); L(pid.outputs[0], sp.inputs[0])
    def noise(scale, detail=4, stretch=None):
        n = node('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; mp = node('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch or (1, 1, 1); L(tc.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], n.inputs['Vector']); return n.outputs[0]
    big, mid, fine, streak, scr = noise(1.1), noise(7, 7), noise(55, 4), noise(9, 4, (1, 1, .07)), noise(30, 3, (1, .12, .25))
    bev = node('ShaderNodeBevel', samples=8); bev.inputs['Radius'].default_value = .03; dot = node('ShaderNodeVectorMath', operation='DOT_PRODUCT'); L(bev.outputs[0], dot.inputs[0]); L(geo.outputs['True Normal'], dot.inputs[1]); pt = node('ShaderNodeNewGeometry').outputs['Pointiness']; edge = math_('MAXIMUM', rng(dot.outputs['Value'], .995, .9), rng(pt, .53, .62))
    ao = node('ShaderNodeAmbientOcclusion', samples=12); ao.inputs['Distance'].default_value = .3; occ = ao.outputs['AO']
    lit = math_('GREATER_THAN', so.outputs[0], .02); paint = sub(1, lit); bare = so.outputs[2]
    chip = mul(rng(add(mul(edge, .6), mul(mid, .8)), 1.04 - .22 * W['chip'], 1.09 - .22 * W['chip']), paint); dirt = mul(rng(occ, .97, .3), paint); run = mul(rng(add(mul(big, .4), mul(streak, .65)), .58, .74), mul(paint, W['dirt'])); rust = mul(rng(add(mul(big, .6), mul(mid, .45)), .6 - .1 * W['rust'], .7 - .05 * W['rust']), mul(paint, W['rust']))
    g = add(mul(mid, .28), add(.72, mul(sp.outputs[2], .16))); v = node('ShaderNodeCombineColor'); [L(g, v.inputs[i]) for i in range(3)]; c = mixc(lit, mixc(1, col.outputs[0], v.outputs[0], 'MULTIPLY'), col.outputs[0]); scratch = mul(rng(scr, .68, .71), paint)
    c = mixc(mul(rust, .7), c, (.1, .034, .012)); c = mixc(mul(run, .45), c, (.03, .024, .018)); c = mixc(mul(dirt, .8), c, (.01, .009, .008)); c = mixc(mul(scratch, .35), c, (.35, .35, .36)); c = mixc(chip, c, mixc(rng(fine, .42, .6), (.42, .42, .43), (.12, .07, .045)))
    rough = math_('ADD', so.outputs[1], add(mul(rust, .35), add(mul(sub(fine, .5), .22), add(mul(dirt, .3), mul(run, .2)))), True); metal = math_('MULTIPLY', math_('MAXIMUM', bare, mul(chip, .95)), sub(1, mul(rust, .8)), True)
    o2 = node('ShaderNodeCombineColor'); L(so.outputs[0], o2.inputs[0]); L(rough, o2.inputs[1]); L(metal, o2.inputs[2]); ao2 = node('ShaderNodeAmbientOcclusion', samples=16); ao2.inputs['Distance'].default_value = 1.3; aoc = node('ShaderNodeCombineColor'); [L(ao2.outputs['AO'], aoc.inputs[i]) for i in range(3)]
    hgt = sub(mul(fine, .06), add(mul(chip, .4), mul(scratch, .15))); bump = node('ShaderNodeBump'); bump.inputs['Strength'].default_value = .7; bump.inputs['Distance'].default_value = .015; L(hgt, bump.inputs['Height']); L(bev.outputs[0], bump.inputs['Normal']); dif = node('ShaderNodeBsdfDiffuse'); L(bump.outputs[0], dif.inputs['Normal'])
    out = node('ShaderNodeOutputMaterial'); em = node('ShaderNodeEmission')
    def use(k):
        if k == 'nor': L(dif.outputs[0], out.inputs[0])
        else: L(dict(col=c, orm=o2.outputs[0], ao=aoc.outputs[0])[k], em.inputs[0]); L(em.outputs[0], out.inputs[0])
    return m, use
def assemble(s, name):
    low = B.join(name, s.obs); bpy.context.view_layer.update(); obs = [low]; font = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dela.ttf')) if s.text else None
    for txt, at, n, size, col, bone, up, mir in s.text:
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = txt; cu.font = font; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 2; o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); B.active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.view_layer.objects.active; me = o.data; k = len(me.vertices); co = np.empty(k * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); sg = A(-1, 1, 1) if mir else 1; u, v, w = frame(A(*n) * sg, up); c = A(*at) * sg; P = []
        for a, b, _ in co:
            p = c + u * a + v * b + w * .8; q = B.to_b(p[None])[0]; d = B.to_b(-w[None])[0]; ok, hit, _, _ = low.ray_cast(Vector(q), Vector(d), distance=1.6); P.append((B.to_g(np.array(hit)[None])[0] + w * .008) if ok else p - w * .8)
        B.move(o, np.array(P, np.float32)); rs = s.pal[col]; nl = len(me.loops)
        for nm, val in (('Col', np.append(hexc(rs[0]), 1)), ('Orm', A(rs[3] / 4 if len(rs) > 3 else 0, rs[1], rs[2], 1)), ('Part', A(.3, .3, .5, 1))): a = me.attributes.new(nm, 'FLOAT_COLOR', 'CORNER'); a.data.foreach_set('color', np.tile(val, (nl, 1)).astype(np.float32).ravel())
        for nm, val in (('J', A(s.ix[flip_name(bone) if mir else bone], 0, 0, 0)), ('W', A(1, 0, 0, 0))): a = me.attributes.new(nm, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.tile(val, (k, 1)).astype(np.float32).ravel())
        obs.append(o)
    low = B.join(name, obs); B.apply(low, 'DECIMATE', ratio=s.keep, use_collapse_triangulate=True) if s.keep < 1 else None; B.apply(low, 'WEIGHTED_NORMAL', keep_sharp=False, weight=60); return low
def look(low, path, W, **k): B.setmat(low, quick(W)); B.preview(low, path, **k)
def quick(W): # paint straight from the parts, for a fast look
    m = bpy.data.materials.new('q'); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; a, o = n.nodes.new('ShaderNodeAttribute'), n.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'Col'; o.attribute_name = 'Orm'; sp = n.nodes.new('ShaderNodeSeparateColor'); L = n.links.new; L(a.outputs[0], b.inputs['Base Color']); L(o.outputs[0], sp.inputs[0]); L(sp.outputs[1], b.inputs['Roughness']); L(sp.outputs[2], b.inputs['Metallic']); L(a.outputs[0], b.inputs['Emission Color']); mu = n.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 9; L(sp.outputs[0], mu.inputs[0]); L(mu.outputs[0], b.inputs['Emission Strength']); return m
def machine(name, design, out, size=2048, pics=None, blend=None, samples=1, fast=False, **pk):
    t0 = time.time(); s, W, glow = design(); s.keep = 1 if fast else .68; low = assemble(s, name); low.data.calc_loop_triangles(); B.log(name, 'tris', len(low.data.loop_triangles), f'{time.time()-t0:.0f}s')
    if fast: look(low, pics, W, **pk); return low
    B.active(low); B.unwrap(low, 1.1, .0012); m, use = wear_material(W); maps = {}
    for k, kind, sm in (('col', 'EMIT', 5), ('orm', 'EMIT', 4), ('ao', 'EMIT', 4), ('nor', 'NORMAL', 5)): use(k); maps[k] = B.bake(low, None, size, kind, m, sm * samples, selfbake=True); B.log(name, k, f'{time.time()-t0:.0f}s')
    maps['nor'][..., 2] = maps.pop('ao')[..., 0]; maps['col'] = B.srgb(maps['col']); B.export(name, low, s.bones, maps, out, dict(glow=glow, mech=True)); B.lite(name, low, s.bones, out, dict(glow=glow, mech=True), 20000, True); B.setmat(low, B.view_material(name, maps, size))
    if pics: B.preview(low, pics, **pk)
    if blend: B.armature(low, s.bones); bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
