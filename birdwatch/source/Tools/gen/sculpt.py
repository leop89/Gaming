"""Sculpting kit: smooth volumes on a skeleton -> detailed skinned mesh -> FBX. Units metres, X forward, Y left, Z up."""
import bpy, numpy as np, os, math
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
v3 = lambda *a: np.array(a, float)
def mirror(p): return np.array([p[0], -p[1], p[2]])
class Noise:
    def __init__(s, seed=0): s.g = np.random.default_rng(seed); s.t = s.g.standard_normal((32, 32, 32)).astype('f4')
    def __call__(s, P, f):
        from scipy.ndimage import map_coordinates
        return map_coordinates(s.t, (np.asarray(P)*f).T % 32, order=1, mode='grid-wrap')
class Creature:
    def __init__(s, name, seed=1): s.name = name; s.bones = {}; s.order = []; s.vol = []; s.neg = []; s.extra = []; s.noise = Noise(seed); s.g = np.random.default_rng(seed)
    def bone(s, n, parent, head, tail): s.bones[n] = (parent, v3(*head), v3(*tail)); s.order.append(n)
    def bone2(s, n, parent, head, tail, pm=True): s.bone(n+'L', parent+'L' if pm and parent+'L' in s.bones else parent, head, tail); s.bone(n+'R', parent+'R' if pm and parent+'R' in s.bones else parent, mirror(head), mirror(tail))
    def cap(s, b, a, c, ra, rc, k=.03): s.vol.append((b, v3(*a), v3(*c), ra, rc, k, None))
    def cap2(s, b, a, c, ra, rc, k=.03): s.cap(b+'L', a, c, ra, rc, k); s.cap(b+'R', mirror(a), mirror(c), ra, rc, k)
    def ell(s, b, c, r, k=.03): s.vol.append((b, v3(*c), None, v3(*r), None, k, None))
    def ell2(s, b, c, r, k=.03): s.ell(b+'L', c, r, k); s.ell(b+'R', mirror(c), r, k)
    def ellm(s, b, c, r, k=.03): s.ell(b, c, r, k); s.ell(b, mirror(c), r, k)
    def cut(s, c, r, k=.01): s.neg.append((v3(*c), v3(*r), k))
    def cutm(s, c, r, k=.01): s.cut(c, r, k); s.cut(mirror(c), r, k)
    @staticmethod
    def d(vol, P):
        b, a, c, ra, rc, k, _ = vol
        if c is None: q = (P-a)/ra; l = np.linalg.norm(q, axis=-1); l2 = np.linalg.norm(q/ra, axis=-1); return l*(l-1)/np.maximum(l2, 1e-6)
        ab = c-a; t = np.clip(((P-a)@ab)/(ab@ab+1e-12), 0, 1); return np.linalg.norm(P-a-t[..., None]*ab, axis=-1) - (ra+(rc-ra)*t)
    def field(s, P):
        f = None
        for v in s.vol:
            x = s.d(v, P)
            if f is None: f = x; continue
            k = v[5]; h = np.clip(.5+.5*(f-x)/k, 0, 1); f = f*(1-h)+x*h-k*h*(1-h)
        for c, r, k in s.neg:
            x = -s.d((0, c, None, r, None, 0, 0), P); h = np.clip(.5-.5*(f-x)/k, 0, 1); f = f*(1-h)+x*h+k*h*(1-h)
        return f
    def build(s, res, displace, color, split=.035):
        pts = np.array([p for v in s.vol for p in ([v[1]-np.max(v[3]), v[1]+np.max(v[3])] if v[2] is None else [v[1]-v[3], v[1]+v[3], v[2]-v[4], v[2]+v[4]])]); lo, hi = pts.min(0)-.05, pts.max(0)+.05
        ax = [np.arange(lo[i], hi[i], res) for i in range(3)]; G = np.empty([len(a) for a in ax], 'f4')
        for i, x in enumerate(ax[0]): Y, Z = np.meshgrid(ax[1], ax[2], indexing='ij'); G[i] = s.field(np.stack([np.full_like(Y, x), Y, Z], -1).reshape(-1, 3)).reshape(Y.shape)
        V, F, N, _ = marching_cubes(G, 0, spacing=(res,)*3, allow_degenerate=False); V = V+lo; F = F[:, ::-1]
        e = res*.5; N = np.stack([s.field(V+np.eye(3)[i]*e)-s.field(V-np.eye(3)[i]*e) for i in range(3)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True)+1e-9
        fn = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); 
        if (fn*N[F[:, 0]]).sum() < 0: F = F[:, ::-1]
        # keep the largest piece only
        from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
        n = len(V); _, lab = connected_components(coo_matrix((np.ones(len(F)*2), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (n, n)), directed=False); big = np.bincount(lab).argmax(); keep = lab == big; idx = np.cumsum(keep)-1; F = idx[F[keep[F[:, 0]]]]; V, N = V[keep], N[keep]
        W = s.weights(V, split); C = color(V, N, W); V = V + N*displace(V, N, W)[:, None]
        s.parts = [('Skin', V, F, C, W, None)]; s.V, s.N, s.W = V, N, W; return s
    def weights(s, V, split):
        W = np.zeros((len(V), len(s.order))); ix = {b: i for i, b in enumerate(s.order)}
        D = np.stack([s.d(v, V) for v in s.vol], 1); D = D - D.min(1, keepdims=True); E = np.exp(-D/split)
        for j, v in enumerate(s.vol): W[:, ix[v[0]]] = np.maximum(W[:, ix[v[0]]], E[:, j])
        # soften along each joint so knees and elbows bend smoothly
        return s.norm4(W**1.3)
    @staticmethod
    def norm4(W):
        W = W.copy(); o = np.argsort(-W, axis=1)[:, 4:]; np.put_along_axis(W, o, 0, 1); return W/W.sum(1, keepdims=True)
    def w1(s, n, b): W = np.zeros((n, len(s.order))); W[:, s.order.index(b)] = 1; return W
    def sphere(s, mat, b, c, r, col=(1, 1, 1), seg=16):
        th = np.linspace(0, np.pi, seg//2+1); ph = np.linspace(0, 2*np.pi, seg+1); V = np.array([[math.sin(t)*math.cos(p), math.sin(t)*math.sin(p), math.cos(t)] for t in th for p in ph])*np.asarray(r)+v3(*c); w = seg+1; F = [(i*w+j, (i+1)*w+j, (i+1)*w+j+1, i*w+j+1) for i in range(seg//2) for j in range(seg)]; F = [t for q in F for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))]
        U = np.array([[p/(2*np.pi), t/np.pi] for t in th for p in ph]); s.parts.append((mat, V, np.array(F), np.tile(col, (len(V), 1)), s.w1(len(V), b), U))
    def eyeball(s, b, c, r, gaze, iris, ang=26., pupil=.42, white=(.42, .38, .30), veins=.8, seed=1):
        """a wet eye: veined white, dark limbal ring, streaked iris, bulging cornea"""
        g = np.random.default_rng(seed); d = v3(*gaze); d /= np.linalg.norm(d); u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u); w = np.cross(u, d); a0 = math.radians(ang); th = np.r_[np.linspace(0, a0*1.15, 34), np.linspace(a0*1.15, np.pi, 40)[1:]]; ph = np.linspace(0, 2*np.pi, 129); T, P = np.meshgrid(th, ph, indexing='ij'); q = T/a0; R = r*(1+.055*np.clip(1-q*q, 0, 1)); D = np.cos(T)[..., None]*d+np.sin(T)[..., None]*(np.cos(P)[..., None]*u+np.sin(P)[..., None]*w)
        f = lambda n, k: np.interp(P.ravel(), np.linspace(0, 2*np.pi, n+1), (lambda a: np.r_[a, a[0]])(g.standard_normal(n))).reshape(P.shape)*k; st = f(90, .22)+f(40, .16); ir = np.array(iris)[None, None]*(1+st+.5*np.exp(-((q-pupil-.10)/.10)**2))[..., None]; vn = np.zeros(P.shape)
        for i in range(26): p0 = g.uniform(0, 6.283); wob = .10*np.sin(T*g.uniform(4, 9)+g.uniform(0, 6))+.05*np.sin(T*23+i); x = np.angle(np.exp(1j*(P-p0-wob))); vn = np.maximum(vn, np.exp(-(x*np.sin(T)/.018)**2)*np.clip((q-1.15)/g.uniform(.5, 1.6), 0, 1)*g.uniform(.4, 1))
        wh = np.array(white)*(1-.35*np.clip((q-2.2)/2, 0, 1))[..., None]; wh = wh*(1-veins*vn[..., None]*np.array([.35, .85, .85])); sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); C = ir*(1-sm(.93, 1.06, q))[..., None]+wh*sm(.93, 1.06, q)[..., None]; C = C*(1-.75*np.exp(-((q-.97)/.09)**2))[..., None]; C = C*sm(pupil-.05, pupil+.05, q)[..., None]+.002
        n = 129; I = np.arange(T.size).reshape(T.shape); A, B, E, F = I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]; Fc = np.concatenate([np.stack([A, B, E], -1).reshape(-1, 3), np.stack([A, E, F], -1).reshape(-1, 3)]); V = D*R[..., None]+v3(*c); fn = np.cross(V.reshape(-1, 3)[Fc[2000, 1]]-V.reshape(-1, 3)[Fc[2000, 0]], V.reshape(-1, 3)[Fc[2000, 2]]-V.reshape(-1, 3)[Fc[2000, 0]]); Fc = Fc if fn@D.reshape(-1, 3)[Fc[2000, 0]] > 0 else Fc[:, ::-1]; s.parts.append(('Eye', V.reshape(-1, 3), Fc, C.reshape(-1, 3), s.w1(T.size, b), np.stack([P/6.283, T/np.pi], -1).reshape(-1, 2)))
    def spike(s, mat, b, a, c, r, col, bend=(0, 0, 0), seg=7):
        a, c = v3(*a), v3(*c); k = 6; d = c-a; u = np.cross(d, [.2, .9, .3]); u /= np.linalg.norm(u); w = np.cross(d, u); w /= np.linalg.norm(w); V = []; 
        for i in range(k):
            t = i/(k-1); m = a+d*t+v3(*bend)*t*(1-t)*4*.25; rr = r*(1-t)**.75+r*.03
            for j in range(seg): q = 2*np.pi*j/seg; V.append(m+(u*math.cos(q)+w*math.sin(q))*rr)
        F = [t for i in range(k-1) for j in range(seg) for t in ((i*seg+j, i*seg+(j+1)%seg, (i+1)*seg+(j+1)%seg), (i*seg+j, (i+1)*seg+(j+1)%seg, (i+1)*seg+j))]; V = np.array(V); t = np.repeat(np.linspace(0, 1, k), seg)[:, None]; F = np.array(F); s.parts.append((mat, V, F, np.asarray(col)*(.55+.45*t), s.w1(len(V), b), None))
    def fur(s, count, length, width, flow, dens, tint, lift=.35, mat='Fur', root=.6):
        p = dens(s.V, s.N, s.W).clip(0); idx = s.g.choice(len(s.V), count, p=p/p.sum()); V = []; F = []; C = []; W = []; U = []; k = 4
        fl = flow(s.V[idx], s.N[idx]); L = length(s.V[idx])*s.g.uniform(.7, 1.25, count); col = tint(s.V[idx])*s.g.uniform(.65, 1.3, (count, 1))
        for i, q in enumerate(idx):
            n = s.N[q]; d = fl[i]+s.g.normal(0, .2, 3); d -= n*(d@n); d /= np.linalg.norm(d)+1e-9; sd = np.cross(n, d); w = width*L[i]/np.mean(L)*s.g.uniform(.7, 1.2); cell = s.g.integers(0, 4)*.25; b = len(V)
            for j in range(k):
                t = j/(k-1); pt = s.V[q]-n*min(.006, L[i]*.035)+d*L[i]*t+n*L[i]*lift*math.sin(t*2.2)*.6+v3(0, 0, -.25)*L[i]*t*t
                for e in (-1, 1): V.append(pt+sd*e*w*.5*(1-.25*t)); C.append(col[i]*(root+(1.15-root)*t)); W.append(q); U.append((cell+.25*(.5+.5*e), 1-t))
            for j in range(k-1): a = b+j*2; F += [(a, a+1, a+3), (a, a+3, a+2)]
        s.parts.append((mat, np.array(V), np.array(F), np.array(C), s.W[np.array(W)], np.array(U)))
    def sheet(s, mat, V, F, C, W, U): s.parts.append((mat, np.array(V, float), np.array(F), np.array(C, float), s.norm4(np.array(W, float)), U))
    def objects(s, bpart=True):
        bpy.ops.wm.read_factory_settings(use_empty=True); arm = bpy.data.armatures.new(s.name+'_Rig'); ao = bpy.data.objects.new('Armature', arm); bpy.context.collection.objects.link(ao); bpy.context.view_layer.objects.active = ao; bpy.ops.object.mode_set(mode='EDIT')
        for n in s.order: p, h, t = s.bones[n]; e = arm.edit_bones.new(n); e.head, e.tail = h, t; e.parent = arm.edit_bones[p] if p else None
        bpy.ops.object.mode_set(mode='OBJECT'); mats = list(dict.fromkeys(p[0] for p in s.parts)); V = np.concatenate([p[1] for p in s.parts]); off = np.cumsum([0]+[len(p[1]) for p in s.parts]); F = np.concatenate([p[2]+off[i] for i, p in enumerate(s.parts)]); C = np.concatenate([p[3] for p in s.parts]); W = np.concatenate([p[4] for p in s.parts]); mi = np.concatenate([np.full(len(p[2]), mats.index(p[0])) for p in s.parts])
        U = np.concatenate([p[5] if p[5] is not None else np.stack([np.arctan2(p[1][:, 1], p[1][:, 0])/6.283*2, p[1][:, 2]*2], 1) for p in s.parts])
        me = bpy.data.meshes.new(s.name); me.from_pydata(V.tolist(), [], F.tolist()); me.materials.clear()
        for m in mats: me.materials.append(bpy.data.materials.new(m))
        me.polygons.foreach_set('material_index', mi.astype('i4')); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); ca = me.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER'); L = F.ravel(); ca.data.foreach_set('color', np.c_[np.clip(C[L], 0, 1), np.ones(len(L))].astype('f4').ravel()); uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', U[L].astype('f4').ravel()); me.update()
        if getattr(s, 'normals', None):  # feathers take the shading of the body they lie on
            me.calc_normals_split() if hasattr(me, 'calc_normals_split') else None; NN = np.concatenate([s.normals[i] if i in s.normals else smooth(p[1], p[2]) for i, p in enumerate(s.parts)]); NN = NN/(np.linalg.norm(NN, axis=1, keepdims=True)+1e-9); me.normals_split_custom_set_from_vertices(NN.tolist())
        o = bpy.data.objects.new(s.name, me); bpy.context.collection.objects.link(o)
        for i, n in enumerate(s.order):
            vg = o.vertex_groups.new(name=n); nz = np.nonzero(W[:, i] > .004)[0]; q = np.round(W[nz, i]*100).astype(int)
            for w in np.unique(q): 
                if w: vg.add(nz[q == w].tolist(), w/100, 'REPLACE')
        o.parent = ao; md = o.modifiers.new('Armature', 'ARMATURE'); md.object = ao; print(s.name, 'verts', len(V), 'tris', len(F), 'mats', mats, 'size', (V.max(0)-V.min(0)).round(2)); return o, ao
    def export(s):
        o, ao = s.objects(); sc = bpy.context.scene; sc.unit_settings.scale_length = 1.0; bpy.ops.export_scene.fbx(filepath=f'{ROOT}/RawAssets/fbx/{s.name}.fbx', object_types={'ARMATURE', 'MESH'}, add_leaf_bones=False, bake_anim=False, mesh_smooth_type='OFF', use_armature_deform_only=False, colors_type='LINEAR'); return o, ao
def smooth(V, F):
    f = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], f) for i in range(3)]; return N
def preview(path, views, size=(1500, 700), target=(0, 0, 1), dist=4.2, hair=None, lens=60, samples=20, bg=.35, k=0):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'AgX'; n = len(views); sc.render.resolution_x, sc.render.resolution_y = size[0]//n, size[1]; w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (bg, bg*1.05, bg*1.15, 1); sc.world = w
    for loc, en, r in (((3, 2.5, 4), 380, 1.5), ((-3, -2, 3), 160, 1)): l = bpy.data.lights.new('l', 'AREA'); l.energy = en*(k*k*1.1 if k else 1); l.size = r*(k or 1); lo = bpy.data.objects.new('l', l); lo.location = loc if not k else [q*k*.8 for q in loc]; from mathutils import Vector; lo.rotation_euler = (Vector(target)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(lo)
    for m in bpy.data.materials:
        m.use_nodes = True; nt = m.node_tree; b = next(x for x in nt.nodes if x.type == 'BSDF_PRINCIPLED'); a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .55
        if m.name.startswith('Eye'): b.inputs['Roughness'].default_value = .05
        if m.name.startswith(('Fur', 'Feather')) and hair: im = nt.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(hair, check_existing=True); im.image.colorspace_settings.name = 'Non-Color'; nt.links.new(im.outputs['Alpha'], b.inputs['Alpha']); mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; cr = nt.nodes.new('ShaderNodeMath'); cr.operation = 'MULTIPLY_ADD'; cr.inputs[1].default_value = 1.1; cr.inputs[2].default_value = .15; nt.links.new(im.outputs['Color'], cr.inputs[0]); nt.links.new(cr.outputs[0], mx.inputs[7]); nt.links.new(a.outputs[0], mx.inputs[6]); nt.links.new(mx.outputs[2], b.inputs['Base Color']); b.inputs['Specular IOR Level'].default_value = .15; b.inputs['Roughness'].default_value = .75
    from PIL import Image; W = Image.new('RGB', size); cam = bpy.data.cameras.new('c'); cam.lens = lens; co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); sc.camera = co
    for i, (az, el) in enumerate(views):
        t = Vector(target); p = t+Vector((math.cos(az)*math.cos(el), math.sin(az)*math.cos(el), math.sin(el)))*dist; co.location = p; co.rotation_euler = (t-p).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = '/tmp/pv.png'; bpy.ops.render.render(write_still=True); W.paste(Image.open('/tmp/pv.png').convert('RGB'), (i*(size[0]//n), 0))
    W.save(path)
