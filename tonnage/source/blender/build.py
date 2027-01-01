"""Sculpt, lighten, unwrap and bake one titan. Used by make_titans.py, inside Blender or from a command line."""
import bpy, json, os, time, struct, base64
import numpy as np
from field import *
def log(*a): print('[titans]', *a, flush=True)
to_b = lambda P: np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)      # game space to Blender space
to_g = lambda P: np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1)
def mesh(name, V, F, smooth=True):
    m = bpy.data.meshes.new(name); m.from_pydata(to_b(np.asarray(V, np.float32)).tolist(), [], [tuple(int(i) for i in f) for f in F]); m.update()
    if smooth: m.shade_smooth()
    o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o
def quads(name, V, Q):
    m = bpy.data.meshes.new(name); m.vertices.add(len(V)); m.vertices.foreach_set('co', to_b(V).astype(np.float32).ravel()); m.loops.add(len(Q) * 4); m.loops.foreach_set('vertex_index', Q.astype(np.int32).ravel()); m.polygons.add(len(Q)); m.polygons.foreach_set('loop_start', np.arange(0, len(Q) * 4, 4, dtype=np.int32)); m.update(calc_edges=True); m.validate(); m.shade_smooth(); o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o
def coords(o): a = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', a); return to_g(a.reshape(-1, 3))
def normals(o): a = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertex_normals.foreach_get('vector', a); return to_g(a.reshape(-1, 3))
def move(o, P): o.data.vertices.foreach_set('co', to_b(P).astype(np.float32).ravel()); o.data.update()
def attr(o, name, A):
    m = o.data; a = m.attributes.get(name) or m.attributes.new(name, 'FLOAT_COLOR', 'POINT'); A = np.asarray(A, np.float32)
    if A.shape[1] == 3: A = np.concatenate([A, np.ones((len(A), 1), np.float32)], 1)
    a.data.foreach_set('color', A.ravel())
def read(o, name): a = np.empty(len(o.data.vertices) * 4, np.float32); o.data.attributes[name].data.foreach_get('color', a); return a.reshape(-1, 4)
def active(o, *others):
    bpy.ops.object.select_all(action='DESELECT')
    for q in others: q.select_set(True)
    o.select_set(True); bpy.context.view_layer.objects.active = o
def apply(o, kind, **k): active(o); m = o.modifiers.new('m', kind); [setattr(m, a, b) for a, b in k.items()]; bpy.ops.object.modifier_apply(modifier='m')
def join(name, obs): active(obs[0], *obs); bpy.ops.object.join(); obs[0].name = name; return obs[0]

def emit_mat(name, attrname, mode):
    """what the bake reads: a painted value, or a surface with fine bump for the shape pass"""
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); out = n.nodes.new('ShaderNodeOutputMaterial'); a = n.nodes.new('ShaderNodeAttribute'); a.attribute_name = attrname
    if mode == 'emit': e = n.nodes.new('ShaderNodeEmission'); n.links.new(a.outputs['Color'], e.inputs['Color']); n.links.new(e.outputs[0], out.inputs[0])
    else:
        b = n.nodes.new('ShaderNodeBsdfDiffuse'); t = n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 26; t.inputs['Detail'].default_value = 6; c = n.nodes.new('ShaderNodeTexCoord'); u = n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .55; u.inputs['Distance'].default_value = .012; n.links.new(c.outputs['Object'], t.inputs['Vector']); n.links.new(t.outputs[0], u.inputs['Height']); n.links.new(u.outputs[0], b.inputs['Normal']); n.links.new(b.outputs[0], out.inputs[0])
    return m
def setmat(o, m): o.data.materials.clear(); o.data.materials.append(m)
def bake(low, high, size, kind, mat=None, samples=1, ext=.09, selfbake=False):
    img = bpy.data.images.new('bake', size, size, float_buffer=True); img.colorspace_settings.name = 'Non-Color'; lm = bpy.data.materials.new('target'); lm.use_nodes = True; t = lm.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; lm.node_tree.nodes.active = t; sc = bpy.context.scene; sc.cycles.samples = samples
    if selfbake: # the material reads from itself
        m = mat.copy(); t2 = m.node_tree.nodes.new('ShaderNodeTexImage'); t2.image = img; m.node_tree.nodes.active = t2; setmat(low, m); active(low); bpy.ops.object.bake(type=kind, margin=6)
    else:
        setmat(low, lm); [setmat(h, mat) for h in high if mat]; active(low, *high); bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=ext, max_ray_distance=ext * 2.6, margin=6)
    a = np.empty(size * size * 4, np.float32); img.pixels.foreach_get(a); bpy.data.images.remove(img); return a.reshape(size, size, 4)[..., :3]
def unwrap(o, angle=1.15, margin=.003):
    active(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=angle, island_margin=margin, scale_to_bounds=False, area_weight=.3); bpy.ops.object.mode_set(mode='OBJECT')
def srgb(c): c = np.clip(c, 0, 1); return np.where(c < .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
def save_img(a, path, q=86):
    h, w = a.shape[:2]; img = bpy.data.images.new(os.path.basename(path), w, h); img.colorspace_settings.name = 'Non-Color'; px = np.ones((h, w, 4), np.float32); px[..., :3] = np.clip(a, 0, 1); img.pixels.foreach_set(px.ravel()); s = bpy.context.scene; f = s.render.image_settings; f.file_format = 'WEBP'; f.color_mode = 'RGB'; f.quality = q; s.view_settings.view_transform = 'Raw' if 'Raw' in [i.identifier for i in s.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'; img.save_render(path, scene=s); return img

def setup(gpu=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.use_denoising = False; s.render.bake.use_clear = True; s.display_settings.display_device = 'sRGB'
    if gpu:
        try:
            p = bpy.context.preferences.addons['cycles'].preferences
            for k in ('OPTIX', 'CUDA', 'HIP', 'ONEAPI', 'METAL'):
                try: p.compute_device_type = k; p.get_devices()
                except Exception: continue
                on = [d for d in p.devices if d.type == k]
                if on: [setattr(d, 'use', True) for d in on]; s.cycles.device = 'GPU'; log('using', on[0].name); break
        except Exception as e: log('no graphics card for the bake:', e)

def export(name, low, bones, maps, out, meta):
    m = low.data; m.calc_loop_triangles(); n = len(m.loop_triangles); tri = np.empty(n * 3, np.int32); m.loop_triangles.foreach_get('loops', tri); L = len(m.loops); lv = np.empty(L, np.int32); m.loops.foreach_get('vertex_index', lv); uv = np.empty(L * 2, np.float32); m.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); cn = np.empty(L * 3, np.float32); m.corner_normals.foreach_get('vector', cn); cn = to_g(cn.reshape(-1, 3)); P = coords(low); W = np.empty(len(P) * 4, np.float32); m.attributes['W'].data.foreach_get('color', W); J = np.empty(len(P) * 4, np.float32); m.attributes['J'].data.foreach_get('color', J); W, J = W.reshape(-1, 4), J.reshape(-1, 4)
    key = np.concatenate([lv[:, None].astype(np.int64), np.round(uv * 16384).astype(np.int64), np.round(cn * 100).astype(np.int64)], 1); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); v = lv[first]; lo, hi = P.min(0), P.max(0)
    arrays = [('pos', np.round((P[v] - lo) / (hi - lo) * 65535).astype(np.uint16)), ('nor', np.round(np.clip(cn[first], -1, 1) * 127).astype(np.int8)), ('uv', np.round(np.clip(uv[first], 0, 1) * 65535).astype(np.uint16)), ('ji', np.round(J[v]).astype(np.uint8)), ('jw', np.round(W[v] * 255).astype(np.uint8)), ('idx', inv[tri].astype(np.uint32))]
    head = dict(name=name, lo=lo.tolist(), hi=hi.tolist(), n=len(v), tris=n, bones=[dict(name=k, p=[float(x) for x in p]) for k, p in bones], **meta); head['arrays'] = []; blob = b''
    for k, a in arrays: b = a.tobytes(); b += b'\0' * (-len(b) % 4); head['arrays'].append([k, len(blob), a.size]); blob += b
    json.dump(head, open(os.path.join(out, name + '.json'), 'w')); open(os.path.join(out, name + '.bin'), 'wb').write(blob)
    for k, a in maps.items(): save_img(a, os.path.join(out, f'{name}_{k}.webp'))
    log(name, 'verts', len(v), 'tris', n, 'bytes', len(blob), {k: os.path.getsize(os.path.join(out, f'{name}_{k}.webp')) for k in maps})
def top4(o, B):
    k = np.argsort(-B, 1)[:, :4]; w = np.take_along_axis(B, k, 1); w /= w.sum(1, keepdims=True); attr(o, 'J', k.astype(np.float32)); attr(o, 'W', w)
def view_material(name, maps, size): # so the .blend looks right when you open it
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; ims = {}
    for k, a in maps.items():
        i = bpy.data.images.new(f'{name}_{k}', size, size); i.colorspace_settings.name = 'sRGB' if k == 'col' else 'Non-Color'; px = np.ones((size, size, 4), np.float32); px[..., :3] = a
        if k == 'nor': px[..., 2] = .5 + .5 * np.sqrt(np.clip(1 - (a[..., 0] * 2 - 1) ** 2 - (a[..., 1] * 2 - 1) ** 2, 0, 1))
        i.pixels.foreach_set(px.ravel()); i.pack(); t = n.nodes.new('ShaderNodeTexImage'); t.image = i; ims[k] = t
    L = n.links.new; L(ims['col'].outputs[0], b.inputs['Base Color']); nm = n.nodes.new('ShaderNodeNormalMap'); L(ims['nor'].outputs[0], nm.inputs['Color']); L(nm.outputs[0], b.inputs['Normal']); sp = n.nodes.new('ShaderNodeSeparateColor'); L(ims['orm'].outputs[0], sp.inputs[0]); L(sp.outputs[1], b.inputs['Roughness']); L(sp.outputs[2], b.inputs['Metallic']); L(ims['col'].outputs[0], b.inputs['Emission Color']); mu = n.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 9; L(sp.outputs[0], mu.inputs[0]); L(mu.outputs[0], b.inputs['Emission Strength']); return m
def armature(low, bones): # lets you pose it in Blender
    a = bpy.data.armatures.new(low.name + '_rig'); o = bpy.data.objects.new(low.name + '_rig', a); bpy.context.scene.collection.objects.link(o); active(o); bpy.ops.object.mode_set(mode='EDIT'); ps = dict(bones)
    par = lambda n: {'chest': 'hips', 'head': 'chest', 'jaw': 'head', 'lure1': 'head', 'lure2': 'lure1'}.get(n) or ({'arm': 'chest', 'fore': 'arm', 'hand': 'fore', 'leg': 'hips', 'shin': 'leg', 'foot': 'shin', 'wing': 'chest'}.get(n.rstrip('0123456789')[:-1]) if n[:4] != 'tail' else None)
    for n, p in bones: b = a.edit_bones.new(n); q = to_b(np.array([p]))[0]; b.head = q; b.tail = q + np.array([0, 0, .5])
    for n, p in bones:
        side = n[len(n.rstrip('0123456789')) - 1:]; q = par(n)
        if n[:4] == 'tail': i = int(n[4:]); q = 'hips' if i == 1 else f'tail{i-1}'
        elif n.startswith('wing') and n.endswith('2'): q = n[:-1] + '1'
        elif q and q not in ps: q = q + side
        if q in ps: a.edit_bones[n].parent = a.edit_bones[q]
    bpy.ops.object.mode_set(mode='OBJECT'); J, W = read(low, 'J'), read(low, 'W')
    for i, (n, _) in enumerate(bones): g = low.vertex_groups.new(name=n); [g.add(np.nonzero(J[:, k] == i)[0].tolist(), 1, 'ADD') if False else [g.add([int(v)], float(W[v, k]), 'ADD') for v in np.nonzero((J[:, k] == i) & (W[:, k] > .01))[0]] for k in range(4)]
    m = low.modifiers.new('rig', 'ARMATURE'); m.object = o; o.show_in_front = True; a.display_type = 'STICK'
def preview(low, path, H=7, samples=24, res=(1100, 1000)):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = bpy.data.objects.get('cam') or bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    if c.name not in s.collection.objects: s.collection.objects.link(c)
    from mathutils import Vector; at = Vector((0, .6, H * .5)); c.location = Vector((H * .85, -H * 1.55, H * .6)); c.rotation_euler = (at - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = 50; s.camera = c
    for n, e, col, rot in (('key', 4.5, (1, .78, .55), (.9, .2, 1.1)), ('rim', 2.5, (.5, .7, 1), (1.1, 0, -2.4))):
        l = bpy.data.objects.get(n)
        if not l: d = bpy.data.lights.new(n, 'SUN'); d.energy = e; d.color = col; d.angle = .05; l = bpy.data.objects.new(n, d); s.collection.objects.link(l); l.rotation_euler = rot
    w = s.world or bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.22, .27, .31, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7; s.render.resolution_x, s.render.resolution_y = res; s.cycles.samples = samples; s.cycles.use_denoising = True; s.view_settings.view_transform = 'AgX'; s.render.image_settings.file_format = 'PNG'; s.render.filepath = path; bpy.ops.render.render(write_still=True); s.cycles.use_denoising = False

def creature(name, spec, out, size=1024, tris=14000, vox=.045, fine=1, pics=None, blend=None):
    t0 = time.time(); prims, bones = spec['prims'], spec['bones']; names = [b[0] for b in bones]; vox *= spec.get('vox', 1); F, lo = grid(prims, vox, spec.get('k', .3)); P, Q = nets(F, lo, vox); hi = quads(name + '_sculpt', P, Q); log(name, 'skin', len(P), f'{time.time()-t0:.0f}s')
    apply(hi, 'SUBSURF', levels=fine, subdivision_type='CATMULL_CLARK'); P, N = coords(hi), normals(hi); B, Ch = weights(prims, names, P); d, col, orm = spec['skin'](P, N, Ch); d = d.astype(np.float32); move(hi, P + N * d[:, None]); attr(hi, 'Col', col); attr(hi, 'Orm', orm); log(name, 'sculpted', len(P), f'{time.time()-t0:.0f}s')
    low = hi.copy(); low.data = hi.data.copy(); bpy.context.scene.collection.objects.link(low); low.name = name; apply(low, 'DECIMATE', ratio=tris / (len(hi.data.polygons) * 2), use_collapse_triangulate=True); B, _ = weights(prims, names, coords(low)); low.data.shade_smooth(); top4(low, B)
    highs, lows = [hi], [low]; ix = {n: i for i, n in enumerate(names)}
    for p in spec.get('parts', []): # horns and friends, fine and light
        for res, bag in ((3, highs), (1, lows)):
            V_, F_ = p['make'](res); o = mesh('part', V_, F_, p.get('smooth', True)); n = len(V_); g = p['paint'](V_)
            if res == 3: attr(o, 'Col', g[0]); attr(o, 'Orm', g[1])
            else:
                b = np.zeros((n, len(names)), np.float32)
                if p.get('weights'): [b.__setitem__((slice(None), ix[k]), w) for k, w in p['weights'](V_).items()]
                else: b[:, ix[p['bone']]] = 1
                top4(o, b); [o.data.attributes.remove(a) for a in list(o.data.attributes) if a.name in ('Col', 'Orm')]
            bag.append(o)
    for a in ('Col', 'Orm'): low.data.attributes.remove(low.data.attributes[a])
    high = join(name + '_sculpt', highs); low = join(name, lows); unwrap(low); log(name, 'unwrapped', f'{time.time()-t0:.0f}s')
    e = spec.get('ext', .07); nor = bake(low, [high], size, 'NORMAL', emit_mat('shape', '', 'bump'), 4, e); c = bake(low, [high], size, 'EMIT', emit_mat('c', 'Col', 'emit'), 1, e); o = bake(low, [high], size, 'EMIT', emit_mat('o', 'Orm', 'emit'), 1, e); ao = bake(low, [high], size, 'AO', emit_mat('shape', '', 'bump'), 24, e)[..., 0]; log(name, 'baked', f'{time.time()-t0:.0f}s')
    nor[..., 2] = ao; maps = dict(col=srgb(c), nor=nor, orm=o); export(name, low, bones, maps, out, spec.get('meta', {})); setmat(low, view_material(name, maps, size))
    high.hide_render = True; high.hide_set(True)
    if pics: preview(low, pics, spec.get('H', 7)); log(name, 'picture', f'{time.time()-t0:.0f}s')
    if blend: bpy.data.objects.remove(high); armature(low, bones); bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
