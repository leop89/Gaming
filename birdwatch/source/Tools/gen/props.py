"""Buildings, furniture and items. Built in Blender in metres (X forward, Y left, Z up), written for Unreal in cm."""
import bpy, bmesh, numpy as np, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import bwm; from sculpt import Creature, preview, v3, ROOT
from mathutils import Matrix, Vector, Euler
g = np.random.default_rng(77)
WOOD, WOODG, DARK = (.62, .50, .38), (.42, .40, .37), (.30, .22, .16); GRN = (.045, .085, .05); BLK = (.018, .018, .02); STEEL = (.42, .43, .44); RED = (.42, .025, .02); ORG = (.72, .15, .015); WHT = (.62, .61, .57)
class P:
    """collects shaped parts"""
    def __init__(s): s.parts = []; s.stack = [Matrix()]
    def at(s, loc=(0, 0, 0), rot=(0, 0, 0)): s.stack.append(s.stack[-1] @ Matrix.LocRotScale(Vector(loc), Euler([math.radians(a) for a in rot]), None)); return s
    def __enter__(s): return s
    def __exit__(s, *a): s.stack.pop()
    def put(s, bm, mat, col, rough=.6, smooth=False, uv=None, jitter=0.):
        me = bpy.data.meshes.new('m'); bm.transform(s.stack[-1]); bm.normal_update(); bm.to_mesh(me); bm.free(); c = np.array(col)*(1+g.uniform(-jitter, jitter)) if jitter else np.array(col); s.parts.append((me, mat, (*c, rough), smooth, uv))
    def box(s, c, size, mat='Paint', col=WHT, rough=.6, bev=.004, rot=(0, 0, 0), seg=2, jitter=0., grain=None):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bm.transform(Matrix.Diagonal((*size, 1))); b = min(bev, min(size)*.45)
        if b > 0: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=seg, affect='EDGES', profile=.7)
        ax = int(np.argmax(size)) if grain is None else grain; bm.transform(Matrix.LocRotScale(Vector(c), Euler([math.radians(a) for a in rot]), None)); s.put(bm, mat, col, rough, True, ('box', ax), jitter)
    def cyl(s, a, b, r0, r1=None, mat='Metal', col=STEEL, rough=.45, seg=20, bev=0., caps=True, jitter=0.):
        if mat == 'Bark': return s.log(a, b, r0, r0 if r1 is None else r1, col, rough, jitter)
        a, b = Vector(a), Vector(b); r1 = r0 if r1 is None else r1; bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r0, radius2=r1, depth=(b-a).length)
        if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and any(len(f.verts) > 4 for f in e.link_faces)], offset=bev, segments=3, affect='EDGES', profile=.5)
        bm.transform(Matrix.Translation((a+b)/2) @ (b-a).to_track_quat('Z', 'Y').to_matrix().to_4x4()); M_ = s.stack[-1]; s.put(bm, mat, col, rough, True, ('cyl', (M_@a, M_@b, max(r0, r1))), jitter)
    def slat(s, x, z0, z1, h0, h1, col): bm = bmesh.new(); q = [[bm.verts.new((x+e, y, z)) for y, z in ((-h0, z0), (h0, z0), (max(h1, .002), z1), (-max(h1, .002), z1))] for e in (-.025, .025)]; bm.faces.new(q[0][::-1]); bm.faces.new(q[1]); [bm.faces.new((q[0][i], q[0][(i+1) % 4], q[1][(i+1) % 4], q[1][i])) for i in range(4)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); s.put(bm, 'Wood', col, .85, True, ('box', 1), .15)
    def log(s, a, b, r0, r1, col, rough, jitter):
        """a real log: never quite round or straight, with sawn ends"""
        a, b = np.array(a, float), np.array(b, float); ln = np.linalg.norm(b-a); d = (b-a)/ln; e1 = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(d, e1); r = max(r0, r1); n = 26 if r > .06 else 14; m = max(3, int(ln/max(.12, r))+1); A = np.linspace(0, 2*np.pi, n+1); T = np.linspace(0, ln, m); f = g.uniform(0, 6.28, 6); G, K = np.meshgrid(A, T); tp = K/ln
        R = (r0+(r1-r0)*tp)*(1+.035*np.sin(2*G+f[0]+K*1.1)+.025*np.sin(3*G+f[1]-K*2.3)+.018*np.sin(5*G+f[2]+K*5)+.02*np.sin(K*7+f[3])); X = R[..., None]*(np.cos(G)[..., None]*e1+np.sin(G)[..., None]*e2)+K[..., None]*d+a+(r*.10*np.sin(K*1.3+f[4])*np.sin(np.pi*tp))[..., None]*e1; I = np.arange(m*(n+1)).reshape(m, n+1); q0, q1, q2, q3 = I[:-1, :-1], I[:-1, 1:], I[1:, 1:], I[1:, :-1]
        F = np.concatenate([np.stack([q0, q1, q2], -1).reshape(-1, 3), np.stack([q0, q2, q3], -1).reshape(-1, 3)]); V = X.reshape(-1, 3); N = normals(V, F).reshape(m, n+1, 3); e = N[:, 0]+N[:, -1]; e /= np.linalg.norm(e, axis=1, keepdims=True); N[:, 0] = N[:, -1] = e; o = g.uniform(0, 1, 2); U = np.stack([G/6.2832*max(1, round(6.2832*r/.55))+o[0], K/.75+o[1]], -1).reshape(-1, 2); c = np.array(col)*(1+g.uniform(-jitter, jitter)); C = np.tile(c, (len(V), 1))*(1-.35*np.exp(-np.minimum(K, ln-K)/.03)).reshape(-1, 1); M3 = np.array(s.stack[-1].to_3x3()); s.raw(V, F, 'Bark', C, rough, U, N.reshape(-1, 3)@M3.T)
        for k, sg in ((0, -1), (m-1, 1)): P_ = X[k, :-1]; c0 = P_.mean(0); V2 = np.vstack([c0+sg*d*.002, P_]); F2 = np.array([[0, 1+i, 1+(i+1) % n][::sg] for i in range(n)]); q = V2-c0; s.raw(V2, F2, 'WoodEnd', np.tile(c, (n+1, 1)), rough, .5+.47*np.stack([q@e1, q@e2], 1)/R[k].max(), np.tile(M3@(d*sg), (n+1, 1)))
    def ball(s, c, r, mat='Paint', col=WHT, rough=.5, seg=20): bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg//2+2, radius=1); bm.transform(Matrix.Translation(c) @ Matrix.Diagonal((*(r if hasattr(r, '__len__') else (r,)*3), 1))); s.put(bm, mat, col, rough, True)
    def ring(s, c, R, r, axis='x', mat='Metal', col=STEEL, rough=.45, a0=0, a1=360, n=24):
        t = np.radians(np.linspace(a0, a1, n+1)); pts = [Vector(c)+Vector({'x': (0, math.cos(q)*R, math.sin(q)*R), 'y': (math.cos(q)*R, 0, math.sin(q)*R), 'z': (math.cos(q)*R, math.sin(q)*R, 0)}[axis]) for q in t]; s.pipe(pts, r, mat, col, rough)
    def pipe(s, pts, r, mat='Metal', col=STEEL, rough=.45, seg=8):
        b = bwm.Builder(); R_ = np.full(len(pts), r) if np.isscalar(r) else np.array(r); ro = None
        if mat == 'Bark':  # living wood: bends ease in, the thickness wanders, knots swell
            from scipy.ndimage import gaussian_filter1d as gf; X = np.array([list(q) for q in pts], float); Ls = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X, axis=0), axis=1))]; m = max(8, int(Ls[-1]/.022)); t = np.linspace(0, Ls[-1], m); Y = np.stack([np.interp(t, Ls, X[:, j]) for j in range(3)], 1); Y[1:-1] = gf(Y, 1.6, axis=0, mode='nearest')[1:-1]; R_ = np.interp(t, Ls, R_); f = g.uniform(0, 6.28, 7); kn = [(g.uniform(0, Ls[-1]), g.uniform(0, 6.28)) for _ in range(int(Ls[-1]*3))]; pts = Y; seg = 26
            def ro(k_, s_, t=t): A = np.arange(s_)/s_*2*np.pi; G, K = np.meshgrid(A, t); return 1+.035*np.sin(2*G+f[0]+K*3)+.025*np.sin(3*G+f[1]-K*7)+.015*np.sin(7*G+f[2]+K*19)+.03*np.sin(K*11+f[3])+sum(.22*np.exp(-((K-a_)/.012)**2-((np.angle(np.exp(1j*(G-c_))))/.45)**2) for a_, c_ in kn)
        circ = 2*math.pi*float(np.mean(R_)); b.tube(np.array([list(q) for q in pts]), R_, max(seg, 14) if mat == 'Bark' else seg, 0, max(.10, circ*1.15) if mat == 'Bark' else 1., rough=ro, urep=1 if mat == 'Bark' else circ)
        V, N_, U_ = b.V[0], b.N[0], b.U[0].copy(); m3 = np.array(s.stack[-1].to_3x3()); s.raw(V, b.T[0], mat, np.tile(np.array(col, float), (len(V), 1)), rough, U_, N_@m3.T)
    def quad(s, pts, mat, uv, col=(1, 1, 1), rough=.6): bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in pts]); s.put(bm, mat, col, rough, False, ('quad', uv))
    def raw(s, V, F, mat, C, rough=.75, uv=None, N=None):
        me = bpy.data.meshes.new('r'); V = [s.stack[-1] @ Vector(v) for v in V]; me.from_pydata(V, [], F.tolist() if hasattr(F, 'tolist') else F)
        if N is not None: me.shade_smooth(); me.normals_split_custom_set_from_vertices(N.tolist())
        s.parts.append((me, mat, np.c_[C, np.full(len(C), rough)], True, None if uv is None else ('vert', uv)))
    def save(s, name, prev=None, dist=3., extra=None, views=((.6, .3), (2.4, .25))):
        mats = list(dict.fromkeys(p[1] for p in s.parts)); Vs, Ns, Us, Cs, Ts, Ms, n = [], [], [], [], [], [], 0
        for me, mat, col, sm, uv in s.parts:
            if not (uv and uv[0] == 'vert'): me.shade_smooth() if sm else me.shade_flat()
            if sm and np.ndim(col) == 1 and not (uv and uv[0] == 'vert'): me.set_sharp_from_angle(angle=math.radians(38))
            me.calc_loop_triangles(); L = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', L); co = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); nr = np.array([q.vector[:] for q in me.corner_normals]); T = np.array([t.loops[:] for t in me.loop_triangles]); v = co[L]
            if uv and uv[0] == 'quad': U = np.array(uv[1])
            elif uv and uv[0] == 'vert': U = np.asarray(uv[1])[L]
            elif uv and uv[0] == 'cyl':
                a, b, r = np.array(uv[1][0]), np.array(uv[1][1]), uv[1][2]; dx = (b-a)/np.linalg.norm(b-a); e1 = np.cross(dx, [0, 0, 1.] if abs(dx[2]) < .9 else [1., 0, 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(dx, e1); q = v-a; al = q@dx; x1, x2 = q@e1, q@e2; ang = np.arctan2(x2, x1)/6.2832; t3 = ang.reshape(-1, 1); fl = np.empty(len(me.loops), int)
                for pf in me.polygons:
                    ix = np.arange(pf.loop_start, pf.loop_start+pf.loop_total); A_ = ang[ix]
                    if A_.max()-A_.min() > .5: ang[ix] = np.where(A_ < 0, A_+1, A_)
                cap = np.abs(nr@dx) > .8; circ = 6.2832*r; off = g.uniform(0, 1, 2) if mat in ('Bark', 'Wood') else np.zeros(2); U = np.stack([ang*max(1, round(circ/.55)), al/.75], 1) if mat == 'Bark' else np.stack([ang*circ, al], 1); U = np.where(cap[:, None], np.stack([x1, x2], 1)*(1.4 if mat == 'Bark' else 1), U)+off
            else:
                k = np.abs(nr).argmax(1); ax = uv[1] if uv else 2; o = [(1, 2), (0, 2), (0, 1)]; U = np.zeros((len(v), 2))
                for i in range(3): m = k == i; p, q = o[i]; (p, q) = (q, p) if q != ax and p == ax else (p, q); U[m] = np.stack([v[m, p], v[m, q]], 1)
                U += g.uniform(0, 1, 2)
            if np.ndim(col) == 1 and mat in ('Metal', 'Paint', 'Wood') and len(me.edges):
                E = np.empty(len(me.edges)*2, 'i4'); me.edges.foreach_get('vertices', E); E = E.reshape(-1, 2); vn = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('normal', vn); vn = vn.reshape(-1, 3); d_ = co[E[:, 1]]-co[E[:, 0]]; d_ /= np.linalg.norm(d_, axis=1, keepdims=True)+1e-9; k_ = np.zeros(len(co)); c_ = np.zeros(len(co)); np.add.at(k_, E[:, 0], -(d_*vn[E[:, 0]]).sum(1)); np.add.at(k_, E[:, 1], (d_*vn[E[:, 1]]).sum(1)); np.add.at(c_, E.ravel(), 1); k_ /= c_.clip(1); wr = np.clip((k_-.16)*3.2, 0, 1)*(.45+.55*np.sin(co[:, 0]*61+co[:, 1]*47+co[:, 2]*53)**2); q = np.tile(np.array(col, float), (len(co), 1)); hi = np.array([.40, .40, .41]) if mat == 'Metal' else np.array(col[:3])*1.7+.03; q[:, :3] = q[:, :3]*(1-.62*wr[:, None])+hi*.62*wr[:, None]; q[:, 3] = np.clip(q[:, 3]-(.12 if mat == 'Metal' else 0)*wr, .05, 1); col = q
            C = np.tile(col, (len(v), 1)) if np.ndim(col) == 1 else np.asarray(col)[L]; q = v*[100, -100, 100]; Vs.append(q); Ns.append(nr*[1, -1, 1]); Us.append(U); Cs.append(C); Ts.append(T+n); Ms.append(np.full(len(T), mats.index(mat))); n += len(v)
        V = np.concatenate(Vs); r = bwm.write(name, V, np.concatenate(Ns), np.concatenate(Us), np.concatenate(Cs), np.concatenate(Ts), np.concatenate(Ms), mats, extra); assert np.isfinite(V).all(), name; print(name, r, mats, 'cm', (V.max(0)-V.min(0)).round(1), 'min', V.min(0).round(1))
        if prev:
            bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new(name); me.from_pydata((V*[.01, -.01, .01]).tolist(), [], np.concatenate(Ts).tolist()); me.materials.append(bpy.data.materials.new('x')); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate(Cs).astype('f4').ravel()); bpy.context.collection.objects.link(bpy.data.objects.new(name, me)); preview(prev, list(views), target=tuple(((V.max(0)+V.min(0))/2*[.01, -.01, .01]).tolist()), dist=dist, size=(700, 350), samples=8)
def cloth(p, c, size, half, col, seed):
    """a blanket laid over a bed: folds on top, the sides hang down"""
    from sculpt import Noise
    n = Noise(seed); X, Y = np.meshgrid(np.linspace(-size[0]/2, size[0]/2, 150), np.linspace(-size[1]/2, size[1]/2, 160), indexing='ij'); Q = np.stack([X, Y, 0*X], -1).reshape(-1, 3); f = (1-np.abs(n(Q*[1.3, .7, 1], 2.1)))**4*.020+(1-np.abs(n(Q*[.8, 1.6, 1]+5, 4.2)))**4*.010+.004*n(Q, 14); x, y = Q[:, 0], Q[:, 1]; ov = np.clip(np.abs(x)-half, 0, None); s_ = np.sign(x); hang = np.minimum(ov, .3); bend = 1-np.exp(-(hang/.028)); xx = np.where(ov > 0, s_*(half+.028*bend+.012*np.sin(y*17+s_)*np.clip(ov/.1, 0, 1)), x); zz = -(ov-.018*bend)*(ov > 0)+f*np.exp(-ov*14); end = .5*size[1]-np.abs(y); zz = zz-.02*np.exp(-end/.012)*(ov <= 0)
    V = np.stack([xx+c[0], y+c[1], zz+c[2]], 1); a, b = X.shape; I = np.arange(a*b).reshape(a, b); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); st = np.exp(-((y-.50)/.045)**2)+np.exp(-((y-.36)/.02)**2)+np.exp(-((y+.55)/.045)**2); C = np.array(col)[None]*(1+7*f[:, None])*(1-.06*n(Q, 30)[:, None]); C = C*(1-.85*st.clip(0, 1)[:, None])+np.array([.33, .29, .20])*.85*st.clip(0, 1)[:, None]; nn = normals(V, F); p.raw(V, F, 'Fabric', C, .95, np.stack([x, y], 1), nn)
def normals(V, F):
    f = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], f) for i in range(3)]; return N/(np.linalg.norm(N, axis=1, keepdims=True)+1e-12)
def pillow(p, c, size, col):
    from sculpt import Noise
    n = Noise(9); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=96, v_segments=60, radius=1); V = np.array([v.co[:] for v in bm.verts]); bmesh.ops.triangulate(bm, faces=bm.faces[:]); F = np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); q = np.sign(V[:, :2])*np.abs(V[:, :2])**.42; e = np.abs(q).max(1); W = np.c_[q*np.array(size[:2])/2, V[:, 2]*size[2]/2*np.clip(1-e**6, 0, 1)**.5*1.1]; dent = np.exp(-((W[:, 0]/.13)**2+(W[:, 1]/.10)**2)); W[:, 2] -= (W[:, 2] > 0)*dent*.045; W[:, 2] += (W[:, 2] > 0)*((1-np.abs(n(W, 7)))**4*.010); W += np.array(c); p.raw(W, F, 'Fabric', np.array(col)[None]*(1+.08*n(W, 12)[:, None]), .95, W[:, :2], normals(W, F))
def plank_wall(p, x0, x1, z0, z1, y, holes=(), w=.145, t=.028, col=WOOD, vertical=True):
    """boards along x at depth y, with rectangular holes (xa,xb,za,zb)"""
    n = max(1, round((x1-x0)/w)); w = (x1-x0)/n
    for i in range(n):
        a = x0+i*w; segs = [(z0, z1)]
        for xa, xb, za, zb in holes:
            if a+w*.5 > xa and a+w*.5 < xb: segs = [s for q in segs for s in ((q[0], min(q[1], za)), (max(q[0], zb), q[1])) if s[1]-s[0] > .02]
        for q0, q1 in segs: p.box((a+w/2, y+g.normal(0, .0015), (q0+q1)/2), (w-.005, t, q1-q0+g.uniform(-.006, .006)), 'Wood', col, .8, .003, jitter=.16, seg=1, grain=2)
def hide():
    p = P(); W, D, H = 4.2, 2.8, 2.35  # opens to the pond at +X; door at the back
    for i in range(20): p.box((-D/2+(i+.5)*D/20, 0, .02), (D/20-.006, W, .035), 'Wood', WOODG, .85, .003, jitter=.15, grain=1, seg=1)
    with p.at((D/2, 0, 0), (0, 0, 90)): plank_wall(p, -W/2, W/2, 0, H, 0, [(-1.75, 1.75, 1.10, 1.52)]); p.box((0, -.10, 1.08), (3.6, .22, .035), 'Wood', WOOD, .7, .006); p.box((0, .02, 1.54), (3.6, .07, .06), 'Wood', DARK, .8, .006)
    with p.at((-D/2, 0, 0), (0, 0, 90)): plank_wall(p, -W/2, W/2, 0, H-.25, 0, [(-1.75, -.72, 0, 2.02)]); [p.box((x, 0, 1.0), (.07, .09, 2.06), 'Wood', DARK, .8, .006) for x in (-1.78, -.69)]; p.box((-1.235, 0, 2.05), (1.16, .09, .07), 'Wood', DARK, .8, .006)
    for s in (1, -1): 
        with p.at((0, s*W/2, 0)): plank_wall(p, -D/2, D/2, 0, H-.12, 0, [(-.5, .7, 1.10, 1.5)] if s > 0 else [])
    for x in (-D/2+.05, D/2-.05): [p.box((x, y, H/2-.1), (.09, .09, H-.1), 'Wood', DARK, .85, .008) for y in (-W/2+.07, W/2-.07)]
    sl = math.degrees(math.atan2(.25, D)); 
    with p.at((0, 0, H+.03), (0, -sl, 0)):
        for i in range(24): p.box((0, -W/2-.25+(i+.5)*(W+.5)/24, 0), (D+.7, (W+.5)/24-.004, .025), 'Wood', WOODG, .9, .003, jitter=.2, seg=1, grain=0)
        for i in range(9): p.box((-D/2-.3+i*(D+.6)/8, 0, .035), (.52, W+.56, .012), 'Paint', (.055, .06, .055), .95, .004, rot=(0, 3, 0), jitter=.1)
    p.box((.75, 0, .45), (.36, 3.4, .05), 'Wood', WOOD, .7, .01, grain=1); [p.box((.75, y, .22), (.32, .06, .42), 'Wood', DARK, .8, .006) for y in (-1.4, 0, 1.4)]
    p.box((-1.05, 1.2, .78), (.55, 1.3, .045), 'Wood', WOOD, .7, .008, grain=1); [p.box((-1.05+dx, 1.2+dy, .39), (.06, .06, .77), 'Wood', DARK, .8, .005) for dx in (-.22, .22) for dy in (-.58, .58)]
    p.quad([(D/2-.03, .95, 1.62), (D/2-.03, -.25, 1.62), (D/2-.03, -.25, 2.22), (D/2-.03, .95, 2.22)], 'Signs', [(0, .5), (.5, .5), (.5, 1), (0, 1)]); p.save('Hide', '/tmp/p_Hide.png', 9)
def cabin():
    p = P(); L, W, H = 6.4, 4.8, 2.5; r = .115  # door faces +X; walls are stacked logs
    def logs(a, b, holes=()):
        a, b = np.array(a), np.array(b); ln = np.linalg.norm(b-a); d = (b-a)/ln; n = int(H/(r*1.86))
        for i in range(n):
            z = .16+r+i*r*1.86; ex = .24 if i % 2 else .16; segs = [(-ex, ln+ex)]
            for xa, xb, za, zb in holes:
                if za < z < zb: segs = [s for q in segs for s in ((q[0], min(q[1], xa)), (max(q[0], xb), q[1])) if s[1]-s[0] > .05]
            for q0, q1 in segs: A, B = a+d*q0, a+d*q1; p.cyl((*A, z), (*B, z), r*g.uniform(.98, 1.06), None, 'Bark', np.array((.84, .79, .72)), .85, 12, jitter=.12)
    logs((-L/2, -W/2), (L/2, -W/2), [(2.5, 3.9, 1.05, 1.95)]); logs((-L/2, W/2), (L/2, W/2), [(2.5, 3.9, 1.05, 1.95)]); logs((-L/2, -W/2), (-L/2, W/2)); logs((L/2, -W/2), (L/2, W/2), [(1.85, 2.95, 0, 2.16), (3.5, 4.4, 1.05, 1.95)])
    for i in range(34): p.box((-L/2+(i+.5)*(L+1.9)/34, 0, .10), ((L+1.9)/34-.006, W, .06), 'Wood', WOODG, .8, .003, jitter=.15, grain=1, seg=1)
    p.box((.8, 0, .02), (L+2.0, W+.15, .14), 'Paint', (.10, .095, .09), .95, .02); p.box((L/2+2.0, 0, -.02), (.42, 1.6, .16), 'Wood', WOODG, .85, .01, grain=1)
    def frame(x, y, z, w, h, ax):
        for s in (-1, 1): o = (0, s*w/2, 0) if ax == 'y' else (s*w/2, 0, 0); p.box((x+o[0], y+o[1], z+h/2), (.27, .07, h+.07) if ax == 'y' else (.07, .27, h+.07), 'Wood', DARK, .8, .006, grain=2)
        p.box((x, y, z+h+.035), (.29, w+.14, .07) if ax == 'y' else (w+.14, .29, .07), 'Wood', DARK, .8, .006)
    frame(L/2, 0, .13, 1.10, 2.03, 'y')
    for x, y, ax in ((0, -W/2, 'x'), (0, W/2, 'x'), (L/2, 1.55, 'y')): w = 1.4 if ax == 'x' else .9; frame(x, y, 1.05, w, .9, ax); p.box((x, y, 1.02), (.33, w+.1, .05) if ax == 'y' else (w+.1, .33, .05), 'Wood', DARK, .8, .006); p.box((x, y, 1.5), (.006, w, .9) if ax == 'y' else (w, .006, .9), 'Glass', (.5, .55, .55), .08, 0); p.box((x, y, 1.5), (.035, .03, .9) if ax == 'y' else (.03, .035, .9), 'Wood', DARK, .8, .003); p.box((x, y, 1.5), (.035, w, .03) if ax == 'y' else (w, .035, .03), 'Wood', DARK, .8, .003)
    pk = 1.55; run = W/2+.55; sl = math.degrees(math.atan2(pk, W/2)); hyp = run/math.cos(math.radians(sl))
    for s in (1, -1):
        with p.at((.85, s*run/2, H+.18+pk*(1-run/2/(W/2))), (-s*sl, 0, 0)):
            p.box((0, 0, -.02), (L+3.0, hyp, .035), 'Wood', DARK, .9, .003); rows = 13
            for j in range(rows):
                y = -hyp/2+(j+.5)*hyp/rows if s < 0 else hyp/2-(j+.5)*hyp/rows; x = -(L+3.0)/2
                while x < (L+3.0)/2-.05: w = min(g.uniform(.13, .30), (L+3.0)/2-x); p.box((x+w/2, y, .022), (w-.008, hyp/rows*1.35, .018), 'Wood', (.27, .25, .235), .95, .003, rot=(s*4, 0, 0), jitter=.28, grain=1, seg=1); x += w
    for x in (-L/2, L/2):
        for i in range(9): z = H+.17+(i+.5)*pk/9; p.slat(x, z-pk/18+.002, z+pk/18-.002, (W/2)*(1-(i+.02)/9), (W/2)*(1-(i+1)/9), WOOD)
    for y in (-W/2+.12, W/2-.12): p.cyl((L/2+1.7, y, .1), (L/2+1.7, y, H), .085, .075, 'Bark', (.84, .79, .72), .85, 14)
    p.cyl((L/2+1.7, -W/2-.02, H+.06), (L/2+1.7, W/2+.02, H+.06), .085, None, 'Bark', (.84, .79, .72), .85, 14)
    for y0, y1 in ((-W/2+.12, -.85), (.85, W/2-.12)): p.cyl((L/2+1.7, y0, .95), (L/2+1.7, y1, .95), .045, None, 'Bark', (.84, .79, .72), .85, 10); [p.cyl((L/2+1.7, y0+(y1-y0)*t, .1), (L/2+1.7, y0+(y1-y0)*t, .95), .028, None, 'Bark', (.84, .79, .72), .85, 8) for t in np.linspace(.08, .92, 6)]
    with p.at((L/2-.14, .56, .13), (0, 0, -14)): [p.box((-.50+(i+.5)*.2-.5, 0, 1.0), (.195, .045, 1.98), 'Wood', (.40, .36, .30), .8, .004, jitter=.12, grain=2) for i in range(5)]; [p.box((-.5, .035, z), (.95, .03, .12), 'Wood', DARK, .8, .005) for z in (.3, 1.7)]; p.ball((-.92, .06, 1.0), .028, 'Metal', (.35, .27, .12), .35)
    # inside
    p.box((-2.55, -1.35, .50), (1.15, 1.95, .10), 'Wood', WOOD, .75, .01, grain=1); p.box((-2.55, -1.35, .62), (1.05, 1.88, .15), 'Fabric', (.24, .25, .23), .95, .05, seg=4); cloth(p, (-2.55, -1.10, .705), (1.30, 1.40), .52, (.13, .15, .10), 3); pillow(p, (-2.55, -2.05, .755), (.62, .38, .13), (.42, .40, .35)); [p.box((-2.55+dx, -1.35+dy, .3), (.08, .08, .42), 'Wood', DARK, .8, .006) for dx in (-.5, .5) for dy in (-.9, .9)]
    # the stove is an old oil drum (free.py); its lid, door and pipe are made here
    X, Y = -2.50, 1.6; IRON = (.055, .052, .05); p.cyl((X, Y, .935), (X, Y, .950), .292, None, 'Metal', IRON, .7, 40, .005); p.cyl((X, Y, .950), (X, Y, .985), .082, None, 'Metal', IRON, .7, 24, .004); p.cyl((X, Y, .97), (X, Y, 4.35), .072, None, 'Metal', (.07, .066, .063), .7, 24); [p.cyl((X, Y, z), (X, Y, z+.03), .076, None, 'Metal', (.085, .08, .075), .6, 24, .004) for z in (1.45, 2.35)]
    with p.at((X+.283, Y, .50)): p.box((0, 0, 0), (.022, .26, .24), 'Metal', IRON, .65, .006); p.box((.014, 0, 0), (.012, .20, .18), 'Metal', (.075, .07, .066), .6, .005); p.cyl((.02, -.09, 0), (.05, -.09, 0), .008, None, 'Metal', (.30, .29, .28), .4, 12); p.ball((.055, -.09, 0), .014, 'Metal', (.30, .29, .28), .4); [p.cyl((.012, .13, z), (.012, .13, z+.05), .010, None, 'Metal', IRON, .6, 10) for z in (-.09, .05)]
    p.box((-2.50, 1.6, .135), (.80, .80, .012), 'Metal', (.09, .085, .08), .75, .004)
    for z in (1.35, 1.75): p.box((-.9, -W/2+.27, z) if False else (1.9, -W/2+.27, z), (1.1, .26, .03), 'Wood', WOOD, .7, .005, grain=0)
    for i in range(4): p.cyl((1.5+i*.24, -W/2+.27, 1.765), (1.5+i*.24, -W/2+.27, 1.875), .045, None, 'Metal', [(.36, .06, .03), (.35, .36, .36), (.12, .2, .08), (.4, .28, .05)][i], .4, 18, .004)
    p.quad([(-L/2+.14, .6, 1.35), (-L/2+.14, -.75, 1.35), (-L/2+.14, -.75, 2.05), (-L/2+.14, .6, 2.05)][::-1], 'Signs', [(.5, 1), (0, 1), (0, .5), (.5, .5)]); p.save('Cabin', '/tmp/p_Cabin.png', 15, views=((.5, .25), (.12, .1)))
def mast():
    p = P(); H = 26.; b, t = .95, .28
    leg = [np.array([[c[0]*(b+(t-b)*k), c[1]*(b+(t-b)*k), H*k] for k in np.linspace(0, 1, 14)]) for c in ((1, 1), (1, -1), (-1, -1), (-1, 1))]
    for q in leg: p.cyl(q[0], q[-1], .055, .035, 'Metal', (.36, .13, .08), .75, 8)
    for i in range(13):
        for a in range(4): A, B = leg[a], leg[(a+1) % 4]; p.cyl(A[i], B[i+1], .02, None, 'Metal', (.36, .13, .08) if (i//3) % 2 else (.50, .48, .45), .7, 6); p.cyl(B[i], A[i+1], .02, None, 'Metal', (.36, .13, .08) if (i//3) % 2 else (.50, .48, .45), .7, 6); p.cyl(A[i+1], B[i+1], .02, None, 'Metal', (.42, .3, .25), .7, 6)
    [p.box((x*b, y*b, -.1), (.45, .45, .5), 'Paint', (.24, .235, .22), .95, .03) for x in (1, -1) for y in (1, -1)]; p.cyl((0, 0, H), (0, 0, H+3), .025, .012); p.cyl((.35, 0, H-3), (.62, 0, H-3), .42, .42, 'Paint', (.48, .48, .46), .5, 28, .03); p.box((0, 0, H-.1), (.7, .7, .05), 'Metal', STEEL)
    p.save('Mast', '/tmp/p_Mast.png', 45)
    p = P(); BK = (.022, .022, .024); YL = (.46, .23, .02); AL = (.36, .36, .35); p.box((0, 0, .38), (1.25, .62, .05), 'Metal', (.05, .05, .052), .6, .01); [p.cyl((x, y, .0), (x, y, .36), .03, None, 'Metal', (.05, .05, .052), .6, 12, .004) for x in (-.55, .55) for y in (-.25, .25)]
    for y in (-.265, .265): p.pipe([(-.50, y, .44), (-.52, y, .50), (-.52, y, .98), (-.49, y, 1.05), (-.42, y, 1.08), (.42, y, 1.08), (.49, y, 1.05), (.52, y, .98), (.52, y, .50), (.50, y, .44), (.42, y, .42), (-.42, y, .42), (-.50, y, .44)], .0165, 'Paint', BK, .42, 16)
    for x, z in ((-.52, .60), (.52, .60), (-.30, 1.08), (.30, 1.08), (-.30, .42), (.30, .42)): p.cyl((x, -.265, z), (x, .265, z), .0145, None, 'Paint', BK, .42, 16)
    # tank with a pressed seam, cap and gauge
    p.box((.02, 0, .965), (.66, .44, .15), 'Paint', YL, .32, .055, seg=8); p.box((.02, 0, .945), (.70, .48, .012), 'Paint', YL, .34, .005); p.cyl((.10, 0, 1.03), (.10, 0, 1.062), .042, .040, 'Paint', BK, .5, 36, .006); [p.box((.10+math.cos(a)*.041, math.sin(a)*.041, 1.046), (.006, .006, .024), 'Paint', BK, .6, .002, rot=(0, 0, math.degrees(a))) for a in np.linspace(0, 6.283, 14, endpoint=False)]; p.cyl((-.12, 0, 1.03), (-.12, 0, 1.048), .026, None, 'Metal', AL, .3, 28, .003); p.cyl((-.12, 0, 1.047), (-.12, 0, 1.0495), .021, None, 'Paint', (.5, .5, .46), .3, 28)
    # engine: crankcase, finned cylinder, recoil starter, exhaust with a guard, air box
    p.box((.17, 0, .56), (.30, .26, .24), 'Metal', AL, .55, .030, seg=4); p.box((.17, .03, .50), (.34, .30, .05), 'Metal', AL, .55, .010)
    with p.at((.20, .02, .70), (18, 0, 0)): [p.box((0, 0, i*.0155), (.22-.02*(i > 7), .20, .0055), 'Metal', AL, .5, .0015) for i in range(10)]; p.box((0, 0, .075), (.15, .14, .17), 'Metal', AL, .6, .01); p.cyl((.11, .05, .10), (.155, .05, .10), .010, None, 'Paint', (.55, .54, .50), .3, 14, .002); p.pipe([(.15, .05, .10), (.19, .05, .11), (.20, .0, .05), (.18, -.08, -.06)], .0045, 'Rubber', BK, .6, 10)
    p.cyl((.34, 0, .60), (.41, 0, .60), .125, .118, 'Paint', YL, .34, 48, .012); [p.box((.4115, math.cos(a)*.085, .60+math.sin(a)*.085), (.004, .034, .007), 'Paint', (.01, .01, .01), .9, .0008, rot=(math.degrees(a), 0, 0)) for a in np.linspace(0, 6.283, 18, endpoint=False)]; p.cyl((.41, 0, .60), (.418, 0, .60), .045, .042, 'Paint', BK, .5, 32, .003); p.box((.40, -.135, .66), (.03, .055, .022), 'Rubber', BK, .7, .006, seg=3); p.pipe([(.40, -.11, .655), (.405, -.09, .64)], .0035, 'Fabric', (.5, .48, .42), .9, 8)
    p.box((.20, -.215, .74), (.26, .075, .13), 'Metal', (.15, .10, .075), .85, .018, seg=4); [p.box((.20, -.258, .69+i*.017), (.22, .008, .006), 'Metal', (.12, .12, .12), .6, .001) for i in range(7)]; p.pipe([(.09, -.215, .78), (.06, -.215, .82), (.05, -.23, .86)], .014, 'Metal', (.15, .09, .06), .9, 14); p.box((.20, .215, .75), (.19, .085, .13), 'Paint', BK, .55, .016, seg=4); p.cyl((.20, .258, .75), (.20, .268, .75), .012, None, 'Paint', BK, .5, 16, .002)
    # alternator and the control panel with sockets
    p.cyl((.02, 0, .60), (-.24, 0, .60), .118, None, 'Metal', AL, .5, 48, .006); [p.box((-.10, math.cos(a)*.119, .60+math.sin(a)*.119), (.20, .006, .010), 'Metal', AL, .55, .001, rot=(math.degrees(a)-90, 0, 0)) for a in np.linspace(0, 6.283, 26, endpoint=False)]; p.cyl((-.24, 0, .60), (-.31, 0, .60), .122, .105, 'Paint', BK, .5, 48, .010)
    p.box((-.40, 0, .66), (.05, .46, .30), 'Paint', (.045, .047, .05), .5, .012, seg=3); [(p.box((-.428, y, .60), (.008, .066, .066), 'Paint', (.03, .03, .03), .4, .004), p.cyl((-.430, y, .60), (-.436, y, .60), .026, None, 'Paint', (.012, .012, .012), .5, 28, .002)) for y in (-.13, -.04, .05)]; p.cyl((-.426, .145, .61), (-.432, .145, .61), .030, None, 'Metal', AL, .25, 32, .002); p.cyl((-.4315, .145, .61), (-.4325, .145, .61), .026, None, 'Paint', (.55, .55, .50), .3, 32); p.box((-.4335, .140, .617), (.0008, .003, .022), 'Paint', (.4, .02, .02), .4, 0, rot=(35, 0, 0)); [p.box((-.430, y, .735), (.012, .022, .034), 'Paint', q, .4, .003) for y, q in ((-.15, (.4, .02, .015)), (-.10, BK), (-.05, BK))]; p.box((-.4262, .09, .735), (.0012, .15, .045), 'Paint', (.46, .44, .36), .5, 0)
    p.pipe([(-.436, -.04, .60), (-.50, -.04, .58), (-.56, -.03, .45), (-.62, .02, .22), (-.66, .10, .03), (-.60, .22, .012), (-.40, .34, .012)], .0075, 'Rubber', BK, .6, 12); [p.cyl((x, y, .405), (x, y, .43), .022, None, 'Rubber', BK, .8, 16, .004) for x in (-.4, .4) for y in (-.24, .24)]
    p.save('Generator', '/tmp/p_Generator.png', 3.4)
    p = P(); p.box((0, 0, .65), (.09, .09, 1.5), 'Wood', DARK, .9, .008); p.box((.075, 0, 1.25), (.10, .34, .46), 'Paint', (.20, .215, .20), .6, .015); p.box((.128, 0, 1.25), (.012, .22, .32), 'Paint', (.36, .30, .02), .6, .005); p.save('SwitchPost', '/tmp/p_SwitchPost.png', 3)
    p = P(); p.cyl((0, 0, 0), (.21, 0, 0), .014, None, 'Metal', STEEL, .4, 12); p.cyl((.20, 0, 0), (.30, 0, 0), .022, None, 'Paint', RED, .45, 14, .006); p.cyl((0, -.03, 0), (0, .03, 0), .028, None, 'Metal', STEEL, .4, 16); p.save('SwitchLever', '/tmp/p_SwitchLever.png', .9)
def gate():
    p = P(); W = 4.6
    for z in np.linspace(.18, 1.2, 6): p.cyl((0, 0, z), (0, W/2-.03, z), .02, None, 'Metal', (.33, .345, .33), .6, 12)
    for y in (0.03, W/2-.04, W/4): p.cyl((0, y, .14), (0, y, 1.24), .024, None, 'Metal', (.33, .345, .33), .6, 12)
    p.cyl((0, .05, .2), (0, W/2-.06, 1.18), .016, None, 'Metal', (.33, .345, .33), .6, 10); p.save('GateLeaf', '/tmp/p_GateLeaf.png', 5)
    p = P(); p.cyl((0, 0, -.4), (0, 0, 1.55), .115, .105, 'Bark', (.95, .85, .7), .85, 16, .01); p.save('GatePost')
    p = P(); p.ring((0, 0, 0), .075, .009, 'y', 'Metal', (.32, .30, .27), .5); 
    for i in range(9): p.ring((math.sin(i*1.3)*.012, (i-4)*.036, -.055-.055*(1-((i-4)/4)**2)), .022, .006, 'x' if i % 2 else 'z', 'Metal', (.34, .31, .27), .5, n=12)
    p.box((.02, 0, -.17), (.035, .062, .058), 'Metal', (.45, .33, .10), .4, .008); p.ring((.02, 0, -.14), .02, .006, 'x', 'Metal', STEEL, .3, 0, 180, 12); p.save('GateChain', '/tmp/p_GateChain.png', 1.2)
    p = P(); p.cyl((0, 0, -.4), (0, 0, 1.18), .062, .058, 'Bark', (.95, .85, .7), .85, 12, .006)
    for z in (.42, .82, 1.08): p.cyl((0, 0, z), (0, 2.4, z), .042, .038, 'Bark', (.95, .85, .7), .85, 10)
    p.save('Fence', '/tmp/p_Fence.png', 5)
    p = P(); [p.box((0, y, .95), (.10, .10, 2.7), 'Wood', DARK, .85, .01, grain=2) for y in (-.85, .85)]; p.box((0, 0, 1.45), (.045, 1.62, 1.12), 'Wood', WOOD, .8, .008, grain=1); p.quad([(.026, -.74, .96), (.026, .74, .96), (.026, .74, 1.94), (.026, -.74, 1.94)][::1], 'Signs', [(0, .5), (.5, .5), (.5, 1), (0, 1)]); p.box((0, 0, 2.32), (.52, 2.15, .03), 'Wood', (.27, .25, .235), .9, .005, rot=(0, 14, 0), grain=1); p.save('Board', '/tmp/p_Board.png', 5)
    p = P(); p.box((0, 0, .55), (.09, .09, 1.5), 'Wood', DARK, .85, .008, grain=2); p.box((.055, 0, 1.12), (.025, .50, .15), 'Wood', WOOD, .8, .006, grain=1); p.quad([(.069, -.23, 1.06), (.069, .23, 1.06), (.069, .23, 1.18), (.069, -.23, 1.18)], 'Signs', [(.5, .25), (1, .25), (1, .375), (.5, .375)]); p.save('TrailPost', '/tmp/p_TrailPost.png', 3)
    p = P(); p.box((0, 0, .72), (.075, .075, 2.0), 'Wood', DARK, .85, .008, grain=2); p.box((0, 0, 1.74), (.44, .44, .025), 'Wood', WOOD, .8, .005); [p.box((x, y, 1.79), sz, 'Wood', WOOD, .8, .004) for x, y, sz in ((.22, 0, (.02, .46, .07)), (-.22, 0, (.02, .46, .07)), (0, .22, (.44, .02, .07)), (0, -.22, (.44, .02, .07)))]; [p.box((x, y, 1.96), (.022, .022, .40), 'Wood', DARK, .8, .003) for x in (-.19, .19) for y in (-.19, .19)]; [p.box((0, s*.155, 2.225), (.58, .36, .02), 'Wood', (.27, .25, .235), .9, .004, rot=(-s*27, 0, 0)) for s in (1, -1)]; [p.ball((g.uniform(-.17, .17), g.uniform(-.17, .17), 1.757), (.008, .005, .004), 'Paint', (.05, .045, .04), .7, 6) for _ in range(90)]; p.save('Feeder', '/tmp/p_Feeder.png', 3.4)
def snag():
    for k in range(2):
        p = P(); r = np.random.default_rng(k+3); H = [2.1, 1.75][k]; z = np.linspace(-.3, H, 9); pts = np.stack([.05*np.sin(z*2+k), .05*np.cos(z*1.7), z], 1); p.pipe(pts, np.interp(z, [-.3, 0, H], [.13, .085, .045]), 'Bark', (.8, .74, .66), .9, 14); top = pts[-1]
        for i in range(4): az = i*1.9+k; h = H*(.55+.13*i); q = np.array([np.interp(h, z, pts[:, j]) for j in range(3)]); d = np.array([math.cos(az), math.sin(az), .35]); l = r.uniform(.35, .75); p.pipe([q, q+d*l*.5+[0, 0, .02], q+d*l+[0, 0, .10*l]], [.028, .019, .008], 'Bark', (.8, .74, .66), .9, 8)
        q = np.array([np.interp(H*.94, z, pts[:, j]) for j in range(3)]); p.pipe([q-[0, .02, 0], q+[.02, .30, .03], q+[.0, .62, .035], q+[.03, .88, .08]], [.026, .021, .017, .008], 'Bark', (.8, .74, .66), .9, 10); print('perch', k, (q+[.0, .50, .034+.018]).round(3)); p.save(f'Snag_{"AB"[k]}', f'/tmp/p_Snag{k}.png', 4)
def truck():
    """the amber warning bar on the roof of the ranger's pickup"""
    p = P(); p.box((0, 0, .015), (.20, 1.05, .022), 'Paint', BLK, .5, .006); [p.box((-.02, y, .045), (.05, .06, .05), 'Metal', STEEL, .4, .006) for y in (-.45, .45)]
    for y in (-.36, .36): p.box((0, y, .062), (.17, .32, .075), 'Glow', (.85, .28, .02), .25, .022, seg=5)
    p.box((0, 0, .062), (.17, .38, .070), 'Paint', (.02, .02, .02), .35, .02, seg=5); [p.box((0, y, .062), (.176, .012, .080), 'Paint', BLK, .5, .003) for y in (-.525, -.195, .195, .525)]; p.save('LightBar', '/tmp/p_LightBar.png', 2.)
def items():
    def cam():
        p = P(); G = (.022, .022, .024); p.box((0, 0, 0), (.060, .138, .086), 'Rubber', G, .62, .022, seg=6); p.box((.014, -.056, -.004), (.080, .042, .088), 'Rubber', (.013, .013, .014), .85, .020, seg=6); p.cyl((-.030, .006, .040), (.046, .010, .036), .024, .034, 'Rubber', G, .55, 40, .008); p.cyl((-.052, .006, .043), (-.026, .006, .043), .017, .015, 'Rubber', (.01, .01, .01), .9, 28, .004); p.box((-.033, .010, -.006), (.003, .078, .054), 'Screen', (.03, .04, .04), .1, .002)
        p.cyl((.03, .012, .0), (.052, .012, 0), .036, None, 'Metal', (.35, .35, .35), .3, 36, .002); p.cyl((.052, .012, 0), (.135, .012, 0), .0385, .041, 'Rubber', G, .5, 40, .004); p.cyl((.075, .012, 0), (.118, .012, 0), .0432, None, 'Rubber', (.028, .028, .03), .9, 48, .002); p.cyl((.135, .012, 0), (.215, .012, 0), .046, .052, 'Rubber', G, .5, 40, .003); p.cyl((.212, .012, 0), (.2135, .012, 0), .046, None, 'Glass', (.03, .025, .05), .02, 36); p.cyl((.150, .012, 0), (.154, .012, 0), .0488, None, 'Metal', (.45, .05, .03), .3, 40)
        p.cyl((.030, -.052, .046), (.030, -.052, .053), .009, None, 'Metal', (.4, .4, .4), .3, 18, .002); p.cyl((.0, -.050, .045), (0, -.050, .055), .013, None, 'Rubber', (.03, .03, .03), .6, 24, .002); p.cyl((.004, .007, .066), (.004, .007, .080), .014, .012, 'Metal', (.10, .10, .10), .4, 24, .002); p.box((.006, .007, .092), (.034, .062, .027), 'Rubber', G, .5, .011, seg=5); p.box((.0215, .007, .092), (.008, .050, .017), 'Glow', (.20, .20, .185), .15, .003, seg=3)
        W1 = (.50, .50, .47); K = (.009, .009, .010)
        def ribs(x0, x1, r, n, w=.0016): [p.box(((x0+x1)/2, .012+math.cos(a)*r, math.sin(a)*r), (x1-x0, .0022, w), 'Rubber', K, .85, .0005, rot=(math.degrees(a), 0, 0), seg=1) for a in np.linspace(0, 2*math.pi, n, endpoint=False)]
        ribs(.078, .115, .0438, 56); ribs(.166, .196, .0505, 60)
        def tick(x, a, r, l=.004, w=.0009, col=W1): p.box((x, .012+math.cos(a)*r, math.sin(a)*r), (l, w, .0005), 'Paint', col, .6, 0, rot=(math.degrees(a)-90, 0, 0))
        [tick(.0605, math.pi/2+(i-6)*.17, .0394, .005 if i % 3 else .008) for i in range(13)]; [tick(.1265, math.pi/2+(i-8)*.13, .0411, .0035 if i % 4 else .007, col=W1 if i != 8 else (.6, .16, .02)) for i in range(17)]; [p.box((.143, .012+math.cos(a)*.0478, math.sin(a)*.0478), (.006, .0045, .0006), 'Paint', W1, .6, 0, rot=(math.degrees(a)-90, 0, 0)) for a in np.linspace(1.2, 1.95, 7)]
        for c_, r_, n_ in (((.0, -.050, .0545), .0136, 26), ((-.004, .050, .0480), .0150, 30)):  # knurled dials
            if n_ == 30: p.cyl((c_[0], c_[1], .040), (c_[0], c_[1], c_[2]+.0055), .0145, None, 'Rubber', (.02, .02, .021), .6, 30, .001)
            [p.box((c_[0]+math.cos(a)*r_, c_[1]+math.sin(a)*r_, c_[2]), (.0016, .0011, .0085), 'Rubber', K, .8, 0, rot=(0, 0, math.degrees(a))) for a in np.linspace(0, 2*math.pi, n_, endpoint=False)]
            [p.box((c_[0]+math.cos(a)*r_*.66, c_[1]+math.sin(a)*r_*.66, c_[2]+(.0008 if n_ == 26 else .0058)), (.0022, .0007, .0004), 'Paint', W1, .6, 0, rot=(0, 0, math.degrees(a))) for a in np.linspace(0, 2*math.pi, 9, endpoint=False)]
        p.box((-.012, -.030, .0436), (.026, .020, .0012), 'Screen', (.05, .07, .06), .15, .0004); [p.cyl((x, y, .0425), (x, y, .0455), .0034, None, 'Rubber', K, .5, 14, .0008) for x, y in ((.018, -.034), (.020, -.026), (-.018, .034))]
        [p.cyl((-.0295, y, z), (-.0335, y, z), .0036, None, 'Rubber', K, .5, 14, .0008) for y, z in ((-.040, .024), (-.040, .010), (-.052, .018), (.056, .018), (.056, .004), (.056, -.010))]; p.cyl((-.029, -.044, -.012), (-.0335, -.044, -.012), .011, None, 'Rubber', K, .7, 28, .001); p.cyl((-.033, -.044, -.012), (-.0345, -.044, -.012), .0045, None, 'Metal', (.2, .2, .2), .4, 18)
        p.box((.004, .007, .1062), (.026, .050, .0008), 'Rubber', (.030, .030, .032), .9, .0003); p.box((.0215, .007, .0815), (.004, .030, .0045), 'Paint', (.10, .005, .005), .2, .001); [p.box((-.0113, .007+dy, .092), (.0008, .010, .006), 'Paint', q_, .5, .0002) for dy, q_ in ((-.016, (.03, .03, .03)), (-.003, (.03, .03, .03)), (.014, (.05, .20, .04)))]; [p.box((-.0117, .007+(i-4)*.0045, .1005), (.0005, .0028 if i % 3 else .0036, .0007), 'Paint', W1, .6, 0) for i in range(9)]
        for y in (-.072, .072): p.ring((.004, y, .030), .0055, .0011, 'x', 'Metal', (.35, .35, .35), .3)
        strap = [(.004, .078, .030), (.0, .090, .010), (-.006, .096, -.030), (-.010, .088, -.075), (-.014, .070, -.115)]; [p.box(tuple((np.array(a)+np.array(b))/2), (.030, .0022, float(np.linalg.norm(np.array(a)-np.array(b)))+.003), 'Fabric', (.035, .032, .03), .9, .0006, rot=(math.degrees(math.atan2(-(b[1]-a[1]), b[2]-a[2])), 0, 0)) for a, b in zip(strap, strap[1:])]
        p.save('Camera', '/tmp/p_Camera.png', .72)
    cam()
    p = P(); p.cyl((-.01, 0, .035), (.125, 0, .035), .0185, .0175, 'Paint', ORG, .42, 28, .003); p.cyl((.118, 0, .035), (.1265, 0, .035), .0205, None, 'Paint', (.03, .03, .03), .5, 28, .002); p.cyl((.1262, 0, .035), (.1268, 0, .035), .0140, None, 'Paint', (.004, .004, .004), .95, 24); p.box((.004, 0, .029), (.052, .030, .036), 'Paint', ORG, .46, .010, seg=6); p.cyl((-.024, 0, .035), (-.008, 0, .035), .0165, .0185, 'Paint', ORG, .46, 28, .005); p.cyl((-.0262, 0, .035), (-.0235, 0, .035), .0085, None, 'Metal', (.22, .22, .22), .35, 24, .001); p.cyl((.060, 0, .035), (.066, 0, .035), .0194, None, 'Paint', ORG, .46, 28, .001); p.cyl((.012, -.0165, .040), (.012, .0165, .040), .0055, None, 'Metal', (.30, .30, .30), .35, 20, .0012); p.box((.046, 0, .0545), (.09, .0050, .0022), 'Paint', ORG, .5, .0008); [p.box((.075, s_*.0186, .035), (.040, .0006, .012), 'Paint', (.55, .52, .44), .6, .0002) for s_ in (-1, 1)]
    with p.at((-.022, 0, -.030), (0, 16, 0)): p.box((0, 0, 0), (.034, .027, .098), 'Rubber', (.03, .03, .032), .8, .0115, seg=6); [p.box((0, s_*.0137, -.042+i*.0085), (.022, .0008, .0026), 'Rubber', (.022, .022, .024), .85, .0004) for i in range(11) for s_ in (-1, 1)]
    p.ring((.028, 0, .000), .017, .0028, 'y', 'Paint', ORG, .42, 170, 370, 14); p.box((.020, 0, .003), (.006, .007, .020), 'Metal', (.12, .12, .12), .4, .002, rot=(0, -14, 0)); p.box((-.030, 0, .056), (.012, .010, .022), 'Metal', (.12, .12, .12), .4, .003, rot=(0, -32, 0)); p.box((.10, 0, .056), (.006, .003, .008), 'Paint', (.03, .03, .03), .5, .001); p.save('FlareGun', '/tmp/p_FlareGun.png', .6)
    p = P(); p.cyl((0, 0, 0), (.0, 0, .070), .0133, None, 'Paint', RED, .45, 24, .001); p.cyl((0, 0, 0), (0, 0, .012), .0142, None, 'Metal', (.50, .36, .12), .3, 24, .0015); p.save('Flare', '/tmp/p_Flare.png', .3)
    p = P(); p.box((0, 0, .028), (.092, .066, .052), 'Paint', ORG, .55, .005); p.box((0, 0, .056), (.096, .070, .010), 'Paint', (.05, .05, .05), .5, .003); p.quad([(.0475, -.028, .012), (.0475, .028, .012), (.0475, .028, .046), (.0475, -.028, .046)], 'Signs', [(.5, .375), (.75, .375), (.75, .5), (.5, .5)]); [p.cyl((-.028+i*.028, y, .058), (-.028+i*.028, y, .088), .0133, None, 'Metal' if i % 2 else 'Paint', (.50, .36, .12) if i % 2 else RED, .4, 20, .001) for i in range(3) for y in (-.016, .016)]; p.save('FlareBox', '/tmp/p_FlareBox.png', .5)
    p = P(); p.cyl((0, 0, 0), (0, 0, .165), .0265, None, 'Paint', (.42, .36, .04), .35, 32, .004); p.cyl((0, 0, .03), (0, 0, .13), .0268, None, 'Paint', (.40, .03, .02), .4, 32); p.cyl((0, 0, .165), (0, 0, .178), .0225, .016, 'Metal', STEEL, .3, 28, .002); p.box((.004, 0, .198), (.052, .026, .040), 'Paint', (.02, .02, .022), .55, .006, seg=3); p.cyl((.028, 0, .203), (.040, 0, .203), .005, None, 'Paint', (.5, .5, .5), .5, 14, .001); p.box((-.026, 0, .185), (.012, .018, .075), 'Paint', (.02, .02, .022), .55, .004, rot=(0, 9, 0)); p.box((.010, 0, .222), (.030, .016, .008), 'Paint', ORG, .5, .003); p.save('Spray', '/tmp/p_Spray.png', .7)
    p = P(); p.cyl((-.105, 0, 0), (.035, 0, 0), .0150, None, 'Metal', (.045, .045, .05), .42, 28, .003); [p.cyl((-.085+i*.012, 0, 0), (-.079+i*.012, 0, 0), .0158, None, 'Metal', (.06, .06, .065), .5, 24) for i in range(8)]; p.cyl((.035, 0, 0), (.060, 0, 0), .0155, .0235, 'Metal', (.045, .045, .05), .42, 32, .002); p.cyl((.060, 0, 0), (.086, 0, 0), .0240, None, 'Metal', (.045, .045, .05), .42, 32, .003); p.cyl((.0855, 0, 0), (.0866, 0, 0), .0195, None, 'Glow', (.9, .87, .75), .1, 28); p.cyl((.02, 0, .014), (.02, 0, .0185), .0055, None, 'Rubber', (.25, .03, .02), .6, 14, .001); p.save('Torch', '/tmp/p_Torch.png', .55)
    p = P(); [(p.cyl((0, y, 0), (0, y, .046), .0072, None, 'Paint', (.06, .30, .08), .35, 18, .001), p.cyl((0, y, .046), (0, y, .0500), .0072, None, 'Metal', (.45, .35, .15), .3, 18, .001), p.cyl((0, y, .05), (0, y, .0520), .0027, None, 'Metal', STEEL, .3, 10)) for y in (-.0225, -.0075, .0075, .0225)]; p.box((0, 0, .022), (.0165, .063, .030), 'Paint', (.30, .30, .27), .6, .002); p.save('Battery', '/tmp/p_Battery.png', .3)
    p = P(); p.box((0, 0, .045), (.115, .185, .085), 'Paint', (.42, .025, .02), .42, .018, seg=5); p.box((0, 0, .062), (.118, .188, .006), 'Paint', (.05, .05, .05), .6, .002); [p.box((.0590, 0, .038), s, 'Paint', (.62, .62, .58), .7, .002) for s in ((.003, .040, .013), (.003, .013, .040))]; p.pipe([(0, -.045, .088), (0, -.035, .108), (0, .035, .108), (0, .045, .088)], .005, 'Fabric', (.05, .05, .05), .9); p.save('FirstAid', '/tmp/p_FirstAid.png', .7)
    p = P(); p.ring((-.028, 0, .003), .012, .0028, 'z', 'Metal', (.50, .37, .12), .3); p.box((.012, 0, .003), (.056, .005, .0035), 'Metal', (.50, .37, .12), .3, .001); [p.box((.026+i*.007, -.005-.001*(i % 2), .003), (.0045, .007+.002*(i % 2), .003), 'Metal', (.50, .37, .12), .3, .0006) for i in range(3)]; p.box((-.075, 0, .003), (.060, .026, .005), 'Paint', ORG, .5, .002); p.quad([(-.047, .010, .0058), (-.103, .010, .0058), (-.103, -.010, .0058), (-.047, -.010, .0058)][::-1], 'Signs', [(1, .5), (.75, .5), (.75, .375), (1, .375)]); p.save('Key', '/tmp/p_Key.png', .34)
    p = P(); p.box((0, 0, .013), (.215, .155, .024), 'Paint', (.055, .035, .02), .75, .004); p.box((0, .003, .013), (.208, .148, .019), 'Paint', (.52, .47, .36), .9, .001); p.box((0, -.0, .0262), (.216, .156, .003), 'Paint', (.075, .045, .025), .7, .001); p.quad([(-.09, .060, .0282), (-.09, -.060, .0282), (.09, -.060, .0282), (.09, .060, .0282)][::1], 'Signs', [(.25, .5), (0.0, .5), (0, .25), (.25, .25)]); p.cyl((-.08, -.09, .006), (.06, -.095, .006), .004, .004, 'Paint', (.35, .22, .03), .5, 8); p.save('Logbook', '/tmp/p_Logbook.png', .7)
    p = P(); p.cyl((0, 0, 0), (0, 0, .035), .075, .070, 'Metal', (.10, .15, .11), .5, 28, .006); p.cyl((0, 0, .035), (0, 0, .150), .050, .046, 'Glass', (.55, .55, .5), .05, 28, 0, False); p.cyl((0, 0, .055), (0, 0, .105), .010, .004, 'Glow', (1., .50, .14), .3, 12); p.cyl((0, 0, .150), (0, 0, .185), .058, .032, 'Metal', (.10, .15, .11), .5, 28, .004); [p.cyl((.056*math.cos(a), .056*math.sin(a), .03), (.056*math.cos(a), .056*math.sin(a), .155), .003, None, 'Metal', STEEL, .4, 8) for a in (0, 1.57, 3.14, 4.71)]; p.ring((0, 0, .175), .068, .003, 'x', 'Metal', STEEL, .4, 0, 180, 16); p.save('Lantern', '/tmp/p_Lantern.png', .8)
    p = P(); p.box((0, 0, .085), (.24, .36, .17), 'Paint', (.13, .15, .12), .6, .012, seg=3); p.box((.122, .07, .105), (.006, .17, .085), 'Paint', (.02, .02, .02), .8, .003); [p.box((.126, .07, .075+i*.012), (.004, .155, .004), 'Metal', (.2, .2, .2), .5, .001) for i in range(6)]; p.box((.122, -.10, .125), (.006, .10, .045), 'Screen', (.6, .35, .08), .2, .002); [p.cyl((.12, -.14+i*.04, .06), (.136, -.14+i*.04, .06), .013, None, 'Rubber', (.03, .03, .03), .5, 18, .002) for i in range(3)]; p.cyl((-.06, .14, .17), (-.06, .14, .62), .003, .0015, 'Metal', STEEL, .3, 8); p.box((.02, .235, .035), (.055, .045, .07), 'Rubber', (.03, .03, .03), .6, .012, seg=3); p.pipe([(.02, .235, .06), (.09, .26, .03), (.13, .21, .02), (.12, .15, .04)], .004, 'Rubber', (.02, .02, .02), .7); p.save('Radio', '/tmp/p_Radio.png', 1.1)
def guns():
    """revolver, rifle sights and all the ammunition (the shotgun and rifle come from free.py). Origin sits in the right hand; the sights look along +X."""
    WAL = (.30, .15, .07); BLU = (.050, .052, .058); BRS = (.30, .20, .07)
    def loft(p, S, mat, col, rough, n=28, pw=2.6, ax=0):
        """skin over cross-sections (x, z middle, half height, half width)"""
        S = np.array(S, float); t = np.linspace(0, len(S)-1, (len(S)-1)*8+1); from scipy.interpolate import PchipInterpolator as pc; Q = pc(np.arange(len(S)), S)(t); a = np.arange(n)/n*2*np.pi; f = lambda q: np.sign(q)*np.abs(q)**(2/pw); bm = bmesh.new()
        R = [[bm.verts.new((x, hy*f(math.cos(k)), z+hz*f(math.sin(k)))) for k in a] for x, z, hz, hy in Q]; [bm.faces.new((A[i], A[(i+1) % n], B[(i+1) % n], B[i])) for A, B in zip(R, R[1:]) for i in range(n)]; bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); p.put(bm, mat, col, rough, True, ('box', ax))
    def trig(p, x, z, R=.017): p.ring((x, 0, z), R, .0022, 'y', 'Metal', BLU, .4, 165, 375, 18); p.box((x-.004, 0, z+.003), (.004, .005, .019), 'Metal', (.10, .10, .10), .35, .0015, rot=(0, -12, 0))
    # revolver: six chambers, ribbed barrel, walnut grip
    p = P(); z = .036; p.box((.012, 0, .026), (.074, .0155, .052), 'Metal', BLU, .32, .005, seg=3); p.cyl((.045, 0, z+.006), (.150, 0, z+.006), .0085, None, 'Metal', BLU, .28, 28, .001); p.cyl((.045, 0, z-.009), (.126, 0, z-.009), .0052, None, 'Metal', BLU, .3, 20, .002); p.box((.096, 0, z-.001), (.100, .0072, .014), 'Metal', BLU, .3, .001); p.box((.090, 0, z+.0155), (.118, .0060, .0042), 'Metal', BLU, .5, .0008); p.cyl((.1498, 0, z+.006), (.1503, 0, z+.006), .0047, None, 'Paint', (.003, .003, .003), .95, 20)
    p.cyl((-.006, 0, z-.003), (.036, 0, z-.003), .0190, None, 'Metal', (.040, .042, .046), .42, 36, .0015); [p.box((.022, .0188*math.cos(a), z-.003+.0188*math.sin(a)), (.024, .0062, .0062), 'Metal', (.020, .021, .024), .4, .0028, rot=(math.degrees(a), 0, 0), seg=3) for a in np.arange(6)*math.pi/3+.52]; [p.cyl((-.0064, .0115*math.cos(a), z-.003+.0115*math.sin(a)), (-.0076, .0115*math.cos(a), z-.003+.0115*math.sin(a)), .0052, None, 'Metal', BRS, .55, 16) for a in np.arange(6)*math.pi/3]
    p.box((.143, 0, z+.0215), (.016, .0026, .0095), 'Metal', BLU, .5, .0008, rot=(0, -14, 0)); [p.box((-.016, y, z+.0185), (.006, .0032, .006), 'Metal', BLU, .5, .0006) for y in (-.0042, .0042)]; p.box((-.030, 0, z+.010), (.009, .0065, .026), 'Metal', (.05, .05, .052), .5, .002, rot=(0, -28, 0)); p.box((-.037, 0, z+.022), (.013, .0085, .0045), 'Metal', (.05, .05, .052), .55, .0015, rot=(0, 18, 0)); trig(p, .018, -.006, .0155)
    with p.at((-.020, 0, .022), (0, 107, 0)): loft(p, [(0, .000, .0115, .0080), (.018, .002, .0140, .0105), (.040, .001, .0145, .0135), (.070, -.001, .0145, .0140), (.098, -.004, .0190, .0150), (.108, -.005, .0185, .0140), (.112, -.005, .0160, .0115)], 'Walnut', WAL, .42, 28, 2.3); [p.cyl((.052, y, .0), (.052, y*1.1, .0), .0036, None, 'Metal', BRS, .3, 14) for y in (-.0132, .0132)]
    p.save('Revolver', '/tmp/p_Revolver.png', .5)
    # the rifle itself is Stein Games' (free.py); these are the iron sights it came without: a peep on the rail, a hooded blade
    p = P(); p.box((.012, 0, .0615), (.018, .0150, .0052), 'Metal', BLU, .45, .001); p.box((.012, 0, .0645), (.006, .0070, .0040), 'Metal', BLU, .45, .0008); p.ring((.012, 0, .0715), .0052, .0014, 'x', 'Metal', BLU, .45, n=28); p.cyl((.012, .0072, .0625), (.012, .0125, .0625), .0034, None, 'Metal', (.2, .2, .2), .35, 16, .0006)
    p.box((.640, 0, .0500), (.024, .0085, .0060), 'Metal', BLU, .45, .0014); p.box((.640, 0, .0610), (.0045, .0019, .0190), 'Metal', BLU, .5, .0005); p.ball((.6375, 0, .0705), .0013, 'Paint', (.75, .72, .60), .4, 12); p.ring((.640, 0, .0640), .0098, .0011, 'x', 'Metal', BLU, .45, -40, 220, 22); p.save('RifleSights', '/tmp/p_RifleSights.png', 1.7)
    def ammo(name, size, col, tip, n, r, h):
        p = P(); X, Y, Z = size; p.box((0, 0, Z/2), size, 'Paint', col, .7, .002); p.box((0, 0, Z*.45), (X*1.006, Y*1.006, Z*.26), 'Paint', (.62, .58, .46), .75, .0015); p.box((0, 0, Z), (X*.90, Y*.88, .003), 'Paint', (.02, .02, .02), .9, .0005)
        for i in range(n[0]):
            for j in range(n[1]): x, y = ((i+.5)/n[0]-.5)*X*.82, ((j+.5)/n[1]-.5)*Y*.80; tip(p, x, y, Z-.004, r, h)
        p.save(name, f'/tmp/p_{name}.png', .4)
    brass = lambda p, x, y, z, r, h: (p.cyl((x, y, z), (x, y, z+h), r, None, 'Metal', BRS, .25, 16, .0008), p.cyl((x, y, z+h), (x, y, z+h+.0005), r*.42, None, 'Metal', (.55, .45, .2), .3, 12))
    shell = lambda p, x, y, z, r, h: (p.cyl((x, y, z-.004), (x, y, z+h*.35), r, None, 'Paint', RED, .4, 18), p.cyl((x, y, z+h*.35), (x, y, z+h), r*1.04, None, 'Metal', BRS, .25, 18, .001), p.cyl((x, y, z+h), (x, y, z+h+.0004), r*.35, None, 'Metal', (.5, .45, .3), .3, 12))
    ammo('RoundBox', (.105, .070, .042), (.05, .09, .16), brass, (6, 4), .0054, .008); ammo('ShellBox', (.115, .098, .062), (.10, .16, .07), shell, (4, 3), .0100, .020); ammo('RifleBox', (.085, .062, .070), (.24, .16, .05), brass, (5, 3), .0056, .009)
def handskin():
    """colour and normal for the hands, cut from the 8K body scan at full detail"""
    import cv2; from scanskin import D; X0, X1, Y0, Y1 = .530, .995, .0, .445; q = 2048
    cut = lambda a: cv2.resize(a[int(Y0*a.shape[0]):int(Y1*a.shape[0]), int(X0*a.shape[1]):int(X1*a.shape[1])], (q, q), interpolation=cv2.INTER_AREA if a.shape[0] > 4096 else cv2.INTER_CUBIC).astype('f4')
    B = cv2.imread(D+'body_atlas.png')[4096:6144, 2048:4096]; c = cut(B)/255.; k = cv2.imread(D+'body_cavity.png', -1); k = cut(k)[..., 1]; k /= 65535. if k.max() > 300 else 255.; k /= np.median(k); N = cv2.imread(D+'body_normal.png', -1); N = cut(N)[..., :3]; N = N/257. if N.max() > 300 else N
    r = np.random.default_rng(2); ns = cv2.resize(r.standard_normal((40, 40)).astype('f4'), (q, q), interpolation=cv2.INTER_CUBIC)+.6*cv2.resize(r.standard_normal((150, 150)).astype('f4'), (q, q), interpolation=cv2.INTER_CUBIC); lin = c**2.2*(k[..., None].clip(0, 1.12)**1.5); dirt = (np.clip(ns*.35+.2, 0, 1)*np.clip(1.25-k, 0, 1))[..., None]; lin = lin*(1-.55*dirt*np.array([.9, .75, .6], 'f4')); lin *= 1+.05*ns[..., None]
    cv2.imwrite(ROOT+'/RawAssets/tex/HandSkin_C.jpg', (lin.clip(0, 1)**(1/2.2)*255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 96]); cv2.imwrite(ROOT+'/RawAssets/tex/HandSkin_N.png', N.clip(0, 255).astype('u1'))
def hands():
    """a scanned hand whose fingers bend until they touch a bar of radius r lying along Z; the forearm runs back along -X"""
    from human import Body, KEYS, FING, move, frame, sm; os.environ.get('ONLY') or handskin(); X0, X1, Y0, Y1 = .530, .995, .0, .445; SC = 1.07
    def pose(r, trig=False, yaw=38., lift=0., arm=(-.235, .10, -.075)):
        b = Body(); J = b.J; h = J['hand_l']; mc = {f: [J[f'{f}_0{i}_l'] for i in (1, 2, 3)] for f in FING}; [q.append(q[2]+(q[2]-q[1])*.92) for q in mc.values()]; T = {k: (np.eye(3)*.001, v3(-9, 0, 0)) for k in KEYS}
        mid = (mc['middle'][0]+mc['ring'][0])/2; ax = mc['index'][0]-mc['pinky'][0]; a = math.radians(yaw); dr = v3(math.cos(a), math.sin(a), 0); pn = v3(math.sin(a), -math.cos(a), 0)  # along the hand, and out of the palm
        A = frame(h, mid, ax); BB = np.stack([dr, v3(0, 0, 1), np.cross(dr, v3(0, 0, 1))], 1); R = BB@A.T; thick = .0145; base = -pn*(r+thick)+dr*(.002+.16*r); wr = base-dr*np.linalg.norm(mid-h)*SC; M = SC*R; o = wr-M@h; T['hand_l'] = (M, o); q0 = {f: M@mc[f][0]+o for f in FING}
        dz = -np.mean([q0[f][2] for f in ('index', 'middle', 'ring', 'pinky')]); o = o+v3(0, 0, dz); T['hand_l'] = (M, o); wr = M@h+o; back = R.T@(-pn)
        near = lambda p, d, L: min(np.hypot(*(p+d*L*t)[:2]) for t in np.linspace(.45, 1, 7))
        for f in ('index', 'middle', 'ring', 'pinky'):
            q = M@mc[f][0]+o; ang = 0.; zt = {'index': .10, 'middle': .02, 'ring': -.03, 'pinky': -.10}[f]
            for i in range(3):
                L = np.linalg.norm(mc[f][i+1]-mc[f][i])*SC; best = None
                if trig and f == 'index': best = math.radians((42, 40, 30)[i]); d = None
                else:
                    for t in np.radians(np.arange((0, 8, 4)[i], (96, 112, 78)[i], 1.)):
                        w = ang+t; d = dr*math.cos(w)+pn*math.sin(w); best = t
                        if near(q, d, L) < r+(.0092, .0084, .0072)[i]: best = max(0, t-math.radians(1)); break
                if os.environ.get('DBG'): print('ANG', r, f, i, round(math.degrees(best)), q.round(3), round(L, 3))
                ang += best; d = dr*math.cos(ang)+pn*math.sin(ang)+v3(0, 0, (.16+lift) if trig and f == 'index' else zt); d /= np.linalg.norm(d); nb = np.cross(np.cross(dr, pn), d)*-1.; pb = -pn*math.cos(ang)+dr*math.sin(ang); T[f'{f}_0{i+1}_l'] = move(mc[f][i], mc[f][i+1], back, q, q+d*L, pb, SC); q = q+d*L
        # the thumb closes round the other side
        t0 = M@mc['thumb'][0]+o; Ls = [np.linalg.norm(mc['thumb'][i+1]-mc['thumb'][i])*SC for i in range(3)]; ph = a-math.radians(90)+math.radians(46 if r < .03 else 30); goal = v3(math.cos(ph)*(r+.011), math.sin(ph)*(r+.011), t0[2]+(.020 if r < .03 else .030)); P_ = [t0]+[M@mc['thumb'][i]+o for i in (1, 2, 3)]
        for _ in range(60):
            P_[3] = goal.copy()
            for i in (2, 1): e = P_[i]-P_[i+1]; P_[i] = P_[i+1]+e/np.linalg.norm(e)*Ls[i]
            for i in (1, 2, 3):
                e = P_[i]-P_[i-1]; P_[i] = P_[i-1]+e/np.linalg.norm(e)*Ls[i-1]; h2 = np.hypot(*P_[i][:2]); lim = r+(.017, .0125, .0110)[i-1]
                if h2 < lim: P_[i][:2] *= lim/h2
        for i in range(3): d = P_[i+1]-P_[i]; d /= np.linalg.norm(d); out = (P_[i]+P_[i+1])/2; out = v3(out[0], out[1], 0); out /= np.linalg.norm(out); n0 = mc['thumb'][1]-mc['index'][0]; n0 = np.cross(mc['thumb'][2]-mc['thumb'][1], np.cross(mc['index'][0]-mc['thumb'][1], mc['thumb'][2]-mc['thumb'][1])); T[f'thumb_0{i+1}_l'] = move(mc['thumb'][i], mc['thumb'][i+1], -n0, P_[i], P_[i]+d*Ls[i], out, SC)
        return close(b, J, h, ax, T, wr, t0, arm)
    def close(b, J, h, ax, T, wr, t0, arm):
        el = wr+v3(*arm); T['lowerarm_l'] = move(J['lowerarm_l'], h, ax, el, wr, v3(0, .1, 1), SC); b.T = T; b.pose(); g = sum(b.G[:, i] for i, k in enumerate(KEYS) if k.endswith('_l') and k.split('_')[0] in FING+('hand', 'lowerarm')); F = b.F[(g[b.F] > .999).all(1)]; V = b.V; far = (V-wr)@((el-wr)/np.linalg.norm(el-wr)); F = F[(far[F] < .058).all(1)]; w = np.exp(-((V-t0)**2).sum(1)/.018**2)*.6; V = b.smooth(V, w, 8, .5); N = b.normals(V); use, inv = np.unique(F, return_inverse=True); uv = b.UV[use]-[1, 0]; uv = np.stack([(uv[:, 0]-X0)/(X1-X0), (uv[:, 1]-(1-Y1))/(Y1-Y0)], 1); return V[use], inv.reshape(-1, 3), N[use], uv, wr, el
    def grip(wr, dr, pn, goals, bulge, arm, side=None):
        """a hand laid where it is told, every finger curled so that its tip rests on its own spot"""
        b = Body(); J = b.J; h = J['hand_l']; mc = {f: [J[f'{f}_0{i}_l'] for i in (1, 2, 3)] for f in FING}; [q.append(q[2]+(q[2]-q[1])*.80) for q in mc.values()]; T = {k: (np.eye(3)*.001, v3(-9, 0, 0)) for k in KEYS}; un = lambda v: v/np.linalg.norm(v)
        wr, dr, pn = v3(*wr), un(v3(*dr)), v3(*pn); pn = un(pn-dr*(pn@dr)); mid = (mc['middle'][0]+mc['ring'][0])/2; ax = mc['index'][0]-mc['pinky'][0]; up_ = np.cross(pn, dr); up_ = (up_ if up_[2] > 0 else -up_) if side is None else up_*np.sign(up_@v3(*side))
        A = frame(h, mid, ax); BB = np.stack([dr, up_, np.cross(dr, up_)], 1); R = BB@A.T; M = SC*R; o = wr-M@h; T['hand_l'] = (M, o); back = R.T@(-pn)
        for f in FING:
            q = M@mc[f][0]+o; L = [np.linalg.norm(mc[f][i+1]-mc[f][i])*SC for i in range(3)]; G = v3(*goals[f]); w = G-q; D = np.linalg.norm(w); e1 = w/D; e2 = v3(*bulge[f]); e2 = un(e2-e1*(e2@e1))
            def chain(p): an = [0, -p, -p*1.85]; return np.cumsum([[0, 0]]+[[l*math.cos(x), l*math.sin(x)] for l, x in zip(L, an)], 0)
            lo, hi = 0., math.radians(105)
            for _ in range(40): m_ = (lo+hi)/2; lo, hi = (m_, hi) if np.linalg.norm(chain(m_)[3]) > D else (lo, m_)
            c = chain(lo); th = -math.atan2(c[3][1], c[3][0]); ro = np.array([[math.cos(th), -math.sin(th)], [math.sin(th), math.cos(th)]]); c = c@ro.T; P_ = [q+e1*x+e2*y for x, y in c]; print(f'  {f}: needs {D:.3f} of {sum(L):.3f}, curl {math.degrees(lo):.0f}')
            if f == 'thumb': n0 = np.cross(mc[f][2]-mc[f][1], np.cross(mc['index'][0]-mc[f][1], mc[f][2]-mc[f][1]))
            for i in range(3): d = un(P_[i+1]-P_[i]); T[f'{f}_0{i+1}_l'] = move(mc[f][i], mc[f][i+1], back if f != 'thumb' else -n0, P_[i], P_[i]+d*L[i], un(e2*(e1@d)-e1*(e2@d)) if f != 'thumb' else un(v3(*bulge['nail'])), SC)
        return close(b, J, h, ax, T, wr, M@mc['thumb'][0]+o, arm)
    HOLD = {'CamR': dict(wr=(-.072, .112, -.046), dr=(.93, -.06, .36), pn=(-.10, -1, 0), arm=(-.225, .085, -.15),
                         goals=dict(index=(.004, .036, .0465), middle=(.0315, .046, .014), ring=(.0315, .046, -.007), pinky=(.0315, .051, -.027), thumb=(-.0285, .043, .012)),
                         bulge=dict(index=(.8, .5, .55), middle=(1, .55, 0), ring=(1, .55, 0), pinky=(1, .55, -.1), thumb=(-.8, .3, .5), nail=(-1, .15, .15))),
            'CamL': dict(wr=(-.066, .110, -.052), dr=(.90, -.05, .40), pn=(-.10, -1, 0), arm=(-.215, .13, -.14),
                         goals=dict(index=(.0315, .047, .024), middle=(.0315, .045, .004), ring=(.0315, .047, -.015), pinky=(.0315, .052, -.034), thumb=(-.0285, .045, .000)),
                         bulge=dict(index=(1, .55, .1), middle=(1, .55, 0), ring=(1, .55, 0), pinky=(1, .55, -.1), thumb=(-.8, .3, .5), nail=(-1, .15, .15))),
            # open on the ground, as it falls; and taking your weight as you push yourself up
            'Flat': dict(wr=(0, 0, .034), dr=(.985, -.05, .10), pn=(0, .10, -1), side=(0, -1, 0), arm=(-.23, .060, .012),
                         goals=dict(index=(.168, -.040, .012), middle=(.172, -.012, .010), ring=(.158, .014, .010), pinky=(.128, .040, .010), thumb=(.082, -.070, .016)),
                         bulge=dict(index=(.2, 0, 1), middle=(.2, 0, 1), ring=(.2, 0, 1), pinky=(.2, 0, 1), thumb=(.3, -.8, .4), nail=(.1, -.4, 1))),
            'Push': dict(wr=(0, 0, .040), dr=(.985, -.03, -.02), pn=(0, 0, -1), side=(0, -1, 0), arm=(-.228, .010, .098),
                         goals=dict(index=(.172, -.052, .010), middle=(.182, -.016, .010), ring=(.168, .018, .010), pinky=(.136, .050, .010), thumb=(.078, -.080, .012)),
                         bulge=dict(index=(.2, 0, 1), middle=(.2, 0, 1), ring=(.2, 0, 1), pinky=(.2, 0, 1), thumb=(.3, -.8, .4), nail=(.1, -.4, 1)))}
    for nm, r, kw in (('Small', .0165, {}), ('Mid', .0265, {}), ('Big', .046, dict(yaw=52.)), ('Gun', .0150, dict(trig=True, arm=(-.215, .085, -.125))), ('Long', .0175, dict(trig=True, lift=.0, arm=(-.195, .085, -.150))), ('CamR', 0, {}), ('CamL', 0, {}), ('Flat', 0, {}), ('Push', 0, {})):
        if os.environ.get('ONLY') and nm not in os.environ['ONLY'].split(','): continue
        V, F, N, U, wr, el = pose(r, **kw) if r else grip(**HOLD[nm]); n = Creature('h', 21).noise
        for sfx, s in (('L', 1), ('R', -1)) if r or nm in ('Flat', 'Push') else ((('', -1),) if nm == 'CamR' else (('', 1),)):
            p = P(); m = np.array([1, s, 1]); p.raw(V*m, F if s > 0 else F[:, ::-1], 'HandSkin', np.ones((len(V), 3)), .5, U, N*m); a = (wr+(el-wr)*.13)*m; e = (wr+(el-wr)*(2.5 if nm == 'Push' else 1.75))*m; dx = e-a; L = np.linalg.norm(dx); dx /= L; y = np.cross(dx, [0, 0, 1.]); y /= np.linalg.norm(y); z = np.cross(y, dx)
            p.save(f'Hand{nm}{sfx}'); p = P()  # the sleeve is a model of its own
            # rain jacket sleeve: a gathered cuff, then folds that slide round the arm
            nu, nv = 150, 72; t = np.linspace(0, 1, nu)[:, None]; th = np.linspace(0, 2*np.pi, nv+1)[None]; Q = np.stack([np.cos(th)*np.ones_like(t), np.sin(th)*np.ones_like(t), t*5.5*np.ones_like(th)], -1).reshape(-1, 3); f1 = n(Q*[1.1, 1.1, 1.5]+3, 1.5).reshape(nu, -1); f2 = n(Q*[1, 1, 2.6]+9, 3.2).reshape(nu, -1); cuff = np.exp(-((t-.045)/.035)**4); rad = .0365+.030*sm(0, 1, t)+(.0052*(1-np.abs(f1))**3+.0030*(1-np.abs(f2))**3)*sm(.07, .16, t)+.0014*np.sin(th*30)*sm(.10, .075, t)*sm(.0, .02, t)+.0035*np.exp(-((t-.115)/.03)**2)-.0016*np.exp(-((t-.085)/.006)**2); rad = np.where(t < .012, rad*(.86+.14*t/.012), rad); rr = np.stack([rad*1.08, rad*.96], -1); W = a+t[..., None]*L*dx+rr[..., :1]*np.cos(th)[..., None]*y+rr[..., 1:]*np.sin(th)[..., None]*z; W = W.reshape(-1, 3); k = nv+1; Fs = np.array([q for i in range(nu-1) for j in range(nv) for q in ((i*k+j, i*k+j+1, (i+1)*k+j+1), (i*k+j, (i+1)*k+j+1, (i+1)*k+j))]); fold = ((1-np.abs(f1))**3*.5+(1-np.abs(f2))**3*.3).reshape(-1, 1); C = np.array([.050, .066, .040])*(.62+.75*fold)*(1-.35*np.repeat(cuff, k, 1).reshape(-1, 1)); uvs = np.stack([np.tile(th/6.283*.32, (nu, 1)), np.tile(t*L, (1, k))], -1).reshape(-1, 2)
            bm = bmesh.new(); vs = [bm.verts.new(q) for q in W]; fl = [bm.faces.new([vs[i] for i in q]) for q in Fs]; bm.normal_update(); NN = np.array([v.normal[:] for v in vs]); bm.free(); g0, g1 = NN[::k].copy(), NN[k-1::k].copy(); NN[::k] = NN[k-1::k] = (g0+g1)/np.linalg.norm(g0+g1, axis=1, keepdims=True); flip = ((W-(a+((W-a)@dx)[:, None]*dx))*NN).sum() < 0; p.raw(W, Fs[:, ::-1] if flip else Fs, 'Fabric', C, .9, uvs, -NN if flip else NN); p.save(f'Sleeve{nm}{sfx}')
def rocks():
    from sculpt import Noise
    for k in range(3):
        p = P(); n = Noise(60+k); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=6, radius=1); V = np.array([v.co[:] for v in bm.verts]); r = np.random.default_rng(k); d = np.ones(len(V))
        for i in range(16): q = r.standard_normal(3); q /= np.linalg.norm(q); h = r.uniform(.62, .95); s = V@q; d = np.where(s*d > h, h/np.maximum(s, .2), d)
        W = V*d[:, None]; W *= 1+.05*n(V, 1.6)[:, None]+.028*n(V, 4)[:, None]+.013*n(V, 11)[:, None]+.006*n(V, 26)[:, None]; W *= np.array([.62, .46, .40])*[1, .85, 1.15][k]
        for v, w in zip(bm.verts, W): v.co = w
        bm.normal_update(); C = np.array([[.95, .95, .95]]*len(W)); F = np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); p.raw(W, F, 'Rock', C, .85); p.save(f'Rock_{"ABC"[k]}', f'/tmp/p_Rock{k}.png', 2.6)
def signs():
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    n = 2048; im = Image.new('RGB', (n, n), (60, 55, 45)); d = ImageDraw.Draw(im); f = lambda s, b=1: ImageFont.truetype('/usr/share/fonts/truetype/'+('dejavu/DejaVuSans-Bold.ttf' if b else 'dejavu/DejaVuSans.ttf'), s)
    paper = lambda b, c: d.rectangle(b, fill=c); paper((0, 0, 1024, 1024), (226, 216, 190)); d.rectangle((0, 0, 1024, 150), fill=(38, 62, 44)); d.text((512, 76), 'HOLLOW PINE TRAIL', font=f(74), fill=(238, 230, 205), anchor='mm')
    import json; wd = json.load(open(ROOT+'/Content/Data/world.json')); T = np.array(wd['trail'])[:, :2]/100; S = lambda q: (90+(q[1]+150)/300*600+30, 900-(q[0]+165)/300*690); d.line([S(q) for q in T], fill=(150, 70, 35), width=11, joint='curve'); po = wd['places']['pond']; c = S((po[0]/100, po[1]/100)); d.ellipse((c[0]-34, c[1]-52, c[0]+34, c[1]+52), fill=(110, 150, 170))
    for k, l, dx in (('gate', 'TRAILHEAD', 26), ('hide', 'BIRD HIDE', -210), ('cabin', 'RANGER CABIN', -40), ('mast', 'RADIO MAST', 26)): q = wd['places'][k]; c = S((q[0]/100, q[1]/100)); d.ellipse((c[0]-13, c[1]-13, c[0]+13, c[1]+13), fill=(38, 62, 44)); d.text((c[0]+dx, c[1]-48), l, font=f(32), fill=(38, 62, 44))
    for i, l in enumerate(('Loop: 0.8 km', 'Stay on the trail', 'Do not feed wildlife', 'Gate locked at dusk')): d.text((700, 760+i*50), l, font=f(27, 0), fill=(60, 50, 40))
    d.rectangle((1024, 1536, 2048, 1792), fill=(58, 74, 50)) if False else None; paper((1024, 1280, 2048, 1536), (45, 70, 50)); d.text((1536, 1408), 'BIRD HIDE  >', font=f(100), fill=(235, 226, 200), anchor='mm'); paper((1024, 1024, 1536, 1280), (205, 70, 25)); d.text((1280, 1110), '12 GA', font=f(96), fill=(250, 240, 220), anchor='mm'); d.text((1280, 1208), 'SIGNAL FLARES', font=f(48), fill=(250, 240, 220), anchor='mm'); paper((1536, 1024, 2048, 1280), (230, 120, 40)); d.text((1792, 1152), 'GATE', font=f(140), fill=(40, 25, 10), anchor='mm'); paper((1024, 1792, 2048, 2048), (26, 43, 33)); d.text((1536, 1920), 'PARK RANGER', font=f(120), fill=(235, 226, 200), anchor='mm'); paper((0, 1024, 512, 1536), (62, 42, 26)); d.text((256, 1230), 'LOG', font=f(120), fill=(205, 180, 120), anchor='mm'); d.text((256, 1330), 'BOOK', font=f(80), fill=(205, 180, 120), anchor='mm')
    a = np.asarray(im).astype('f4'); r = np.random.default_rng(1); nn = np.asarray(Image.fromarray((r.random((128, 128))*255).astype('u1')).resize((n, n), 3)).astype('f4')/255; fine = r.normal(1, .035, (n, n)); a *= (.74+.32*nn)[..., None]*fine[..., None]; Image.fromarray(a.clip(0, 255).astype('u1')).save(ROOT+'/RawAssets/tex/Signs_C.png')
if __name__ == '__main__':
    for k in sys.argv[1:]: globals()[k]()
