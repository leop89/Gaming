"""Turns RawAssets into Unreal content. Run by Assets.bat. Unchanged items are skipped, so repeat runs are quick."""
import unreal, os, re, sys, json, struct, array, hashlib, traceback, time
ROOT = os.path.normpath(unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())); RAW = ROOT + '/RawAssets'
EAL, MEL, AT = unreal.EditorAssetLibrary, unreal.MaterialEditingLibrary, unreal.AssetToolsHelpers.get_asset_tools()
PVE = '/ProceduralVegetationEditor/SampleAssets/StarterContent'
LOG = open(ROOT + '/Logs/assets.txt', 'w', encoding='utf-8', buffering=1); ERR = []
def log(s): LOG.write(str(s) + '\n'); unreal.log('BW ' + str(s))
STAMP = ROOT + '/Saved/asset_stamps.json'; stamps = json.load(open(STAMP)) if os.path.exists(STAMP) else {}
HEAVY = []
def step(path, sig, fn):
    """run fn if the asset is missing or its source changed"""
    sig = hashlib.md5(repr(sig).encode()).hexdigest()
    if stamps.get(path) == sig and EAL.does_asset_exist(path): return
    t = time.time()
    try:
        fn(); ok = EAL.does_asset_exist(path)
        if ok: EAL.save_asset(path, False); stamps[path] = sig; json.dump(stamps, open(STAMP, 'w'))
        log(f'{"ok  " if ok else "MISSING"} {path} {time.time()-t:.1f}s')
        if not ok: ERR.append(path)
        if time.time()-t > 5: unreal.SystemLibrary.collect_garbage()
        if time.time()-t > 25: HEAVY.append(1)
        if len(HEAVY) >= 4: log('PAUSE: big models done, starting a fresh pass to give the memory back'); LOG.close(); raise SystemExit(0)
    except Exception: ERR.append(path); log(f'FAIL {path}: {traceback.format_exc().strip().splitlines()[-1][:600]}')
def fhash(p): return hashlib.md5(open(p, 'rb').read()).hexdigest()
def load(p): return EAL.load_asset(p)
def imp(file, dest, name, options=None):
    t = unreal.AssetImportTask(); t.filename = file; t.destination_path = dest; t.destination_name = name; t.automated = True; t.replace_existing = True; t.save = False
    if options: t.options = options
    AT.import_asset_tasks([t]); return load(f'{dest}/{name}')
# ---------------------------------------------------------------- textures
TC = unreal.TextureCompressionSettings
M3, MSF, KT = '/Game/Megascans/3D_Assets', '/Game/Megascans/Surfaces', '/Game/Prop/Kit_Tree_'
SCAN = {'Chair': (M3+'/Wooden_Chair_ukikdggbw/S_Wooden_Chair_ukikdggbw_lod3_Var1', M3+'/Wooden_Chair_ukikdggbw/T_Wooden_Chair_ukikdggbw_2K_D', M3+'/Wooden_Chair_ukikdggbw/T_Wooden_Chair_ukikdggbw_2K_N', .78),
        'Pallet': (M3+'/Wooden_Pallet_00/Wooden_Pallet_LOD0_texcdfcda', M3+'/Wooden_Pallet_00/Albedo_8K_texcdfcda', M3+'/Wooden_Pallet_00/Normal_8K_LOD0_texcdfcda', .88),
        'Drum': (M3+'/Plastic_Drum_00/uiujbcxva_LOD0', M3+'/Plastic_Drum_00/uiujbcxva_8K_Albedo', M3+'/Plastic_Drum_00/uiujbcxva_8K_NormalLOD0', .5),
        'OilCan': (M3+'/Oil_Containers_Pack_tlzkdilva_3d/Oil_Containers_Pack_LOD0_tlzkdilva_2', M3+'/Oil_Containers_Pack_tlzkdilva_3d/Albedo_8K_tlzkdilva', M3+'/Oil_Containers_Pack_tlzkdilva_3d/Normal_8K_LOD0_tlzkdilva', .45),
        'Reel': (M3+'/Wooden_Cable_Reel_uldhdhdva/S_Wooden_Cable_Reel_uldhdhdva_lod0_Var1', M3+'/Wooden_Cable_Reel_uldhdhdva/T_Wooden_Cable_Reel_uldhdhdva_4K_D', M3+'/Wooden_Cable_Reel_uldhdhdva/T_Wooden_Cable_Reel_uldhdhdva_4K_N', .85),
        'ElecBox': (M3+'/Electrical_Box_00/tdgecegda_LOD0', M3+'/Electrical_Box_00/tdgecegda_4K_Albedo', M3+'/Electrical_Box_00/tdgecegda_4K_NormalLOD0', .55)}
SCANTEX = [(q[i], f'S{n}_{k}') for n, q in SCAN.items() for i, k in ((1, 'C'), (2, 'N'))]+[(MSF+'/Brushed_Metal/shkafchc_4K_Normal', 'Brushed_N'), (MSF+'/Rubber/Metal_Painted_vdpncdn/vdpncdn_2K_N', 'PaintM_N'), ('/Game/Vehicle/vehTruck_vehicle04/Texture/T_vehTruck_vehicle04_N', 'Car_N'),
          (KT+'Maple_Red/Texture/Bark', 'MapBark_C'), (KT+'Maple_Red/Texture/Bark_Normal', 'MapBark_N'), (KT+'Maple_Red/Texture/Cap', 'MapCap_C'), (KT+'Maple_Red/Texture/Cap_Normal', 'MapCap_N'), (KT+'Maple_Sugar/Texture/Maple_trunk', 'SugTrunk_C'), (KT+'Maple_Sugar/Texture/Maple_trunk_Normal', 'SugTrunk_N'), (KT+'Maple_Sugar/Texture/Maple_Bough', 'SugBough_C'), (KT+'Maple_Sugar/Texture/Maple_Bough_Normal', 'SugBough_N'), (KT+'Maple_Sugar/Texture/Knot_5', 'SugKnot_C'), (KT+'Maple_Sugar/Texture/Knot_5_Normal', 'SugKnot_N')]
FREE = ROOT + '/FreeModels/PolyHaven'
PHTEX = (('fir_tree_01', 'fir_tree_01_bark', 'FirBark'), ('fir_tree_01', 'fir_tree_01_trunk_a', 'FirTrunkA'), ('fir_tree_01', 'fir_tree_01_trunk_b', 'FirTrunkB'), ('fir_tree_01', 'fir_tree_01_twig', 'FirTwig'), 
         ('fern_02', 'fern_02', 'PFern'), ('grass_medium_01', 'grass_medium_01', 'PGrass'), ('tree_stump_01', 'tree_stump_01', 'PStump'), ('dead_tree_trunk', 'dead_tree_trunk', 'PLog'), ('pine_roots', 'pine_roots_a', 'PRootA'), ('pine_roots', 'pine_roots_b', 'PRootB'), ('dry_branches_medium_01', 'dry_branches_medium_01', 'PTwigs'), ('rock_moss_set_01', 'rock_moss_set_01', 'PRockA'), ('rock_moss_set_02', 'rock_moss_set_02', 'PRockB'))
PHLEAF = ('FirTwig', 'PFern', 'PGrass')
def textures():
    for f in sorted(os.listdir(RAW + '/tex')):
        n = 'T_' + f[:-4]; kind = f[:-4].rsplit('_', 1)[-1]
        def go():
            t = imp(f'{RAW}/tex/{f}', '/Game/Tex', n); t.set_editor_property('srgb', kind in ('C', 'CA')); t.set_editor_property('compression_settings', TC.TC_NORMALMAP if kind == 'N' else TC.TC_MASKS if kind in ('H', 'M') else TC.TC_DEFAULT)
            t.set_editor_property('flip_green_channel', kind == 'N' and f.split('_')[0] in ('Forest', 'Trail', 'Moss', 'CamBody', 'CamLens', 'CamStrap') or kind == 'N' and f.startswith('Q')); t.set_editor_property('virtual_texture_streaming', False)
            if f.startswith('Coat'): t.set_editor_property('do_scale_mips_for_alpha_coverage', True); t.set_editor_property('alpha_coverage_thresholds', unreal.Vector4(0, 0, 0, .33)); t.set_editor_property('compression_settings', TC.TC_BC7); t.set_editor_property('lod_bias', 0)
            if f.startswith('Signs'): t.set_editor_property('mip_gen_settings', unreal.TextureMipGenSettings.TMGS_SHARPEN4)
        step('/Game/Tex/' + n, (fhash(f'{RAW}/tex/{f}'), 5 if f.startswith('Cam') else 7 if f.startswith('Coat') else 4), go)
    # scanned surfaces and models from Poly Haven (CC0), read from the FreeModels folder
    def free(file, n, kind, mx=2048):
        def go():
            t = imp(f'{FREE}/{file}', '/Game/Tex', 'T_'+n); t.set_editor_property('srgb', kind == 'C'); t.set_editor_property('compression_settings', TC.TC_NORMALMAP if kind == 'N' else TC.TC_DEFAULT if kind == 'C' else TC.TC_MASKS); t.set_editor_property('flip_green_channel', '_nor_gl_' in file); t.set_editor_property('virtual_texture_streaming', False); t.set_editor_property('max_texture_size', mx)
        step('/Game/Tex/T_'+n, (file, os.path.getsize(f'{FREE}/{file}'), kind, mx, 1), go)
    for a, n in (('forest_leaves_04', 'PHLeaves'), ('forest_ground_04', 'PHTrail'), ('pine_bark', 'PHBark')):
        for b, k in (('diff', 'C'), ('nor_dx', 'N'), ('arm', 'M')): free(f'{a}/{a}_{b}_4k.jpg', f'{n}_{k}', k, 4096 if n != 'PHBark' else 2048)
    for a, b, n in PHTEX:
        for q, k in (('diff', 'C'), ('nor_gl', 'N'), ('rough' if a.startswith('rock') else 'arm', 'M')): free(f'{a}/textures/{b}_{q}_2k.jpg', f'{n}_{k}', k)
    for a, b, n in PHTEX:
        if n in PHLEAF: free(f'{a}/textures/{b}_alpha_2k.png', n+'_A', 'M')
    for src, n, mx in ((PVE+'/ConiferTree_01/Textures/T_Conifer_Bark_01_C', 'PineBark_C', 2048), (PVE+'/ConiferTree_01/Textures/T_Conifer_Bark_01_NAH', 'PineBark_NAH', 2048), (PVE+'/ConiferTree_01/Textures/T_Conifer_Foliage_01_CA', 'PineTwig_CA', 2048), (PVE+'/ConiferTree_01/Textures/T_Conifer_Foliage_01_NT', 'PineTwig_NT', 2048),
                       (PVE+'/DeciduousTree_01/Textures/T_LeafTree_01_Bark_C', 'LeafBark_C', 2048), (PVE+'/DeciduousTree_01/Textures/T_LeafTree_01_Bark_NAH', 'LeafBark_NAH', 2048), (PVE+'/DeciduousTree_01/Textures/T_LeafTree_01_Foliage_CA', 'LeafTwig_CA', 2048), (PVE+'/DeciduousTree_01/Textures/T_LeafTree_01_Foliage_NT', 'LeafTwig_NT', 2048),
                       (PVE+'/Plant_01/Textures/T_PVE_Plant_01_C', 'Plant_CA', 1024), (PVE+'/Plant_01/Textures/T_PVE_Plant_01_NT', 'Plant_NT', 1024),
                       ('/Game/Megascans/Surfaces/Wooden_Planks_tixjedrbw/Albedo_4K__tixjedrbw', 'Planks_C', 2048), ('/Game/Megascans/Surfaces/Wooden_Planks_tixjedrbw/Normal_4K__tixjedrbw', 'Planks_N', 2048), ('/Game/Megascans/3D_Assets/Mossy_Rock_ulldfii/T_Mossy_Rock_ulldfii_2K_D', 'MossyRock_C', 2048), ('/Game/Megascans/3D_Assets/Mossy_Rock_ulldfii/T_Mossy_Rock_ulldfii_2K_N', 'MossyRock_N', 2048),
                       *[(f'/Game/Frostscape/Textures/T_{a}_{b}', f'Frost{n}_{k}', q) for a, n, q in (('HemlockLeaves', 'Leaf', 4096), ('HemlockBark', 'Bark', 2048), ('VegAtlas', 'Veg', 2048), ('Rocks', 'Rock', 2048)) for b, k in (('Basecolor', 'C'), ('Normal', 'N'))+((('ORSSA', 'M'),) if a in ('HemlockLeaves', 'VegAtlas') else ())],
                       *[(f'/Game/Frostscape/Textures/T_{a}_{b}', f'F{a}_{k}', q) for a, q in (('Ground', 4096), ('GroundGrass', 4096), ('Moss', 2048)) for b, k in (('Basecolor', 'C'), ('Normal', 'N'), ('ORM', 'M'))],
                       *[(a, b, 2048) for a, b in SCANTEX],
                       ('/Game/Megascans/Surfaces/Rust_01/tj1jfgkg_2K_Albedo', 'Rust_C', 1024), ('/Game/Megascans/Surfaces/Rust_01/tj1jfgkg_2K_Normal', 'Rust_N', 1024)):
        d = '/Game/Tex/T_' + n
        def go():
            if EAL.does_asset_exist(d): EAL.delete_asset(d)
            t = EAL.duplicate_asset(src, d); t.set_editor_property('virtual_texture_streaming', False); t.set_editor_property('max_texture_size', mx)
            log(f'     {n} srgb={t.srgb} comp={t.compression_settings}')
        step(d, (src, mx, 3), go)
# ---------------------------------------------------------------- materials: graph samples textures, one Custom node does the maths
MP = unreal.MaterialProperty; F = {1: unreal.CustomMaterialOutputType.CMOT_FLOAT1, 2: unreal.CustomMaterialOutputType.CMOT_FLOAT2, 3: unreal.CustomMaterialOutputType.CMOT_FLOAT3, 4: unreal.CustomMaterialOutputType.CMOT_FLOAT4}
PROP = dict(Base=(MP.MP_BASE_COLOR, 3), Normal=(MP.MP_NORMAL, 3), Rough=(MP.MP_ROUGHNESS, 1), Metal=(MP.MP_METALLIC, 1), Spec=(MP.MP_SPECULAR, 1), AO=(MP.MP_AMBIENT_OCCLUSION, 1), Emis=(MP.MP_EMISSIVE_COLOR, 3), Mask=(MP.MP_OPACITY_MASK, 1), Opac=(MP.MP_OPACITY, 1), SSS=(MP.MP_SUBSURFACE_COLOR, 3), WPO=(MP.MP_WORLD_POSITION_OFFSET, 3))
NK = {'amb': ('MaterialExpressionSkyAtmosphereDistantLightScatteredLuminance', ''), 'wp': ('MaterialExpressionWorldPosition', ''), 'nws': ('MaterialExpressionVertexNormalWS', ''), 'vc': ('MaterialExpressionVertexColor', 'RGBA'), 'time': ('MaterialExpressionTime', ''), 'rand': ('MaterialExpressionPerInstanceRandom', ''), 'pp': ('MaterialExpressionPreSkinnedPosition', ''), 'pn': ('MaterialExpressionPreSkinnedNormal', ''), 'cam': ('MaterialExpressionCameraVectorWS', ''), 'uv': ('MaterialExpressionTextureCoordinate', ''), 'side': ('MaterialExpressionTwoSidedSign', ''), 'depth': ('MaterialExpressionPixelDepth', ''), 'ppv': ('MaterialExpressionPreSkinnedPosition', ''), 'camp': ('MaterialExpressionCameraPositionWS', ''), 'objp': ('MaterialExpressionObjectPositionWS', '')}
class Mat:
    def __init__(s, name, **kw):
        p = '/Game/Mat/' + name
        if EAL.does_asset_exist(p): s.m = load(p); MEL.delete_all_material_expressions(s.m)
        else: s.m = AT.create_asset(name, '/Game/Mat', unreal.Material, unreal.MaterialFactoryNew())
        for k, v in kw.items(): s.m.set_editor_property(k, v)
        s.n = {}; s.y = 0
    def node(s, cls, x=-900): s.y += 170; return MEL.create_material_expression(s.m, getattr(unreal, cls), x, s.y)
    def src(s, k):
        if k in ('gale', 'wetness'):  # the weather, one setting shared by the whole valley
            if k not in s.n: e = s.node('MaterialExpressionCollectionParameter', -1300); e.set_editor_property('collection', load('/Game/Mat/MPC_Weather')); e.set_editor_property('parameter_name', k.title()); s.n[k] = (e, '')
            return s.n[k]
        if k not in s.n:
            c, o = NK[k]; e = s.node(c, -1300)
            if k == 'vc':  # colour and alpha arrive on separate pins; join them
                a = s.node('MaterialExpressionAppendVector', -1150); ok = MEL.connect_material_expressions(e, 'RGB', a, 'A') and MEL.connect_material_expressions(e, 'A', a, 'B'); e, o = a, ''
                if not ok: raise RuntimeError('vertex colour join')
            if k in ('pp', 'pn'):  # rest-pose data exists only per vertex; hand it to the pixels
                a = s.node('MaterialExpressionVertexInterpolator', -1150); nm = [str(x) for x in MEL.get_material_expression_input_names(a)]
                if not any(MEL.connect_material_expressions(e, '', a, x) for x in nm + ['', 'VS', 'Input']): raise RuntimeError(f'interpolator pins {nm}')
                e, o = a, ''
            s.n[k] = (e, o)
        return s.n[k]
    def scalar(s, name, v): e = s.node('MaterialExpressionScalarParameter'); e.set_editor_property('parameter_name', name); e.set_editor_property('default_value', v); s.n[name] = (e, '')
    def vector(s, name, v): e = s.node('MaterialExpressionVectorParameter'); e.set_editor_property('parameter_name', name); e.set_editor_property('default_value', unreal.LinearColor(*v)); s.n[name] = (e, '')
    def custom(s, code, inputs, ret, outs=(), x=-600):
        inputs = list(inputs)+[k for k in ('gale', 'wetness') if k in code and k not in inputs]
        c = s.node('MaterialExpressionCustom', x); c.set_editor_property('code', code); c.set_editor_property('output_type', F[ret]); c.set_editor_property('inputs', [])
        for i in inputs: MEL.add_custom_input(c, i)
        for o, d in outs: MEL.add_custom_output(c, o, F[d])
        for i in inputs:
            e, o = s.src(i)
            if not MEL.connect_material_expressions(e, o, c, i): raise RuntimeError(f'{s.m.get_name()}: cannot connect {i} ({o}) names={MEL.get_material_expression_output_names(e)}')
        return c
    def tex(s, key, asset, uvcode, uvin=('uv',), param=None, normal=False, vs=False):
        u = s.custom('return ' + uvcode + ';', list(uvin), 2, x=-1000); e = s.node('MaterialExpressionTextureSampleParameter2D', -780); e.set_editor_property('parameter_name', param or key); t = load(asset); e.set_editor_property('texture', t)
        cs = t.get_editor_property('compression_settings'); ST = unreal.MaterialSamplerType; e.set_editor_property('sampler_type', ST.SAMPLERTYPE_NORMAL if cs == TC.TC_NORMALMAP else ST.SAMPLERTYPE_MASKS if cs == TC.TC_MASKS else ST.SAMPLERTYPE_ALPHA if cs == TC.TC_ALPHA else ST.SAMPLERTYPE_COLOR if t.get_editor_property('srgb') else ST.SAMPLERTYPE_LINEAR_COLOR)
        e.set_editor_property('sampler_source', unreal.SamplerSourceMode.SSM_WRAP_WORLD_GROUP_SETTINGS)
        if not MEL.connect_material_expressions(u, '', e, 'UVs') and not MEL.connect_material_expressions(u, '', e, 'Coordinates'): raise RuntimeError('uv pin ' + str(MEL.get_material_expression_input_names(e)))
        s.n[key] = (e, 'RGB' if normal else 'RGBA'); return e
    def body(s, code, inputs, outs):
        o = [(k, PROP[k][1]) for k in outs]; c = s.custom(code + '\nreturn 0;', inputs, 1, o)
        for k in outs:
            if not MEL.connect_material_property(c, k, PROP[k][0]): raise RuntimeError('cannot connect output ' + k)
        return s
    def wind(s, amp, code):
        s.scalar('Wind', amp); s.scalar('Far', 0.); e = s.n['Far'][0]; e.set_editor_property('use_custom_primitive_data', True); e.set_editor_property('primitive_data_index', 0)
        c = s.custom(code, [k for k in ('wp', 'time', 'camp', 'uv', 'rand', 'vc', 'ppv', 'Wind', 'Far') if re.search(r'\b'+k+r'\b', code)], 3)
        if not MEL.connect_material_property(c, '', MP.MP_WORLD_POSITION_OFFSET): raise RuntimeError('wind')
    def done(s, usages=()):
        U = unreal.MaterialUsage
        for u in usages: MEL.set_base_material_usage(s.m, getattr(U, u), True)
        er = MEL.recompile_material(s.m)
        if er: raise RuntimeError('; '.join(str(x) for x in er)[:1500])
        return s.m
DZ = 'float3 {0}n = {0}.xyz;\n'
NAH = 'float3 n; n.xy = NAH.rg*2-1; n.z = sqrt(saturate(1-dot(n.xy,n.xy)));\n'
BM, SM = unreal.BlendMode, unreal.MaterialShadingModel
ISM = ['MATUSAGE_INSTANCED_STATIC_MESHES', 'MATUSAGE_NANITE']; SKEL = ['MATUSAGE_SKELETAL_MESH']
# The wind. Gusts travel across the valley at walking pace and everything leans away from them and comes back; nothing slides from side to side in step.
# It runs per vertex, on its own node, so that the renderer can also ask where a leaf was one frame ago and keep it sharp.
GUST = '''float2 D = float2(0.86, 0.51); float3 p = wp*0.01; float al = dot(p.xy, D)-time*3.8, cr = dot(p.xy, float2(-0.51, 0.86));
float w1 = sin(al*0.55+1.3*sin(cr*0.21+time*0.11)+0.7*sin(cr*0.53-1.0)), w2 = sin(al*1.31+2.1*sin(cr*0.47+2.0)+time*0.3), w3 = sin(al*0.13+cr*0.07);
float U = 0.22+0.78*smoothstep(0.0, 1.0, 0.5+0.36*w1+0.14*w2)*(0.6+0.4*w3)+gale*(1.0+0.45*w1+0.35*sin(time*4.3+al*0.9+cr*0.6));
float far = Far < 1.0 ? 3000.0 : Far; float fade = saturate((far-length(wp-camp))/(far*0.45));
'''
LEAF = GUST+'''float f1 = sin(time*1.7+p.x*1.9+p.y*1.3+p.z*0.8), f2 = sin(time*2.9+p.x*4.1-p.y*3.7+p.z*2.6), f3 = sin(time*7.3+p.x*17.0+p.y*13.0+p.z*11.0);
float3 o = (float3(D*U*1.5, 0)+float3(f1, f2*0.8, -0.5*abs(f1))*0.55*(0.3+U)+float3(f2, f3, f3)*0.16*U)*Wind*fade;
'''
# a blade bends along its own length and never stretches: uv.y is how far along it we are (in metres), uv.x is which blade
BLADE = GUST+'''float r = uv.x, s = uv.y*100.0, r2 = frac(r*7.31+rand*3.7), ph = 6.283*frac(r*13.7+rand*7.1);
float k = 0.0072*Wind*U*(0.65+0.70*r2)*(1.0+0.20*sin(time*(5.5+6.0*r)+ph)); float a = min(k*s, 1.25); float t = (r2-0.5)*1.1; float2 d = float2(D.x*cos(t)-D.y*sin(t), D.x*sin(t)+D.y*cos(t));
float2 q = d*(s*a*0.5*(1.0-a*a/12.0))+float2(-d.y, d.x)*(0.08*k*s*s*sin(time*(8.0+5.0*r2)+ph*1.7)); return float3(q, -s*(a*a/6.0-a*a*a*a/120.0))*fade;'''
WLEAF, WLOW, WVC = LEAF+'return o;', LEAF+'float h = saturate(ppv.z/38.0); return o*h*h*1.3;', LEAF+'return o*vc.a*vc.a;'
def mats():
    S = '__v8'; SW = S+'wind5'
    def weather():
        p = '/Game/Mat/MPC_Weather'; c = load(p) if EAL.does_asset_exist(p) else AT.create_asset('MPC_Weather', '/Game/Mat', unreal.MaterialParameterCollection, unreal.MaterialParameterCollectionFactoryNew()); ps = []
        for n in ('Gale', 'Wetness'): q = unreal.CollectionScalarParameter(); q.set_editor_property('parameter_name', n); q.set_editor_property('default_value', 0.); ps.append(q)
        c.set_editor_property('scalar_parameters', ps)
    step('/Game/Mat/MPC_Weather', S+'1', weather)
    def terrain():
        m = Mat('M_Terrain')
        U2 = 'float2(wp.x*0.83-wp.y*0.56, wp.x*0.56+wp.y*0.83)/690.0+0.37'
        for k, t, q in (('G', 'FGroundGrass', 380.), ('T', 'PHTrail', 260.), ('M', 'FMoss', 170.)):
            m.tex(k+'C', f'/Game/Tex/T_{t}_C', f'wp.xy/{q}', ['wp']); m.tex(k+'N', f'/Game/Tex/T_{t}_N', f'wp.xy/{q}', ['wp'], normal=True)
            if k != 'M': m.tex(k+'O', f'/Game/Tex/T_{t}_M', f'wp.xy/{q}', ['wp'])
        m.tex('LC', '/Game/Tex/T_PHLeaves_C', 'wp.yx/215.0', ['wp']); m.tex('LN', '/Game/Tex/T_PHLeaves_N', 'wp.yx/215.0', ['wp'], normal=True); m.tex('LO', '/Game/Tex/T_PHLeaves_M', 'wp.yx/215.0', ['wp'])
        L2 = 'float2(wp.x*0.42+wp.y*0.91, wp.x*0.91-wp.y*0.42)/187.0+0.21'; m.tex('LD', '/Game/Tex/T_PHLeaves_C', L2, ['wp']); m.tex('LE', '/Game/Tex/T_PHLeaves_N', L2, ['wp'], normal=True)
        m.tex('GC2', '/Game/Tex/T_FGroundGrass_C', U2, ['wp']); m.tex('GN2', '/Game/Tex/T_FGroundGrass_N', U2, ['wp'], normal=True); m.tex('NM', '/Game/Tex/T_Noise_M', 'wp.xy/2600.0', ['wp']); m.tex('NL', '/Game/Tex/T_Noise_M', 'wp.yx/9000.0', ['wp']); m.tex('NS', '/Game/Tex/T_Noise_M', 'wp.xy/610.0', ['wp']); m.scalar('Wet', 0.0)
        m.body('''const float3 Y = float3(0.3,0.59,0.11); float b2 = saturate((NM.g-0.5)*5+0.5); float3 f = lerp(GC.rgb, GC2.rgb, b2); float3 n = lerp(GN, GN2, b2); float ao = GO.r; float hg = dot(f, Y)*3;
f = lerp(dot(f,Y)*float3(1.03,1.0,0.80), f, 0.66)*0.42; float slope = saturate((nws.z-0.80)*6);
float3 mo = lerp(dot(MC.rgb,Y)*float3(0.86,1.05,0.40), MC.rgb, 0.30)*0.34; float mw = saturate((NL.r-0.44)*3.2+(NM.b-0.5)*1.6+(NS.g-0.5)*1.3)*vc.g*slope; mw = saturate((mw*1.5+dot(MC.rgb,Y)*2.0-hg*0.7)*2.4-0.85); f = lerp(f, mo, mw); n = lerp(n, float3(MN.xy*1.2, MN.z), mw);
float tr = saturate((vc.r*1.75+dot(TC.rgb,Y)*1.6-hg*0.5)*2.2-0.62); float3 t = lerp(dot(TC.rgb,Y)*float3(1.05,1.0,0.88), TC.rgb, 0.62)*0.31; f = lerp(f, t, tr); n = lerp(n, TN, tr); ao = lerp(ao, TO.r, tr);
float lb = saturate((NS.b-0.5)*6+0.5+(dot(LC.rgb,Y)-dot(LD.rgb,Y))*5); float3 lf = lerp(LD.rgb, LC.rgb, lb); float3 ln = lerp(LE, LN, lb); float lh = dot(lf, Y);
float lw = saturate((0.62+(NS.r-0.5)*1.5+(NM.r-0.5)*1.5+(NL.b-0.5)*0.8+lh*1.3-hg*0.4-0.75*tr-0.9*mw)*3.2-0.55); float3 lc = lerp(lh.xxx*float3(1.08,1.0,0.84), lf, 0.58)*float3(0.285,0.280,0.245); f = lerp(f, lc, lw); n = lerp(n, ln, lw); ao = lerp(ao, lerp(1, LO.r, lb), lw);
float gs = saturate(vc.a*1.5-0.25+(NS.r-0.5)*1.1+(NM.g-0.5)*0.6)*slope*(1-tr); f = lerp(f, dot(f,Y)*float3(0.86,0.96,0.46)*0.60, gs*0.80);
float macro = (0.74+0.52*NL.g)*(0.80+0.40*NM.r)*(0.88+0.24*NS.b); float mud = saturate(vc.b); f = lerp(f*macro, float3(0.028,0.022,0.015), mud*0.85); n = normalize(float3(n.xy*1.15*(1-mud*0.7), n.z));
float w = saturate(max(Wet, wetness)*(1.15-hg*0.5)); Base = f*(1-0.38*w); Normal = n; Rough = lerp(0.92, 0.32, saturate(mud*0.8+w*0.55)); Spec = 0.30; AO = ao;''', ['wp', 'nws', 'vc', 'GC', 'GN', 'GO', 'TC', 'TN', 'TO', 'MC', 'MN', 'LC', 'LN', 'LO', 'LD', 'LE', 'GC2', 'GN2', 'NM', 'NL', 'NS', 'Wet'], ['Base', 'Normal', 'Rough', 'Spec', 'AO']); m.done(ISM)
    step('/Game/Mat/M_Terrain', S+'t13', terrain)
    def bark(name, c, nah, tint, moss):
        def go():
            m = Mat(name); m.tex('C', c, 'uv'); m.tex('NAH', nah, 'uv'); m.tex('MC', '/Game/Tex/T_Moss_C', 'wp.xy/70.0+wp.z/90.0', ['wp']); m.tex('NM', '/Game/Tex/T_Noise_M', 'float2(wp.x+wp.y, wp.z)/420.0', ['wp']); m.vector('Tint', tint); m.scalar('Moss', moss)
            m.body(NAH+'float g = saturate(nws.z*1.5+(NM.r-0.5)*2.4+Moss-1); g = smoothstep(0.15, 1.05, (g+NAH.a*0.45-0.25)*(0.7+0.6*NM.b))*step(0.01,Moss); float3 c = C.rgb*Tint.rgb*vc.rgb*(0.75+0.5*NM.g); float3 mo = lerp(dot(MC.rgb, float3(0.3,0.5,0.2)).xxx*float3(1.02,1.0,0.72), MC.rgb, 0.45)*0.62; Base = lerp(c, mo, g*0.8); Normal = normalize(float3(n.xy*(1-0.35*g), n.z)); Rough = 0.88; Spec = 0.25; AO = NAH.b;', ['uv', 'wp', 'nws', 'vc', 'C', 'NAH', 'MC', 'NM', 'Tint', 'Moss'], ['Base', 'Normal', 'Rough', 'Spec', 'AO']); m.done(ISM)
        step('/Game/Mat/'+name, (S, c, tint, moss, 3), go)
    bark('M_Bark_Pine', '/Game/Tex/T_PineBark_C', '/Game/Tex/T_PineBark_NAH', (1, 1, 1, 1), .55); bark('M_Bark_Moss', '/Game/Tex/T_PineBark_C', '/Game/Tex/T_PineBark_NAH', (.8, .78, .75, 1), 1.0)
    def twig(name, ca, nt, tint, amp):
        def go():
            m = Mat(name, blend_mode=BM.BLEND_MASKED, two_sided=True, shading_model=SM.MSM_TWO_SIDED_FOLIAGE, opacity_mask_clip_value=.4); m.tex('CA', ca, 'uv'); m.tex('NAH', nt, 'uv'); m.vector('Tint', tint); m.wind(amp, WLEAF)
            m.body(NAH+'float v = 0.78+0.44*rand; float3 hue = lerp(float3(1.08,1.0,0.85), float3(0.9,1.0,1.02), frac(rand*7.3)); float3 c = CA.rgb*Tint.rgb*v*hue; Base = c; SSS = c*float3(1.0,1.2,0.6)*0.7; Normal = n; Rough = 0.62; Spec = 0.28; Mask = saturate(CA.a*1.45);', ['uv', 'rand', 'CA', 'NAH', 'Tint'], ['Base', 'SSS', 'Normal', 'Rough', 'Spec', 'Mask']); m.done(ISM)
        step('/Game/Mat/'+name, (SW, ca, tint, amp, 4), go)
    twig('M_Twig_Pine', '/Game/Tex/T_PineTwig_CA', '/Game/Tex/T_PineTwig_NT', (.60, .98, .66, 1), 1.6); twig('M_Twig_Leaf', '/Game/Tex/T_LeafTwig_CA', '/Game/Tex/T_LeafTwig_NT', (.74, .78, .62, 1), 2.4); twig('M_PlantTex', '/Game/Tex/T_Plant_CA', '/Game/Tex/T_Plant_NT', (.66, .70, .52, 1), 1.2)
    def needle(name, t, tint, amp, sat):
        def go():
            m = Mat(name, blend_mode=BM.BLEND_MASKED, two_sided=True, shading_model=SM.MSM_TWO_SIDED_FOLIAGE, opacity_mask_clip_value=.36); m.tex('C', f'/Game/Tex/T_{t}_C', 'uv'); m.tex('N', f'/Game/Tex/T_{t}_N', 'uv', normal=True); m.tex('O', f'/Game/Tex/T_{t}_M', 'uv'); m.vector('Tint', tint); m.wind(amp, WLEAF)
            m.body('float v = 0.74+0.5*rand; float3 hue = lerp(float3(1.12,1.0,0.82), float3(0.88,1.0,1.04), frac(rand*7.3)); float3 k = lerp(dot(C.rgb, float3(0.3,0.59,0.11)).xxx, C.rgb, %s)*Tint.rgb*v*hue; Base = k*lerp(0.55,1,O.r); SSS = k*float3(1.05,1.2,0.6)*0.75; Normal = N; Rough = lerp(0.5,0.9,O.g); Spec = 0.25; Mask = saturate(O.a*1.35);' % sat, ['uv', 'rand', 'C', 'N', 'O', 'Tint'], ['Base', 'SSS', 'Normal', 'Rough', 'Spec', 'Mask']); m.done(ISM)
        step('/Game/Mat/'+name, (SW, t, tint, amp, sat, 1), go)
    needle('M_FrostLeaf', 'FrostLeaf', (.50, .54, .34, 1), 1.6, .72); needle('M_FrostVeg', 'FrostVeg', (.40, .44, .28, 1), 1.3, .80)
    def stone(name, t, tint, moss, vcol=False):
        def go():
            m = Mat(name); m.tex('C', f'/Game/Tex/T_{t}_C', 'uv'); m.tex('N', f'/Game/Tex/T_{t}_N', 'uv', normal=True); m.tex('MC', '/Game/Tex/T_Moss_C', 'wp.xy/70.0+wp.z/90.0', ['wp']); m.tex('NM', '/Game/Tex/T_Noise_M', 'float2(wp.x+wp.y, wp.z)/420.0', ['wp']); m.vector('Tint', tint); m.scalar('Moss', moss)
            m.body(('const float3 VC = %s; const float SAT = %s; ' % ('vc.rgb' if vcol else '1', float(tint[3])))+'float g = saturate(nws.z*1.5+(NM.r-0.5)*2.4+Moss-1); g = smoothstep(0.15, 1.05, (g+C.g*0.5-0.2)*(0.7+0.6*NM.b))*step(0.01,Moss); float3 mo = lerp(dot(MC.rgb, float3(0.3,0.5,0.2)).xxx*float3(1.02,1.0,0.72), MC.rgb, 0.45)*0.62; float3 K = lerp(dot(C.rgb, float3(0.3,0.59,0.11)).xxx, C.rgb, SAT); Base = lerp(K*Tint.rgb*VC*(0.75+0.5*NM.g), mo, g*0.85); Normal = normalize(float3(N.xy*(1-0.35*g), N.z)); Rough = 0.88; Spec = 0.25;', ['uv', 'vc', 'wp', 'nws', 'C', 'N', 'MC', 'NM', 'Tint', 'Moss'], ['Base', 'Normal', 'Rough', 'Spec']); m.done(ISM)
        step('/Game/Mat/'+name, (S, t, tint, moss, vcol, 3), go)
    stone('M_FrostBark', 'FrostBark', (.90, .85, .78, .62), .5); stone('M_FrostRock', 'FrostRock', (.80, .80, .78, 1), .85); stone('M_Bark', 'PHBark', (.92, .85, .77, .6), 0., True)
    for n in SCAN: stone('M_S'+n, 'S'+n, (.8, .8, .8, 1), 0. if n in ('Chair', 'OilCan', 'ElecBox') else .28)
    stone('M_MapBark', 'MapBark', (.62, .60, .56, 1), .42); stone('M_Bark_Leaf', 'MapBark', (.60, .60, .57, 1), .5); stone('M_MapCap', 'MapCap', (.6, .6, .6, 1), 0.); stone('M_SugTrunk', 'SugTrunk', (.62, .60, .56, 1), .45); stone('M_SugBough', 'SugBough', (.62, .60, .56, 1), .3); stone('M_SugKnot', 'SugKnot', (.6, .6, .6, 1), 0.)
    def scanned(name, t, gain, sat, moss, arm=True):
        def go():
            m = Mat(name); m.tex('C', f'/Game/Tex/T_{t}_C', 'uv'); m.tex('N', f'/Game/Tex/T_{t}_N', 'uv', normal=True); m.tex('O', f'/Game/Tex/T_{t}_M', 'uv'); m.tex('MC', '/Game/Tex/T_FMoss_C', 'wp.xy/110.0+wp.z/140.0', ['wp']); m.tex('NM', '/Game/Tex/T_Noise_M', 'float2(wp.x+wp.y, wp.z)/420.0', ['wp']); m.scalar('Moss', moss)
            m.body('const float3 Y = float3(0.3,0.59,0.11); float g = saturate(nws.z*1.5+(NM.r-0.5)*2.4+Moss-1); g = smoothstep(0.15, 1.05, (g+dot(C.rgb,Y)*0.9-0.2)*(0.7+0.6*NM.b))*step(0.01,Moss); float3 mo = lerp(dot(MC.rgb,Y)*float3(0.86,1.05,0.40), MC.rgb, 0.35)*0.40; Base = lerp(lerp(dot(C.rgb,Y).xxx, C.rgb, %s)*%s*(0.85+0.3*NM.g), mo, g*0.9); Normal = normalize(float3(N.xy*(1-0.3*g), N.z)); Rough = lerp(%s, 0.95, g); AO = %s; Spec = 0.3;' % (sat, gain, 'O.g' if arm else 'O.r', 'O.r' if arm else '1'), ['uv', 'wp', 'nws', 'C', 'N', 'O', 'MC', 'NM', 'Moss'], ['Base', 'Normal', 'Rough', 'AO', 'Spec']); m.done(ISM)
        step('/Game/Mat/'+name, (S, t, gain, sat, moss, arm, 1), go)
    for t, g, q, mo in (('FirBark', .95, .9, .35), ('FirTrunkA', .95, .9, .45), ('FirTrunkB', .95, .9, .45), ('PStump', .8, .8, .35), ('PLog', .9, .85, .55), ('PRootA', .8, .85, .2), ('PRootB', .8, .85, .2), ('PTwigs', .9, .85, 0.)): scanned('M_'+t, t, g, q, mo)
    scanned('M_PRockA', 'PRockA', .75, .45, .75, False); scanned('M_PRockB', 'PRockB', .8, .8, .75, False)
    def sprig(name, t, tint, amp, sat, wind=''):
        def go():
            m = Mat(name, blend_mode=BM.BLEND_MASKED, two_sided=True, shading_model=SM.MSM_TWO_SIDED_FOLIAGE, opacity_mask_clip_value=.33); m.tex('C', f'/Game/Tex/T_{t}_C', 'uv'); m.tex('N', f'/Game/Tex/T_{t}_N', 'uv', normal=True); m.tex('O', f'/Game/Tex/T_{t}_M', 'uv'); m.tex('AL', f'/Game/Tex/T_{t}_A', 'uv'); m.vector('Tint', tint); m.wind(amp, wind or WLEAF)
            m.body('float v = 0.78+0.42*rand; float3 hue = lerp(float3(1.10,1.0,0.84), float3(0.90,1.0,1.04), frac(rand*7.3)); float3 k = lerp(dot(C.rgb, float3(0.3,0.59,0.11)).xxx, C.rgb, %s)*Tint.rgb*v*hue; Base = k*lerp(0.6,1,O.r); SSS = k*float3(1.05,1.2,0.6)*0.7; Normal = N; Rough = lerp(0.45,0.92,O.g); Spec = 0.25; Mask = saturate(AL.r*1.35);' % sat, ['uv', 'rand', 'C', 'N', 'O', 'AL', 'Tint'], ['Base', 'SSS', 'Normal', 'Rough', 'Spec', 'Mask']); m.done(ISM)
        step('/Game/Mat/'+name, (SW, t, tint, amp, sat, wind, 1), go)
    sprig('M_FirTwig', 'FirTwig', (1., 1., .92, 1), 1.5, .85); sprig('M_PFern', 'PFern', (.80, .76, .62, 1), 1.6, .78, WLOW); sprig('M_PGrass', 'PGrass', (.80, .78, .62, 1), 1.6, .75, WLOW)
    def plantvc():
        m = Mat('M_PlantVC', two_sided=True, shading_model=SM.MSM_TWO_SIDED_FOLIAGE); m.wind(2.6, WVC); m.tex('NM', '/Game/Tex/T_Noise_M', 'wp.xy/900.0', ['wp'])
        m.body('float3 c = lerp(dot(vc.rgb, float3(0.3,0.59,0.11))*float3(1.05,1.0,0.72), vc.rgb, 0.70)*0.62*(0.75+0.5*rand)*(0.7+0.6*NM.g); Base = c; SSS = c*float3(1.2,1.25,0.5)*0.8; Rough = 0.66; Spec = 0.25;', ['wp', 'rand', 'vc', 'NM'], ['Base', 'SSS', 'Rough', 'Spec']); m.done(ISM)
    step('/Game/Mat/M_PlantVC', SW+'3', plantvc)
    def grass():
        # two-sided flips the normal on the far side of a blade; multiplying by the side keeps both faces lit from the sky, as thin leaves are
        m = Mat('M_Grass', two_sided=True, shading_model=SM.MSM_TWO_SIDED_FOLIAGE); m.wind(1.0, BLADE); m.tex('NM', '/Game/Tex/T_Noise_M', 'wp.xy/1900.0', ['wp']); m.tex('NS', '/Game/Tex/T_Noise_M', 'wp.yx/430.0', ['wp'], param='NS')
        m.body('float dry = saturate((NM.r-0.50)*3.2+(NS.g-0.5)*1.4+(rand-0.5)*0.5); float lu = dot(vc.rgb, float3(0.3,0.59,0.11)); float3 c = lerp(vc.rgb, lu*float3(1.42,1.10,0.44), dry*0.30)*(0.80+0.36*rand)*(0.78+0.44*NM.g); Base = c*0.86; SSS = c*float3(0.90,1.15,0.36)*0.70; Rough = lerp(0.58, 0.30, wetness); Spec = lerp(0.22, 0.40, wetness); AO = saturate(0.35+vc.a*2.2);', ['wp', 'rand', 'vc', 'NM', 'NS'], ['Base', 'SSS', 'Rough', 'Spec', 'AO'])
        c = m.custom('return float3(0,0,side);', ['side'], 3)  # apart from the wind, which runs per vertex
        if not MEL.connect_material_property(c, '', MP.MP_NORMAL): raise RuntimeError('grass normal')
        m.done(ISM)
    step('/Game/Mat/M_Grass', SW+'g2', grass)
    def prop(name, tex, ntex, scale, code, ins=(), outs=('Base', 'Normal', 'Rough', 'Metal', 'Spec'), usages=ISM, scalars=(), ex=(), **kw):
        def go():
            m = Mat(name, **kw); m.tex('C', tex, f'uv*{scale}'); m.tex('N', ntex, f'uv*{scale}', normal=True); m.tex('NM', '/Game/Tex/T_Noise_M', 'uv*0.7'); [m.scalar(k, v) for k, v in scalars]; [m.tex(k, t, u, normal=q) for k, t, u, q in ex]
            m.body(code, ['uv', 'vc', 'C', 'N', 'NM']+[k for k, _ in scalars]+[q[0] for q in ex]+list(ins), list(outs)); m.done(usages)
        step('/Game/Mat/'+name, (S, tex, ntex, scale, code, str(kw), str(ex), 3), go)
    WK = '/Game/Tex/T_'
    prop('M_Wood', WK+'Planks_C', WK+'Planks_N', '0.5', 'float g = dot(C.rgb, float3(0.3,0.5,0.2)); float3 t = lerp(g.xxx, C.rgb, 0.55)*vc.rgb*2.1; Base = t*(0.65+0.7*NM.g); Normal = N; Rough = 0.82; Metal = 0; Spec = 0.25;')
    def held(name, t, code):
        def go():
            m = Mat(name); m.tex('C', WK+t+'_C', 'uv'); m.tex('N', WK+t+'_N', 'uv', normal=True); m.tex('O', WK+t+'_M', 'uv'); m.tex('NF', WK+'Noise_M', 'uv*5.3'); m.tex('NM', WK+'Noise_M', 'uv*1.7')
            m.body(code, ['uv', 'C', 'N', 'O', 'NF', 'NM'], ['Base', 'Normal', 'Rough', 'Metal', 'AO', 'Spec']); m.done(ISM)
        step('/Game/Mat/'+name, (S, t, code, 1), go)
    held('M_Shot870', 'Shot870', 'float s = (NF.g-0.5)*0.5+(NM.b-0.5)*0.5; Base = C.rgb*lerp(0.85, 0.30+0.12*NM.g, O.b); Normal = N; Rough = saturate(O.g+s*0.30-0.04*O.b); Metal = O.b; AO = O.r; Spec = 0.45;')
    held('M_RifleM', 'Rifle', 'float s = (NF.g-0.5)*0.4+(NM.b-0.5)*0.4; Base = C.rgb*lerp(0.80, 0.22+0.10*NM.g, O.b); Normal = N; Rough = saturate(O.g+0.10*O.b+s*0.30); Metal = O.b; AO = O.r; Spec = 0.45;')
    for n in ('Colt', 'Eagle', 'LeverGun', 'M14', 'Kalash', 'Heckler'): held('M_'+n, n, 'float s = (NF.g-0.5)*0.4+(NM.b-0.5)*0.4; Base = C.rgb*lerp(0.80, 0.22+0.10*NM.g, O.b); Normal = N; Rough = saturate(O.g+0.10*O.b+s*0.30); Metal = O.b; AO = O.r; Spec = 0.45;')
    held('M_Revolver', 'Revolver', 'float s = (NF.g-0.5)*0.3+(NM.b-0.5)*0.3; Base = C.rgb; Normal = N; Rough = saturate(O.g+s*0.25); Metal = O.b; AO = O.r; Spec = 0.45;')
    for f in sorted(os.listdir(RAW+'/tex')):  # Poly Haven's furniture and tools come with their own finished surfaces
        if f.startswith('Q') and f.endswith('_C.jpg'): held('M_'+f[:-6], f[:-6], 'Base = C.rgb*0.92; Normal = N; Rough = saturate(O.g+(NM.b-0.5)*0.12); Metal = O.b; AO = O.r; Spec = 0.45;')
    for k in ('CamBody', 'CamLens', 'CamStrap'): held('M_'+k, k, 'float s = (NF.g-0.5)*0.4+(NM.b-0.5)*0.3; Base = C.rgb; Normal = N; Rough = saturate(O.g+s*0.22); Metal = O.b; AO = O.r; Spec = 0.45;')
    prop('M_CamGlass', WK+'Noise_M', WK+'Rust_N', '1.0', 'float f = pow(1-saturate(abs(dot(nws, cam))), 2); Base = lerp(float3(0.004,0.004,0.010), float3(0.05,0.012,0.07), f); Rough = 0.04; Metal = 0; Spec = 1; Normal = float3(0,0,1);', ins=('nws', 'cam'))
    fine = (('NF', WK+'Noise_M', 'uv*21', False),)
    prop('M_Paint', WK+'Rust_C', WK+'PaintM_N', '2.0', 'float d = saturate((NM.r-0.5)*3+(NM.b-0.5)*1.5+(NF.g-0.5)*1.2); float ch = saturate((NF.r-0.70)*14)*saturate((NM.r-0.55)*9)*saturate((vc.a-0.25)*6); Base = lerp(vc.rgb*(0.84+0.32*NM.g)*(1-0.30*d), C.rgb*0.55, ch*0.8); Normal = normalize(float3(N.xy*(0.22+0.5*ch), N.z)); Rough = saturate(vc.a+(NM.b-0.5)*0.3+(NF.b-0.5)*0.30+0.15*d+0.3*ch); Metal = 0; Spec = 0.45;', ex=fine)
    fine = (('NF', WK+'Noise_M', 'uv*7.4', False),)
    prop('M_Metal', WK+'Rust_C', WK+'Brushed_N', '2.6', 'float r = saturate((NM.r-0.55)*5+(NM.b-0.5)*2+(NF.r-0.5)*2)*saturate(vc.a*1.6-0.42); float sm = NF.g-0.5+(NM.g-0.5)*0.6; Base = lerp(vc.rgb*(0.86+0.28*NM.g), C.rgb*0.8, r); Normal = normalize(float3(N.xy*(0.45+0.4*r), N.z)); Rough = saturate(lerp(vc.a+0.04, 0.9, r)+sm*0.34+abs(N.y)*0.25); Metal = lerp(0.96, 0.1, r); Spec = 0.5;', ex=fine)
    prop('M_Walnut', WK+'Walnut_C', WK+'Walnut_N', '3.2', 'float d = saturate((NF.g-0.55)*3); Base = C.rgb*0.55*(vc.rgb/float3(0.30,0.15,0.07))*(0.82+0.36*NM.g)*(1-0.25*d); Normal = normalize(float3(N.xy*0.7, N.z)); Rough = saturate(vc.a-0.06+(NF.b-0.5)*0.35+0.12*d+0.25*(0.5-saturate(C.r*4))); Metal = 0; Spec = 0.42;', ex=fine)
    prop('M_HandSkin', WK+'HandSkin_C', WK+'HandSkin_N', 'float2(1,-1)+float2(0,1)', 'float cl = step(0.7, vc.a); float3 k = lerp(dot(C.rgb, float3(0.3,0.59,0.11)).xxx, C.rgb, 0.78)*vc.rgb*0.66; Base = lerp(k, vc.rgb*(0.72+0.5*NM.g)*(0.70+0.40*W.z), cl); Normal = normalize(lerp(float3(N.x*1.15+D.x*0.30, -N.y*1.15+D.y*0.30, N.z), float3(W.xy*0.55, W.z), cl)); Rough = lerp(saturate(0.56+(NM.b-0.5)*0.2+0.12*(0.5-C.r)), 0.9, cl); Metal = 0; Spec = lerp(0.36, 0.18, cl); SSS = k*float3(1.0,0.32,0.2)*0.5*(1-cl);', outs=('Base', 'Normal', 'Rough', 'Metal', 'Spec', 'SSS'), ex=(('D', WK+'Skin_N', 'uv*30', True), ('W', WK+'Weave_N', 'uv*11', True)), shading_model=SM.MSM_SUBSURFACE)
    # the ranger's pickup: paint with road dust below and on the flats, then rubber, chrome, trim and cloth
    def car(name, col, rough, metal, dust):
        def go():
            m = Mat(name); m.tex('N', WK+'Car_N', 'uv', normal=True); m.tex('NM', WK+'Noise_M', 'float2(wp.x+wp.y, wp.z)/160.0', ['wp']); m.tex('NF', WK+'Noise_M', 'float2(wp.x-wp.y, wp.z)/31.0', ['wp']); m.src('objp')
            m.body('float h = wp.z-objp.z; float d = saturate((1.15-h/85.0)+(NM.r-0.5)*1.3+(NF.g-0.5)*0.5)*%s; d = saturate(d+saturate(nws.z-0.5)*0.35*%s*(0.5+NM.g)); Base = lerp(float3(%s)*(0.92+0.16*NM.b), float3(0.115,0.085,0.055), d); Normal = N; Rough = saturate(lerp(%s+(NF.b-0.5)*0.12, 0.9, d)); Metal = %s*(1-d); Spec = 0.5;' % (dust, dust, ','.join(map(str, col)), rough, metal), ['wp', 'nws', 'objp', 'N', 'NM', 'NF'], ['Base', 'Normal', 'Rough', 'Metal', 'Spec']); m.done(ISM)
        step('/Game/Mat/'+name, (S, col, rough, metal, dust, 1), go)
    car('M_CarPaint', (.018, .046, .027), .22, 0., .16); car('M_CarBlack', (.018, .018, .019), .62, 0., .9); car('M_CarGloss', (.012, .012, .013), .28, 0., .6); car('M_CarRubber', (.013, .013, .013), .82, 0., .85); car('M_CarChrome', (.52, .52, .53), .20, 1., .55); car('M_CarSeat', (.055, .048, .040), .85, 0., .1); car('M_CarPlate', (.34, .34, .30), .4, 0., .7)
    prop('M_Rubber', WK+'Noise_M', WK+'Skin_N', '34.0', 'Base = vc.rgb*(0.9+0.2*NM.g); Normal = normalize(float3(N.xy*0.16, N.z)); Rough = saturate(vc.a+0.12+(NM.r-0.5)*0.25); Metal = 0; Spec = 0.22;')
    prop('M_Fabric', WK+'Noise_M', WK+'Weave_N', '11.0', 'Base = vc.rgb*(0.72+0.5*NM.g)*(0.70+0.40*N.z); Normal = normalize(float3(N.xy*0.55, N.z)); Rough = 0.92; Metal = 0; Spec = 0.18;')
    prop('M_WoodEnd', WK+'WoodEnd_C', WK+'WoodEnd_N', '1.0', 'Base = C.rgb*0.8; Normal = N; Rough = 0.85; Metal = 0; Spec = 0.25;')
    prop('M_Signs', WK+'Signs_C', WK+'Rust_N', 'float2(1,-1)+float2(0,1)', 'Base = C.rgb*0.8; Normal = normalize(float3(N.xy*0.1, N.z)); Rough = 0.62; Metal = 0; Spec = 0.3;')
    prop('M_Glow', WK+'Noise_M', WK+'Rust_N', '1.0', 'Base = vc.rgb; Emis = vc.rgb*Glow; Rough = 0.25;', outs=('Base', 'Emis', 'Rough'), scalars=(('Glow', 0.0),))
    prop('M_Screen', WK+'Noise_M', WK+'Rust_N', '1.0', 'Base = 0.01; Emis = vc.rgb*Glow; Rough = 0.12;', outs=('Base', 'Emis', 'Rough'), scalars=(('Glow', 0.05),))
    prop('M_Glass', WK+'Noise_M', WK+'Rust_N', '1.0', 'float f = pow(1-saturate(abs(dot(nws, cam))), 3); Base = vc.rgb*0.25; Opac = saturate(0.22+0.5*f+0.25*saturate((NM.r-0.5)*3)); Rough = 0.07+0.2*saturate(NM.r-0.4); Metal = 0; Spec = 0.6;', ins=('nws', 'cam'), outs=('Base', 'Opac', 'Rough', 'Metal', 'Spec'), usages=(), blend_mode=BM.BLEND_TRANSLUCENT, translucency_lighting_mode=unreal.TranslucencyLightingMode.TLM_SURFACE_PER_PIXEL_LIGHTING)
    prop('M_CarRed', WK+'Noise_M', WK+'Rust_N', '1.0', 'float f = pow(1-saturate(abs(dot(nws, cam))), 3); Base = float3(0.25,0.006,0.004); Opac = saturate(0.72+0.2*f+0.25*saturate((NM.r-0.5)*3)); Rough = 0.07+0.2*saturate(NM.r-0.4); Metal = 0; Spec = 0.6;', ins=('nws', 'cam'), outs=('Base', 'Opac', 'Rough', 'Metal', 'Spec'), usages=(), blend_mode=BM.BLEND_TRANSLUCENT, translucency_lighting_mode=unreal.TranslucencyLightingMode.TLM_SURFACE_PER_PIXEL_LIGHTING)
    prop('M_CarAmber', WK+'Noise_M', WK+'Rust_N', '1.0', 'float f = pow(1-saturate(abs(dot(nws, cam))), 3); Base = float3(0.45,0.13,0.01); Opac = saturate(0.68+0.2*f+0.25*saturate((NM.r-0.5)*3)); Rough = 0.07+0.2*saturate(NM.r-0.4); Metal = 0; Spec = 0.6;', ins=('nws', 'cam'), outs=('Base', 'Opac', 'Rough', 'Metal', 'Spec'), usages=(), blend_mode=BM.BLEND_TRANSLUCENT, translucency_lighting_mode=unreal.TranslucencyLightingMode.TLM_SURFACE_PER_PIXEL_LIGHTING)
    def rock():
        m = Mat('M_Rock'); m.tex('XC', WK+'Rock_C', 'lp.yz/160.0', ['lp']) if False else None
        for a, u in (('X', 'wp.yz'), ('Y', 'wp.xz'), ('Z', 'wp.xy')): m.tex(a+'C', WK+'Rock_C', u+'/170.0', ['wp'], param='RockC'+a); m.tex(a+'N', WK+'Rock_N', u+'/170.0', ['wp'], param='RockN'+a, normal=True)
        m.tex('MC', WK+'Moss_C', 'wp.xy/85.0', ['wp']); m.tex('NM', WK+'Noise_M', '(wp.xy+wp.z)/340.0', ['wp'])
        m.body('float3 w = pow(abs(nws), 5); w /= w.x+w.y+w.z; float3 c = XC.rgb*w.x+YC.rgb*w.y+ZC.rgb*w.z; float3 n = XN*w.x+YN*w.y+ZN*w.z; float g = saturate((nws.z-0.35)*1.7+(NM.r-0.5)*3.2+(NM.b-0.5)*1.2-0.15); Base = lerp(c*1.7*(0.65+0.7*NM.g), MC.rgb*0.7, g); Normal = normalize(float3(n.xy*0.9, n.z)); Rough = 0.88; Spec = 0.3;', ['nws', 'XC', 'YC', 'ZC', 'XN', 'YN', 'ZN', 'MC', 'NM'], ['Base', 'Normal', 'Rough', 'Spec']); m.done(ISM)
    step('/Game/Mat/M_Rock', S+'3', rock)
    def mossyrock(): m = Mat('M_MossyRock'); m.tex('C', WK+'MossyRock_C', 'uv'); m.tex('N', WK+'MossyRock_N', 'uv', normal=True); m.body('Base = C.rgb; Normal = N; Rough = 0.88; Spec = 0.3;', ['C', 'N'], ['Base', 'Normal', 'Rough', 'Spec']); m.done(ISM)
    step('/Game/Mat/M_MossyRock', S, mossyrock)
    def water():
        m = Mat('M_Water'); m.tex('A', WK+'Water_N', 'wp.xy/420.0+time*float2(0.006,0.004)', ['wp', 'time'], normal=True); m.tex('B', WK+'Water_N', 'wp.yx/170.0-time*float2(0.009,0.007)', ['wp', 'time'], param='B', normal=True); m.tex('NM', WK+'Noise_M', 'wp.xy/1500.0', ['wp'])
        m.body('float3 n = normalize(float3(A.xy+B.xy*0.6, 4.6)); Normal = n; Base = lerp(float3(0.010,0.014,0.009), float3(0.022,0.028,0.012), saturate((NM.r-0.45)*3)); Rough = 0.11+0.1*saturate((NM.g-0.6)*3); Metal = 0; Spec = 0.6;', ['A', 'B', 'NM'], ['Normal', 'Base', 'Rough', 'Metal', 'Spec']); m.done()
    step('/Game/Mat/M_Water', S+'2', water)
    # creatures. Wounds are kept in rest-pose space, so blood stays on the same skin while the body moves, and runs downhill from each hole
    WND = ['pp', 'W0', 'W1', 'W2', 'Gore']
    def wounds(m):
        for i in range(3): m.vector(f'Wound{i}', (0., 0., -9999., 1.)); m.n[f'W{i}'] = m.n[f'Wound{i}']
        m.scalar('Gore', 0.)
    def gore(noise, wet='0.30', hair=False): return ' float3 q0 = pp-W0.xyz, q1 = pp-W1.xyz, q2 = pp-W2.xyz; float wn = %s; q0.z *= q0.z < 0 ? 0.34 : 1.35; q1.z *= q1.z < 0 ? 0.34 : 1.35; q2.z *= q2.z < 0 ? 0.34 : 1.35; float gr = max(Gore, 0.01); float gd = min(min(length(q0), length(q1)), length(q2))/gr; float gm = saturate((1.0-gd+(wn-0.5)*1.1)*2.4)*step(0.05, Gore); float gh = saturate((0.17-gd)*14)*step(0.05, Gore); Base = lerp(lerp(Base, %s*(0.45+0.9*wn), gm*0.94), float3(0.006,0.0006,0.0005), gh); Rough = lerp(Rough, %s+0.2*wn, gm);%s' % (noise, 'float3(0.012,0.0009,0.0006)' if hair else 'float3(0.034,0.0014,0.0010)', wet, '' if hair else ' Spec = lerp(Spec, 0.42, gm);')
    def scan(name, t, rough):
        def go():
            m = Mat(name, shading_model=SM.MSM_SUBSURFACE); m.tex('C', WK+t+'_C', 'uv'); m.tex('N', WK+t+'_N', 'uv', normal=True); m.tex('D', WK+'Skin_N', 'uv*26', param='D', normal=True); m.tex('NM', WK+'Noise_M', 'uv*3'); m.scalar('Fade', 0.); m.scalar('Shock', 0.); wounds(m)
            m.body('float3 v = pow(max(vc.rgb,0),2.2); float3 k = C.rgb*v; k = lerp(dot(k, float3(0.25,0.55,0.2)).xxx, k, 0.62); k *= lerp(0.95, 0.24, saturate(v.g*2.2)); k = pow(k*3.2, 1.25)/3.2; float f = pow(1-saturate(dot(nws, cam)), 4); Base = k*(0.8+0.4*NM.g)*(1-0.7*Fade); Normal = normalize(float3(N.xy*1.5+D.xy*0.35, N.z)); Rough = saturate(%s+(NM.b-0.5)*0.35+0.15*(1-saturate(dot(v,0.6)))); Spec = 0.38; SSS = v*float3(0.16,0.045,0.03); Opac = lerp(1, 0.86, saturate(dot(v,0.8))); Emis = k*Shock*(0.4+f*2);' % rough+gore('NM.g*0.6+NM.b*0.4'), ['vc', 'nws', 'cam', 'C', 'N', 'D', 'NM', 'Fade', 'Shock']+WND, ['Base', 'Normal', 'Rough', 'Spec', 'SSS', 'Opac', 'Emis']); m.done(SKEL)
        step('/Game/Mat/'+name, (S, t, rough, 'w2'), go)
    scan('M_ScanHead', 'ScanHead', .46); scan('M_ScanBody', 'ScanBody', .50); scan('M_ScanDry', 'ScanBody', .72)
    def ape(name, t, gain, rough):
        """dark leathery hide: the pores and lines of the scan, a little sweat, none of the pink"""
        def go():
            m = Mat(name, two_sided=(name == 'M_ApeHead')); m.tex('C', WK+t+'_C', 'uv'); m.tex('N', WK+t+'_N', 'uv', normal=True); m.tex('D', WK+'Skin_N', 'uv*34', param='D', normal=True); m.tex('NM', WK+'Noise_M', 'uv*3'); m.tex('NF', WK+'Noise_M', 'uv*17', param='NF'); m.scalar('Fade', 0.); m.scalar('Shock', 0.); wounds(m)
            m.body('float3 v = pow(max(vc.rgb,0),2.2); float g = dot(C.rgb, float3(0.25,0.55,0.2)); float3 k = v*lerp(g.xxx, C.rgb, 0.3)*%s; float cav = pow(saturate(N.z*D.z), 6); float f = pow(1-saturate(dot(nws, cam)), 4); Base = k*(0.75+0.5*NM.g)*lerp(0.5, 1.08, cav)*(1-0.7*Fade); Normal = normalize(float3(N.xy*1.7+D.xy*0.55, N.z)); Rough = saturate(%s+(NM.b-0.5)*0.42+(NF.g-0.5)*0.25+(1-cav)*0.2); Spec = 0.17; Emis = k*Shock*(0.4+f*2);' % (gain, rough)+gore('NM.g*0.6+NF.b*0.4'), ['vc', 'nws', 'cam', 'C', 'N', 'D', 'NM', 'NF', 'Fade', 'Shock']+WND, ['Base', 'Normal', 'Rough', 'Spec', 'Emis']); m.done(SKEL)
        step('/Game/Mat/'+name, (S, t, gain, rough, 'w3'), go)
    ape('M_ApeHead', 'ScanHead', 2.3, .66); ape('M_ApeBody', 'ScanBody', 2.0, .74)
    def maw():
        # teeth shine; gums, tongue and throat are wet but sit in the dark of the mouth, so they must not mirror the sky
        m = Mat('M_Maw'); m.tex('NM', WK+'Noise_M', 'pp.xy/3.1', ['pp']); m.scalar('Fade', 0.); m.scalar('Shock', 0.); m.body('float3 v = pow(max(vc.rgb,0),2.2); float lm = dot(v, float3(0.3,0.59,0.11)); float meat = max(saturate((v.r/max(v.g,0.0005)-1.9)*1.6), saturate(1.4-lm*18)); Base = v*(0.75+0.5*NM.g)*lerp(1.0, 0.9, meat)*(1-0.7*Fade); Rough = lerp(0.34, 0.72, meat)+(NM.b-0.5)*0.2; Spec = lerp(0.42, 0.02, meat); AO = lerp(0.8, 0.22, meat); Metal = 0; Emis = v*Shock*0.4;', ['vc', 'pp', 'NM', 'Fade', 'Shock'], ['Base', 'Rough', 'Spec', 'AO', 'Metal', 'Emis']); m.done(SKEL)
    step('/Game/Mat/M_Maw', S+'2', maw)
    def coat():
        # real hair shading: light runs along the strands, so what the shader wants for a normal is their direction
        m = Mat('M_FurApe', shading_model=SM.MSM_HAIR, blend_mode=BM.BLEND_MASKED, two_sided=True, dither_opacity_mask=True, opacity_mask_clip_value=.33); m.tex('CA', WK+'Coat_CA', 'uv'); m.scalar('Fade', 0.); m.scalar('Shock', 0.); wounds(m)
        m.body('float3 k = pow(max(vc.rgb,0),2.2); float r = sqrt(CA.r); float s = sqrt(CA.g)-0.5; float lu = dot(k, float3(0.3,0.59,0.11)); float sv = saturate((vc.b/max(vc.r, 0.01)-0.74)*6); float ru = saturate((0.60-vc.b/max(vc.r, 0.01))*9); float3 hue = lerp(lerp(float3(1.62,1.0,0.56), float3(1.95,0.93,0.40), ru), float3(1.10,1.0,0.90), sv); k = lu*hue; Base = max(lu*lerp(0.35, 0.33, sv)*lerp(0.40, 1.60, r)*lerp(0.75, 1.25, CA.b)*(1-0.7*Fade), 0.0024)*hue; Normal = normalize(float3(s*0.35, 1, s*0.45)); Rough = 0.42+0.22*(1-r); Spec = 0.10*r; Metal = 0.16; Mask = CA.a*1.15; Emis = k*Shock*0.4;'+gore('CA.g*0.5+CA.r*0.5', '0.26', True)+' Emis += Base*amb*(2.6+3.6*r);', ['vc', 'amb', 'CA', 'Fade', 'Shock']+WND, ['Base', 'Normal', 'Rough', 'Spec', 'Metal', 'Mask', 'Emis']); m.done(SKEL)
    step('/Game/Mat/M_FurApe', S+'d3', coat)
    def skin(name, det, rough, spec):
        def go():
            m = Mat(name)
            for a, u in (('X', 'pp.yz'), ('Y', 'pp.xz'), ('Z', 'pp.xy')): m.tex(a+'N', WK+'Skin_N', f'{u}/{det}', ['pp'], param='D'+a, normal=True); m.tex('M'+a, WK+'Noise_M', f'{u}/46.0', ['pp'], param='M'+a)
            m.scalar('Fade', 0.); m.scalar('Shock', 0.); m.body('float3 k = %s*pow(max(vc.rgb,0),2.2); float3 w = pow(abs(pn), 4); w /= w.x+w.y+w.z+1e-4; float3 n = XN*w.x+YN*w.y+ZN*w.z; float f = pow(1-saturate(dot(nws, cam)), 4); float m = MX.g*w.x+MY.g*w.y+MZ.g*w.z; float m2 = MX.r*w.x+MY.r*w.y+MZ.r*w.z; float cav = pow(saturate(n.z), 7); float blot = saturate((m2-0.52)*3.2); Base = k*lerp(0.42, 1.12, cav)*(0.55+0.9*m)*lerp(float3(1,1,1), float3(0.62,0.50,0.46), blot*0.75)*(1-0.7*Fade); Normal = normalize(float3(n.xy*1.15, n.z)); Rough = %s; Spec = %s; Metal = 0; Emis = k*Shock*(0.4+f*2);' % (.5 if name == 'M_Skin' else .8, rough, spec), ['vc', 'pn', 'nws', 'cam', 'MX', 'MY', 'MZ', 'XN', 'YN', 'ZN', 'Fade', 'Shock'], ['Base', 'Normal', 'Rough', 'Spec', 'Metal', 'Emis']); m.done(SKEL)
        step('/Game/Mat/'+name, (S, det, rough, spec, 9), go)
    skin('M_Skin', 11., .66, .17); skin('M_Bone', 5., .38, .5); skin('M_OldBone', 5., .80, .22); skin('M_BirdSkin', 1.2, .7, .3)
    def fur(name, tex, rough):
        def go(): m = Mat(name, blend_mode=BM.BLEND_MASKED, two_sided=True, dither_opacity_mask=True, opacity_mask_clip_value=.33); m.tex('CA', tex, 'uv'); m.scalar('Fade', 0.); m.scalar('Shock', 0.); wounds(m); m.body('float3 k = pow(max(vc.rgb,0),%s); float f = pow(1-saturate(abs(dot(nws, cam))), 3); Base = k*(0.45+1.1*CA.r)*(1-0.7*Fade); Rough = %s; Spec = 0.07; Mask = CA.a; Emis = k*Shock*(0.4+2*f);' % ('1.25' if name == 'M_Feather' else '2.2', rough)+gore('CA.r', '0.24'), ['uv', 'vc', 'nws', 'cam', 'CA', 'Fade', 'Shock']+WND, ['Base', 'Rough', 'Spec', 'Mask', 'Emis']); m.done(SKEL)
        step('/Game/Mat/'+name, (S, tex, rough, 'w2'), go)
    fur('M_Fur', WK+'Hair_CA', .74); fur('M_Feather', WK+'Feather_CA', .66)
    def man(name, tex, ntex, code, ins=(), **kw):
        def go(): m = Mat(name, **kw); tex and m.tex('C', WK+tex, 'uv'); ntex and m.tex('N', WK+ntex, 'uv', normal=True); m.tex('D', WK+'Skin_N', 'uv*26', param='D', normal=True); m.tex('W', WK+'Weave_N', 'uv*70', param='W', normal=True); m.body(code, ['uv', 'D', 'W']+(['C'] if tex else [])+(['N'] if ntex else [])+list(ins), ['Base', 'Normal', 'Rough', 'Spec']+(['SSS'] if kw else [])); m.done(SKEL)
        step('/Game/Mat/'+name, (S, tex, ntex, code, 1), go)
    SKN = 'Base = pow(C.rgb, 1.12)*%s; Normal = normalize(float3(N.xy*1.1+D.xy*0.22, N.z)); Rough = 0.50; Spec = 0.38; SSS = C.rgb*float3(0.42,0.12,0.07);'
    man('M_RangerHead', 'RangerHead_C', 'ScanHead_N', SKN % '0.92', shading_model=SM.MSM_SUBSURFACE)
    man('M_RangerHand', 'ScanBody_C', 'ScanBody_N', SKN % 'float3(0.66,0.50,0.42)', shading_model=SM.MSM_SUBSURFACE)
    CLO = 'Normal = normalize(float3(N.xy*1.15+W.xy*0.18, N.z)); Rough = 0.86; Spec = 0.20;'
    man('M_RangerShirt', 'RangerShirt_C', 'RangerShirt_N', 'Base = C.rgb*0.80*(0.85+0.15*W.z);'+CLO); man('M_RangerSlacks', None, 'RangerSlacks_N', 'Base = float3(0.050,0.058,0.034)*(0.8+0.2*W.z);'+CLO)
    man('M_RangerBelt', None, 'RangerBelt_N', 'Base = float3(0.022,0.013,0.007); Normal = N; Rough = 0.42; Spec = 0.45;'); man('M_RangerShoe', None, 'RangerShoe_N', 'Base = float3(0.026,0.015,0.009); Normal = N; Rough = 0.38; Spec = 0.45;'); man('M_RangerSock', None, None, 'Base = 0.015; Normal = float3(0,0,1); Rough = 0.9; Spec = 0.2;'); man('M_RangerTeeth', None, None, 'Base = float3(0.42,0.36,0.29); Normal = float3(0,0,1); Rough = 0.3; Spec = 0.4;')
    man('M_RangerEye', None, None, 'float2 q = uv-0.5; float r = length(q); float a = atan2(q.y, q.x); float s = 0.75+0.25*sin(a*37+sin(a*11)*3)*sin(a*23); float3 iris = lerp(float3(0.16,0.085,0.035), float3(0.055,0.030,0.014), smoothstep(0.06, 0.145, r))*s; float3 w = lerp(float3(0.62,0.57,0.53), float3(0.52,0.30,0.26), smoothstep(0.20, 0.40, r)); Base = lerp(iris, w, smoothstep(0.138, 0.156, r))*smoothstep(0.048, 0.058, r)*lerp(0.55, 1, smoothstep(0.0, 0.03, abs(r-0.145))); Normal = float3(0,0,1); Rough = 0.05; Spec = 0.7;')
    def none(): m = Mat('M_RangerNone', blend_mode=BM.BLEND_MASKED); m.body('Base = 0; Mask = 0;', ['uv'], ['Base', 'Mask']); m.done(SKEL)
    step('/Game/Mat/M_RangerNone', S+'1', none)
    def rhair(): m = Mat('M_RangerHair', blend_mode=BM.BLEND_MASKED, two_sided=True, dither_opacity_mask=True, opacity_mask_clip_value=.33); m.tex('CA', WK+'Hair_CA', 'uv'); m.body('Base = vc.rgb*(0.45+1.1*CA.r); Rough = 0.6; Spec = 0.15; Mask = CA.a;', ['vc', 'CA'], ['Base', 'Rough', 'Spec', 'Mask']); m.done()
    step('/Game/Mat/M_RangerHair', S+'1', rhair)
    def eye(name, glow): 
        def go(): m = Mat(name); m.scalar('Shine', glow); m.body('float3 k = pow(max(vc.rgb,0),2.2); float c = pow(saturate(dot(nws, cam)), 2); Base = k; Emis = k*Shine*(0.25+c); Rough = 0.05; Spec = 0.7;', ['vc', 'nws', 'cam', 'Shine'], ['Base', 'Emis', 'Rough', 'Spec']); m.done(SKEL)
        step('/Game/Mat/'+name, (S, glow, 4), go)
    eye('M_Eye', 0.); eye('M_EyeApe', 0.); eye('M_EyeRed', 9.)
    def wing(): m = Mat('M_Wing', two_sided=True, blend_mode=BM.BLEND_MASKED, opacity_mask_clip_value=.4, shading_model=SM.MSM_TWO_SIDED_FOLIAGE); m.scalar('Fade', 0.); m.scalar('Shock', 0.); m.tex('CA', WK+'Wing_CA', 'uv'); m.tex('N', WK+'Wing_N', 'uv', normal=True); m.body('float3 k = CA.rgb*vc.rgb*0.42; Base = k*(1-0.7*Fade); SSS = k*float3(1.1,0.8,0.6)*0.8; Normal = N; Rough = 0.85; Spec = 0.15; Mask = CA.a; Emis = k*Shock*2;', ['vc', 'CA', 'N', 'Fade', 'Shock'], ['Base', 'SSS', 'Normal', 'Rough', 'Spec', 'Mask', 'Emis']); m.done(SKEL)
    step('/Game/Mat/M_Wing', S+'6', wing)
    # particles: colour and strength arrive as per-instance numbers
    def sprite(name, tex, add):
        def go():
            m = Mat(name, blend_mode=BM.BLEND_ADDITIVE if add else BM.BLEND_TRANSLUCENT, two_sided=True, shading_model=SM.MSM_UNLIT if add else SM.MSM_DEFAULT_LIT, **({} if add else dict(translucency_lighting_mode=unreal.TranslucencyLightingMode.TLM_VOLUMETRIC_NON_DIRECTIONAL))); m.tex('CA', tex, 'uv')
            for i, k in enumerate(('pr', 'pg', 'pb', 'pa')): e = m.node('MaterialExpressionPerInstanceCustomData'); e.set_editor_property('data_index', i); e.set_editor_property('const_default_value', 1.); m.n[k] = (e, '')
            e = m.node('MaterialExpressionDepthFade'); e.set_editor_property('fade_distance_default', 4. if add else 45.); m.n['df'] = (e, '')
            m.body('float a = CA.a*pa*df; Emis = float3(pr,pg,pb)*%s; Opac = saturate(a);' % ('a' if add else '0.012') + ('' if add else ' Base = float3(pr,pg,pb)*CA.rgb; Rough = 1;'), ['CA', 'pr', 'pg', 'pb', 'pa', 'df'], ['Emis', 'Opac'] if add else ['Emis', 'Opac', 'Base', 'Rough']); m.done(['MATUSAGE_INSTANCED_STATIC_MESHES'])
        step('/Game/Mat/'+name, (S, tex, add, 2), go)
    def drop():
        m = Mat('M_BloodDrop', blend_mode=BM.BLEND_MASKED, two_sided=True, opacity_mask_clip_value=.5); m.body('float2 q = uv*2-1; float r = dot(q, q); Mask = r < 0.92 ? 1 : 0; Base = float3(0.075,0.0016,0.0012); Rough = 0.12; Spec = 0.6; Normal = normalize(float3(q*0.9, 0.55));', ['uv'], ['Mask', 'Base', 'Rough', 'Spec', 'Normal']); m.done(['MATUSAGE_INSTANCED_STATIC_MESHES'])
    step('/Game/Mat/M_BloodDrop', S+'1', drop)
    def stain():
        # R splashes, G how soon a spreading pool reaches a spot, B thickness; four of each on one sheet
        m = Mat('M_BloodStain', material_domain=unreal.MaterialDomain.MD_DEFERRED_DECAL, blend_mode=BM.BLEND_TRANSLUCENT); m.scalar('Pool', 0.); m.scalar('Grow', 1.); m.scalar('Seed', 0.); m.tex('B', WK+'Blood_M', '(saturate(uv)*0.98+0.01+float2(fmod(Seed,2), floor(Seed/2)))*0.5', ('uv', 'Seed'))
        m.body('float p = saturate((B.g-(1-Grow))*9)*step(0.02, B.g); float a = lerp(B.r, p, Pool); float rim = Pool*saturate(1-(B.g-(1-Grow))*3.5); Base = float3(0.030,0.0013,0.0010)*lerp(1.25, 0.55, B.b)*(1-0.35*rim); Rough = lerp(0.36, 0.20, Pool*(1-rim)); Spec = 0.55; Metal = 0; Opac = saturate(a)*0.95;', ['B', 'Pool', 'Grow'], ['Base', 'Rough', 'Spec', 'Metal', 'Opac']); m.done()
    step('/Game/Mat/M_BloodStain', S+'2', stain)
    def rain():
        # thousands of drops that never move on the processor: each finds its own place round the camera from three random numbers
        m = Mat('M_Rain', blend_mode=BM.BLEND_ADDITIVE, two_sided=True, shading_model=SM.MSM_UNLIT); m.scalar('Amount', 0.); m.scalar('Light', .2)
        for i, k in enumerate(('pr', 'pg', 'pb')): e = m.node('MaterialExpressionPerInstanceCustomData'); e.set_editor_property('data_index', i); e.set_editor_property('const_default_value', .5); m.n[k] = (e, '')
        e = m.node('MaterialExpressionCameraPositionWS'); m.n['eye'] = (e, ''); e = m.node('MaterialExpressionDepthFade'); e.set_editor_property('fade_distance_default', 12.); m.n['df'] = (e, '')
        drop = '''float3 box = float3(2200,2200,1300); float3 vel = float3(330+260*pg, 180+120*pr, -1750-500*pb); float3 at = (float3(pr,pg,pb)*box+vel*time-eye)/box; float3 w = eye+(frac(at)-0.5)*box; float3 d = normalize(vel); float3 to = w-eye; float r = length(to); '''
        c = m.custom(drop+'float3 side = normalize(cross(d, to)+float3(0,0,0.001)); float on = step(frac(pr*91.7+pg*13.1), Amount); return w+d*(uv.y-0.5)*lerp(34,70,pg)*on+side*(uv.x-0.5)*(0.26+r*0.0012)*on-wp;', ['pr', 'pg', 'pb', 'eye', 'time', 'uv', 'wp', 'Amount'], 3)
        if not MEL.connect_material_property(c, '', MP.MP_WORLD_POSITION_OFFSET): raise RuntimeError('rain offset')
        m.body('float a = (1-abs(uv.x*2-1))*sin(3.1416*uv.y)*saturate((depth-45)/90)*saturate((1500-depth)/700)*df; Emis = float3(0.80,0.90,1.0)*Light*a; Opac = a;', ['uv', 'depth', 'df', 'Light'], ['Emis', 'Opac']); m.done(['MATUSAGE_INSTANCED_STATIC_MESHES'])
    step('/Game/Mat/M_Rain', S+'2', rain)
    def bolt(): m = Mat('M_Bolt', blend_mode=BM.BLEND_ADDITIVE, two_sided=True, shading_model=SM.MSM_UNLIT); m.scalar('Glow', 0.); m.body('Emis = lerp(float3(0.35,0.5,1.0), float3(1,1,1), vc.a)*vc.a*Glow; Opac = 1;', ['vc', 'Glow'], ['Emis', 'Opac']); m.done()
    step('/Game/Mat/M_Bolt', S+'1', bolt)
    def ceiling():
        # the underside of a storm, drawn on a dome that travels with the camera
        m = Mat('M_StormSky', blend_mode=BM.BLEND_TRANSLUCENT, two_sided=True, shading_model=SM.MSM_UNLIT, use_translucency_vertex_fog=False); [m.scalar(k, v) for k, v in (('Light', .5), ('Cover', 0.), ('Bolt', 0.))]; e = m.node('MaterialExpressionCameraPositionWS'); m.n['eye'] = (e, '')
        m.body('''float3 d = normalize(wp-eye); float up = saturate(d.z); float2 q = d.xy/(up+0.20); float2 wa = 0; float f = 0, den = 0;
for (int k = 0; k < 2; k++) { float2 x = q*(k ? 1.5 : 0.7)+wa+float2(time*0.075, time*0.045); float a = 0.5; f = 0; den = 0;
for (int i = 0; i < 6; i++) { float2 g = floor(x), r = frac(x); r = r*r*(3-2*r); float4 h = frac(sin(float4(dot(g, float2(127.1,311.7)), dot(g+float2(1,0), float2(127.1,311.7)), dot(g+float2(0,1), float2(127.1,311.7)), dot(g+1, float2(127.1,311.7))))*43758.5453); f += a*lerp(lerp(h.x, h.y, r.x), lerp(h.z, h.w, r.x), r.y); den += a; x = mul(x, float2x2(1.6,1.2,-1.2,1.6))+time*0.02; a *= 0.5; }
f /= den; wa = f*1.7; }
float dark = smoothstep(0.30, 0.70, f); float3 c = lerp(float3(0.36,0.40,0.46), float3(0.050,0.060,0.078), dark); c = lerp(c, float3(0.40,0.44,0.48), pow(1-up, 7)*0.75);
Emis = c*Light+Bolt*(0.25+0.9*(1-dark))*float3(0.72,0.82,1.0); Opac = saturate((Cover*1.75-(1-f))*3.5);''', ['wp', 'eye', 'time', 'Light', 'Cover', 'Bolt'], ['Emis', 'Opac']); m.done()
    step('/Game/Mat/M_StormSky', S+'2', ceiling)
    def scorch():
        m = Mat('M_Scorch', material_domain=unreal.MaterialDomain.MD_DEFERRED_DECAL, blend_mode=BM.BLEND_TRANSLUCENT); m.tex('NM', '/Game/Tex/T_Noise_M', 'uv*1.3')
        m.body('float2 q = uv*2-1; float r = length(q); float an = atan2(q.y, q.x); float ray = 0.5+0.5*sin(an*9+NM.g*7)*sin(an*4+1.3); float a = saturate((0.55+0.40*ray*NM.r-r)*2.4+(NM.g-0.5)*1.2); Base = float3(0.010,0.009,0.008)*(0.6+NM.b); Rough = 0.95; Spec = 0.1; Metal = 0; Opac = saturate(a)*0.92;', ['uv', 'NM'], ['Base', 'Rough', 'Spec', 'Metal', 'Opac']); m.done()
    step('/Game/Mat/M_Scorch', S+'1', scorch)
    sprite('M_Smoke', WK+'Smoke_CA', False); sprite('M_Spark', WK+'Spark_CA', True)
# ---------------------------------------------------------------- meshes
GB, GA, GN = unreal.GeometryScript_MeshEdits, unreal.GeometryScript_AssetUtils, unreal.GeometryScript_NewAssetUtils
V3, V2, IV, LC = unreal.Vector, unreal.Vector2D, unreal.IntVector, unreal.LinearColor
def read_bwm(p):
    f = open(p, 'rb'); h = json.loads(f.read(int.from_bytes(f.read(4), 'little'))); n, t = h['n'], h['t']
    def fl(k): a = array.array('f'); a.frombytes(f.read(4*k)); return a
    V, N, U, C = fl(3*n), fl(3*n), fl(2*n), fl(4*n); T = array.array('i'); T.frombytes(f.read(12*t)); return h, V, N, U, C, T
def add_part(mesh, V, N, U, C, T, a, b, mid):
    """append triangles a..b as one material, with only the vertices they use"""
    idx = {}; order = []
    tri = []
    for i in range(a*3, b*3):
        v = T[i]; k = idx.get(v)
        if k is None: k = idx[v] = len(order); order.append(v)
        tri.append(k)
    bf = unreal.GeometryScriptSimpleMeshBuffers(); bf.vertices = [V3(V[v*3], V[v*3+1], V[v*3+2]) for v in order]; bf.normals = [V3(N[v*3], N[v*3+1], N[v*3+2]) for v in order]; bf.uv0 = [V2(U[v*2], U[v*2+1]) for v in order]; bf.vertex_colors = [LC(C[v*4], C[v*4+1], C[v*4+2], C[v*4+3]) for v in order]; bf.triangles = [IV(tri[i], tri[i+1], tri[i+2]) for i in range(0, len(tri), 3)]
    GB.append_buffers_to_mesh(mesh, bf, mid, True)
def dyn(p):
    h, V, N, U, C, T = read_bwm(p); m = unreal.DynamicMesh(); a = 0
    for i, c in enumerate(h['counts']): 
        if c:  # every material goes in as its own mesh, so a dropped triangle can never shift the colours of the next part
            q = unreal.DynamicMesh(); add_part(q, V, N, U, C, T, a, a+c, 0); k = next(x for x in dir(unreal.GeometryScript_Materials) if x.replace('_', '').lower() == 'clearmaterialids'); getattr(unreal.GeometryScript_Materials, k)(q, i); GB.append_mesh(m, q, unreal.Transform(), True)
        a += c
    return m, h
def make_sm(dm, path, mats, nanite=True, collide=False, shape='VOXELIZE', keep=1., fallback=0.):
    if EAL.does_asset_exist(path): EAL.delete_asset(path)
    o = unreal.GeometryScriptCreateNewStaticMeshAssetOptions(); o.enable_nanite = nanite; o.enable_recompute_tangents = True; o.enable_recompute_normals = False; o.enable_collision = collide; o.collision_mode = unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE if collide else unreal.CollisionTraceFlag.CTF_USE_DEFAULT
    ns = unreal.MeshNaniteSettings(); ns.enabled = nanite; ns.shape_preservation = getattr(unreal.NaniteShapePreservation, shape); ns.keep_percent_triangles = keep
    if fallback: ns.generate_fallback = unreal.NaniteGenerateFallback.ENABLED; ns.fallback_target = unreal.NaniteFallbackTarget.PERCENT_TRIANGLES; ns.fallback_percent_triangles = fallback
    o.nanite_settings = ns; r = GN.create_new_static_mesh_asset_from_mesh(dm, path, o); sm = load(path)
    if not sm: raise RuntimeError('no mesh made: ' + str(r))
    sm.set_editor_property('static_materials', [unreal.StaticMaterial(material_interface=load('/Game/Mat/M_'+x), material_slot_name=x) for x in mats]); sm.set_editor_property('light_map_resolution', 4); b = sm.get_bounding_box(); log(f'     {path} tris={sm.get_num_triangles(0)} box={tuple(round(x) for x in b.min.to_tuple())}..{tuple(round(x) for x in b.max.to_tuple())}'); return sm
SOLID = ('Hide', 'Cabin', 'QTable', 'QCabinet', 'QStove', 'QPicnic', 'QArmyCrate', 'QCrate', 'QGenerator', 'QBarrel', 'Generator', 'SwitchPost', 'GateLeaf', 'GatePost', 'Fence', 'Board', 'Rock_A', 'Rock_B', 'Rock_C', 'Log_A', 'Log_B', 'Stump_A', 'Stump_B', 'Mast'); NOVOX = 'NONE'
def poly(fx):
    """Poly Haven glTF scenes: read once into /Game/Poly (never packaged), then cut into the game's own pieces"""
    import random, math
    ao = unreal.GeometryScriptCopyMeshFromAssetOptions(); lod = unreal.GeometryScriptMeshReadLOD(); GMt, GQ, GT = (getattr(unreal, 'GeometryScript_'+x) for x in ('Materials', 'MeshQueries', 'MeshTransforms')); SEL = unreal.Vector(0, 0, 0); mem = {}
    def scene(id):
        if id in mem: return mem[id]
        g = json.load(open(glob_one(f'{FREE}/{id}', '_2k.gltf'))); d = '/Game/Poly/'+id
        def have(): return [a.split('.')[0] for a in EAL.list_assets(d, True, False) if str(EAL.find_asset_data(a).asset_class_path.asset_name) == 'StaticMesh'] if EAL.does_directory_exist(d) else []
        want = [n for n in g['nodes'] if 'mesh' in n]
        if len(have()) < len(want):
            for k in ('images', 'textures', 'samplers'): g.pop(k, None)  # shapes only; pictures are brought in by textures()
            g['materials'] = [dict(name=m['name']) for m in g['materials']]; q = f'{FREE}/{id}/{id}_shapes.gltf'; json.dump(g, open(q, 'w')); t = unreal.AssetImportTask(); t.filename = q; t.destination_path = d; t.automated = True; t.replace_existing = True; t.save = False; AT.import_asset_tasks([t]); EAL.save_directory(d, False, True)
        h = have(); log(f'     {id}: {len(want)} shapes wanted, have {[x.rsplit("/", 1)[-1] for x in h]}')
        if len(h) < len(want): raise RuntimeError('import gave too few shapes')
        mem[id] = (g, want, h); return mem[id]
    def piece(id, node):
        g, want, h = scene(id); n = next(x for x in want if x['name'] == node); mn = g['meshes'][n['mesh']]['name']; norm = lambda x: x.lower().replace('.', '_'); hit = [a for k in (node, mn) for a in h if norm(a.rsplit('/', 1)[-1]) in (norm(k), 'sm_'+norm(k))] or [a for a in h if norm(a.rsplit('/', 1)[-1]).endswith(norm(node))]
        if len(want) == 1: hit = h[:1]
        if not hit: raise RuntimeError(f'{node} ({mn}) not among {h}')
        sm = load(hit[0]); m = unreal.DynamicMesh(); GA.copy_mesh_from_static_mesh_v2(sm, m, ao, lod, False); b = fx(GQ, 'getmeshboundingbox')(m); have = [(b.min.x+b.max.x)/2, (b.min.y+b.max.y)/2, (b.min.z+b.max.z)/2]
        A = [g['accessors'][p['attributes']['POSITION']] for p in g['meshes'][n['mesh']]['primitives']]; c = [(min(a['min'][i] for a in A)+max(a['max'][i] for a in A))*50 for i in range(3)]; t = [x*100 for x in n.get('translation', (0, 0, 0))]; best = None
        for nm, f in (('xz', lambda v: (v[0], v[2], v[1])), ('x-z', lambda v: (v[0], -v[2], v[1])), ('zx', lambda v: (v[2], v[0], v[1])), ('-zx', lambda v: (-v[2], v[0], v[1]))):
            for baked in (0, 1): p = [a+baked*b_ for a, b_ in zip(f(c), f(t))]; e = max(abs(a-b_) for a, b_ in zip(p, have)); best = min(best or (1e9,), (e, nm, baked, tuple(baked*x for x in f(t))))
        if best[0] > 3: raise RuntimeError(f'{node}: middle {have} fits no reading of the file, best {best[:3]}')
        fx(GT, 'translatemesh')(m, unreal.Vector(*[-x for x in best[3]])); return m, [str(x.material_slot_name) for x in sm.static_materials], best[:3]
    def put(out, parts, mat, size=1., shape='NONE', keep=1., fit=0, sig=1):
        def go():
            whole = unreal.DynamicMesh(); mats = []; bank = {}
            for id, node, x, y, yaw, k in parts:
                if node not in bank: bank[node] = piece(id, node)
                m, slots, how = bank[node]; tmp = unreal.DynamicMesh(); names = [next(v for q, v in mat if q in s) for s in slots]
                for i, s in enumerate(names):
                    if s not in mats: mats.append(s)
                fx(GB, 'appendmesh')(tmp, m, unreal.Transform(location=V3(x, y, 0), rotation=unreal.Rotator(roll=0, pitch=0, yaw=yaw), scale=V3(k*size, k*size, k*size)), True)
                rm = fx(GMt, 'remapmaterialids'); [rm(tmp, i, 100+mats.index(s)) for i, s in enumerate(names)]; [rm(tmp, 100+i, i) for i in range(len(mats))]; GB.append_mesh(whole, tmp, unreal.Transform(), True)
            if fit: b = fx(GQ, 'getmeshboundingbox')(whole); q = fit/max(b.max.x-b.min.x, b.max.y-b.min.y); c = (b.min+b.max)*.5; fx(GT, 'translatemesh')(whole, unreal.Vector(-c.x, -c.y, -b.min.z-(b.max.z-b.min.z)*.16)); fx(GT, 'scalemesh')(whole, unreal.Vector(q, q, q), SEL)
            make_sm(whole, '/Game/Mesh/SM_'+out, mats, shape=shape, keep=keep); log(f'     {out} read {[v[2] for v in bank.values()]}')
        step('/Game/Mesh/SM_'+out, (out, parts, mat, size, shape, keep, fit, sig), go)
    one = lambda id, node: [(id, node, 0, 0, 0, 1.)]; R = random.Random(11)
    FIR = (('twig', 'FirTwig'), ('trunk_a', 'FirTrunkA'), ('trunk_b', 'FirTrunkB'), ('', 'FirBark'))
    put('Fir_C', one('fir_tree_01', 'fir_tree_01_c_LOD0'), FIR, 1.25, 'VOXELIZE', .9); put('Fir_B', one('fir_tree_01', 'fir_tree_01_b_LOD0'), FIR, 1.3, 'VOXELIZE', .35); put('Fir_A', one('fir_tree_01', 'fir_tree_01_a_LOD0'), FIR, 1.35, 'VOXELIZE', .22)
    for k, z in (('a', .55), ('b', .42), ('c', .60)): put('FirYoung_'+k.upper(), one('fir_sapling_medium', f'fir_sapling_medium_{k}_LOD0'), FIR, z, 'VOXELIZE', .7)
    def bunch(id, nodes, n, r, lo, hi):
        o = []
        for i in range(n): a, d = R.uniform(0, 6.28), r*R.random()**.6; o.append((id, nodes[i % len(nodes)], round(math.cos(a)*d, 1), round(math.sin(a)*d, 1), round(R.uniform(0, 360)), round(R.uniform(lo, hi), 2)))
        return o
    G = 'grass_medium_01_%s_LOD0'; g1 = [G % k for k in ('large_a', 'tall_a', 'mid_a', 'tall_b', 'tall_c')]; g2 = [G % k for k in ('mid_b', 'tall_b', 'small_a', 'tall_a')]; g3 = [G % k for k in ('large_c', 'tall_c', 'small_b', 'mid_c', 'tall_a')]
    put('PGrass_A', bunch('grass_medium_01', g1, 11, 24, 1.3, 2.1), (('', 'PGrass'),), shape='PRESERVE_AREA'); put('PGrass_B', bunch('grass_medium_01', g2, 9, 20, 1.3, 2.0), (('', 'PGrass'),), shape='PRESERVE_AREA'); put('PGrass_C', bunch('grass_medium_01', g3, 11, 27, 1.2, 1.9), (('', 'PGrass'),), shape='PRESERVE_AREA')
    for k in 'abcd': put('PFern_'+k.upper(), one('fern_02', 'fern_02_'+k), (('', 'PFern'),), 1.35, 'PRESERVE_AREA')
    D = ['dry_branches_medium_01_'+k for k in 'abc']
    for i, k in enumerate('ABC'): put('PTwigs_'+k, bunch('dry_branches_medium_01', D[i:]+D[:i], 3+i, 55, .55, 1.15), (('', 'PTwigs'),))
    put('PStump', one('tree_stump_01', 'tree_stump_01'), (('', 'PStump'),), .82); put('PLog', one('dead_tree_trunk', 'dead_tree_trunk'), (('', 'PLog'),), 1.75)
    for k in 'ab': put('PRoots_'+k.upper(), one('pine_roots', 'pine_roots_'+k), (('', 'PRoot'+k.upper()),), 1.1)
    for k, a, b in (('A', 1, '02'), ('B', 2, '08'), ('C', 2, '10'), ('D', 2, '12'), ('E', 1, '06')): put('PRock_'+k, one(f'rock_moss_set_0{a}', f'rock_moss_set_0{a}_rock{b}'), (('', 'PRock'+'AB'[a-1]),), fit=150)
def glob_one(d, end): return next(f'{d}/{f}' for f in sorted(os.listdir(d)) if f.endswith(end))
def meshes():
    d = RAW + '/mesh'
    for f in sorted(os.listdir(d)):
        if not f.endswith('.bwm') or f == 'Truck.bwm' or f.startswith(('Pine_', 'Sapling_A', 'Sapling_P')) or f in ('Lever.bwm', 'LeverLoop.bwm', 'LeverBolt.bwm'): continue
        n = f[:-4]; tw = f'{d}/{n}.twigs.json'; p = '/Game/Mesh/SM_' + n
        def go():
            dm, h = dyn(f'{d}/{f}'); names = list(h['mats']); plant = n.split('_')[0] in ('Fern', 'Sward', 'Tussock', 'SeedGrass', 'Sorrel', 'Herb', 'Reed', 'Debris')
            if os.path.exists(tw):
                j = json.load(open(tw)); kind = 'Pine' if 'Conifer' in j['twigs'][0] else 'Leaf'; folder = 'ConiferTree_01' if kind == 'Pine' else 'DeciduousTree_01'; ao = unreal.GeometryScriptCopyMeshFromAssetOptions(); lod = unreal.GeometryScriptMeshReadLOD(); names = names+['Twig_'+kind]; bark = 0
                for k, t in enumerate(j['twigs']):
                    src = unreal.DynamicMesh(); GA.copy_mesh_from_static_mesh_v2(load(f'{PVE}/{folder}/Instances/{t}'), src, ao, lod, False); MM = unreal.GeometryScript_Materials; MM.remap_material_i_ds(src, 0, 100) if hasattr(MM, 'remap_material_i_ds') else MM.remap_material_ids(src, 0, 100); rm = getattr(MM, 'remap_material_i_ds', None) or MM.remap_material_ids; rm(src, 1, bark); rm(src, 100, len(names)-1)
                    if kind == 'Leaf' and 'Sapling' not in n: unreal.GeometryScript_MeshSimplification.apply_simplify_to_triangle_count(src, 760, unreal.GeometryScriptSimplifyMeshOptions())
                    if n == 'Sapling_P': unreal.GeometryScript_MeshSimplification.apply_simplify_to_triangle_count(src, 300, unreal.GeometryScriptSimplifyMeshOptions())
                    xs = [unreal.Transform(location=V3(q[1], q[2], q[3]), rotation=unreal.Quat(q[4], q[5], q[6], q[7]).rotator(), scale=V3(q[8], q[8], q[8])) for q in j['inst'] if q[0] == k]
                    GB.append_mesh_transformed(dm, src, xs, unreal.Transform(), True, True)
                make_sm(dm, p, names, shape='PRESERVE_AREA', keep=1., fallback=.08)
            else: make_sm(dm, p, names, collide=n in SOLID, fallback=1. if n in SOLID else 0., shape='PRESERVE_AREA' if plant else 'NONE', nanite=not (len(names) == 1 and names[0] in ('Glass', 'Bolt', 'RangerHair')))
        step(p, (fhash(f'{d}/{f}'), fhash(tw) if os.path.exists(tw) else 0, n in SOLID, 12 if os.path.exists(tw) else 10 if n in SOLID else 7), go)
    def plant():
        m = unreal.DynamicMesh(); ao = unreal.GeometryScriptCopyMeshFromAssetOptions(); lod = unreal.GeometryScriptMeshReadLOD(); r = unreal.RandomStream(5) if False else None; import random, math; R = random.Random(5)
        def lean(t, a):  # lean away from the middle, whichever way this engine counts roll
            o = unreal.Vector(math.cos(math.radians(a)), math.sin(math.radians(a)), 0); r = unreal.Rotator(roll=t, pitch=0, yaw=a+90)
            return r if unreal.MathLibrary.get_up_vector(r).dot(o) > 0 else unreal.Rotator(roll=-t, pitch=0, yaw=a+90)
        for i in range(17): s = unreal.DynamicMesh(); GA.copy_mesh_from_static_mesh_v2(load(f'{PVE}/Plant_01/Instances/Leaf_0{1+i%4}'), s, ao, lod, False); a = i*137.5; GB.append_mesh(m, s, unreal.Transform(location=V3(math.cos(math.radians(a))*2, math.sin(math.radians(a))*2, -1), rotation=lean(R.uniform(16, 58), a), scale=V3(1, 1, 1)*R.uniform(.6, .95)), True)
        make_sm(m, '/Game/Mesh/SM_Plant_A', ['PlantTex'], shape='PRESERVE_AREA')
    step('/Game/Mesh/SM_Plant_A', 8, plant)
    def fx(lib, n):
        k = [a for a in dir(lib) if a.replace('_', '').lower() == n]
        if not k: raise RuntimeError(f'{lib} has no {n}: {[a for a in dir(lib) if a[0] != "_"][:80]}')
        return getattr(lib, k[0])
    def frost(src, out, cut, size=1., fit=0):
        def go():
            sm = load('/Game/Frostscape/Meshes/SM_'+src); slots = [str(x.material_slot_name) for x in sm.static_materials]; ao = unreal.GeometryScriptCopyMeshFromAssetOptions(); lod = unreal.GeometryScriptMeshReadLOD(); GMt, GU, GQ, GV, GT = (getattr(unreal, 'GeometryScript_'+x, None) for x in ('Materials', 'UVs', 'MeshQueries', 'VertexColors', 'MeshTransforms')); whole = unreal.DynamicMesh(); mats = []; f = 1.
            for key, mat in cut:
                m = unreal.DynamicMesh(); GA.copy_mesh_from_static_mesh_v2(sm, m, ao, lod, False)
                for i, q in enumerate(slots):
                    if (q.lower()[:4] != key.lower()[:4]) if key else 'snow' in q.lower(): fx(GMt, 'deletetrianglesbymaterialid')(m, i)
                n = m.get_triangle_count()
                if not n: raise RuntimeError(f'{src}: nothing in {key} of {slots}')
                a8 = {'FrostLeaf': 'leaves', 'FrostVeg': 'veg'}.get(mat)
                if a8:
                    a8 = open(f'{RAW}/frost/{a8}.a8', 'rb').read(); hit = {.5: 0, 1.: 0, 2.: 0}; lo, hi = [9, 9], [-9, -9]; c = 0
                    for t in range(0, fx(GQ, 'getnumtriangleids')(m), max(1, n//1500)):
                        u = [x for x in fx(GQ, 'gettriangleuvs')(m, 0, t) if isinstance(x, unreal.Vector2D)]
                        if len(u) < 3: continue
                        x, y = sum(p.x for p in u)/3, sum(p.y for p in u)/3; c += 1; lo = [min(lo[0], x), min(lo[1], y)]; hi = [max(hi[0], x), max(hi[1], y)]
                        for k in hit: hit[k] += a8[int((y*k % 1)*255.9)*256+int((x*k % 1)*255.9)] > 90
                    f = max(hit, key=hit.get); log(f'     {src} {key} tris {n} uv {[round(v, 2) for v in lo+hi]} cover { {k: round(v/max(1, c), 2) for k, v in hit.items()} } -> {f}')
                    if f != 1: fx(GU, 'scalemeshuvs')(m, 0, unreal.Vector2D(f, f), unreal.Vector2D(0, 0), unreal.GeometryScriptMeshSelection())
                else:
                    k = {'FrostBark': 5., 'FrostRock': 7.}[mat]; k = k if f > 1 or mat == 'FrostRock' else 1/k if f < 1 else 1.; log(f'     {src} {key} tris {n} tiling {k}'); fx(GU, 'scalemeshuvs')(m, 0, unreal.Vector2D(k, k), unreal.Vector2D(0, 0), unreal.GeometryScriptMeshSelection())
                fx(GMt, 'clearmaterialids')(m, len(mats)); mats.append(mat); GB.append_mesh(whole, m, unreal.Transform(), True)
            b = fx(GQ, 'getmeshboundingbox')(whole); k = size
            if fit: k = fit/max(b.max.x-b.min.x, b.max.y-b.min.y); c = (b.min+b.max)*.5; fx(GT, 'translatemesh')(whole, unreal.Vector(-c.x, -c.y, -b.min.z-(b.max.z-b.min.z)*.12))
            if k != 1: fx(GT, 'scalemesh')(whole, unreal.Vector(k, k, k), unreal.Vector(0, 0, 0))
            make_sm(whole, '/Game/Mesh/SM_'+out, mats, shape='VOXELIZE' if len(mats) > 1 and size == 1 else 'PRESERVE_AREA' if 'Rock' not in out else 'NONE')
        step('/Game/Mesh/SM_'+out, (src, str(cut), size, fit, 1), go)
    for k in 'ABCEF': frost('Hemlock_'+k, 'Hemlock_'+k, (('Leafs', 'FrostLeaf'), ('Bark', 'FrostBark')))
    frost('Hemlock_D', 'Hemlock_S', (('Leafs', 'FrostLeaf'), ('Bark', 'FrostBark')), .42)
    for k in 'ABCD': frost('Bush_'+k, 'Bush_'+k, (('Leafs', 'FrostVeg'), ('Bark', 'FrostBark')), .66); frost('Fern_'+k, 'FFern_'+k, (('Leafs', 'FrostVeg'),), 1.02)
    for k in 'ABCDEF': frost('Rock_'+k, 'FRock_'+k, (('', 'FrostRock'),), 1., 150)
    def mossy():
        d = '/Game/Mesh/SM_MossyRock'; 
        if EAL.does_asset_exist(d): EAL.delete_asset(d)
        s = EAL.duplicate_asset('/Game/Megascans/3D_Assets/Mossy_Rock_ulldfii/S_Mossy_Rock_ulldfii_lod3_Var1', d); s.set_material(0, load('/Game/Mat/M_MossyRock')); b = s.get_bounding_box(); log(f'     mossy rock box {b.min.to_tuple()} {b.max.to_tuple()} tris {s.get_num_triangles(0)}')
    step('/Game/Mesh/SM_MossyRock', 3, mossy)
    def take(src, out, names):
        def go():
            d = '/Game/Mesh/SM_'+out
            if EAL.does_asset_exist(d): EAL.delete_asset(d)
            a = EAL.duplicate_asset(src, d); ms = list(a.static_materials); old = [str(x.material_slot_name) for x in ms]; nw = names(old)
            if len(nw) != len(old): raise RuntimeError(f'{out} slots {old}')
            if out[0] == 'S' and out[1].isupper(): a.get_editor_property('body_setup').set_editor_property('collision_trace_flag', unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE)
            a.set_editor_property('static_materials', [unreal.StaticMaterial(material_interface=load('/Game/Mat/M_'+x), material_slot_name=x) for x in nw]); log(f'     {out} {list(zip(old, nw))} tris {a.get_num_triangles(0)}')
        step('/Game/Mesh/SM_'+out, (src, out, 4), go)
    for n, q in SCAN.items(): take(q[0], 'S'+n, lambda o, n=n: ['S'+n]*len(o))
    CAR = (('carpaint', 'CarPaint'), ('gloss', 'CarGloss'), ('license', 'CarPlate'), ('rubber', 'CarRubber'), ('tire', 'CarRubber'), ('steel', 'CarChrome'), ('mirror', 'CarChrome'), ('chrome', 'CarChrome'), ('rim', 'CarChrome'), ('interior', 'CarSeat'), ('light', 'Glow'), ('', 'CarBlack')); V = '/Game/Vehicle/vehTruck_vehicle04/Mesh/'
    for a_, b_ in (('Frame', 'TruckFrame'), ('Frame_Interior', 'TruckInside'), ('Door_Front_L', 'TruckDoorL'), ('Door_Front_R', 'TruckDoorR'), ('Headlight_L', 'TruckHeadL'), ('Headlight_R', 'TruckHeadR'), ('Taillight_L', 'TruckTailL'), ('Taillight_R', 'TruckTailR'), ('Steering_Wheel', 'TruckWheel'), ('Wheel_Front_L', 'TruckFL'), ('Wheel_Front_R', 'TruckFR'), ('Wheel_Rear_L', 'TruckRL'), ('Wheel_Rear_R', 'TruckRR')):
        if EAL.does_asset_exist(f'{V}SM_{a_}_vehTruck_vehicle04'): take(f'{V}SM_{a_}_vehTruck_vehicle04', b_, lambda o: [next(b for a, b in CAR if a in x.lower()) for x in o])
        else: ERR.append(b_); log('missing part '+b_)
    take(V+'SM_vehTruck_vehicle04', 'Truck', lambda o: [next(b for a, b in CAR if a in x.lower()) for x in o])
    take(V+'Transparent/SM_All_Trans_vehTruck_vehicle04', 'TruckGlass', lambda o: ['CarRed' if 'red' in x.lower() else 'CarAmber' if 'amber' in x.lower() or 'orange' in x.lower() else 'Glass' for x in o])
    take(KT+'Maple_Red/Mesh/Tree_Maple_Red_A', 'Bare_A', lambda o: ['MapCap' if 'Cap' in x else 'MapBark' for x in o]); take(KT+'Maple_Sugar/Mesh/Tree_Maple_B', 'Bare_B', lambda o: ['SugKnot' if 'Knot' in x else 'SugBough' if 'Bough' in x else 'SugTrunk' for x in o])
    poly(fx)
    def quad():
        m = unreal.DynamicMesh(); add_part(m, [0, -.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5], [1, 0, 0]*4, [0, 1, 1, 1, 1, 0, 0, 0], [1.]*16, [0, 1, 2, 0, 2, 3], 0, 2, 0); make_sm(m, '/Game/Mesh/SM_Quad', ['Spark'], nanite=False)
    step('/Game/Mesh/SM_Quad', 3, quad)
def terrain():
    S = 520; src = ROOT + '/Content/Data/height.bin'; sig = fhash(src); n = S+1
    H = array.array('f'); H.frombytes(open(src, 'rb').read()); tr = array.array('f'); raw = open(RAW + '/dtrail.npy', 'rb').read(); tr.frombytes(raw[len(raw)-4*n*n:]); cv = open(ROOT + '/Content/Data/cover.bin', 'rb').read(); W = json.load(open(ROOT + '/Content/Data/world.json'))['meta']['water']/100; TILE = 65
    for ti in range(8):
        for tj in range(8):
            p = f'/Game/Mesh/Terrain/SM_T_{ti}_{tj}'
            def go():
                bf = unreal.GeometryScriptSimpleMeshBuffers(); V, N, U, C, T = [], [], [], [], []
                for i in range(ti*TILE, (ti+1)*TILE+1):
                    for j in range(tj*TILE, (tj+1)*TILE+1):
                        q = i*n+j; z = H[q]; V.append(V3((i-260)*100., (j-260)*100., z*100.)); a = H[min(i+1, S)*n+j]-H[max(i-1, 0)*n+j]; b = H[i*n+min(j+1, S)]-H[i*n+max(j-1, 0)]; k = (a*a/4+b*b/4+1)**-.5; N.append(V3(-a/2*k, -b/2*k, k)); U.append(V2(i*1., j*1.)); d = tr[q]; t = max(0., min(1., (1.9-d)/1.3)); C.append(LC(t, max(0., min(1., (d-1.2)/2.5)), max(0., min(1., (W+.32-z)/.4)), cv[q*3]/255.))
                w = TILE+1
                for i in range(TILE):
                    for j in range(TILE): a = i*w+j; T.append(IV(a, a+w+1, a+w)); T.append(IV(a, a+1, a+w+1))
                bf.vertices, bf.normals, bf.uv0, bf.vertex_colors, bf.triangles = V, N, U, C, T; m = unreal.DynamicMesh(); GB.append_buffers_to_mesh(m, bf, 0, True); make_sm(m, p, ['Terrain'], collide=True, shape='NONE', fallback=1.)
            step(p, (sig, fhash(ROOT + '/Content/Data/cover.bin'), 9), go)
# ---------------------------------------------------------------- creatures and sounds
def creatures():
    import lzma  # the biggest creature travels in pieces
    d = RAW + '/fbx_parts'; whole = {}
    for f in sorted(os.listdir(d)) if os.path.isdir(d) else []: whole.setdefault(f.rsplit('.xz.', 1)[0], []).append(f'{d}/{f}')
    for n, ps in whole.items():
        b = lzma.decompress(b''.join(open(q, 'rb').read() for q in ps)); q = f'{RAW}/fbx/{n}'
        if not os.path.exists(q) or open(q, 'rb').read() != b: open(q, 'wb').write(b); log(f'     joined {n}, {len(b)//1000000} MB')
    for f in sorted(os.listdir(RAW + '/fbx')):
        n = f[:-4]; p = f'/Game/Creature/SK_{n}'
        def go():
            for q in (p, p+'_Skeleton', p+'_PhysicsAsset'):
                if EAL.does_asset_exist(q): EAL.delete_asset(q)
            ui = unreal.FbxImportUI(); ui.import_mesh = True; ui.import_as_skeletal = True; ui.mesh_type_to_import = unreal.FBXImportType.FBXIT_SKELETAL_MESH; ui.import_materials = False; ui.import_textures = False; ui.import_animations = False; ui.create_physics_asset = False; sd = ui.skeletal_mesh_import_data; sd.vertex_color_import_option = unreal.VertexColorImportOption.REPLACE; sd.normal_import_method = unreal.FBXNormalImportMethod.FBXNIM_IMPORT_NORMALS if n.startswith(('Bird', 'Sasquatch', 'Wendigo')) else unreal.FBXNormalImportMethod.FBXNIM_COMPUTE_NORMALS
            imp(f'{RAW}/fbx/{f}', '/Game/Creature', 'SK_'+n, ui); sk = load(p)
            if not isinstance(sk, unreal.SkeletalMesh): raise RuntimeError(f'imported as {sk}; folder has {EAL.list_assets("/Game/Creature")}')
            ms = sk.get_editor_property('materials'); out = []; bird = n.startswith('Bird')
            for m in ms:
                s = str(m.material_slot_name).split('.')[0]; s = dict(ScanHead='ApeHead', ScanBody='ApeBody', Eye='EyeApe', Fur='FurApe', Bone='Maw').get(s, s) if n == 'Sasquatch' else dict(ScanBody='ScanDry', Bone='OldBone').get(s, s) if n == 'Wendigo' else s; k = ('BirdSkin' if s == 'Skin' else s) if bird else s; mi = load('/Game/Mat/M_'+k); out.append(unreal.SkeletalMaterial(material_interface=mi, material_slot_name=s)); 
                if not mi: raise RuntimeError('no material for slot '+s)
            sk.set_editor_property('materials', out); sl = sk.get_editor_property('skeleton')
            if not sl or not EAL.save_loaded_asset(sl, False): raise RuntimeError('skeleton not saved')
            b = sk.get_bounds(); log(f'     {n} size cm {tuple(round(x*2) for x in b.box_extent.to_tuple())} at {tuple(round(x) for x in b.origin.to_tuple())} slots {[str(m.material_slot_name) for m in ms]}')
        step(p, (fhash(f'{RAW}/fbx/{f}'), 8 if f.startswith('Bird') else 10 if n in ('Sasquatch', 'Wendigo') else 7), go)
def ranger():
    """the driver: the crowd's meshes and movements, copied into the game's own folder with the game's own materials"""
    N = '/Game/Crowd/Character/Male/NormalWeight/Meshes/m_tal_nrw_'; A = '/Game/Crowd/Character/Anims/'
    if not EAL.does_asset_exist('/Game/Character/Shared/Skeleton/SK_Base'): log('no driver yet'); return
    FACE = lambda n: 'RangerEye' if n.startswith(('eyeLeft', 'eyeRight')) else 'RangerTeeth' if n.startswith('teeth') else 'RangerHead' if n.startswith('head') else 'RangerNone'
    for src, out, pick in ((N+'buttonDown', 'RangerShirt', lambda n: 'RangerShirt'), (N+'slacks_belt', 'RangerSlacks', lambda n: 'RangerBelt' if 'Belt' in n else 'RangerSock' if 'Sock' in n else 'RangerSlacks'), (N+'oxfords', 'RangerShoes', lambda n: 'RangerShoe'), (N+'body', 'RangerBody', lambda n: 'RangerHand'), ('/Game/Crowd/Character/Male/m_006/Face/m_006_nrw_FaceMesh', 'RangerFace', FACE)):
        def go():
            d = '/Game/Ranger/SK_'+out
            if EAL.does_asset_exist(d): EAL.delete_asset(d)
            m = EAL.duplicate_asset(src, d); m.set_editor_property('materials', [unreal.SkeletalMaterial(material_interface=load('/Game/Mat/M_'+pick(str(q.material_slot_name))), material_slot_name=q.material_slot_name) for q in m.materials])
            for k, v in (('post_process_anim_blueprint', None), ('lod_settings', None), ('physics_asset', None), ('default_animating_rig', None)):
                try: m.set_editor_property(k, v)
                except Exception as e: log(f'     {out} {k}: {str(e)[:120]}')
            log(f'     {out} skeleton {m.skeleton.get_path_name()} lods {m.get_num_lods() if hasattr(m, "get_num_lods") else "?"}')
        step('/Game/Ranger/SK_'+out, (src, out, 2), go)
    for src, out in ((A+'Interacts/VehTruck_Vehicle04_Exit', 'RangerExit'), (A+'Interacts/VehTruck_Vehicle04_Loop', 'RangerDrive')):
        def go():
            d = '/Game/Ranger/A_'+out
            if EAL.does_asset_exist(d): EAL.delete_asset(d)
            m = EAL.duplicate_asset(src, d); m.set_editor_property('enable_root_motion', False); m.set_editor_property('force_root_lock', False); log(f'     {out} {unreal.AnimationLibrary.get_sequence_length(m):.2f} s')
        step('/Game/Ranger/A_'+out, (src, 2), go)
def sounds():
    for f in sorted(os.listdir(RAW + '/audio')):
        n = f[:-4]; p = '/Game/Audio/S_' + n; lp = n.startswith(('Amb_', 'Mus_')) or n.endswith('Loop') or n in ('Storm_Wind', 'Storm_Leaves', 'Storm_Rain', 'Storm_Drizzle', 'FlareBurn', 'TapeMast', 'RadioStatic', 'Heartbeat', 'Breath')
        def go(): s = imp(f'{RAW}/audio/{f}', '/Game/Audio', 'S_'+n); s.set_editor_property('looping', lp); s.set_editor_property('virtualization_mode', unreal.VirtualizationMode.PLAY_WHEN_SILENT if lp else unreal.VirtualizationMode.DISABLED)
        step(p, (fhash(f'{RAW}/audio/{f}'), lp, 2), go)
def assign():
    """slot names are material names: put the right material in every slot, whenever the mesh was built"""
    k = 0
    for p in EAL.list_assets('/Game/Mesh', True, False)+EAL.list_assets('/Game/Creature', True, False):
        if '/SM_Lever.' in p: continue # an old piece nothing uses
        a = load(p); sm = isinstance(a, unreal.StaticMesh)
        if not sm and not isinstance(a, unreal.SkeletalMesh): continue
        ms = list(a.get_editor_property('static_materials' if sm else 'materials')); bad = False; out = []
        for m in ms:
            s = str(m.material_slot_name).split('.')[0]; s = 'BirdSkin' if s == 'Skin' and 'Bird_' in p else s; want = m.material_interface if 'MossyRock' in p else load('/Game/Mat/M_'+s)
            if not want: ERR.append(f'{p} slot {s}'); log(f'no material for {p} slot {s}'); want = m.material_interface
            bad |= want != m.material_interface; out.append((unreal.StaticMaterial if sm else unreal.SkeletalMaterial)(material_interface=want, material_slot_name=m.material_slot_name))
        if bad: a.set_editor_property('static_materials' if sm else 'materials', out); EAL.save_asset(p, False); k += 1
    log(f'materials put right on {k} meshes')
def level():
    p = '/Game/Maps/Forest'
    def go():
        U = unreal.EditorLoadingAndSavingUtils; w = U.new_blank_map(False)
        if not U.save_map(w, p): raise RuntimeError('map did not save')
        unreal.AssetRegistryHelpers.get_asset_registry().scan_paths_synchronous(['/Game/Maps'], True)
    step(p, 2, go)
if __name__ == '__main__' or True:
    reg = unreal.AssetRegistryHelpers.get_asset_registry(); reg.scan_paths_synchronous(['/ProceduralVegetationEditor', '/Game'], True); t0 = time.time()
    for fn in (textures, mats, meshes, terrain, creatures, ranger, assign, sounds, level):
        log(f'== {fn.__name__}')
        if fn in (meshes, terrain, creatures) and any('/Mat/' in e for e in ERR): log('skipped: materials have to work first'); continue
        try: fn()
        except Exception: ERR.append(fn.__name__); log(traceback.format_exc())
    if not os.path.exists(ROOT+'/Scan/p_VehTruck_Vehicle04_Exit.json'):  # the man at the wheel: fetched once
        try:
            sys.path.insert(0, ROOT+'/Tools'); import scan_people; log('== people')
            if scan_people.run(): log('files copied, once more'); LOG.close(); raise SystemExit
        except Exception: log(traceback.format_exc())
    log(f'{"DONE" if not ERR else "DONE WITH PROBLEMS: " + ", ".join(ERR)} in {time.time()-t0:.0f}s'); LOG.close()
