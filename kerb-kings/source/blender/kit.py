"""Shared Blender tools: materials per vertex, booleans, smooth blob modelling, baked shade, compact export."""
import bpy, bmesh, numpy as np, json, gzip, math
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from skimage.measure import marching_cubes

# name: (r, g, b in sRGB 0-1, roughness, metalness, paint slot 0-3 or texture layer, glow)
MATS = {
    'paint': (1, 1, 1, .42, .08, 1, 0), 'stripe': (1, 1, 1, .32, .15, 2, 0), 'accent': (1, 1, 1, .35, .1, 3, 0),
    'carbon': (.055, .058, .065, .42, .3, 0, 0), 'black': (.03, .03, .034, .55, 0, 0, 0), 'void': (.008, .008, .01, .95, 0, 0, 0),
    'chrome': (.86, .87, .9, .12, 1, 0, 0), 'steel': (.5, .51, .54, .35, 1, 0, 0), 'dark_metal': (.16, .165, .18, .38, .9, 0, 0), 'gold': (.85, .62, .25, .25, 1, 0, 0),
    'lens': (.02, .023, .03, .06, .2, 0, 0), 'led': (1, .97, .9, .2, 0, 0, 1), 'tail': (.75, .01, .015, .15, 0, 0, .55), 'amber': (1, .45, .05, .2, 0, 0, .35),
    'leather': (.2, .105, .06, .6, 0, 0, 0), 'suede': (.06, .06, .068, .9, 0, 0, 0), 'tyre': (.033, .033, .036, .82, 0, 0, 0), 'wall': (.055, .055, .06, .62, 0, 0, 0),
    'white': (.92, .91, .88, .45, 0, 0, 0), 'red': (.7, .03, .03, .4, 0, 0, 0), 'glass': (.05, .07, .08, .03, .1, 0, 0),
}

def obj_from(verts, faces, name='o', smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(map(int, f)) for f in faces]); me.validate()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if smooth: me.shade_smooth()
    return o

def apply(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; return o

def subdiv(o, n=3):
    m = o.modifiers.new('s', 'SUBSURF'); m.levels = n; return apply(o)

def boolean(a, b, op='DIFFERENCE', keep=False):
    m = a.modifiers.new('b', 'BOOLEAN'); m.operation = op; m.object = b; m.solver = 'EXACT'; apply(a)
    if not keep: bpy.data.objects.remove(b)
    return a

def copy(o, offset=0.0):
    c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c)
    if offset:
        n = [v.normal.copy() for v in c.data.vertices]
        for v, k in zip(c.data.vertices, n): v.co += k * offset
    return c

def rounded(pts, r=.03, seg=4):
    """Round the corners of a 2D outline."""
    out, n = [], len(pts)
    for i in range(n):
        p = np.array(pts[i], float); a = np.array(pts[i - 1], float) - p; b = np.array(pts[(i + 1) % n], float) - p
        la, lb = np.linalg.norm(a), np.linalg.norm(b); k = min(r, la * .48, lb * .48); a = p + a / la * k; b = p + b / lb * k
        for t in np.linspace(0, 1, seg + 1): out.append(tuple((1 - t) ** 2 * a + 2 * t * (1 - t) * p + t * t * b))
    return out

def prism(pts, axis, lo, hi):
    """Push a 2D outline along x (side view y,z), y (front view x,z) or z (top view x,y)."""
    put = {'x': lambda p, t: (t, p[0], p[1]), 'y': lambda p, t: (p[0], t, p[1]), 'z': lambda p, t: (p[0], p[1], t)}[axis]
    n = len(pts); v = [put(p, lo) for p in pts] + [put(p, hi) for p in pts]
    f = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    o = obj_from(v, f, 'prism', False); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); return o

def cyl(r, depth, axis='x', at=(0, 0, 0), seg=40, r2=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=depth)
    rot = {'x': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'y': Matrix.Rotation(math.pi / 2, 4, 'X'), 'z': Matrix.Identity(4)}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(at) @ rot, verts=bm.verts); me = bpy.data.meshes.new('cyl'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('cyl', me); bpy.context.scene.collection.objects.link(o); return o

def box(size, at=(0, 0, 0), bevel=.01, seg=2, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * .45), segments=seg, affect='EDGES', profile=.5)
    m = Matrix.Translation(at) @ (rot or Matrix.Identity(4)); bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    me = bpy.data.meshes.new('box'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('box', me); bpy.context.scene.collection.objects.link(o); return o

def tube(path, r, seg=10, caps=True):
    """A round bar along a path; r may change along the way."""
    P = [Vector(p) for p in path]; n = len(P); R = r if hasattr(r, '__len__') else [r] * n; v, f = [], []; up = Vector((0, 0, 1)); last = None
    for i, p in enumerate(P):
        t = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized(); a = last - t * last.dot(t) if last else (up.cross(t) if abs(t.z) < .9 else Vector((1, 0, 0)).cross(t)); a.normalize(); last = a; b = t.cross(a)
        v += [p + (a * math.cos(k * 2 * math.pi / seg) + b * math.sin(k * 2 * math.pi / seg)) * R[i] for k in range(seg)]
    for i in range(n - 1): f += [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for k in range(seg)]
    if caps: f += [tuple(range(seg - 1, -1, -1)), tuple(range((n - 1) * seg, n * seg))]
    return obj_from(v, f, 'tube')

def lathe(profile, seg=48, axis='x'):
    """Spin a profile of (along, radius) round an axis."""
    v, f, n = [], [], len(profile)
    for k in range(seg):
        a = 2 * math.pi * k / seg; c, s = math.cos(a), math.sin(a)
        v += [{'x': (p[0], p[1] * c, p[1] * s), 'z': (p[1] * c, p[1] * s, p[0]), 'y': (p[1] * s, p[0], p[1] * c)}[axis] for p in profile]
    for k in range(seg):
        for i in range(n - 1): a, b = k * n + i, ((k + 1) % seg) * n + i; f.append((a, b, b + 1, a + 1))
    return obj_from(v, f, 'lathe')

def arrays(o, sharp=35):
    """Triangles with split normals where edges are sharp."""
    me = o.data; me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(sharp)); me.calc_loop_triangles(); n = len(me.loops)
    co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); vi = np.empty(n, 'i'); me.loops.foreach_get('vertex_index', vi)
    nor = np.array([tuple(c.vector) for c in me.corner_normals], 'f').reshape(-1, 3); tri = np.empty(len(me.loop_triangles) * 3, 'i'); me.loop_triangles.foreach_get('loops', tri)
    return co.reshape(-1, 3)[vi], nor, tri.reshape(-1, 3)

def srgb(c): c = np.asarray(c, 'f'); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

class Part:
    """Collects pieces into one mesh: position, normal, colour+shade, material."""
    def __init__(s): s.P, s.N, s.C, s.M, s.T, s.n = [], [], [], [], [], 0
    def raw(s, p, n, c, m, t):
        s.P.append(np.asarray(p, 'f')); s.N.append(np.asarray(n, 'f')); s.C.append(np.asarray(c, 'f')); s.M.append(np.asarray(m, 'f')); s.T.append(np.asarray(t, 'i') + s.n); s.n += len(p)
    def add(s, o, mat, sharp=35, color=None, mirror=False, keep=False):
        p, n, t = arrays(o, sharp); m = MATS[mat] if isinstance(mat, str) else mat; c = m[:3] if color is None else color
        for q in ((1, -1) if mirror else (1,)):
            f = np.array([q, 1, 1], 'f'); s.raw(p * f, n * f, np.tile(srgb(c), (len(p), 1)), np.tile(np.array(m[3:7], 'f'), (len(p), 1)), t if q > 0 else t[:, ::-1])
        if not keep: bpy.data.objects.remove(o)
        return s
    def join(s): return [np.concatenate(a) for a in (s.P, s.N, s.C, s.M, s.T)]
    def weld(s):
        P, N, C, M, T = s.join(); k = np.round(np.concatenate([P * 2e4, N * 60, C * 255, M * 255], 1)).astype('i8'); _, i, inv = np.unique(k, axis=0, return_index=True, return_inverse=True); T = inv.reshape(-1)[T]
        T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; return P[i], N[i], C[i], M[i], T

def shade(P, N, T, others=(), rays=28, dist=1.2, ground=None, floor=.16, seed=1):
    """How much open sky each vertex sees."""
    v, t, k = [P], [T], len(P)
    for (p2, t2) in others: v.append(p2); t.append(t2 + k); k += len(p2)
    if ground is not None: v.append(np.array([[-9, -9, ground], [9, -9, ground], [9, 9, ground], [-9, 9, ground]], 'f')); t.append(np.array([[0, 1, 2], [0, 2, 3]]) + k)
    tree = BVHTree.FromPolygons([tuple(map(float, q)) for q in np.concatenate(v)], [tuple(map(int, q)) for q in np.concatenate(t)])
    rng = np.random.default_rng(seed); d = rng.normal(size=(rays, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; out = np.empty(len(P), 'f')
    for i, (p, n) in enumerate(zip(P, N)):
        nv = Vector(map(float, n)); o = Vector(map(float, p)) + nv * .006; a = w = 0
        for q in d:
            e = Vector(map(float, q)) + nv * 1.001
            if e.length < 1e-3: continue
            e.normalize(); h = tree.ray_cast(o, e, dist); w += 1; a += 1 if h[0] is None else min(1, h[3] / dist) ** 1.5 * .75
        out[i] = floor + (1 - floor) * a / max(1, w)
    return out

# ---- smooth blobs, for animals, people and rocks ----
def rotm(rx=0, ry=0, rz=0): return np.array((Matrix.Rotation(math.radians(rz), 3, 'Z') @ Matrix.Rotation(math.radians(ry), 3, 'Y') @ Matrix.Rotation(math.radians(rx), 3, 'X')))
def ball(at, r, col, rot=(0, 0, 0), k=.06): r = np.array(r if hasattr(r, '__len__') else (r,) * 3, 'f'); return ('e', np.array(at, 'f'), r, rotm(*rot).T, np.array(col, 'f'), k)
def bone(a, b, ra, rb, col, k=.05, flat=None, rot=(0, 0, 0)): return ('c', np.array(a, 'f'), np.array(b, 'f'), ra, rb, np.array(col, 'f'), k, flat, rotm(*rot).T)

def dist(p, q):
    if q[0] == 'e': u = (q - 0 if False else (p - q[1]) @ q[3].T); l = np.linalg.norm(u / q[2], axis=-1); g = np.linalg.norm(u / q[2] ** 2, axis=-1); return l * (l - 1) / np.maximum(g, 1e-6)
    a, b, ra, rb = q[1:5]; f = q[7]
    if f is not None: s = np.array(f, 'f'); R = q[8]; c = (a + b) / 2; p = (p - c) @ R.T / s; a = R @ (a - c) / s; b = R @ (b - c) / s
    ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); d = np.linalg.norm(p - a - t[..., None] * ab, axis=-1) - (ra + (rb - ra) * t)
    return d * (min(f) if f is not None else 1)

def field(p, prims):
    d = None; w = np.zeros(p.shape[:-1], 'f'); col = np.zeros(p.shape, 'f')
    for q in prims:
        e = dist(p, q); k = q[5] if q[0] == 'e' else q[6]
        if d is None: d = e
        else: h = np.clip(.5 + .5 * (d - e) / k, 0, 1); d = d + (e - d) * h - k * h * (1 - h)
        g = np.exp(-np.clip(e, -.02, 1) / .012); w += g; col += g[..., None] * (q[4] if q[0] == 'e' else q[5])
    return d, col / np.maximum(w, 1e-12)[..., None]

def blob(prims, lo, hi, cell=.012, faces=6000, paint=None, rough=.75, slot=0, part=None, metal=0):
    """Mesh a set of soft shapes, thin it out, colour it."""
    ax = [np.arange(l, h, cell, 'f') for l, h in zip(lo, hi)]; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); d, _ = field(g, prims)
    v, f, _, _ = marching_cubes(d, 0, spacing=(cell,) * 3); v += np.array(lo, 'f'); o = obj_from(v, f[:, ::-1])
    if len(f) > faces: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = faces / len(f); apply(o)
    me = o.data; P = np.array([tuple(q.co) for q in me.vertices], 'f'); me.calc_loop_triangles(); T = np.array([tuple(q.vertices) for q in me.loop_triangles], 'i'); bpy.data.objects.remove(o)
    e = .004; N = np.stack([field(P + np.eye(3, dtype='f')[i] * e, prims)[0] - field(P - np.eye(3, dtype='f')[i] * e, prims)[0] for i in range(3)], -1); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
    fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); flip = (fn * N[T[:, 0]]).sum(1) < 0; T[flip] = T[flip][:, ::-1]
    C = field(P, prims)[1]; R = np.full(len(P), rough, 'f')
    if paint: C = paint(P, N, C)
    part = part or Part(); part.raw(P, N, srgb(np.clip(C, 0, 1)), np.stack([R, np.full(len(P), metal, 'f'), np.full(len(P), slot, 'f'), np.zeros(len(P), 'f')], 1), T); return part

def thin(P, N, C, M, T, ao, cell):
    """A light version for far away: nearby points of the same material become one."""
    k = np.concatenate([np.round(P / cell), np.round(M * 20), np.sign(np.round(N * 1.2))], 1).astype('i4'); _, inv = np.unique(k, axis=0, return_inverse=True); inv = inv.reshape(-1); n = inv.max() + 1; w = np.bincount(inv, minlength=n)[:, None]
    avg = lambda a: np.stack([np.bincount(inv, a[:, i], n) for i in range(a.shape[1])], 1) / w
    p, c, m, a = avg(P), avg(C), avg(M), avg(ao[:, None])[:, 0]; q = avg(N); q /= np.maximum(np.linalg.norm(q, axis=1), 1e-6)[:, None]; t = inv[T]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; t = t[np.unique(np.sort(t, 1), axis=0, return_index=True)[1]]
    return p, q, c, m, t, a
class Pack:
    """Everything in one small file: a JSON list of parts, then the numbers."""
    def __init__(s): s.head, s.buf = {}, bytearray()
    def put(s, name, P, N, C, M, T, ao=None, extra=None, uv=None):
        Q = np.stack([-P[:, 0], P[:, 2], P[:, 1]], 1); K = np.stack([-N[:, 0], N[:, 2], N[:, 1]], 1); lo, hi = Q.min(0), Q.max(0); span = np.maximum(hi - lo, 1e-6); n = len(P)
        ao = np.ones(n) if ao is None else ao; w = {}
        def w_(k, a):
            while len(s.buf) % 4: s.buf.append(0)
            w[k] = [len(s.buf), int(a.size)]; s.buf.extend(a.tobytes())
        w_('p', np.concatenate([np.round((Q - lo) / span * 65535), np.zeros((n, 1))], 1).astype('<u2')); w_('n', np.concatenate([np.round(K * 127), np.zeros((n, 1))], 1).astype('i1'))
        w_('c', np.round(np.concatenate([np.clip(C, 0, 1) ** (1 / 2.2), np.clip(ao, 0, 1)[:, None]], 1) * 255).astype('u1')); mm = M * np.array([255, 255, 1, 255]); mm[:, 2] = M[:, 2] * 20; w_('m', np.round(mm).astype('u1'))
        if uv is not None: w_('u', np.round(np.clip(uv, 0, 1) * 65535).astype('<u2'))
        w_('i', T.astype('<u2' if n < 65536 else '<u4')); s.head[name] = {'lo': lo.round(5).tolist(), 'span': span.round(5).tolist(), 'n': n, 'wide': n >= 65536, 'a': w, **(extra or {})}; print(f'{name}: {len(T)} triangles, {n} points', flush=True)
    def save(s, path):
        h = json.dumps({'parts': s.head}, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); raw = len(h).to_bytes(4, 'little') + h + bytes(s.buf); open(path, 'wb').write(gzip.compress(raw, 9, mtime=0)); print(path, round(len(raw) / 1e6, 2), 'MB, packed', round(len(gzip.compress(raw, 9)) / 1e6, 2))

def clean():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    for m in list(bpy.data.meshes):
        if not m.users: bpy.data.meshes.remove(m)
