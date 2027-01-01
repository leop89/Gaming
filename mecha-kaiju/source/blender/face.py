"""Portraits for the titan cards, from the finished .blend files."""
import bpy, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import build as B
AT = dict(magaryu=(.1, -1.5, 6.6), hihio=(0, -1.1, 5.6), onikama=(0, -.6, 6.15), raiko=(0, -.1, 6.25), tetsuoni=(0, -.8, 5.5), kitsunebi=(0, -.3, 6.35)); Z = dict(magaryu=2.9, tetsuoni=3.1, hihio=2.9)
for n in sys.argv[1:]:
    bpy.ops.wm.open_mainfile(filepath=f'out/{n}.blend'); low = bpy.data.objects[n]; [setattr(o, 'hide_render', o.type == 'ARMATURE') for o in bpy.data.objects]; bpy.context.scene.render.film_transparent = True; B.preview(low, f'out/{n}_face.png', H=8, samples=24, res=(488, 400), views=((.5, -1, .06),), zoom=Z.get(n, 3.5), at=AT[n])
