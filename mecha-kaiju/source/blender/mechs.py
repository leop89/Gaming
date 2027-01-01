"""The machines. Plates come from the design file; this adds fittings, then wears, rusts and bakes them."""
import bpy, json, os, time, gzip
import numpy as np
from field import *
import build as B
HERE = os.path.dirname(os.path.abspath(__file__))
WEAR = dict(margaret=.75, kestrel=.38, fivefold=.5, timberjack=.8)
def box(c, s, R=None):
    x, y, z = np.array(s) / 2; V = np.array([[a * x, b * y, d * z] for a in (-1, 1) for b in (-1, 1) for d in (-1, 1)], float); V = (V @ R.T if R is not None else V) + c; return V, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
def tube(a, b, r, n=8):
    a, b = np.array(a, float), np.array(b, float); d = (b - a) / np.linalg.norm(b - a); u = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); u /= np.linalg.norm(u); v = np.cross(d, u); V = [p + (u * np.cos(t) + v * np.sin(t)) * r for p in (a, b) for t in np.arange(n) / n * 2 * np.pi]; return np.array(V), [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
def fittings(faces, rng):
    """hatches, vents, handrails, pipes and bolts on the larger flat plates"""
    out = []
    for (c, n, u, w, h, bone, col, metal) in faces:
        v = np.cross(n, u); R = np.stack([u, v, n], 1); at = lambda x, y, z=0: c + u * x * w + v * y * h + n * z; k = rng.rand(); dk = (.035, .04, .045); dim = tuple(np.array(col) * .62)
        if min(w, h) < .42: continue
        if k < .34: # vent
            s = min(w, h) * .5; out.append((box(at(0, 0, .01), (s * 1.15, s * .8, .05), R), bone, dk, (.5, .6, 0))); m = 5; [out.append((box(at(0, 0, .045) + v * ((i - 2) * s * .15), (s * 1.02, s * .07, .035), R), bone, dim, (.45, .5, 0))) for i in range(m)]
        elif k < .62: # hatch and its hinges
            x, y = (rng.rand() - .5) * .3, (rng.rand() - .5) * .3; s = .16 + rng.rand() * .14; out.append((box(at(x, y, .02), (s * 1.5, s * 1.1, .06), R), bone, col, (.42, .35, 0))); out.append((box(at(x, y, .06) + u * s * .5, (s * .1, s * .42, .05), R), bone, dk, (.4, .8, 0))); [out.append((box(at(x, y, .045) + v * q * s * .38 - u * s * .74, (s * .16, s * .2, .07), R), bone, dk, (.4, .8, 0))) for q in (-1, 1)]
        elif k < .82: # pipe run
            y = (rng.rand() - .5) * .5; a, b = at(-.38, y, .05), at(.38, y, .05); [out.append((tube(a + v * j * .075, b + v * j * .075, .028), bone, (.25, .24, .23) if j else (.4, .12, .05), (.4, .8, 0))) for j in range(2)]; [out.append((box(at(t, y, .03) + v * .035, (.05, .19, .1), R), bone, dk, (.5, .6, 0))) for t in (-.3, 0, .3)]
        else: # small raised plates
            for _ in range(2): x, y = (rng.rand() - .5) * .5, (rng.rand() - .5) * .5; out.append((box(at(x, y, .012), (w * (.18 + rng.rand() * .16), h * (.14 + rng.rand() * .14), .045), R), bone, tuple(np.array(col) * (.75 + rng.rand() * .4)), (.45, .35, 0)))
    return out
def bake_material(wear):
    m = bpy.data.materials.new('wear'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new
    def node(k, **v):
        n = N(k); [setattr(n, a, b) for a, b in v.items()]; return n
    def math(op, a, b=None, c=None, clampit=False):
        n = node('ShaderNodeMath', operation=op, use_clamp=clampit)
        for i, x in enumerate((a, b, c)):
            if x is None: continue
            if isinstance(x, (int, float)): n.inputs[i].default_value = x
            else: L(x, n.inputs[i])
        return n.outputs[0]
    def rng(x, a, b, c=0., d=1.): n = node('ShaderNodeMapRange', clamp=True); L(x, n.inputs[0]); [setattr(n.inputs[i + 1], 'default_value', q) for i, q in enumerate((a, b, c, d))]; return n.outputs[0]
    def mixc(f, a, b):
        n = node('ShaderNodeMix', data_type='RGBA'); L(f, n.inputs[0]) if not isinstance(f, (int, float)) else setattr(n.inputs[0], 'default_value', f)
        for s, x in ((6, a), (7, b)): L(x, n.inputs[s]) if not isinstance(x, tuple) else setattr(n.inputs[s], 'default_value', (*x, 1))
        return n.outputs[2]
    geo, tc = node('ShaderNodeNewGeometry'), node('ShaderNodeTexCoord'); col, orm, pid = (node('ShaderNodeAttribute', attribute_name=a) for a in ('Col', 'Orm', 'Part')); so, sp = node('ShaderNodeSeparateColor'), node('ShaderNodeSeparateColor'); L(orm.outputs[0], so.inputs[0]); L(pid.outputs[0], sp.inputs[0])
    def noise(scale, detail=4, stretch=None):
        n = node('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        if stretch: mp = node('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; L(tc.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], n.inputs['Vector'])
        else: L(tc.outputs['Object'], n.inputs['Vector'])
        return n.outputs[0]
    big, mid, fine, streak = noise(1.3), noise(6, 6), noise(38, 5), noise(5, 4, (1, 1, .09))
    bev = node('ShaderNodeBevel', samples=8); bev.inputs['Radius'].default_value = .055; dot = node('ShaderNodeVectorMath', operation='DOT_PRODUCT'); L(bev.outputs[0], dot.inputs[0]); L(geo.outputs['True Normal'], dot.inputs[1]); edge = rng(dot.outputs['Value'], .995, .86)
    ao = node('ShaderNodeAmbientOcclusion', samples=12); ao.inputs['Distance'].default_value = .45; occ = ao.outputs['AO']
    # panel lines: a brick pattern on whichever side faces out, shifted for every plate
    sn, sx = node('ShaderNodeSeparateXYZ'), node('ShaderNodeSeparateXYZ'); L(geo.outputs['True Normal'], sn.inputs[0]); L(tc.outputs['Object'], sx.inputs[0]); ax = math('GREATER_THAN', math('ABSOLUTE', sn.outputs[0]), .7); az = math('GREATER_THAN', math('ABSOLUTE', sn.outputs[2]), .7); uu = node('ShaderNodeMix', data_type='FLOAT'); L(ax, uu.inputs[0]); L(sx.outputs[0], uu.inputs[2]); L(sx.outputs[1], uu.inputs[3]); vv = node('ShaderNodeMix', data_type='FLOAT'); L(az, vv.inputs[0]); L(sx.outputs[2], vv.inputs[2]); L(sx.outputs[1], vv.inputs[3]); cb = node('ShaderNodeCombineXYZ'); L(math('ADD', uu.outputs[0], sp.outputs[0]), cb.inputs[0]); L(math('ADD', vv.outputs[0], sp.outputs[1]), cb.inputs[1]); br = node('ShaderNodeTexBrick', offset=.37, squash=1.7, squash_frequency=3); L(cb.outputs[0], br.inputs[0]); [setattr(br.inputs[k], 'default_value', v) for k, v in (('Scale', 1.), ('Mortar Size', .008), ('Mortar Smooth', .1), ('Brick Width', 1.15), ('Row Height', .72))]; line = br.outputs['Fac']
    lit = math('GREATER_THAN', so.outputs[0], .02); paint = math('SUBTRACT', 1, lit); chip = math('MULTIPLY', rng(math('ADD', math('MULTIPLY', edge, .62), math('MULTIPLY', mid, .75)), 1.0 - .2 * wear, 1.06 - .2 * wear), paint); rust = math('MULTIPLY', math('MULTIPLY', rng(math('ADD', math('MULTIPLY', big, .55), math('MULTIPLY', streak, .5)), .56 - .1 * wear, .68 - .06 * wear), paint), wear); grime = math('MULTIPLY', rng(occ, .95, .35), paint)
    c = col.outputs[0]; tone = node('ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); tone.inputs[0].default_value = 1; L(c, tone.inputs[6]); v = node('ShaderNodeCombineColor'); g = math('ADD', math('MULTIPLY', mid, .5), math('ADD', .58, math('MULTIPLY', sp.outputs[2], .22))); [L(g, v.inputs[i]) for i in range(3)]; L(v.outputs[0], tone.inputs[7]); c = mixc(lit, tone.outputs[2], c)
    c = mixc(math('MULTIPLY', rust, .62), c, (.085, .032, .012)); c = mixc(math('MULTIPLY', grime, .72), c, (.014, .012, .01)); c = mixc(math('MULTIPLY', math('MULTIPLY', line, paint), .8), c, (.008, .008, .008)); c = mixc(chip, c, mixc(rng(fine, .4, .62), (.33, .33, .33), (.1, .05, .03)))
    rough = math('ADD', so.outputs[1], math('ADD', math('MULTIPLY', rust, .3), math('ADD', math('MULTIPLY', math('SUBTRACT', fine, .5), .35), math('MULTIPLY', grime, .25))), clampit=True); metal = math('MULTIPLY', math('MAXIMUM', so.outputs[2], math('MULTIPLY', chip, .9)), math('SUBTRACT', 1, math('MULTIPLY', rust, .8)), clampit=True)
    o2 = node('ShaderNodeCombineColor'); L(so.outputs[0], o2.inputs[0]); L(rough, o2.inputs[1]); L(metal, o2.inputs[2]); ao2 = node('ShaderNodeAmbientOcclusion', samples=16); ao2.inputs['Distance'].default_value = 1.4; aoc = node('ShaderNodeCombineColor'); [L(ao2.outputs['AO'], aoc.inputs[i]) for i in range(3)]
    hgt = math('SUBTRACT', math('MULTIPLY', fine, .1), math('ADD', math('MULTIPLY', line, 1.1), math('MULTIPLY', chip, .35))); bump = node('ShaderNodeBump'); bump.inputs['Strength'].default_value = .8; bump.inputs['Distance'].default_value = .02; L(hgt, bump.inputs['Height']); L(bev.outputs[0], bump.inputs['Normal']); dif = node('ShaderNodeBsdfDiffuse'); L(bump.outputs[0], dif.inputs['Normal'])
    out = node('ShaderNodeOutputMaterial'); em = node('ShaderNodeEmission')
    def use(k):
        if k == 'nor': L(dif.outputs[0], out.inputs[0])
        else: L(dict(col=c, orm=o2.outputs[0], ao=aoc.outputs[0])[k], em.inputs[0]); L(em.outputs[0], out.inputs[0])
    return m, use
MARKS = dict(margaret=[('M-07', (0, 4.95), .42, 'chest', (.85, .8, .68)), ('9200 T', (2.2, 5.5), .2, 'armL', (.85, .8, .68)), ('LIFT', (-2.2, 5.5), .2, 'armR', (.85, .8, .68))], kestrel=[('K9', (-.45, 5.), .26, 'chest', (.55, .09, .02)), ('RESCUE', (.0, 4.42), .13, 'chest', (.8, .82, .8)), ('09', (.58, 2.6), .2, 'legL', (.55, .09, .02))], fivefold=[('5', (-2.25, 3.9), .42, 'foreR', (.02, .02, .02)), ('FIRE', (.0, 5.7), .2, 'chest', (.9, .9, .85)), ('55', (2.05, 5.55), .3, 'armL', (.8, .72, .5))], timberjack=[('TJ-3', (1.95, 5.05), .32, 'armL', (.03, .03, .03)), ('DANGER', (-1.95, 5.05), .2, 'armR', (.03, .03, .03))])
def stencil(low, name, ix): # painted numbers, laid on whatever plate is in front
    obs = [low]; bpy.context.view_layer.update()
    for txt, (x, y), size, bone, col in MARKS[name]:
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = txt; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 2; o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); B.active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.view_layer.objects.active; m = o.data; n = len(m.vertices); co = np.empty(n * 3, np.float32); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3); P = []
        for a, b, _ in co: ok, hit, nr, _ = low.ray_cast((x + a, -9, y + b), (0, 1, 0)); P.append((x + a, (hit[1] if ok else 0) - .012, y + b))
        m.vertices.foreach_set('co', np.array(P, np.float32).ravel()); m.update(); one = np.ones((n, 1)); [B.attr(o, k, one * np.array([v])) for k, v in (('Col', col), ('Orm', (0., .6, 0.)), ('Part', (.3, .3, .5)), ('J', (ix[bone], 0., 0., 0.)), ('W', (1., 0., 0., 0.)))]; obs.append(o)
    return B.join(name, obs)
def machine(name, out, size=1024, pics=None, blend=None, samples=1):
    t0 = time.time(); D = json.load(gzip.open(os.path.join(HERE, 'mechs.json.gz')))[name]; bones = [(b['name'], tuple(b['p'])) for b in D['bones']]; ix = {b[0]: i for i, b in enumerate(bones)}; rng = np.random.RandomState(4); obs, faces = [], []
    def add(V_, F_, bone, col, mat, smooth):
        o = B.mesh('p', V_, F_, smooth); n = len(V_); B.attr(o, 'Col', np.tile(col, (n, 1))); B.attr(o, 'Orm', np.tile([mat[2] / 4, mat[0], mat[1]], (n, 1))); q = rng.rand(3); B.attr(o, 'Part', np.tile(q, (n, 1))); J = np.zeros((n, 4), np.float32); J[:, 0] = ix[bone]; W = np.zeros((n, 4), np.float32); W[:, 0] = 1; B.attr(o, 'J', J); B.attr(o, 'W', W); obs.append(o); return o
    for p in D['parts']:
        T = np.array(p['v'], np.float32).reshape(-1, 3); key = np.round(T * 2000).astype(int); _, f, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); F = [tuple(t) for t in inv.reshape(-1, 3) if len(set(t)) == 3]; V_ = T[f]; add(V_, F, p['b'], p['c'], p['m'], bool(p['s']))
        if p['k'] == 'box' and p['m'][2] == 0 and p['m'][0] > .2 and len(T) == 132: # a chamfered plate: find its six big faces
            A = T.reshape(-1, 3, 3); nr = np.cross(A[:, 1] - A[:, 0], A[:, 2] - A[:, 0]); ar = np.linalg.norm(nr, axis=1)
            for i in range(0, 43):
                if np.dot(nr[i], nr[i + 1]) < .999 * ar[i] * ar[i + 1] or i % 2: continue
                n = nr[i] / max(ar[i], 1e-9); c = A[i:i + 2].reshape(-1, 3).mean(0); e = A[i][1] - A[i][0]; w = np.linalg.norm(e); h = (ar[i] + ar[i + 1]) / 2 / max(w, 1e-6)
                if w * h > .3 and abs(n[1]) < .8 and np.dot(c - np.array([0, c[1], 0]), n) > -.2: faces.append((c, n, e / w, w * .9, h * .9, p['b'], p['c'], p['m'][1]))
    faces.sort(key=lambda f: -f[3] * f[4]); [add(*g[0], g[1], g[2], g[3], False) for g in fittings(faces[:70], rng)]; low = B.join(name, obs); low = stencil(low, name, ix); B.active(low); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.tris_convert_to_quads(face_threshold=.02, shape_threshold=3.14); bpy.ops.object.mode_set(mode='OBJECT'); B.unwrap(low, 1.0, .0018); B.log(name, 'assembled', len(low.data.polygons), f'{time.time()-t0:.0f}s')
    m, use = bake_material(WEAR[name]); maps = {}
    for k, kind, sm in (('col', 'EMIT', 6), ('orm', 'EMIT', 6), ('ao', 'EMIT', 6), ('nor', 'NORMAL', 6)): use(k); maps[k] = B.bake(low, None, size, kind, m, sm * samples, selfbake=True)
    maps['nor'][..., 2] = maps.pop('ao')[..., 0]; maps['col'] = B.srgb(maps['col']); B.log(name, 'baked', f'{time.time()-t0:.0f}s'); B.export(name, low, bones, maps, out, dict(glow=D['glow'], mech=True)); B.setmat(low, B.view_material(name, maps, size))
    if pics: B.preview(low, pics, 7.2); B.log(name, 'picture', f'{time.time()-t0:.0f}s')
    if blend: B.armature(low, bones); bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
