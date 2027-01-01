import sys, importlib, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import build as B, forge
n, mode = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'fast'; B.setup(False); BEAST = n in ('magaryu', 'hihio', 'onikama'); d = getattr(importlib.import_module('beasts' if BEAST else n), n); os.makedirs('out', exist_ok=True)
FACE = mode == 'face'; mode = 'fast' if FACE else mode
views = ((.62, -1, .12), (-.75, 1, .18))
Z = dict(zoom=3.1, at=dict(magaryu=(0, -1.3, 6.3), hihio=(0, -1.1, 5.5), onikama=(0, -.6, 6.1), raiko=(0, 0, 6.2), tetsuoni=(0, -.8, 5.5), kitsunebi=(0, -.3, 6.3))[n]) if FACE else {}
if FACE: views = ((.55, -1, .1),)
if BEAST: B.creature(n, d(), 'out', fast=mode == 'fast', pics=f'out/{n}{"" if mode == "fast" else "_full"}.png', blend=None if mode == 'fast' else f'out/{n}.blend', H=9 if n == 'magaryu' else 8, samples=14, res=(900, 880), views=views, **Z)
elif mode == 'fast': forge.machine(n, d, 'out', fast=True, pics=f'out/{n}.png', H=float(sys.argv[3]) if len(sys.argv) > 3 else 8, samples=12, res=(800, 880), views=views, **Z)
else: forge.machine(n, d, 'out', pics=f'out/{n}_full.png', blend=f'out/{n}.blend', H=8, views=views, **Z)
