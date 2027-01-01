"""Reads Frostscape and the City Sample body scans: writes a report to Logs/scan.txt and exports meshes and maps to Scan/."""
import unreal, os, traceback
ROOT = os.path.normpath(unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())); EAL, MEL = unreal.EditorAssetLibrary, unreal.MaterialEditingLibrary
LOG = open(ROOT + '/Logs/scan.txt', 'w', encoding='utf-8', buffering=1)
def log(*a): LOG.write(' '.join(str(x) for x in a) + '\n')
def guard(fn):
    try: fn()
    except Exception: log('FAIL', fn.__name__, traceback.format_exc()[-900:])
FS = '/Game/Frostscape'
def meshes():
    for p in EAL.list_assets(FS + '/Meshes'):
        m = EAL.load_asset(p); b = m.get_bounding_box(); ns = m.get_editor_property('nanite_settings')
        log('MESH', m.get_name(), 'tris', [m.get_num_triangles(i) for i in range(m.get_num_lods())], 'nanite', ns.enabled, ns.shape_preservation, 'min', [round(x) for x in b.min.to_tuple()], 'max', [round(x) for x in b.max.to_tuple()], 'mats', [(str(s.material_slot_name), s.material_interface.get_name() if s.material_interface else None) for s in m.static_materials])
def par(m):
    for k in ('scalar', 'vector', 'static_switch', 'texture'):
        for n in getattr(MEL, f'get_{k}_parameter_names')(m):
            try: v = getattr(MEL, f'get_material_instance_{k}_parameter_value')(m, n)
            except Exception as e: v = '?'
            if k == 'vector' and v != '?': v = tuple(round(x, 3) for x in (v.r, v.g, v.b, v.a))
            if k == 'texture' and v and v != '?': v = v.get_name()
            log('   ', k, n, '=', v)
def mats():
    for n in ('MI_Hemlock_A_Bark', 'MI_Hemlock_A_Leaves', 'MI_Hemlock_A_Snow', 'MI_Fern_A', 'MI_Fern_A_Snow', 'MI_Bushes_A_Leaves', 'MI_Grass_A', 'MI_Rocks', 'MI_Branches_Bark'):
        m = EAL.load_asset(f'{FS}/Materials/{n}'); log('MAT', n, 'parent', m.get_editor_property('parent').get_name(), 'base', m.get_base_material().get_name(), m.get_blend_mode()); par(m)
def coll():
    for n in ('MPC_Season', 'MPC_GlobalWind'):
        c = EAL.load_asset(f'{FS}/WorldSettings/{n}')
        for s in c.get_editor_property('scalar_parameters'): log('MPC', n, s.parameter_name, s.default_value)
        for s in c.get_editor_property('vector_parameters'): log('MPC', n, s.parameter_name, s.default_value)
def texs():
    for p in EAL.list_assets(FS + '/Textures', recursive=False):
        t = EAL.load_asset(p)
        if isinstance(t, unreal.Texture2D): log('TEX', t.get_name(), t.blueprint_get_size_x(), t.blueprint_get_size_y(), t.get_editor_property('compression_settings'), 'srgb', t.get_editor_property('srgb'), 'vt', t.get_editor_property('virtual_texture_streaming'))
def export(path, file, exporter, opt=None):
    a = EAL.load_asset(path)
    if not a: log('MISSING', path); return
    t = unreal.AssetExportTask(); t.object = a; t.filename = f'{ROOT}/Scan/{file}'; t.automated = True; t.prompt = False; t.replace_identical = True; t.exporter = exporter
    if opt: t.options = opt
    log('EXPORT', file, unreal.Exporter.run_asset_export_task(t), list(t.errors), os.path.getsize(t.filename)//1024 if os.path.exists(t.filename) else None)
def tex(p):
    """a 1024 copy, exported as PNG"""
    t = EAL.load_asset(p); n = t.get_name()
    if isinstance(t, unreal.Texture2D):
        log('TEX', p, t.blueprint_get_size_x(), t.blueprint_get_size_y(), t.get_editor_property('compression_settings'), 'vt', t.get_editor_property('virtual_texture_streaming')); export(p, 'x_'+n+'.png', unreal.TextureExporterPNG())
def mesh(p, out=True):
    m = EAL.load_asset(p); b = m.get_bounding_box(); log('MESH', p, 'tris', [m.get_num_triangles(i) for i in range(m.get_num_lods())], 'nanite', m.get_editor_property('nanite_settings').enabled, 'min', [round(x) for x in b.min.to_tuple()], 'max', [round(x) for x in b.max.to_tuple()], 'mats', [(i, str(s.material_slot_name), s.material_interface.get_name() if s.material_interface else None) for i, s in enumerate(m.static_materials)])
    if out:
        o = unreal.FbxExportOption(); o.set_editor_property('level_of_detail', False); o.set_editor_property('collision', False); export(p, 'x_'+m.get_name()+'.fbx', unreal.StaticMeshExporterFBX(), o)
def scans():
    for d in ('/Game/Vehicle', '/Game/Prop', '/Game/Megascans'):
        for p in EAL.list_assets(d):
            q = p.split('.')[0]; c = str(EAL.find_asset_data(p).asset_class_path.asset_name)
            try:
                if c == 'StaticMesh': mesh(q)
                elif c == 'Texture2D' and 'veh' not in q: log('TEX', q, EAL.load_asset(q).blueprint_get_size_x(), EAL.load_asset(q).get_editor_property('compression_settings'))
                elif c == 'MaterialInstanceConstant' and 'veh' in q and 'Fractured' not in q: m = EAL.load_asset(q); log('MI', q.split('/')[-1], 'parent', m.get_editor_property('parent').get_name() if m.get_editor_property('parent') else None)
            except Exception: log('FAIL', q, traceback.format_exc()[-300:])
    for q in ('/Game/Vehicle/vehTruck_vehicle04/Texture/T_vehTruck_vehicle04_C', '/Game/Vehicle/vehTruck_vehicle04/Texture/T_vehTruck_vehicle04_AORM', '/Game/Frostscape/Textures/T_Ground_Basecolor', '/Game/Frostscape/Textures/T_GroundGrass_Basecolor', '/Game/Frostscape/Textures/T_Moss_Basecolor'): tex(q)
for f in (scans,): guard(f)
log('DONE')
