"""A six-shot service revolver, modelled part by part and baked to one texture set. Metres, X forward, origin in the hand."""
import bpy, bmesh, numpy as np, math, os, sys, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import free; from mathutils import Vector
T = free.T; Q = int(os.environ.get('BAKE', 2048)); Z = .042; CZ = .0330
def curve(P, corner=(), n=8):
    """a smooth closed outline through the points, sharp at the ones named"""
    P = np.array(P, float); k = len(P); out = []
    for i in range(k):
        a, b, c, d = P[(i-1) % k], P[i], P[(i+1) % k], P[(i+2) % k]; a = b-(c-b)*.5 if i in corner else a; d = c+(c-b)*.5 if (i+1) % k in corner else d
        for t in np.arange(n)/n: out.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(out)
def plate(name, outs, y, thick, bev, mat, seg=4):
    """a flat part cut from the outline (holes after the first), with rounded edges"""
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = thick/2-bev; c.bevel_depth = bev; c.bevel_resolution = seg; c.offset = -bev
    for o in outs: s = c.splines.new('POLY'); s.points.add(len(o)-1); s.points.foreach_set('co', np.c_[o, np.zeros(len(o)), np.ones(len(o))].astype('f4').ravel()); s.use_cyclic_u = True
    o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o); o.rotation_euler = (math.pi/2, 0, 0); o.location = (0, y, 0); return real(o, mat)
def real(o, mat=None):
    bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(o.matrix_world); n = o.name; bpy.data.objects.remove(o); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); mat and paint(o, mat); return o
def paint(o, mat): o.data.materials.clear(); o.data.materials.append(bpy.data.materials.get(mat) or bpy.data.materials.new(mat)); return o
def turn(name, prof, mat, at=(0, 0, 0), axis='x', n=48):
    """a turned part: (position along the axis, radius) from one end to the other"""
    bm = bmesh.new(); R = []
    for x, r in prof: R.append([bm.verts.new((x, r*math.cos(a), r*math.sin(a))) for a in np.arange(n)/n*2*math.pi] if r > 1e-6 else [bm.verts.new((x, 0, 0))])
    for A, B in zip(R, R[1:]):
        for i in range(n):
            q = [A[i % len(A)], A[(i+1) % len(A)], B[(i+1) % len(B)], B[i % len(B)]]; q = list(dict.fromkeys(q)); len(q) > 2 and bm.faces.new(q)
    if len(R[0]) > 1: bm.faces.new(R[0][::-1])
    if len(R[-1]) > 1: bm.faces.new(R[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = dict(x=(0, 0, 0), y=(0, 0, math.pi/2), z=(0, -math.pi/2, 0))[axis]; return real(o, mat)
def box(name, at, size, mat, rot=0., bev=.0004):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.); bmesh.ops.scale(bm, vec=size, verts=bm.verts); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = (0, math.radians(rot), 0); m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = 2; return real(o, mat)
def cut(o, tools, op='DIFFERENCE'):
    for t in tools: m = o.modifiers.new('c', 'BOOLEAN'); m.object = t; m.operation = op; m.solver = 'EXACT'
    mats = [m for m in o.data.materials]; n = o.name; r = real(o); [bpy.data.objects.remove(t) for t in tools]; r.name = n; return r
def soft(o, w=.0005, ang=32):
    m = o.modifiers.new('b', 'BEVEL'); m.width = w; m.segments = 2; m.limit_method = 'ANGLE'; m.angle_limit = math.radians(ang); m.harden_normals = False; return real(o)
def build():
    bpy.ops.wm.read_factory_settings(use_empty=True); body, drum, hammer = [], [], []
    # the frame: top strap, recoil shield, trigger guard and grip frame in one piece, with a window for the cylinder
    F = curve([(-.0140, .0598), (.0445, .0598), (.0478, .0560), (.0478, .0300), (.0462, .0160), (.0425, .0055), (.0375, -.0025), (.0355, -.0110), (.0300, -.0195), (.0185, -.0232), (.0075, -.0205), (.0020, -.0130), (-.0010, -.0085), (-.0070, -.0180), (-.0140, -.0420), (-.0210, -.0660), (-.0290, -.0730), (-.0440, -.0680), (-.0455, -.0480), (-.0400, -.0220), (-.0365, .0020), (-.0400, .0180), (-.0405, .0290), (-.0330, .0370), (-.0225, .0425), (-.0150, .0500)], (0, 1, 24, 25))
    win = curve([(-.0052, .0135), (.0372, .0135), (.0372, .0535), (-.0052, .0535)], range(4), 2); gd = curve([(.0320, -.0070), (.0290, -.0150), (.0185, -.0192), (.0085, -.0165), (.0045, -.0085), (.0070, -.0010), (.0185, .0012), (.0290, -.0002)], (), 6)
    f = plate('frame', [F, win, gd], 0, .0150, .0020, 'Steel'); f = cut(f, [box('slot', (-.030, 0, .050), (.034, .0062, .044), 'Steel', bev=0)])
    body += [soft(f, .0003, 50)]
    body += [turn('shieldL', [(-.0135, .0040), (-.0130, .0165), (-.0110, .0186), (-.0056, .0186)], 'Steel', (0, 0, CZ))]  # the round recoil shield behind the cylinder
    # barrel, rib, ejector shroud and rod
    b = turn('barrel', [(.0440, .0098), (.0480, .0098), (.0520, .0092), (.1495, .0082), (.1503, .0076), (.1503, .0052), (.1480, .0045), (.1100, .0045)], 'Steel', (0, 0, Z)); body += [b]
    rib = plate('rib', [curve([(.0440, .0470), (.0440, .0598), (.1290, .0588), (.1480, .0588), (.1488, .0470)], range(5), 2)], 0, .0060, .0005, 'Steel'); body += [cut(rib, [box(f'rs{i}', (.050+i*.0024, 0, .0607), (.0009, .008, .0030), 'Steel', bev=0) for i in range(0)])]
    body += [plate('ramp', [curve([(.1230, .0585), (.1400, .0672), (.1432, .0672), (.1440, .0585)], range(4), 2)], 0, .0032, .0004, 'Steel'), box('insert', (.1385, 0, .0653), (.0070, .0026, .0030), 'Red', -27, .0003)]
    sh = turn('shroud', [(.0440, .0066), (.0980, .0062), (.1010, .0052), (.1016, .0036), (.0990, .0030), (.0900, .0030)], 'Steel', (0, 0, Z-.0128)); body += [sh, box('web', (.0720, 0, Z-.0065), (.0560, .0050, .0110), 'Steel'), turn('rod', [(.0950, .0021), (.1075, .0021), (.1078, .0031), (.1112, .0031), (.1118, .0024), (.1118, 0)], 'Bright', (0, 0, Z-.0128), n=24)]
    # rear sight, latch, side plate screws, trigger
    body += [box('leaf', (-.0040, 0, .0605), (.0290, .0070, .0020), 'Steel'), cut(box('blade', (-.0135, 0, .0628), (.0030, .0125, .0062), 'Steel'), [box('notch', (-.0135, 0, .0650), (.006, .0030, .0044), 'Steel', bev=0)]), turn('sscrew', [(.0067, .0016), (.0075, .0016), (.0076, 0)], 'Bright', (-.0128, 0, .0628), 'y', 18)]
    body += [plate('latch', [curve([(-.0275, .0240), (-.0135, .0245), (-.0120, .0290), (-.0140, .0335), (-.0210, .0335), (-.0275, .0300)])], .0086, .0040, .0010, 'Steel')]  # on the left, under the thumb
    for x, z in ((.0350, .0060), (-.0070, .0055), (-.0180, .0390)):
        s = turn('scr', [(-.0083, 0), (-.0083, .0021), (-.0078, .0025), (-.0050, .0025)], 'Bright', (x, 0, z), 'y', 22); body += [cut(s, [box('sl', (x, -.0084, z), (.006, .0012, .0007), 'Bright', bev=0)])]
    body += [plate('trigger', [curve([(.0135, .0060), (.0205, .0060), (.0200, -.0010), (.0165, -.0070), (.0165, -.0125), (.0185, -.0160), (.0170, -.0172), (.0135, -.0130), (.0118, -.0065)], (0, 1, 5, 6))], 0, .0066, .0013, 'Case')]
    # hammer, with a chequered spur
    h = plate('hammer', [curve([(-.0190, .0300), (-.0155, .0480), (-.0160, .0530), (-.0215, .0515), (-.0270, .0545), (-.0360, .0585), (-.0420, .0560), (-.0415, .0535), (-.0350, .0515), (-.0305, .0460), (-.0300, .0300)], (0, 2, 10))], 0, .0056, .0009, 'Case'); spur = turn('spur', [(-.0050, 0), (-.0050, .0024), (-.0045, .0029), (.0045, .0029), (.0050, .0024), (.0050, 0)], 'Case', (-.0385, 0, .0565), 'y', 20); hammer += [h, spur]
    # cylinder: six flutes between six chambers, bolt notches, and the rims of the rounds in it
    c = turn('cyl', [(-.0046, .0160), (-.0046, .0181), (-.0040, .0187), (.0350, .0187), (.0366, .0172), (.0366, .0060), (.0378, .0058), (.0378, 0)], 'Steel', (0, 0, CZ), n=96); a = np.arange(6)*math.pi/3
    fl = [turn('fl', [(.0135, 0), (.0142, .0022), (.0165, .0044), (.0200, .0053), (.0450, .0053)], 'Steel', (0, .0211*math.cos(q+math.pi/6), CZ+.0211*math.sin(q+math.pi/6)), n=28) for q in a]; no = [box('no', (.0030, .0187*math.cos(q+.12), CZ+.0187*math.sin(q+.12)), (.0060, .0030, .0030), 'Steel', bev=0) for q in a]; ch = [turn('ch', [(.0200, .0047), (.0450, .0047)], 'Steel', (0, .0117*math.cos(q), CZ+.0117*math.sin(q)), n=28) for q in a]
    drum += [soft(cut(c, fl+no+ch), .0004, 40)]
    for q in a: at = (0, .0117*math.cos(q), CZ+.0117*math.sin(q)); drum += [turn('rim', [(-.0060, 0), (-.0060, .0050), (-.0057, .0055), (-.0046, .0055)], 'Brass', at, n=28), turn('primer', [(-.0062, 0), (-.0062, .0021), (-.0060, .0023)], 'Bright', at, n=18), turn('lead', [(.0200, .0046), (.0290, .0046), (.0320, .0036), (.0332, .0016), (.0334, 0)], 'Lead', at, n=22)]
    drum += [turn('star', [(-.0064, 0), (-.0064, .0050), (-.0046, .0056)], 'Steel', (0, 0, CZ), n=12)]
    # walnut grips, swelling in the palm
    G = curve([(-.0035, .0000), (-.0050, -.0100), (-.0040, -.0190), (-.0085, -.0290), (-.0120, -.0420), (-.0135, -.0560), (-.0170, -.0700), (-.0150, -.0810), (-.0220, -.0850), (-.0380, -.0825), (-.0505, -.0780), (-.0530, -.0700), (-.0510, -.0520), (-.0460, -.0300), (-.0415, -.0080), (-.0400, .0080), (-.0385, .0150), (-.0290, .0165), (-.0160, .0120)])
    for s in (-1, 1):
        o = plate('grip', [G], s*.0052, .0192, .0066, 'Walnut', 8); me = o.data; V = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); y = np.clip(V[:, 1]*s, 0, None); w = np.interp(V[:, 2], [-.085, -.060, -.030, -.005, .017], [1.06, 1.02, 1.0, .92, .72]); V[:, 1] = s*y*w; me.vertices.foreach_set('co', V.ravel()); body += [o]
        e = turn('esc', [(.0110, .0046), (.0149, .0046), (.0152, .0040), (.0152, 0)], 'Bright', (-.0270, 0, -.0400), 'y', 26)
        if s < 0: e.scale = (1, -1, 1); e = real(e); e.data.flip_normals()
        body += [e]; m = turn('med', [(.0080, .0052), (.0133, .0052), (.0137, .0046), (.0138, 0)], 'Brass', (-.0275, 0, -.0060), 'y', 30)
        if s < 0: m.scale = (1, -1, 1); m = real(m); m.data.flip_normals()
        body += [m]
    return dict(Revolver=body, RevolverDrum=drum, RevolverHammer=hammer)
def join(obs, name):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; m = o.modifiers.new('t', 'TRIANGULATE'); o.data.shade_smooth(); bpy.ops.object.shade_auto_smooth(angle=math.radians(38)) if hasattr(bpy.ops.object, 'shade_auto_smooth') else None; return o
# base colour, worn colour, roughness, worn roughness, metal
LOOK = dict(Steel=((.045, .049, .060), (.42, .42, .42), .30, .30, 1.), Bright=((.38, .38, .38), (.60, .60, .60), .30, .22, 1.), Case=((.17, .155, .14), (.52, .50, .48), .34, .26, 1.), Brass=((.55, .36, .12), (.80, .62, .30), .32, .22, 1.), Lead=((.16, .16, .17), (.25, .25, .26), .55, .5, 1.), Red=((.42, .02, .012), (.55, .10, .06), .45, .5, 0.), Walnut=((.115, .048, .020), (.23, .115, .055), .42, .33, 0.))
def shade(mat, k):
    """k: what comes out as light (colour, or roughness/metal/shadow as one picture)"""
    base, worn, r0, r1, met = LOOK[mat.name.split('.')[0]]; mat.use_nodes = True; t = mat.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new; wood = mat.name.startswith('Walnut')
    def node(kind, ins=(), **kw):
        n = N(kind); [setattr(n, a, b) for a, b in kw.items()]
        for i, v in dict(ins).items():
            if hasattr(v, 'links') or isinstance(v, bpy.types.NodeSocket): L(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n
    M = lambda op, a, b=0., c=0.: node('ShaderNodeMath', {0: a, 1: b, 2: c}, operation=op).outputs[0]; ramp = lambda x, a, b: node('ShaderNodeMapRange', {0: x, 1: a, 2: b}).outputs[0]
    P = node('ShaderNodeNewGeometry').outputs['Position']; noise = lambda s, d=5., st=None: node('ShaderNodeTexNoise', {'Vector': P if st is None else node('ShaderNodeMapping', {0: P, 3: st}).outputs[0], 'Scale': s, 'Detail': d}).outputs[0]
    bev = node('ShaderNodeBevel', {0: .0009}, samples=16).outputs[0]; nn = node('ShaderNodeNewGeometry').outputs['Normal']; edge = M('SUBTRACT', 1., node('ShaderNodeVectorMath', {0: bev, 1: nn}, operation='DOT_PRODUCT').outputs[1]); ao = node('ShaderNodeAmbientOcclusion', {'Distance': .012}, samples=24).outputs['AO']
    wear = ramp(M('ADD', M('MULTIPLY', edge, 5.), M('MULTIPLY', M('SUBTRACT', noise(260), .5), 1.1)), .30, .85); scr = ramp(noise(900, 3., (1., 1., .06)), .67, .74); wear = M('MINIMUM', 1., M('ADD', wear, M('MULTIPLY', scr, .16)))
    if wood:
        wear = M('MULTIPLY', wear, .8); gr = noise(38, 8., (1., 1., .10)); ln = noise(420, 3., (1., 1., .045)); col = node('ShaderNodeMix', {0: ramp(M('ADD', M('MULTIPLY', gr, .75), M('MULTIPLY', ln, .25)), .38, .62), 6: (*[c*.42 for c in base], 1), 7: (*[c*1.45 for c in base], 1)}, data_type='RGBA').outputs[2]
        # chequering: two sets of cut lines crossing on the flat of the grip, inside a border
        xy = node('ShaderNodeSeparateXYZ', {0: P}); X, Z_ = xy.outputs[0], xy.outputs[2]; u = M('ADD', M('MULTIPLY', X, 1.), M('MULTIPLY', Z_, .62)); v = M('SUBTRACT', M('MULTIPLY', X, 1.), M('MULTIPLY', Z_, .62)); saw = lambda q: M('PINGPONG', M('MULTIPLY', q, 720.), .5); hgt = M('MULTIPLY', M('MINIMUM', saw(u), saw(v)), 2.)
        ax = M('ADD', X, M('MULTIPLY', Z_, -.235)); cx = M('ABSOLUTE', M('SUBTRACT', ax, -.0215)); ins = M('MULTIPLY', M('LESS_THAN', cx, .0125), M('MULTIPLY', M('LESS_THAN', Z_, -.012), M('GREATER_THAN', Z_, -.066))); dx, dz = M('ABSOLUTE', M('SUBTRACT', X, -.0270)), M('ABSOLUTE', M('SUBTRACT', Z_, -.0400)); ins = M('MULTIPLY', ins, M('GREATER_THAN', M('ADD', M('MULTIPLY', dx, 1.3), dz), .0125)); height = M('ADD', M('MULTIPLY', M('MULTIPLY', ins, hgt), .9), M('MULTIPLY', ln, .10)); dirt = M('MULTIPLY', ins, M('SUBTRACT', 1., hgt))
    else: col = node('ShaderNodeMix', {0: noise(70), 6: (*[c*.78 for c in base], 1), 7: (*[c*1.22 for c in base], 1)}, data_type='RGBA').outputs[2]; height = M('ADD', M('MULTIPLY', noise(2600, 2.), .10), M('MULTIPLY', scr, -.10)); dirt = 0.
    out = node('ShaderNodeOutputMaterial'); grime = M('MULTIPLY', M('SUBTRACT', 1., ramp(ao, .25, .95)), .75)
    if k == 'C':
        c = node('ShaderNodeMix', {0: wear, 6: col, 7: (*worn, 1)}, data_type='RGBA').outputs[2]; c = node('ShaderNodeMix', {0: M('MAXIMUM', grime, M('MULTIPLY', dirt, .55) if wood else 0.), 6: c, 7: (.018, .014, .010, 1)}, data_type='RGBA').outputs[2]; L(node('ShaderNodeEmission', {0: c}).outputs[0], out.inputs[0])
    elif k == 'M':
        r = M('ADD', M('ADD', M('MULTIPLY', wear, r1-r0), r0), M('ADD', M('MULTIPLY', M('SUBTRACT', noise(130, 7.), .5), .34), M('MULTIPLY', grime, .30))); L(node('ShaderNodeEmission', {0: node('ShaderNodeCombineColor', {0: ao, 1: r, 2: M('MULTIPLY', M('SUBTRACT', 1., grime), met)}).outputs[0]}).outputs[0], out.inputs[0])
    else: L(node('ShaderNodeBsdfDiffuse', {'Normal': node('ShaderNodeBump', {'Height': height, 'Distance': .00045 if wood else .00012, 'Strength': 1.}).outputs[0]}).outputs[0], out.inputs[0])
    return t
def main():
    parts = build(); obs = [join(v, k) for k, v in parts.items()]; [real(o) for o in list(obs)]; obs = [bpy.data.objects[k] for k in parts]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(58), island_margin=.0025, scale_to_bounds=False); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0022); bpy.ops.object.mode_set(mode='OBJECT')
    print('triangles', [len(o.data.loop_triangles) or len(o.data.polygons) for o in obs]); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.use_denoising = False; sc.render.bake.margin = 8
    for k, smp in (('C', 24), ('M', 24), ('N', 8)):
        im = bpy.data.images.new(k, Q, Q, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; sc.cycles.samples = smp
        for m in {m for o in obs for m in o.data.materials}: t = shade(m, k); i = t.nodes.new('ShaderNodeTexImage'); i.image = im; t.nodes.active = i
        if k == 'N': bpy.ops.object.bake(type='NORMAL', normal_space='TANGENT', normal_g='NEG_Y')
        else: bpy.ops.object.bake(type='EMIT')
        a = np.array(im.pixels[:], 'f4').reshape(Q, Q, 4)[::-1, :, :3]; a = np.clip(a, 0, 1); a = np.where(a <= .0031308, a*12.92, 1.055*a**(1/2.4)-.055) if k == 'C' else a; cv2.imwrite(T+f'Revolver_{k}.jpg', (a[..., ::-1]*255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 97])
    xf = lambda V, N_: (V, N_); every = type('A', (dict,), dict(get=lambda s, k, d=None: 'Revolver', __missing__=lambda s, k: 'Revolver'))()
    for o in obs: free.write(o.name, free.grab([o], xf), every)
if __name__ == '__main__': main()
