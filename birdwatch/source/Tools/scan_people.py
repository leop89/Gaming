"""The man at the wheel: copies what he needs out of the RAMPAGE project (which is only read), then exports it to Scan/ with a report in
Logs/people.txt. Called by build_assets.py; runs once."""
import unreal, os, shutil, json, traceback
ROOT = os.path.normpath(unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())); SRC = os.path.expandvars(r'%USERPROFILE%\Epic Games\RAMPAGE\Content'); EAL = unreal.EditorAssetLibrary; AL = unreal.AnimationLibrary
C = 'Crowd/Character/'; N = C+'Male/NormalWeight/'; V = 'Vehicle/vehTruck_vehicle04/'
MESH = [N+'Meshes/m_tal_nrw_'+k for k in ('body', 'buttonDown', 'slacks_belt', 'oxfords')]+[C+'Male/m_006/Face/m_006_nrw_FaceMesh']
TEX = [N+'Textures/'+k for k in ('dressShirt_police/T_DressShirtPolice_C', 'dressShirt_police/T_DressShirtPolice_N', 'dressShirt_police/DressShirtPolice_packedA', 'dressShirt_police/DressShirtPolice_packedB', 'slacks/T_m_nrw_slacks_N', 'slacks/T_m_nrw_slacks_packedB', 'leatherBelt/T_m_tal_nrw_leatherBelt_N', 'leatherBelt/T_m_tal_nrw_leatherBelt_PackedA', 'oxfords/T_Unisex_tal_nrw_dressOxford_N_SculptDetail', 'oxfords/T_Unisex_tal_nrw_dressOxford_PackedA_Sculpt')]
ANIM = [C+'Anims/Interacts/'+k for k in ('VehTruck_Vehicle04_Exit', 'VehTruck_Vehicle04_Loop', 'VehTruck_Vehicle04_Enter_C')]+[C+'Anims/Loco/'+k for k in ('MTN_N_Walk_F', 'MTN_N_Idle', 'MTN_N_Walk_InPlace')]
CAR = [V+'Animation/Interactions/VehTruck_Vehicle04_Exit_Car', V+'Animation/Interactions/VehTruck_Vehicle04_Enter_C_Car']
PART = [V+'Mesh/SM_'+k+'_vehTruck_vehicle04' for k in ('Frame', 'Frame_Interior', 'Door_Front_L', 'Door_Front_R', 'Headlight_L', 'Headlight_R', 'Taillight_L', 'Taillight_R', 'Steering_Wheel', 'Wheel_Front_L', 'Wheel_Front_R', 'Wheel_Rear_L', 'Wheel_Rear_R')]
REST = [N+'Rig/m_tal_nrw_body_Physics', V+'Skeleton/SK_vehTruck_vehicle04', V+'Skeleton/SK_Proxy_vehTruck_vehicle04', V+'Mesh/SKM_vehTruck_vehicle04', V+'Mesh/SKM_Proxy_vehTruck_vehicle04', C+'Shared/Rig/PA_Crowd', C+'Shared/Data/Crowd_LODSettings', 'Character/Shared/Skeleton/SK_Base', 'Character/Shared/Skeleton/PA_Base']
def run():
    out = open(ROOT+'/Logs/people.txt', 'w', encoding='utf-8', buffering=1); log = lambda *a: out.write(' '.join(str(x) for x in a)+'\n'); os.makedirs(ROOT+'/Scan', exist_ok=True)
    def guard(k, fn):
        try: fn()
        except Exception: log('FAIL', k, traceback.format_exc()[-500:].replace('\n', ' | '))
    new = 0
    for k in MESH+TEX+ANIM+CAR+PART+REST:
        a, b = f'{SRC}/{k}.uasset', f'{ROOT}/Content/{k}.uasset'
        if os.path.exists(b): continue
        if not os.path.exists(a): log('MISSING', a); continue
        os.makedirs(os.path.dirname(b), exist_ok=True); shutil.copyfile(a, b); new += 1; log('copied', k)
    if new: log('COPIED'); out.close(); return True  # the editor only sees new files when it starts again
    unreal.AssetRegistryHelpers.get_asset_registry().scan_paths_synchronous(['/Game/Crowd', '/Game/Vehicle'], True)
    r = lambda q: [round(x, 2) for x in q.to_tuple()]
    def export(p, ex, opt=None):
        t = unreal.AssetExportTask(); t.object = EAL.load_asset('/Game/'+p); t.filename = f'{ROOT}/Scan/p_{p.split("/")[-1]}.{"png" if "Texture" in ex.get_name() else "fbx"}'; t.automated = True; t.prompt = False; t.replace_identical = True; t.exporter = ex
        if opt: t.options = opt
        log('EXPORT', t.filename.split('/')[-1], unreal.Exporter.run_asset_export_task(t), os.path.getsize(t.filename)//1024 if os.path.exists(t.filename) else None)
    o = unreal.FbxExportOption(); o.set_editor_property('level_of_detail', False); o.set_editor_property('collision', False)
    for k in MESH:
        def go():
            m = EAL.load_asset('/Game/'+k); b = m.get_bounds(); log('SKEL', k, 'skeleton', m.skeleton.get_path_name() if m.skeleton else None, 'org', r(b.origin), 'ext', r(b.box_extent), 'mats', [(str(s.material_slot_name), s.material_interface.get_name() if s.material_interface else None) for s in m.materials]); 'Face' in k or export(k, unreal.SkeletalMeshExporterFBX(), o)
        guard(k, go)
    for k in PART:
        def go(): m = EAL.load_asset('/Game/'+k); b = m.get_bounding_box(); log('PART', k.split('/')[-1], r(b.min), r(b.max), [(str(s.material_slot_name), s.material_interface.get_name() if s.material_interface else None) for s in m.static_materials]); export(k, unreal.StaticMeshExporterFBX(), o)
        guard(k, go)
    for k in ANIM+CAR:
        def go():
            a = EAL.load_asset('/Game/'+k); L = AL.get_sequence_length(a); T = [str(x) for x in AL.get_animation_track_names(a)]; log('ANIM', k.split('/')[-1], 'len', round(L, 3), 'tracks', len(T), 'rootmotion', a.get_editor_property('enable_root_motion'), 'skeleton', a.get_editor_property('skeleton') if False else ''); n = max(2, int(L*30)+1); J = {}
            for b in T:
                P = [AL.get_bone_pose_for_time(a, b, min(L, i/30), False) for i in range(n)]; J[b] = [[*[round(x, 4) for x in q.translation.to_tuple()], *[round(x, 5) for x in (q.rotation.x, q.rotation.y, q.rotation.z, q.rotation.w)]] for q in P]
            json.dump(dict(length=L, bones=J), open(f'{ROOT}/Scan/p_{k.split("/")[-1]}.json', 'w')); log('  names', T[:14] if len(T) > 60 else T)
        guard(k, go)
    for k in TEX:
        def go(): t = EAL.load_asset('/Game/'+k); log('TEX', k.split('/')[-1], t.blueprint_get_size_x(), t.blueprint_get_size_y(), t.get_editor_property('compression_settings'), 'srgb', t.get_editor_property('srgb'), 'vt', t.get_editor_property('virtual_texture_streaming')); export(k, unreal.TextureExporterPNG())
        guard(k, go)
    log('DONE'); out.close(); return False
