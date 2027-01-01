"""quick look at a scanned creature with its real skin maps"""
import bpy, math, cv2, os
from mathutils import Vector
from PIL import Image
from human import SRC
from sculpt import ROOT
def pv(path, views, size=None, samples=14, bg=.25):
    size = size or (1600, 600*((len(views)+1)//2)); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'AgX'; w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (bg, bg, bg*1.1, 1); sc.world = w
    for m in bpy.data.materials:
        m.use_nodes = True; nt = m.node_tree; b = next(x for x in nt.nodes if x.type == 'BSDF_PRINCIPLED'); a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .5; k = m.name.split('.')[0]
        img = lambda f, nc=True: (lambda t: (setattr(t, 'image', bpy.data.images.load(f, check_existing=True)), setattr(t.image.colorspace_settings, 'name', 'Non-Color') if nc else None, t)[2])(nt.nodes.new('ShaderNodeTexImage'))
        if k.startswith(('Scan', 'Ape')):
            z = 'head' if k.endswith('Head') else 'body'; nm = nt.nodes.new('ShaderNodeNormalMap'); g = nt.nodes.new('ShaderNodeSeparateColor'); iv = nt.nodes.new('ShaderNodeMath'); iv.operation = 'SUBTRACT'; iv.inputs[0].default_value = 1; cc = nt.nodes.new('ShaderNodeCombineColor'); t = img(f'{SRC}/n_{z}.png'); nt.links.new(t.outputs[0], g.inputs[0]); nt.links.new(g.outputs[0], cc.inputs[0]); nt.links.new(g.outputs[1], iv.inputs[1]); nt.links.new(iv.outputs[0], cc.inputs[1]); nt.links.new(g.outputs[2], cc.inputs[2]); nt.links.new(cc.outputs[0], nm.inputs[1]); nm.inputs[0].default_value = 1.6; nt.links.new(nm.outputs[0], b.inputs['Normal'])
            mx = nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; nt.links.new(a.outputs[0], mx.inputs[1]); nt.links.new(img(f'{SRC}/c_{z}.png', False).outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], b.inputs['Base Color'])
        if k.startswith('Eye'): b.inputs['Roughness'].default_value = .05
        if k == 'FurApe':
            t = img(ROOT+'/RawAssets/tex/Coat_CA.png'); nt.links.new(t.outputs['Alpha'], b.inputs['Alpha']); sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(t.outputs[0], sp.inputs[0]); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value = .35; mr.inputs[4].default_value = 1.7; nt.links.new(sp.outputs[0], mr.inputs[0]); mx = nt.nodes.new('ShaderNodeVectorMath'); mx.operation = 'SCALE'; nt.links.new(a.outputs[0], mx.inputs[0]); nt.links.new(mr.outputs[0], mx.inputs['Scale']); nt.links.new(mx.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .55; b.inputs['Specular IOR Level'].default_value = .12
        elif k.startswith('Fur'): t = img(ROOT+'/RawAssets/tex/Hair_CA.png'); nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
        if k.startswith('Wing'): t = img(ROOT+'/RawAssets/tex/Wing_CA.png', False); nt.links.new(t.outputs[0], b.inputs['Base Color']); nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
    cam = bpy.data.cameras.new('c'); cam.lens = 60; co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); sc.camera = co; nx = 2; ny = (len(views)+1)//2; sc.render.resolution_x, sc.render.resolution_y = size[0]//nx, size[1]//ny; O = Image.new('RGB', size); L = []
    for i, (t, dist, az, el) in enumerate(views):
        t = Vector(t); p = t+Vector((math.cos(az)*math.cos(el), math.sin(az)*math.cos(el), math.sin(el)))*dist; co.location = p; co.rotation_euler = (t-p).to_track_quat('-Z', 'Y').to_euler()
        for l in L: bpy.data.objects.remove(l)
        L = []
        for off, en, r in ((Vector((.3, .9, .9)), 60, .5), (Vector((-1., -.7, .8)), 25, .5)): l = bpy.data.lights.new('l', 'AREA'); l.energy = en*dist*dist/3; l.size = r*dist*.5; lo = bpy.data.objects.new('l', l); R = co.rotation_euler.to_matrix(); lo.location = p+R@Vector((off.x*dist*.6, off.z*dist*.5, 0)); lo.rotation_euler = (t-lo.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(lo); L.append(lo)
        sc.render.filepath = '/tmp/pv.png'; bpy.ops.render.render(write_still=True); O.paste(Image.open('/tmp/pv.png').convert('RGB'), ((i % nx)*(size[0]//nx), (i//nx)*(size[1]//ny)))
    O.save(path)
