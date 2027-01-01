"""Renders tileable ground textures (colour, normal, height) by scattering real leaf, needle and pebble meshes in Blender."""
import bpy, numpy as np, math, os, sys, random
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); OUT = ROOT + '/RawAssets/tex/'
RES = 2048
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def mesh(name, V, F, cols):
    m = bpy.data.meshes.new(name); m.from_pydata([tuple(v) for v in V], [], F); a = m.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[np.asarray(cols, 'f4').reshape(-1, 3), np.ones(len(V), 'f4')].ravel()); m.shade_smooth(); return m
def leafmesh(g, L, col, aspect=.36, lobes=0):
    k = 9; t = np.linspace(0, 1, k); w = L*aspect*np.sin(np.pi*t**.8)**.8*(1+lobes*np.sin(t*18)); curl = g.normal(0, .25); V = []; C = []
    for i in range(k):
        for s in (-1, -.5, 0, .5, 1):
            V.append((L*(t[i]-.5), s*w[i], L*(curl*(t[i]-.5)**2*1.6 + .10*abs(s)*g.uniform(.5, 1.4)) + .1)); C.append(np.array(col)*(.62 if s == 0 else g.uniform(.82, 1.1))*(1 - .35*(g.random() < .12)))
    F = [(i*5+j, (i+1)*5+j, (i+1)*5+j+1, i*5+j+1) for i in range(k-1) for j in range(4)]; return mesh('leaf', V, F, C)
def stick(g, L, r, col):
    V = []; C = []; n = 6; k = 6; off = np.cumsum(g.normal(0, L*.02, k))
    for i in range(k):
        for j in range(n): a = 6.283*j/n; V.append((L*(i/(k-1)-.5), off[i] + math.cos(a)*r, r*.7 + math.sin(a)*r)); C.append(np.array(col)*(.75 + .35*g.random()))
    return mesh('stick', V, [(i*n+j, i*n+(j+1)%n, (i+1)*n+(j+1)%n, (i+1)*n+j) for i in range(k-1) for j in range(n)], C)
def pebble(g, r, col):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1); o = bpy.context.object; me = o.data; V = np.array([v.co[:] for v in me.vertices]); ph = g.uniform(0, 6, 6); V *= (1 + .16*np.sin(V[:, :1]*2.4+ph[0]) + .13*np.sin(V[:, 1:2]*3.1+ph[1]) + .1*np.sin(V[:, 2:]*3.6+ph[2])); V *= np.array([1, g.uniform(.6, 1), g.uniform(.4, .65)])*r
    F = [tuple(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); return mesh('peb', V, F, np.array(col)*(.8 + .3*g.random((len(V), 1))))
def base(g, n, amp, cA, cB, S):
    from numpy.fft import ifft2, fftfreq
    f = np.hypot(*np.meshgrid(fftfreq(n), fftfreq(n), indexing='ij')); f[0, 0] = 1
    def noise(p, seed): r = np.random.default_rng(seed); z = np.real(ifft2((r.standard_normal((n, n)) + 1j*r.standard_normal((n, n)))/f**p*(f > 1.5/n))); return z/z.std()
    h = noise(1.7, 5)*amp + noise(1.0, 6)*amp*.3; m = 1/(1+np.exp(-2.2*noise(1.3, 7))); idx = np.arange(n+1) % n; h = h[np.ix_(idx, idx)]; m = m[np.ix_(idx, idx)]; fine = (1 + .22*noise(.4, 8))[np.ix_(idx, idx)]
    a = np.linspace(-S/2, S/2, n+1); X, Y = np.meshgrid(a, a, indexing='ij'); C = (np.array(cA)*m[..., None] + np.array(cB)*(1-m[..., None]))*fine[..., None]
    i, j = np.meshgrid(np.arange(n), np.arange(n), indexing='ij'); q = (i*(n+1)+j).ravel(); F = np.stack([q, q+n+1, q+n+2, q+1], 1); me = bpy.data.meshes.new('base'); me.from_pydata(np.stack([X, Y, h], -1).reshape(-1, 3).tolist(), [], F.tolist())
    at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.c_[np.clip(C, 0, 1).reshape(-1, 3), np.ones((n+1)**2)].astype('f4').ravel()); me.shade_smooth(); o = bpy.data.objects.new('base', me); bpy.context.collection.objects.link(o); return h
def scatter(g, lib, count, S, zlo, zhi, tilt=.3, smin=.7, smax=1.25):
    for i in range(count):
        me = lib[g.integers(0, len(lib))]; x, y = g.uniform(-S/2, S/2, 2); s = g.uniform(smin, smax); r = (g.normal(0, tilt), g.normal(0, tilt), g.uniform(0, 6.283)); z = g.uniform(zlo, zhi); m = 9*smax
        for dx in (-S, 0, S):
            for dy in (-S, 0, S):
                if abs(x+dx) < S/2+m and abs(y+dy) < S/2+m: o = bpy.data.objects.new('o', me); o.location = (x+dx, y+dy, z); o.rotation_euler = r; o.scale = (s, s, s); bpy.context.collection.objects.link(o)
def render(name, S, zr):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 5; sc.cycles.use_denoising = False; sc.render.resolution_x = sc.render.resolution_y = RES; sc.view_settings.view_transform = 'Standard'; sc.render.threads_mode = 'AUTO'; sc.cycles.pixel_filter_type = 'BLACKMAN_HARRIS'
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = S; co = bpy.data.objects.new('c', cam); co.location = (0, 0, 60); bpy.context.collection.objects.link(co); sc.camera = co
    m = bpy.data.materials.new('m'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); em = nt.nodes.new('ShaderNodeEmission'); out = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(em.outputs[0], out.inputs[0]); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; ao = nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 1.6; ao.samples = 6
    geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(geo.outputs['Position'], sep.inputs[0]); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = zr[0]; mr.inputs[2].default_value = zr[1]; nt.links.new(sep.outputs[2], mr.inputs[0])
    vm = nt.nodes.new('ShaderNodeVectorMath'); vm.operation = 'MULTIPLY_ADD'; vm.inputs[1].default_value = (.5, .5, .5); vm.inputs[2].default_value = (.5, .5, .5); nt.links.new(geo.outputs['Normal'], vm.inputs[0])
    for me in bpy.data.meshes: me.materials.clear(); me.materials.append(m)
    nt.links.new(at.outputs['Color'], ao.inputs['Color'])
    sc.world = bpy.data.worlds.new('w')
    for suf, src, raw in (('C', at.outputs['Color'], 0), ('N', vm.outputs[0], 1), ('H', None, 1)):
        if suf == 'H':
            cx = nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(mr.outputs[0], cx.inputs[0]); nt.links.new(ao.outputs['AO'], cx.inputs[1]); src = cx.outputs[0]
        for l in list(em.inputs[0].links): nt.links.remove(l)
        nt.links.new(src, em.inputs[0]); sc.view_settings.view_transform = 'Raw' if raw else 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'; sc.render.filepath = f'{OUT}{name}_{suf}.png'; bpy.ops.render.render(write_still=True)
B1, B2, B3, B4 = (.115, .052, .02), (.165, .086, .03), (.085, .048, .024), (.21, .135, .052)
def forest():
    reset(); g = np.random.default_rng(1); S = 120; base(g, 360, .9, (.035, .022, .012), (.022, .015, .009), S)
    leaves = [leafmesh(g, g.uniform(5, 9), np.array(c)*g.uniform(.7, 1.15), g.uniform(.28, .42), .06) for c in (B1, B2, B3, B4)*5]; need = [stick(g, g.uniform(4, 8), .055, np.array(c)*g.uniform(.8, 1.3)) for c in ((.15, .07, .025), (.11, .055, .025), (.19, .1, .04))*3]; tw = [stick(g, g.uniform(8, 26), g.uniform(.18, .5), np.array((.075, .05, .034))*g.uniform(.7, 1.4)) for _ in range(8)]
    scatter(g, leaves, 900, S, -.3, .5, .25); scatter(g, need, 5200, S, .2, 1.4, .12); scatter(g, leaves, 480, S, .6, 1.7, .3); scatter(g, tw, 85, S, .6, 1.6, .06); scatter(g, need, 1500, S, 1.2, 2.2, .15); render('Forest', S, (-3, 5))
def trail():
    reset(); g = np.random.default_rng(2); S = 120; base(g, 420, .5, (.105, .072, .045), (.07, .048, .031), S); pb = [pebble(g, 1, np.array(c)*g.uniform(.6, 1.1)) for c in ((.16, .14, .12), (.12, .1, .085), (.2, .17, .13), (.09, .08, .075))*3]
    need = [stick(g, g.uniform(4, 8), .055, (.16, .085, .035)) for _ in range(6)]; leaves = [leafmesh(g, g.uniform(5, 8), np.array(c)*.9) for c in (B1, B2, B3, B4)]
    scatter(g, pb, 2600, S, -.25, .1, .4, .12, .55); scatter(g, pb, 170, S, -.4, .1, .4, .6, 1.7); scatter(g, need, 900, S, .3, 1., .1); scatter(g, leaves, 38, S, .4, 1., .2); render('Trail', S, (-2, 3))
def moss():
    reset(); g = np.random.default_rng(3); S = 60; base(g, 360, 1.1, (.035, .055, .014), (.02, .032, .01), S); V = []; F = []; C = []
    for i in range(14):
        a = i*2.399; r = .25*math.sqrt(i); L = g.uniform(.6, 1.2); d = np.array([math.cos(a)*.55, math.sin(a)*.55, 1.]); s = np.array([-math.sin(a), math.cos(a), 0])*.1; p = np.array([math.cos(a)*r, math.sin(a)*r, 0]); n = len(V); V += [p-s, p+s, p+d*L*.6+s*1.4, p+d*L*.6-s*1.4, p+d*L]; F += [(n, n+1, n+2, n+3), (n+3, n+2, n+4)]; C += [(.02, .035, .008)]*2 + [(.055, .095, .018)]*2 + [(.13, .19, .035)]
    m = [mesh('m', np.array(V)*g.uniform(.8, 1.2), F, np.array(C)*g.uniform(.8, 1.2)) for _ in range(4)]; scatter(g, m, 13000, S, -.3, .5, .3, .7, 1.4); need = [stick(g, g.uniform(3, 6), .05, (.17, .09, .035)) for _ in range(6)]; scatter(g, need, 110, S, .8, 1.6, .15); render('Moss', S, (-3, 5))
{'forest': forest, 'trail': trail, 'moss': moss}[sys.argv[-1]]()
