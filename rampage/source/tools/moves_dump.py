# Blender: reads motion-capture files and writes each bone's direction in world space, 30 times a second. moves_dump.py OUT file...
import bpy, sys, re, json, os
from mathutils import Matrix
OUT = sys.argv[1]; F = dict(zip('01234', ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']))
def target(name):
    n = name.replace('Bip01', '').strip(); t = {'Pelvis': 'Hips', 'Spine': 'Spine', 'Spine1': 'Spine1', 'Spine2': 'Spine2', 'Neck': 'Neck', 'Head': 'Head'}.get(n)
    if t: return t
    m = re.match(r'([LR]) (.+)$', n)
    if not m: return None
    S = {'L': 'Left', 'R': 'Right'}[m[1]]; k = {'Clavicle': 'Shoulder', 'UpperArm': 'Arm', 'Forearm': 'ForeArm', 'Hand': 'Hand', 'Thigh': 'UpLeg', 'Calf': 'Leg', 'Foot': 'Foot', 'Toe0': 'ToeBase'}.get(m[2])
    if k: return S + k
    f = re.match(r'Finger(\d)(\d)?$', m[2]); return S + 'Hand' + F[f[1]] + str(int(f[2] or 0) + 1) if f else None
C = Matrix(((1, 0, 0), (0, 0, 1), (0, -1, 0)))      # Blender's z-up to the game's y-up
def q(m): r = (C @ m.to_3x3().normalized() @ C.transposed()).to_quaternion(); return [round(r.x, 5), round(r.y, 5), round(r.z, 5), round(r.w, 5)]
def q0(m): r = (C.to_3x3() @ m.to_3x3().normalized()).to_quaternion(); return [round(r.x, 5), round(r.y, 5), round(r.z, 5), round(r.w, 5)]
for src in sys.argv[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src)
    A = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    if '--bind' in os.environ.get('MODE', ''):      # a person's own rest pose
        W = A.matrix_world; json.dump({target(b.name): q0(W @ b.matrix_local) for b in A.data.bones if target(b.name)}, open(f'{OUT}/bind_{os.path.basename(src).split(".")[0]}.json', 'w')); print('OK bind', src); continue
    act = A.animation_data.action; a, b = [int(round(x)) for x in act.frame_range]; sc = bpy.context.scene
    B = {target(b.name): b.name for b in A.data.bones if target(b.name)}; W = A.matrix_world.copy(); rest = {t: (W @ A.data.bones[n].matrix_local) for t, n in B.items()}
    name = os.path.basename(src).split('.')[0]; res = dict(name=name, fps=sc.render.fps / sc.render.fps_base, rest={t: [round(x, 4) for x in C @ m.translation] for t, m in rest.items()}, rot={t: [] for t in B}, hips=[])
    for f in range(a, b + 1):
        sc.frame_set(f); W = A.matrix_world
        for t, n in B.items():
            m = W @ A.pose.bones[n].matrix; res['rot'][t].append(q0(m))
            if t == 'Hips': res['hips'].append([round(x, 4) for x in C @ m.translation])
    json.dump(res, open(f'{OUT}/{name}.json', 'w')); print('OK', name, b - a + 1, 'frames', res['fps'], 'bones', len(B), 'hips', res['rest']['Hips'], res['hips'][0], res['hips'][-1])
