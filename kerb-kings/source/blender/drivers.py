"""Eight animal drivers, modelled as smooth blobs: a head that turns, and a suited body holding the wheel. Forward is +y."""
from kit import *
def hexc(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], 'f')
def sym(f): return [f(1), f(-1)]
def mixc(C, c, w): return C * (1 - w[:, None]) + np.asarray(c, 'f') * w[:, None]
def step(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
DARK = hexc('#17120f'); LO, HI = (-.48, -.40, -.34), (.48, .52, .62)

LIDS = Part()
def eye(p, x, y, z, r, iris, tilt=0, lid=None, out=.10, half=False):
    """Glossy eyeball with iris, pupil, catchlight and a lid in the fur colour."""
    for s in (1, -1):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=20, radius=r); me = bpy.data.meshes.new('e'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('e', me); bpy.context.scene.collection.objects.link(o); P, N, T = arrays(o, 180); bpy.data.objects.remove(o)
        look = np.array([s * out * .55, 1, .06]); look /= np.linalg.norm(look); a = (N @ look); C = np.tile(np.array([.95, .94, .9], 'f'), (len(P), 1)); C = mixc(C, hexc(iris), step(.70, .74, a)); C = mixc(C, hexc(iris) * .45, step(.70, .73, a) * (1 - step(.76, .82, a))); C = mixc(C, DARK * .3, step(.83, .86, a))
        hl = np.array([s * out * .55 - .26, .9, .36]); hl /= np.linalg.norm(hl); C = mixc(C, (1, 1, 1), step(.972, .982, N @ hl)); G = np.zeros((len(P), 4), 'f'); G[:, 0] = .06; G[:, 3] = step(.972, .982, N @ hl) * .25
        p.raw(P + np.array([s * x, y, z], 'f'), N, srgb(C), G, T)
        if lid is not None: # a closed lid, kept apart so the game can blink it
            k = N[:, 1] > -.25; tt = T[k[T].all(1)]; LIDS.raw(P * 1.13 + np.array([s * x, y, z], 'f'), N, mixc(np.tile(srgb(lid), (len(P), 1)), (.02, .012, .01), 1 - step(.03, .09, abs(N[:, 2] + .25 - .2 * N[:, 0] ** 2))), np.tile(np.array([.7, 0, 0, 0], 'f'), (len(P), 1)), tt)
        if lid is not None:
            R = Matrix.Rotation(math.radians(-16), 4, 'X') @ Matrix.Rotation(math.radians(-s * tilt * 1.5), 4, 'Y'); M = np.array(R)[:3, :3]; keep = N @ M[2] > (.44 if not half else .16); t = T[keep[T].all(1)]; p.raw(P * 1.10 + np.array([s * x, y, z], 'f'), N, np.tile(srgb(lid), (len(P), 1)), np.tile(np.array([.7, 0, 0, 0], 'f'), (len(P), 1)), t)

def goggles(p, y, z, w=.135, r=.095, head=.30, up=28, strap='#2a1c14', zs=.20):
    """Racing goggles pushed up on the forehead."""
    A = Matrix.Translation((0, y, z)) @ Matrix.Rotation(math.radians(up), 4, 'X')
    for s in (1, -1):
        ring = [A @ Vector((s * w + math.cos(a) * r * 1.12, -abs(math.cos(a)) * .012, math.sin(a) * r)) for a in np.linspace(0, 2 * math.pi, 33)]; p.add(tube(ring, .020, 8, False), 'chrome'); ring = [A @ Vector((s * w + math.cos(a) * r * 1.12, -.022, math.sin(a) * r)) for a in np.linspace(0, 2 * math.pi, 33)]; p.add(tube(ring, .026, 8, False), 'leather')
        o = lathe([(-.005, r * 1.0), (.018, r * .75), (.028, r * .35), (.03, 0)], 32, 'y'); o.data.transform(A @ Matrix.Translation((s * w, 0, 0)) @ Matrix.Diagonal((1.12, 1, 1, 1))); p.add(o, (.10, .16, .20, .05, .55, 0, 0))
    p.add(tube([A @ Vector((-.045, .004, 0)), A @ Vector((0, .012, .006)), A @ Vector((.045, .004, 0))], .016, 8), 'chrome')

def strap(p, prims, z0, tilt, y0=.0):
    """A band that hugs the skull behind the goggles."""
    pts = []
    for a in np.linspace(math.radians(62), math.radians(478 - 180), 30):
        d = np.array([math.cos(a - math.pi / 2 + math.pi / 2) * 1.0, math.sin(a), 0]); q = np.array([0, y0, z0]); lo, hi = 0, .6
        d = np.array([math.sin(a), math.cos(a), 0]); dz = tilt * math.cos(a); k = lambda t: q + d * t + np.array([0, 0, dz * t])
        for _ in range(18):
            m = (lo + hi) / 2
            if field(k(m)[None].astype('f'), prims)[0][0] < .004: lo = m
            else: hi = m
        pts.append(k(lo))
    v, f = [], []
    for i, c in enumerate(pts):
        for h, o in ((-.028, .0), (-.024, .012), (.024, .012), (.028, 0)): r = np.array([c[0], c[1] - y0, 0]); r /= np.linalg.norm(r); v.append(c + r * o + np.array([0, 0, h]))
    for i in range(len(pts) - 1): f += [(i * 4 + k, i * 4 + k + 1, i * 4 + 5 + k, i * 4 + 4 + k) for k in range(3)]
    o = obj_from(v, f); bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table(); c = bm.faces[1]; flip = c.normal.dot(c.calc_center_median() - Vector((0, y0, z0))) < 0
    if flip: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(o.data); bm.free(); p.add(o, 'leather')

def whisk(p, x, y, z, n=3, l=.17, c=(.95, .93, .88)):
    for s in (1, -1):
        for i in range(n): a = (i - 1) * .22; p.add(tube([(s * x, y, z + i * .014 - .014), (s * (x + l * .5), y + .015, z + a * .09 + .004), (s * (x + l), y - .03, z + a * .22)], [.0035, .0026, .001], 5), (*c, .6, 0, 0, 0))

def zizi():
    f, w, ins = hexc('#e9a45c'), hexc('#fff3e0'), hexc('#e58c86'); S = [ball((0, 0, .02), (.265, .25, .235), f), ball((0, .17, -.06), (.165, .16, .115), w, k=.09), bone((0, .24, -.055), (0, .375, -.05), .075, .036, w, .06)] + sym(lambda s: ball((s * .17, .08, -.09), (.12, .12, .10), w, k=.07))
    S += sym(lambda s: bone((s * .19, -.02, .16), (s * .335, -.05, .50), .125, .022, f, .05, (1, .34, 1), (0, 0, s * -14))); nose = [ball((0, .405, -.030), (.038, .03, .028), DARK, k=.01)]
    def paint(P, N, C):
        for s in (1, -1): a = np.array([s * .19, -.02, .16]); b = np.array([s * .335, -.05, .5]); t = np.clip(((P - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); q = np.linalg.norm((P - a - t[:, None] * (b - a)) * [1, .2, 1], axis=1) / (.125 - .105 * t); C = mixc(C, ins, step(.30, .55, N[:, 1]) * (1 - step(.52, .74, q)) * (P[:, 2] > .2)); C = mixc(C, f * .35, step(.86, .99, t) * (abs(P[:, 0]) > .2) * (P[:, 2] > .3))
        C = mixc(C, f * .5, (1 - step(.02, .07, abs(P[:, 0]))) * step(.02, -.08, P[:, 1]) * .8); C = mixc(C, f * .62, step(-.1, -.5, N[:, 1]) * (abs(P[:, 0]) > .15) * (P[:, 2] > .18)); C = mixc(C, w, step(-.02, -.12, P[:, 2]) * step(.0, -.1, P[:, 1]) * .7)
        return mixc(C, f * .55, (1 - step(.0, .05, abs(abs(P[:, 0]) - .09 - (.20 - P[:, 1]) * .1))) * step(.15, .2, P[:, 1]) * step(-.05, 0, P[:, 2]) * (1 - step(.02, .07, P[:, 2])) * .6)
    p = blob(S, LO, (.48, .52, .62), .011, 9000, paint); blob(nose, (-.1, .3, -.1), (.1, .5, .05), .006, 500, None, .2, part=p); eye(p, .112, .195, .045, .064, '#7a3d10', -10, f * .85); whisk(p, .06, .33, -.06); return p, S, (0, 0, 54)
def otto():
    f, m, i = hexc('#7a4a2a'), hexc('#d3a777'), hexc('#a5704a'); S = [ball((0, 0, .02), (.30, .27, .265), f), ball((0, .21, -.075), (.145, .145, .11), m, k=.07), ball((0, .28, -.13), (.09, .09, .06), m, k=.05)] + sym(lambda s: ball((s * .19, .06, -.10), (.13, .13, .11), f, k=.07)) + sym(lambda s: ball((s * .225, -.03, .235), (.105, .05, .105), f, k=.03))
    def paint(P, N, C):
        for s in (1, -1): d = np.linalg.norm((P - [s * .225, .02, .235]) * [1, .3, 1], axis=1); C = mixc(C, i, (1 - step(.055, .078, d)) * step(.3, .6, N[:, 1]))
        return mixc(C, DARK * 1.5, (1 - step(.004, .010, abs(P[:, 0]))) * step(.28, .31, P[:, 1]) * (P[:, 2] < -.05))
    p = blob(S, LO, HI, .011, 7000, paint); blob([ball((0, .345, -.028), (.062, .038, .043), DARK, k=.01)], (-.1, .25, -.1), (.1, .42, .05), .006, 600, None, .18, part=p); eye(p, .115, .215, .055, .056, '#3a2110', 8, f * .8); return p, S, (0, 0, 55)
def pesto():
    f, b, t = hexc('#49b32c'), hexc('#e6edb0'), hexc('#1d7a2b'); S = [ball((0, .01, -.03), (.33, .27, .20), f), ball((0, .10, -.11), (.29, .23, .11), b, k=.05)] + sym(lambda s: ball((s * .175, .09, .165), (.115, .11, .115), f, k=.05))
    def paint(P, N, C):
        z = -.055 + .10 * (P[:, 0] / .3) ** 2; mouth = (1 - step(.004, .011, abs(P[:, 2] - z))) * step(.10, .16, P[:, 1]) * (abs(P[:, 0]) < .27); C = mixc(C, b, (1 - step(-.07, -.055, P[:, 2] - .10 * (P[:, 0] / .3) ** 2)) * step(-.1, .1, P[:, 1])); C = mixc(C, DARK, mouth)
        for x, y, r in ((.10, -.12, .05), (-.15, -.10, .06), (.0, -.20, .05), (.22, -.06, .04), (-.05, -.03, .035)): C = mixc(C, t, (1 - step(r * .7, r, np.hypot(P[:, 0] - x, P[:, 1] - y))) * (N[:, 2] > .1) * .8)
        for s in (1, -1): C = mixc(C, DARK, 1 - step(.008, .013, np.hypot(P[:, 0] - s * .035, P[:, 2] - .035) + (P[:, 1] < .1) * 1))
        return C
    p = blob(S, LO, HI, .011, 7000, paint, .28); eye(p, .18, .135, .185, .090, '#f2b21a', 0, f * .85, .30); return p, S, (.02, .11, 62)
def duke():
    f, w, sk = hexc('#c98d4f'), hexc('#fbf3e6'), hexc('#8a5a4a'); S = [ball((0, 0, .03), (.30, .26, .24), f), ball((0, .18, -.06), (.17, .13, .11), w, k=.06)] + sym(lambda s: ball((s * .095, .225, -.115), (.105, .095, .105), w, k=.025)) + sym(lambda s: ball((s * .21, .08, -.12), (.13, .13, .13), f, k=.06)) + [ball((0, .235, -.185), (.13, .08, .055), w, k=.03), ball((0, .185, .035), (.10, .09, .045), f, k=.03)] + sym(lambda s: bone((s * .20, -.01, .22), (s * .33, .04, .19), .075, .035, f * .7, .03, (1, .5, 1)))
    def paint(P, N, C): C = mixc(C, w, (1 - step(.03, .055, abs(P[:, 0]))) * step(0, .1, P[:, 1])); C = mixc(C, sk, (1 - step(.0, .009, abs(P[:, 2] - .045 - .25 * abs(P[:, 0])))) * step(.16, .2, P[:, 1]) * (abs(P[:, 0]) < .1) * .6); return mixc(C, DARK * 2, (1 - step(.004, .009, abs(P[:, 2] + .165 - .9 * P[:, 0] ** 2))) * step(.2, .24, P[:, 1]) * (abs(P[:, 0]) < .16) * .8)
    p = blob(S, LO, HI, .011, 8000, paint); blob([ball((0, .318, -.025), (.065, .035, .042), DARK, k=.01)], (-.1, .2, -.1), (.1, .4, .05), .006, 600, None, .18, part=p); eye(p, .125, .205, .055, .056, '#5a3315', -14, f * .75, half=True)
    for s in (1, -1): p.add(lathe([(0, .020), (.03, .015), (.058, .003), (.06, 0)], 10, 'z'), 'white'); p.P[-1] = p.P[-1] + np.array([s * .085, .285, -.165], 'f')
    return p, S, (0, 0, 54)
def nami():
    f, w = hexc('#5b86a8'), hexc('#f2f6f8'); S = [ball((0, -.02, .02), (.275, .28, .235), f), bone((0, .06, .0), (0, .345, .045), .21, .07, f, .08), ball((0, .09, -.10), (.215, .20, .115), w, k=.05), bone((0, -.06, .18), (0, -.20, .47), .12, .012, f, .04, (.26, 1, 1))] + sym(lambda s: bone((s * .22, -.05, -.06), (s * .42, -.18, -.10), .08, .015, f, .04, (1, 1, .3)))
    def paint(P, N, C):
        C = mixc(C, w, (1 - step(-.05, -.02, P[:, 2] - .0 - .12 * np.maximum(P[:, 1] - .1, 0))) * (abs(P[:, 0]) < .30)); m = -.10 + .9 * P[:, 0] ** 2; C = mixc(C, hexc('#7c1f2a'), (1 - step(.014, .020, abs(P[:, 2] - m))) * step(.12, .17, P[:, 1]) * (abs(P[:, 0]) < .19))
        for g in range(3): C = mixc(C, f * .5, (1 - step(.004, .009, abs(P[:, 1] + .03 + g * .045 - P[:, 2] * .2))) * (abs(P[:, 0]) > .18) * (P[:, 2] < .05) * (P[:, 2] > -.10))
        return C
    p = blob(S, LO, HI, .011, 8000, paint, .35)
    for s in (1, -1):
        for i in range(6): x = s * (.015 + i * .027); y = .6; q = field(np.stack([np.full(60, x), np.linspace(.1, .4, 60), np.full(60, -.088 + .9 * x * x)], 1).astype('f'), S)[0]; y = np.linspace(.1, .4, 60)[np.argmax(q > 0)]; o = lathe([(0, .0125), (-.030, .001), (-.031, 0)], 6, 'z'); p.add(o, 'white'); p.P[-1] = p.P[-1] + np.array([x, y - .004, -.082 + .9 * x * x], 'f')
    eye(p, .165, .135, .065, .060, '#0d1a26', -14, f * .8, .5); return p, S, (0, 0, 50)
def mochi():
    f, w, k_ = hexc('#f28a1e'), hexc('#fff6ea'), hexc('#1a1210'); S = [ball((0, 0, .02), (.295, .255, .245), f), ball((0, .20, -.07), (.10, .11, .075), w, k=.05)] + sym(lambda s: ball((s * .062, .235, -.085), (.082, .075, .062), w, k=.025)) + sym(lambda s: ball((s * .21, .06, -.10), (.125, .125, .11), w, k=.06)) + [ball((0, .21, -.155), (.075, .07, .045), w, k=.03)] + sym(lambda s: ball((s * .205, -.02, .235), (.095, .05, .10), f, k=.035))
    def paint(P, N, C):
        x, y, z = P.T; ax = abs(x); st = 0
        for c, l in ((.0, .028), (.085, .024), (.165, .020)): st = np.maximum(st, (1 - step(l * .55, l, abs(ax - c - .03 * np.sin(z * 30)))) * step(.10, .17, z) * (1 - step(.30, .34, z)) * (y > -.2))
        for c in (-.11, -.03, .05): st = np.maximum(st, (1 - step(.011, .021, abs(z - c - .35 * (ax - .2)))) * step(.20, .235, ax) * (y < .17) * (z < .15))
        for c in (-.06, .05, .16): st = np.maximum(st, (1 - step(.014, .024, abs(z - c - .03 * np.sin(x * 20)))) * step(-.06, -.12, y) * 1.0 if False else 0 * z)
        for c in (-.10, -.02, .06, .14): st = np.maximum(st, (1 - step(.012, .024, abs(z - c - .5 * ax + .03 * np.sin(ax * 40)))) * (y < -.10) * step(.02, .05, ax)); st = np.maximum(st, (1 - step(.018, .03, ax)) * (y < -.08))
        C = mixc(C, w, (1 - step(.055, .075, np.hypot(ax - .115, (z - .115) * 1.5))) * (y > .1)); C = mixc(C, k_, np.clip(st, 0, 1))
        for s in (1, -1): d = np.linalg.norm((P - [s * .205, .03, .24]) * [1, .3, 1], axis=1); C = mixc(C, hexc('#f5b9a8'), (1 - step(.045, .062, d)) * step(.3, .6, N[:, 1])); C = mixc(C, k_, step(.0, -.3, N[:, 1]) * (z > .22) * (ax > .12))
        return C
    p = blob(S, LO, HI, .010, 10000, paint); blob([ball((0, .30, -.033), (.040, .028, .026), hexc('#d9607a'), k=.01)], (-.1, .2, -.1), (.1, .4, .05), .005, 500, None, .2, part=p); eye(p, .118, .205, .045, .064, '#7fb51c', -12, f * .85); whisk(p, .09, .28, -.08); return p, S, (0, 0, 54)
def flip():
    b, w, o_ = hexc('#1c2231'), hexc('#f7f7f4'), hexc('#ff9a1c'); S = [ball((0, 0, .02), (.265, .25, .265), b), ball((0, .05, -.06), (.25, .225, .19), b, k=.05)]; beak = [bone((0, .22, -.035), (0, .375, -.055), .066, .018, o_, .02, (1.35, 1, .7)), bone((0, .21, -.075), (0, .315, -.085), .05, .016, o_ * .85, .008, (1.3, 1, .55))]
    def paint(P, N, C):
        x, y, z = P.T; ax = abs(x); face = np.minimum(np.hypot((ax - .105) / .125, (z - .045) / .135), np.hypot(x / .21, (z + .11) / .12)); C = mixc(C, w, (1 - step(.93, 1.0, face)) * (y > .02)); return mixc(C, hexc('#ffc23a'), (1 - step(.85, 1, np.hypot((ax - .245) / .05, (z + .02) / .085))) * (y > -.1))
    p = blob(S, LO, HI, .011, 7000, paint, .6); blob(beak, (-.14, .1, -.18), (.14, .45, .06), .006, 1800, None, .35, part=p); eye(p, .105, .195, .055, .060, '#274b8a', -8, b * 1.6)
    for i in range(3): p.add(tube([(0, -.02 - i * .02, .27), (.01 * i, -.06 - i * .03, .36 - i * .02), (.02 * i - .02, -.13 - i * .03, .40 - i * .04)], [.022, .014, .002], 7), (*(b * 1.1), .6, 0, 0, 0))
    return p, S, (0, 0, 54)
def ruby():
    f, w, d = hexc('#c24a1d'), hexc('#fff4e6'), hexc('#3b1710'); S = [ball((0, 0, .02), (.29, .25, .235), f), ball((0, .20, -.075), (.105, .12, .075), w, k=.06)] + sym(lambda s: ball((s * .21, .06, -.09), (.13, .125, .11), f, k=.06)) + sym(lambda s: bone((s * .185, -.01, .18), (s * .285, -.02, .345), .095, .035, f, .035, (1, .42, 1)))
    def paint(P, N, C):
        x, y, z = P.T; ax = abs(x); C = mixc(C, d, (1 - step(.05, .10, ax)) * step(-.05, -.15, y) * .75); C = mixc(C, f * 1.35, step(-.1, -.2, y) * step(.14, .2, ax) * .5); C = mixc(C, w, (1 - step(.85, 1, np.hypot((ax - .125) / .06, (z - .135) / .032))) * (y > .05)); C = mixc(C, w, (1 - step(.85, 1, np.hypot((ax - .215) / .075, (z + .06) / .06))) * (y > .0)); C = mixc(C, d, (1 - step(.022, .036, abs(ax - .125 - (-.03 - z) * .28))) * (z < -.005) * (z > -.2) * (y > .05)); C = mixc(C, d, 1 - step(-.20, -.165, z))
        for s in (1, -1): a = np.hypot(ax - .24, z - .26); C = mixc(C, w, step(.35, .6, N[:, 1]) * (1 - step(.075, .095, a)) * (z > .17)); C = mixc(C, d, step(.35, .6, N[:, 1]) * (1 - step(.035, .05, a)) * (z > .17))
        return C
    p = blob(S, LO, HI, .010, 9000, paint); blob([ball((0, .315, -.045), (.042, .03, .028), DARK, k=.01)], (-.1, .2, -.1), (.1, .4, .05), .005, 500, None, .18, part=p); eye(p, .118, .20, .040, .062, '#45200d', -6, f * .8); return p, S, (0, 0, 55)

SKIN = {'zizi': '#e9a45c', 'otto': '#7a4a2a', 'pesto': '#49b32c', 'duke': '#c98d4f', 'nami': '#5b86a8', 'mochi': '#f28a1e', 'flip': '#1c2231', 'ruby': '#3b1710'}
def pose(kind):
    """The same suit with the arms somewhere else: 'cheer' has both fists up, 'throw' flings one arm out, 'hold' braces."""
    a = np.array([1, 1, 1], 'f'); S = [ball((0, -.02, .16), (.225, .165, .24), a, k=.06), ball((0, -.01, .33), (.20, .13, .10), a, k=.08)]; glove = hexc('#2a2a30'); p = Part()
    spots = {'cheer': [((.40, .02, .46), (.36, .08, .74)), ((-.40, .02, .46), (-.36, .08, .74))], 'throw': [((.38, .10, .40), (.60, .22, .60)), ((-.335, .12, .145), (-.165, .36, .155))]}[kind]
    for s, (e, h) in zip((1, -1), spots): S += [bone((s * .20, -.01, .31), e, .085, .070, a, .05), bone(e, h, .070, .056, a, .04)]
    blob(S, (-.72, -.3, -.12), (.72, .5, .9), .014, 4200, None, .7, 2, part=p)
    for s, (e, h) in zip((1, -1), spots):
        h = np.array(h); e = np.array(e); d = (h - e) / np.linalg.norm(h - e); c = h + d * .05; blob([ball(c, (.066, .062, .068), glove, k=.03), bone(h - d * .02, c, .064, .060, glove, .02), bone(c + [s * -.05, .02, 0], c + [s * -.06, .03, .06], .022, .018, glove, .012)], c - .16, c + .16, .009, 800, None, .6, part=p)
        p.add(tube([(s * .10, .10, -.02), (s * .105, .158, .14), (s * .095, .125, .30), (s * .09, .03, .40), (s * .09, -.08, .38)], .016, 6), 'accent')
    p.add(tube([(math.cos(t) * .135, math.sin(t) * .115, .40 - math.sin(t) * .015) for t in np.linspace(0, 2 * math.pi, 25)], .034, 8, False), 'accent'); blob([bone((0, 0, .36), (0, 0, .47), .10, .11, glove, .03)], (-.2, -.2, .3), (.2, .2, .56), .016, 400, None, .7, part=p); return p
def torso(skin):
    """Race suit, belts, and arms out to the steering wheel. The origin is the neck base minus 0.42."""
    a = np.array([1, 1, 1], 'f'); S = [ball((0, -.02, .16), (.225, .165, .24), a, k=.06), ball((0, -.01, .33), (.20, .13, .10), a, k=.08)]
    for s in (1, -1): S += [bone((s * .20, -.01, .31), (s * .335, .12, .145), .085, .070, a, .05), bone((s * .335, .12, .145), (s * .165, .36, .155), .070, .056, a, .04)]
    def paint(P, N, C): return np.tile(np.array([1, 1, 1], 'f'), (len(P), 1))
    p = blob(S, (-.5, -.3, -.12), (.5, .5, .5), .012, 4500, paint, .7, 2); g = hexc(skin)
    for s in (1, -1):
        G = [ball((s * .148, .395, .165), (.055, .058, .062), hexc('#2a2a30'), k=.03), bone((s * .165, .34, .155), (s * .152, .385, .162), .064, .060, hexc('#2a2a30'), .02)] + [bone((s * (.115 + i * .005), .415, .195 - i * .028), (s * (.10 + i * .005), .375, .20 - i * .028), .019, .017, hexc('#2a2a30'), .01) for i in range(3)]; blob(G, (s * .148 - .12, .28, .05), (s * .148 + .12, .5, .28), .007, 900, None, .6, part=p)
        p.add(tube([(s * .10, .10, -.02), (s * .105, .158, .14), (s * .095, .125, .30), (s * .09, .03, .40), (s * .09, -.08, .38)], .016, 6), 'accent')
    p.add(tube([(math.cos(t) * .135, math.sin(t) * .115 + .0, .40 + math.sin(t) * -.015) for t in np.linspace(0, 2 * math.pi, 25)], .034, 8, False), 'accent'); blob([bone((0, 0, .36), (0, .0, .47), .10, .11, g, .03)], (-.2, -.2, .3), (.2, .2, .56), .014, 500, None, .7, part=p); return p

if __name__ == '__main__':
    pk = Pack()
    for name in ('zizi', 'otto', 'pesto', 'duke', 'nami', 'mochi', 'flip', 'ruby'):
        clean(); LIDS.__init__(); p, S, (gy, gz, up) = globals()[name](); L = LIDS.weld(); pk.put('lids_' + name, *L)
        if name == 'pesto': pass
        # seat the goggles on the real surface of the forehead
        d = np.array([0, math.cos(math.radians(up)), math.sin(math.radians(up))]); t = np.linspace(.05, .6, 300); q = field((d * t[:, None]).astype('f'), S)[0]; k = t[np.where(q < 0)[0][-1]] + .022; x = .112 if name != 'pesto' else .085; r = .078 if name != 'pesto' else .06
        edge = field(np.array([[x, d[1] * k, d[2] * k]], 'f'), S)[0][0]; goggles(p, d[1] * k, d[2] * k, x, r, up=up); strap(p, S, d[2] * k - .05, .10)
        P, N, C, M, T = p.weld(); ao = shade(P, N, T, rays=26, dist=.35, floor=.3); pk.put('head_' + name, P, N, C, M, T, ao); pk.put('head_' + name + '_far', *thin(P, N, C, M, T, ao, .030)); p = torso(SKIN[name]); P, N, C, M, T = p.weld(); ao = shade(P, N, T, rays=20, dist=.4, floor=.25); pk.put('body_' + name, P, N, C, M, T, ao); pk.put('body_' + name + '_far', *thin(P, N, C, M, T, ao, .045))
    for k in ('cheer', 'throw'): clean(); p = pose(k); P, N, C, M, T = p.weld(); pk.put('pose_' + k, P, N, C, M, T, shade(P, N, T, rays=18, dist=.4, floor=.3))
    pk.save('../assets/drivers.bin.gz')
