"""Free models made by other people (see CREDITS.txt), cut into the pieces the game holds. Units cm, X forward."""
import bpy, numpy as np, cv2, os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import bwm; from mathutils import Matrix, Euler, Vector
ROOT = bwm.ROOT if hasattr(bwm, 'ROOT') else os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); T = ROOT+'/RawAssets/tex/'
SRC = os.environ.get('FREE', '/mnt/user-data/uploads/Documents/Birdwatch/FreeModels/PolyHaven/'); GUN = os.environ.get('GUN', '/tmp/rem/')
def jpg(n, a, q=95): cv2.imwrite(T+n, a, [cv2.IMWRITE_JPEG_QUALITY, q])
def half(a, n): return cv2.resize(a, (n, n), interpolation=cv2.INTER_AREA)
def grab(objs, xf, keep=None):
    """triangles of the objects: positions, normals, uv (top-down, as Unreal wants), slot name"""
    out = {}
    for o in objs:
        dg = bpy.context.evaluated_depsgraph_get(); me = o.evaluated_get(dg).to_mesh(); me.calc_loop_triangles(); M = np.array(o.matrix_world); L = np.array([t.loops[:] for t in me.loop_triangles]); mi = np.array([t.material_index for t in me.loop_triangles]); vi = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); co = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)@M[:3, :3].T+M[:3, 3]
        nr = np.array([q.vector[:] for q in me.corner_normals])@np.linalg.inv(M[:3, :3]); nr /= np.linalg.norm(nr, axis=1, keepdims=True)+1e-9; uv = np.empty(len(me.loops)*2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
        sel = np.ones(len(L), bool) if keep is None else keep(o, me, vi[L])
        for m in np.unique(mi[sel]):
            l = L[sel & (mi == m)]; n = me.materials[m].name if len(me.materials) else 'x'; f = l.ravel(); V, N = xf(co[vi[f]], nr[f]); U = np.stack([uv[f, 0], 1-uv[f, 1]], 1); a = out.setdefault(n.split('.')[0], [[], [], []]); a[0].append(V); a[1].append(N); a[2].append(U)
    return {k: [np.concatenate(x) for x in v] for k, v in out.items()}
def write(name, parts, slots):
    Vs, Ns, Us, Ts, Ms, n, mats = [], [], [], [], [], 0, list(dict.fromkeys(slots[k] for k in parts if slots.get(k)))
    for m in mats:
        for k in parts:
            if slots.get(k) != m: continue
            V, N, U = parts[k]; Vs.append(V*[100, -100, 100]); Ns.append(N*[1, -1, 1]); Us.append(U); Ts.append(np.arange(len(V)).reshape(-1, 3)+n); Ms.append(np.full(len(V)//3, mats.index(m))); n += len(V)
    V = np.concatenate(Vs); print(name, bwm.write(name, V, np.concatenate(Ns), np.concatenate(Us), np.ones((n, 4)), np.concatenate(Ts), np.concatenate(Ms), mats), mats, 'cm', V.min(0).round(1), V.max(0).round(1))
def clean(maps, box, dark=70):
    """paint out a maker's name: whitish letters inside the box are filled from around them, in every map"""
    d = maps[0]; x0, x1, y0, y1 = box; r = d[y0:y1, x0:x1].astype(int); m = ((r.min(2) > dark) & (r.max(2)-r.min(2) < 60)).astype('u1'); m = cv2.dilate(m, np.ones((15, 15), 'u1'))*255
    for a in maps: a[y0:y1, x0:x1] = cv2.inpaint(a[y0:y1, x0:x1], m, 7, cv2.INPAINT_TELEA)
    print('cleaned', (m > 0).mean().round(3))
def seams(name, meshes):
    """paint every texture again outward from just inside its pieces, so no edge picks up its neighbour's colour"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; from scipy.ndimage import distance_transform_edt
    U = np.concatenate([k[2] for m in meshes for k in m.values()])%1.0000001; C = cv2.imread(T+name+'_C.jpg'); n = C.shape[0]; q = np.round(U*n*4).astype(int); _, v = np.unique(q, axis=0, return_inverse=True); v = v.ravel(); t = v.reshape(-1, 3); m = v.max()+1
    lab = connected_components(coo_matrix((np.ones(len(t)*2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (m, m)), False)[1]+1; L = np.zeros((n, n), 'i4')
    for tri, l in zip(U.reshape(-1, 3, 2), lab[t[:, 0]]): cv2.fillPoly(L, [np.round((tri*n-.5)*16).astype('i4')], int(l), lineType=8, shift=4)
    f = L.astype('f4'); k = np.ones((5, 5), 'u1'); inn = (L > 0) & (cv2.erode(f, k) == f) & (cv2.dilate(f, k) == f); lost = (L > 0) & (cv2.dilate(inn.astype('u1'), np.ones((9, 9), 'u1')) == 0); inn |= lost
    i = distance_transform_edt(~inn, return_distances=False, return_indices=True)
    for x, ql in (('_C', 96), ('_N', 97), ('_M', 95)):
        A = cv2.imread(T+name+x+'.jpg'); r = A.shape[0]; A = cv2.resize(A, (n, n)) if r != n else A; jpg(name+x+'.jpg', A[i[0], i[1]], ql)
    print('seams', name, n, inn.mean().round(3))
def camera():
    D = SRC+'Camera_01/'; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=D+'Camera_01_4k.gltf'); rd = lambda n: cv2.imread(D+f'textures/Camera_01_{n}_4k.jpg')
    for n, boxes in (('body', [(2480, 3720, 2290, 2720)]), ('lens_body', [(0, 2650, 820, 965)]), ('strap', [])):
        M = [rd(n+'_diff'), rd(n+'_nor_gl'), rd(n+'_arm')]; [clean(M, b) for b in boxes]; k = {'body': 'CamBody', 'lens_body': 'CamLens', 'strap': 'CamStrap'}[n]; q = 4096 if n != 'strap' else 2048; jpg(k+'_C.jpg', half(M[0], q)); jpg(k+'_N.jpg', half(M[1], q), 97); jpg(k+'_M.jpg', half(M[2], q))
    o = [x for x in bpy.data.objects if x.type == 'MESH' and x.name == 'Camera_01']; b = np.array([(o[0].matrix_world@Vector(c))[:] for c in o[0].bound_box]); c = (b.min(0)+b.max(0))/2; print('camera box', b.min(0), b.max(0)); lens = b[:, 1].min()
    # the model looks along -Y; turn it to look along +X with the film plane near zero
    R = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.]]); S = 1.06; back = np.array([c[0], b[:, 1].max(), c[2]])
    xf = lambda V, N: ((V-back)@R.T*S+[-.018, 0, 0], N@R.T); write('Camera', grab(o, xf), dict(Camera_01_body='CamBody', Camera_01_lens_body='CamLens', Camera_01_lens='CamGlass', Camera_01_strap='CamStrap'))
def shotgun():
    C, N = cv2.imread(GUN+'Shotgun_Base_color.png')[..., :3], cv2.imread(GUN+'Shotgun_Normal.png', -1); N = (N/257).astype('u1') if N.dtype == np.uint16 else N; g = lambda n: (lambda a: (a/257).astype('u1') if a.dtype == np.uint16 else a)(cv2.imread(GUN+f'Shotgun_{n}.png', -1)); one = lambda a: a if a.ndim == 2 else a[..., 0]
    jpg('Shot870_C.jpg', C); jpg('Shot870_N.jpg', half(N[..., :3], 4096), 97); jpg('Shot870_M.jpg', np.dstack([half(one(g(k)), 4096) for k in ('Metallic', 'Roughness', 'Mixed_AO')]))
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=GUN+'Remington 870 FieldMaster.fbx'); o = [x for x in bpy.data.objects if x.type == 'MESH']; me = o[0].data; gi = o[0].vertex_groups['Fore-End'].index; w = np.zeros(len(me.vertices)); [w.__setitem__(v.index, sum(q.weight for q in v.groups if q.group == gi)) for v in me.vertices]
    R = np.array([[0, 1, 0], [-1, 0, 0], [0, 0, 1.]]); O = np.array([0, .112, .012]); P = np.array([.36, 0, .0195]); xf = lambda V, N_: ((V-O)@R.T, N_@R.T); xp = lambda V, N_: ((V-O)@R.T-P, N_@R.T); fore = lambda want: (lambda o_, me_, t: (w[t].mean(1) > .5) == want)
    write('Shotgun', grab(o, xf, fore(False)), {k: 'Shot870' for k in ('Shotgun', 'x')}); write('ShotgunPump', grab(o, xp, fore(True)), {k: 'Shot870' for k in ('Shotgun', 'x')})
def rifle():
    """Stein Games' bolt rifle (CC0): the bolt is its own piece so the hand can work it"""
    G = os.environ.get('M700', '/tmp/dl/w/WeaponsPack/M700/'); rd = lambda k: cv2.imread(G+f'T_M700_01_{k}.png'); C = rd('C'); print('tex', C.shape); jpg('Rifle_C.jpg', C); jpg('Rifle_N.jpg', rd('N'), 97); jpg('Rifle_M.jpg', np.dstack([rd(k)[..., 0] for k in ('M', 'R', 'AO')]))
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=G+'SKM_M700_01.fbx'); obs = [x for x in bpy.data.objects if x.type == 'MESH']; W = {}
    for o in obs: gi = {g.index for g in o.vertex_groups if g.name == 'BOLT'}; W[o.name] = np.array([sum(q.weight for q in v.groups if q.group in gi) for v in o.data.vertices])
    R = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.]]); O = np.array([0, -.071, -.0094]); P = np.array([.070, 0, .040]); xf = lambda V, N_: ((V-O)@R.T, N_@R.T); xb = lambda V, N_: ((V-O)@R.T-P, N_@R.T); part = lambda want: (lambda o_, me_, t: (W[o_.name][t].mean(1) > .5) == want); sl = {'WPN_308SNIPER': 'RifleM'}
    write('Rifle', grab(obs, xf, part(False)), sl); write('RifleBolt', grab(obs, xb, part(True)), sl)
def arsenal():
    """six more of Stein Games' guns (CC0). Whatever moves when they fire is a piece of its own: slides, the lever, bolts and charging handles"""
    W = os.environ.get('WPN', '/tmp/dl/w/WeaponsPack/'); FWD = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.]]); AFT = np.array([[0, 1, 0], [-1, 0, 0], [0, 0, 1.]])
    def one(name, fbx, tex, O, R, parts, sep=False, skip=('BULLET', 'BULLET_01', 'BULLET_02', 'BULLET_03'), scale=1., flip=False):
        """parts: piece name -> (bones, pivot in the gun's own space)"""
        rd = lambda k: cv2.imread(W+tex+k+'.png'); C = rd('C'); jpg(name+'_C.jpg', C); jpg(name+'_N.jpg', rd('N'), 97)
        if sep: M = [rd(k)[..., 0] for k in ('M', 'R', 'AO')]
        else: q = rd('RMAO'); M = [q[..., 1], q[..., 2], q[..., 0]]
        jpg(name+'_M.jpg', np.dstack(M)); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=W+fbx); obs = [max((x for x in bpy.data.objects if x.type == 'MESH'), key=lambda x: len(x.data.vertices))]; own = {}  # the others are rails for scopes
        for o in obs:
            g = {v.index: v.name for v in o.vertex_groups}; own[o.name] = np.array([max(((q.weight, g[q.group]) for q in v.groups), default=(0, ''))[1] for v in o.data.vertices])
        used = {b for bs, _ in parts.values() for b in bs}; O = np.array(O)
        def cut(want, P): return lambda V, N: (((V-O)@R.T)*scale-P, N@R.T), lambda o, me, t: np.array([want(b) for b in own[o.name][t[:, 0]]], bool)
        class All(dict):
            def get(s, k, d=None): return None if 'BULLET' in k else name
            def __missing__(s, k): return name
        turn = lambda g: {k: [(a.reshape(-1, 3, a.shape[1])[:, ::-1]*([1, -1, 1] if i < 2 else 1)).reshape(a.shape) for i, a in enumerate(v)] for k, v in g.items()} if flip else g; mine = lambda g: {k: v for k, v in g.items() if 'BULLET' not in k}
        xf, keep = cut(lambda b: b not in used and b not in skip, np.zeros(3)); G = [turn(grab(obs, xf, keep))]; write(name, G[0], All())
        for n, (bs, P) in parts.items(): xf, keep = cut(lambda b, bs=bs: b in bs, np.array(P, float)); G.append(turn(grab(obs, xf, keep))); write(name+n, G[-1], All())
        seams(name, [mine(g) for g in G])
    one('Colt', '1911/old/SKM_1911.fbx', '1911/T_1911_01_', (0, -.031, .030), FWD, dict(Slide=(('SLIDE',), (0, 0, 0)), Hammer=(('HAMMER',), (0, 0, 0))), True)
    one('Eagle', 'Deagle/SM_Deagle.fbx', 'Deagle/T_Deagle_', (0, .038, .043), AFT, {}, True)
    one('LeverGun', '45-70/SKM_LeverAction.fbx', '45-70/T_LeverAction_', (0, -.078, .027), FWD, dict(Loop=(('LEVER',), (0, 0, 0)), Bolt=(('BOLT',), (0, 0, 0))))
    one('M14', 'M14/SKM_M14.fbx', 'M14/T_M14_', (0, -.062, .010), FWD, dict(Bolt=(('BOLT', 'OPERATING_HANDLE'), (0, 0, 0)), Mag=(('MAGAZINE',), (0, 0, 0))), flip=True) # its maker built it left-handed
    one('Kalash', 'AK47/SKM_AK47.fbx', 'AK47/T_AK47_01_', (0, -.049, .045), FWD, dict(Bolt=(('SLIDE',), (0, 0, 0)), Mag=(('MAGAZINE',), (0, 0, 0))), True)
    one('Heckler', 'MP5/SKM_MP5.fbx', 'MP5/T_MP5_', (0, -.049, .045), FWD, dict(Bolt=(('BOLT',), (0, 0, 0)), Mag=(('MAGASINE',), (0, 0, 0))))
# Poly Haven's furniture and tools (CC0): folder, name in the game, which of its objects (part of the name, "" for all), size
SET = [('barrel_stove', 'QStove', '', 1), ('WoodenTable_01', 'QTable', '', 1), ('painted_wooden_cabinet', 'QCabinet', '', 1), ('portable_generator', 'QGenerator', '', 1), ('vintage_radio_transceiver', 'QRadio', '', 1), ('wooden_picnic_table', 'QPicnic', '', 1), ('stone_fire_pit', 'QFirePit', '', 1), ('old_military_crate', 'QArmyCrate', '', 1), ('wooden_barrels_01', 'QBarrel', 'barrel01', 1), ('wooden_stool_01', 'QStool', '', 1), ('book_encyclopedia_set_01', 'QBooks', '', 1), ('Lantern_01', 'Lantern', '', 1), ('pot_enamel_01', 'QPot', '', 1), ('metal_toolbox', 'QToolbox', '', 1), ('clipboard', 'QClipboard', '', 1), ('wall_clock', 'QClock', '', 1),
       ('wooden_axe_03', 'QAxe', '', 1), ('rubber_boots', 'QBoots', 'dirt', 1), ('medical_box', 'FirstAid', '', .5), ('ammo_box', 'AutoBox', '', .85), ('metal_jerrycan_green', 'QJerrycan', '', 1), ('vintage_binocular', 'QBinocular', '', 1), ('modified_thermos', 'QThermos', '', 1), ('wooden_crate_01', 'QCrate', '', 1), ('vintage_suitcase', 'QSuitcase', '_01', 1)]
def furnish(only=()):
    import glob, json
    for folder, name, part, size in SET:
        if only and name not in only: continue
        D = SRC+folder+'/'; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glob.glob(D+'*.gltf')[0]); obs = [x for x in bpy.data.objects if x.type == 'MESH' and part in x.name]; J = json.load(open(glob.glob(D+'*.gltf')[0])); im = lambda i: os.path.basename(J['images'][J['textures'][i]['source']]['uri']); slots = {}
        for k, m in enumerate(J['materials']):
            p = m.get('pbrMetallicRoughness', {}); tn = name if name[0] == 'Q' else 'Q'+name; t = 'Glass' if any(q in m['name'] for q in ('glass', 'flap')) else tn if len(J['materials']) == 1 else f'{tn}{"ABCDEF"[k]}'; slots[m['name'].split('.')[0]] = None if t == 'Glass' and name != 'Lantern' else t; b, n, o = p.get('baseColorTexture'), m.get('normalTexture'), p.get('metallicRoughnessTexture'); 
            if t == 'Glass' or not any(m['name'] == q.name.split('.')[0] for x in obs for q in x.data.materials): continue
            if b: C = cv2.imread(D+'textures/'+im(b['index'])); jpg(t+'_C.jpg', C)
            if n: jpg(t+'_N.jpg', cv2.imread(D+'textures/'+im(n['index'])), 96)
            if o:  # blue metal, green rough, red shadow, as Unreal's pictures are packed; a lone roughness map gets no metal
                M = cv2.imread(D+'textures/'+im(o['index'])); 
                if 'rough' in im(o['index']): M = np.dstack([np.zeros_like(M[..., 0]), M[..., 1], np.full_like(M[..., 0], 255)])
                jpg(t+'_M.jpg', M)
        V = np.concatenate([np.array([(o.matrix_world@v.co)[:] for v in o.data.vertices]) for o in obs]); lo, hi = V.min(0), V.max(0); O = np.array([(lo[0]+hi[0])/2, (lo[1]+hi[1])/2, lo[2]]); P = grab(obs, lambda V, N: ((V-O)*size, N))
        if name == 'Lantern':  # a flame inside the glass
            bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=1); q = bpy.context.object; q.scale = (.011, .011, .026); q.location = (0, 0, .125); bpy.context.view_layer.update(); q.data.materials.append(bpy.data.materials.new('flame')); P.update(grab([q], lambda V, N: (V, N))); slots['flame'] = 'Glow'
        write(name, P, slots)
if __name__ == '__main__': [globals()[k]() for k in sys.argv[1:]]
