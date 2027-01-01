"""Makes the nine titans for TONNAGE in Blender 5.3.

In Blender: open the Scripting tab, open this file, press Run (the triangle).
It starts a second, hidden Blender that does the work, so your window stays free.
Results land next to this file: blends/ (open these), game/ (what the game loads), pictures/, progress.txt
"""
import bpy, os, sys, subprocess
HERE = os.path.dirname(os.path.abspath(globals().get('__file__') or bpy.context.space_data.text.filepath))
if not os.path.exists(os.path.join(HERE, 'kaiju.py')): HERE = os.path.dirname(bpy.path.abspath(bpy.context.space_data.text.filepath))
if '--worker' not in sys.argv:
    log = open(os.path.join(HERE, 'progress.txt'), 'w'); subprocess.Popen([bpy.app.binary_path, '-b', '--factory-startup', '-P', os.path.join(HERE, 'make_titans.py'), '--', '--worker'], stdout=log, stderr=subprocess.STDOUT, creationflags=0x08000000 if os.name == 'nt' else 0); print('Making the titans. Watch progress.txt')
else:
    sys.path.insert(0, HERE); import traceback, time, build, kaiju, mechs
    SIZE, FINE = int(os.environ.get('SIZE', 2048)), int(os.environ.get('FINE', 2)); t = time.time()
    for d in ('blends', 'game', 'pictures'): os.makedirs(os.path.join(HERE, d), exist_ok=True)
    P = lambda d, n, e: os.path.join(HERE, d, n + e)
    for n in (os.environ.get('ONLY') or 'caldera mossback squall longshore undertow margaret kestrel fivefold timberjack').split():
        try:
            build.setup(True)
            if hasattr(kaiju, n): build.creature(n, getattr(kaiju, n)(), P('game', '', ''), SIZE, fine=FINE, pics=P('pictures', n, '.png'), blend=P('blends', n, '.blend'))
            else: mechs.machine(n, P('game', '', ''), SIZE, pics=P('pictures', n, '.png'), blend=P('blends', n, '.blend'), samples=2)
            build.log('DONE', n, f'{time.time()-t:.0f}s')
        except Exception: traceback.print_exc(); build.log('FAILED', n)
    build.log('ALL FINISHED', f'{time.time()-t:.0f}s')
