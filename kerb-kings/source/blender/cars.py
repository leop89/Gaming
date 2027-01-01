"""Six original GT-style bodies, shortened to kart length. Each is a smooth shell with parts cut from it."""
from kit import *
W = {  # y, floor, sill half width, widest, its height, shoulder half width, its height, middle height
'corsa': [(1.72,.20,.50,.58,.29,.46,.36,.38),(1.60,.13,.76,.83,.31,.66,.43,.45),(1.32,.12,.82,.93,.43,.76,.63,.53),(1.02,.12,.84,.96,.52,.76,.735,.58),(.68,.12,.82,.90,.47,.74,.67,.65),(.34,.12,.80,.85,.42,.74,.655,.71),(-.10,.12,.80,.84,.42,.75,.68,.70),(-.52,.12,.84,.94,.52,.80,.78,.77),(-1.02,.13,.86,1.0,.58,.82,.865,.82),(-1.38,.16,.82,.97,.58,.80,.85,.80),(-1.62,.22,.74,.88,.56,.74,.80,.77),(-1.70,.28,.66,.80,.54,.68,.76,.74)],
'baron': [(1.86,.24,.34,.42,.36,.32,.46,.48),(1.74,.17,.58,.68,.38,.54,.56,.57),(1.42,.14,.72,.86,.46,.66,.70,.66),(1.08,.13,.76,.92,.52,.68,.76,.70),(.66,.13,.76,.86,.48,.68,.72,.75),(.26,.13,.76,.83,.46,.68,.70,.78),(-.16,.13,.76,.83,.48,.70,.70,.72),(-.58,.13,.78,.90,.54,.70,.80,.76),(-1.0,.14,.80,.96,.57,.70,.86,.80),(-1.36,.18,.74,.88,.55,.62,.80,.76),(-1.62,.26,.58,.72,.52,.50,.70,.69),(-1.74,.34,.42,.54,.50,.38,.62,.62)],
'hammer': [(1.74,.22,.70,.78,.44,.70,.62,.63),(1.68,.16,.84,.90,.44,.82,.69,.70),(1.36,.14,.86,.95,.48,.84,.76,.76),(1.04,.14,.87,.98,.52,.85,.79,.79),(.66,.14,.86,.94,.48,.84,.77,.81),(.28,.14,.85,.92,.46,.82,.76,.80),(-.14,.14,.85,.92,.46,.82,.77,.76),(-.56,.14,.87,.97,.52,.84,.85,.80),(-1.02,.15,.88,1.0,.56,.86,.90,.84),(-1.40,.17,.86,.97,.56,.84,.90,.85),(-1.64,.20,.84,.92,.56,.82,.90,.88),(-1.70,.28,.76,.84,.56,.76,.86,.85)],
'pike': [(1.46,.24,.62,.70,.42,.58,.60,.62),(1.38,.17,.78,.85,.44,.72,.68,.70),(1.16,.15,.84,.94,.50,.78,.80,.76),(.90,.15,.86,.97,.54,.80,.84,.80),(.58,.15,.84,.91,.50,.78,.81,.83),(.26,.15,.82,.88,.48,.78,.80,.84),(-.12,.15,.82,.88,.48,.78,.81,.80),(-.50,.15,.86,.95,.54,.80,.88,.86),(-.92,.16,.88,.99,.58,.82,.93,.92),(-1.18,.18,.86,.96,.58,.80,.95,.96),(-1.36,.22,.80,.89,.58,.76,.94,.95),(-1.42,.30,.72,.80,.58,.70,.90,.91)],
'vanta': [(1.80,.15,.66,.74,.22,.60,.28,.28),(1.68,.10,.86,.92,.24,.80,.36,.33),(1.36,.10,.90,.97,.38,.82,.60,.40),(1.04,.10,.90,.99,.48,.82,.70,.48),(.70,.10,.84,.92,.44,.72,.58,.58),(.34,.10,.82,.88,.38,.64,.56,.68),(-.10,.10,.84,.90,.38,.64,.58,.68),(-.54,.10,.88,.95,.46,.70,.68,.80),(-1.04,.11,.90,1.0,.54,.80,.80,.80),(-1.42,.14,.90,.98,.54,.80,.78,.72),(-1.66,.20,.86,.94,.52,.78,.72,.66),(-1.74,.28,.78,.86,.50,.70,.68,.62)],
'kaze': [(1.72,.20,.60,.68,.34,.56,.46,.48),(1.62,.14,.78,.85,.36,.72,.54,.56),(1.34,.13,.83,.92,.44,.78,.68,.65),(1.02,.13,.84,.95,.52,.79,.75,.70),(.66,.13,.82,.89,.47,.76,.71,.74),(.30,.13,.81,.86,.44,.75,.70,.77),(-.12,.13,.81,.86,.44,.75,.71,.73),(-.54,.13,.84,.93,.52,.79,.80,.78),(-1.02,.14,.86,.98,.57,.81,.865,.82),(-1.38,.16,.83,.94,.57,.79,.855,.83),(-1.62,.20,.78,.87,.55,.74,.83,.82),(-1.69,.28,.70,.79,.54,.68,.79,.78)],
}
SPEC = {  # wheel positions, radii, cockpit front/back
'corsa': dict(fy=1.03, ry=-1.02, r=.35, rr=.385, rim=0), 'baron': dict(fy=1.10, ry=-1.0, r=.36, rr=.375, rim=1), 'hammer': dict(fy=1.05, ry=-1.02, r=.37, rr=.405, rim=2),
'pike': dict(fy=.92, ry=-.92, r=.36, rr=.365, rim=2), 'vanta': dict(fy=1.07, ry=-1.05, r=.355, rr=.395, rim=0), 'kaze': dict(fy=1.03, ry=-1.02, r=.355, rr=.375, rim=0),
}
CREASE = {'corsa': .25, 'baron': 0, 'hammer': .72, 'pike': .5, 'vanta': .4, 'kaze': .42}

def shell(name):
    rows = W[name]; v, f = [], []; K = 12
    q = SPEC[name]
    for (y, zb, wl, wm, zm, ws, zs, zc) in rows:
        for wy, r in ((q['fy'], q['r']), (q['ry'], q['rr'])): zs += math.exp(-((y - wy) / .30) ** 2) * max(0, 2 * r + .135 - zs) # wings rise over the wheels
        half = [(0, zb), (wl, zb), (wm * .985, zb + (zm - zb) * .45), (wm, zm), (ws + (wm - ws) * .35, zs * .985), (ws * .62, (zs + zc) / 2 + .004), (0, zc)]
        v += [(x, y, z) for x, z in half] + [(-x, y, z) for x, z in half[5:0:-1]]
    for i in range(len(rows) - 1): f += [(i * K + k, (i + 1) * K + k, (i + 1) * K + (k + 1) % K, i * K + (k + 1) % K) for k in range(K)]
    f += [tuple(range(K)), tuple(range((len(rows) - 1) * K + K - 1, (len(rows) - 1) * K - 1, -1))]
    o = obj_from(v, f); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); cl = bm.edges.layers.float.new('crease_edge'); bm.verts.ensure_lookup_table(); c = CREASE[name]
    for e in bm.edges:
        a, b = (q.index % K for q in e.verts); ends = {q.index // K for q in e.verts}
        if a == b and a in (4, 8): e[cl] = c
        if a == b and a in (1, 11): e[cl] = .75
        if len(ends) == 1 and ends & {0, len(rows) - 1}: e[cl] = .35 + c * .4
    bm.to_mesh(o.data); bm.free(); return subdiv(o, 3)

class Builder:
    def __init__(s, name):
        s.name, s.p, s.q = name, Part(), SPEC[name]; s.body = shell(name); s.skin = copy(s.body)
    def patch(s, pts, axis, lo, hi, mat, up=.006, mirror=False, r=.02, cut=None):
        """A part that follows the body: lamp, grille, vent, stripe."""
        o = copy(s.skin, up); boolean(o, prism(rounded(pts, r) if r else pts, axis, lo, hi), 'INTERSECT'); s.p.add(o, mat, mirror=mirror)
    def scoop(s, pts, axis, lo, hi, mirror=False, r=.02, mat='void', depth=.05):
        """A real opening: cut the shell, leave a dark inner skin."""
        for q in ((1, -1) if mirror else (1,)):
            P = rounded(pts, r)
            if q < 0: P = [(-a, b) for a, b in P] if axis != 'x' else P
            l, h = (lo, hi) if not (axis == 'x' and q < 0) else (-hi, -lo); boolean(s.body, prism(P, axis, l, h))
            o = copy(s.skin, -depth); boolean(o, prism(P, axis, l, h), 'INTERSECT'); s.p.add(o, mat)
    def arches(s):
        for y, r in ((s.q['fy'], s.q['r']), (s.q['ry'], s.q['rr'])):
            R = r + .04; z = r - .01
            for q in (1, -1):
                boolean(s.body, cyl(R, .62, 'x', (q * .80, y, z), 56)); o = copy(s.skin, .02); ring = cyl(R + .05, .6, 'x', (q * .86, y, z), 56); boolean(ring, cyl(R - .004, .8, 'x', (q * .86, y, z), 56)); boolean(o, ring, 'INTERSECT')
                s.p.add(o, 'carbon' if s.name == 'pike' else 'paint')
                well = cyl(R + .002, .46, 'x', (q * .74, y, z), 40); bm = bmesh.new(); bm.from_mesh(well.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.x * q > .9 or (abs(f.normal.x) < .5 and f.calc_center_median().z < .22)], context='FACES'); bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(well.data); bm.free(); s.p.add(well, 'void')
    def cockpit(s, front=.36, back=-.52, half=.50, floor=.26):
        zc = np.interp(0, [r[0] for r in W[s.name]][::-1], [r[7] for r in W[s.name]][::-1]); s.front, s.back, s.half, s.zc = front, back, half, zc
        hole = prism(rounded([(-half, back), (half, back), (half * .96, front), (-half * .96, front)], .16, 8), 'z', floor, 1.4); o = copy(s.skin, -.004); rim = copy(s.skin, .012)
        big = prism(rounded([(-half - .03, back - .03), (half + .03, back - .03), (half * .96 + .03, front + .03), (-half * .96 - .03, front + .03)], .18, 8), 'z', .5, 1.4); boolean(big, copy(hole)); boolean(rim, big, 'INTERSECT'); s.p.add(rim, 'black')
        tub = copy(hole); boolean(tub, copy(s.skin, -.004), 'INTERSECT'); bm = bmesh.new(); bm.from_mesh(tub.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.z > .3 and f.calc_center_median().z > floor + .05], context='FACES'); bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(tub.data); bm.free(); s.p.add(tub, 'suede')
        boolean(s.body, hole); bpy.data.objects.remove(o); s.interior()
    def interior(s):
        f, b, zc = s.front, s.back, s.zc; lea = 'leather' if s.name in ('baron', 'hammer') else 'suede'
        s.p.add(subdiv(box((.96, .2, .2), (0, f - .04, zc - .07), .05, 2), 1), 'black'); s.p.add(box((.3, .03, .09), (0, f - .145, zc - .04), .02), 'lens')
        for x, w in ((0, .5),): s.p.add(subdiv(box((w, .13, .62), (x, b + .15, zc - .10), .05, 2, Matrix.Rotation(-.16, 4, 'X')), 1), lea); s.p.add(box((w * .55, .1, .1), (x, b + .09, zc + .25), .04, 3), lea); s.p.add(box((w, .44, .12), (x, b + .38, .33), .05, 3), lea)
        for x in (-.2, .2): s.p.add(box((.07, .018, .4), (x * .8, b + .235, zc - .1), .006, 1, Matrix.Rotation(-.16, 4, 'X')), 'accent')
        ring = [(math.cos(a) * .155, 0, math.sin(a) * .155) for a in np.linspace(0, 2 * math.pi, 33)]; m = Matrix.Translation((0, f - .24, zc + .035)) @ Matrix.Rotation(-.42, 4, 'X')
        for o in (tube([m @ Vector(p) for p in ring], .019, 8, False), tube([m @ Vector((-.15, 0, 0)), m @ Vector((.15, 0, 0))], .016, 8), tube([m @ Vector((0, 0, -.15)), m @ Vector((0, 0, 0))], .016, 8)): s.p.add(o, 'suede')
        s.p.add(tube([m @ Vector((0, 0, 0)), (0, f - .02, zc - .06)], .025, 8), 'dark_metal')
    def screen(s, h=.17, rake=.16, wrap=.30):
        """A low curved windscreen with a frame."""
        f, w, n = s.front + .05, s.half + .02, 21; lo, hi = [], []
        for t in np.linspace(-1, 1, n):
            x = math.sin(t * 1.35) / math.sin(1.35) * w; y = f - (1 - math.cos(t * 1.35)) * wrap; z = s.top(x, y); k = 1 - abs(t) ** 4 * .7; lo.append((x, y, z - .01)); hi.append((x * .94, y - rake * k, z + h * k))
        v = lo + hi + [(a * .985, b - .012, c) for a, b, c in lo] + [(a * .985, b - .012, c) for a, b, c in hi]; F = []
        for i in range(n - 1): F += [(i, i + 1, n + i + 1, n + i), (2 * n + i, 3 * n + i, 3 * n + i + 1, 2 * n + i + 1)]
        g = obj_from(v, F); s.glass = Part(); s.glass.add(g, 'glass'); fr = 'chrome' if s.name == 'baron' else 'black'; s.p.add(tube(hi, .012, 8), fr); s.p.add(tube(lo, .016, 8), fr)
    def top(s, x, y):
        if not hasattr(s, 'tree'): me = s.skin.data; s.tree = BVHTree.FromPolygons([v.co for v in me.vertices], [tuple(p.vertices) for p in me.polygons])
        h = s.tree.ray_cast(Vector((x, y, 3)), Vector((0, 0, -1))); return h[0].z if h[0] else .6
    def side(s, y, z): s.top(0, 0); h = s.tree.ray_cast(Vector((3, y, z)), Vector((-1, 0, 0))); return h[0].x if h[0] else .8
    def mirrors(s):
        y = s.front - .02; x = s.half + .12; z = s.top(x, y); s.p.add(tube([(x, y, z - .02), (x + .07, y, z + .07), (x + .13, y, z + .10)], .013, 8), 'carbon', mirror=True)
        s.p.add(subdiv(box((.17, .11, .10), (x + .19, y + .01, z + .12), .04, 2), 1), 'paint', mirror=True); s.p.add(box((.14, .008, .075), (x + .19, y - .047, z + .12), .012), 'chrome', mirror=True)
    def splitter(s, w=.86, fwd=.05, t=.022, z=.115):
        y0 = W[s.name][0][0]; pts = [(-w, y0 - .36), (w, y0 - .36), (w, y0 - .10), (w * .78, y0 + fwd), (-w * .78, y0 + fwd), (-w, y0 - .10)]; s.p.add(prism(rounded(pts, .09, 5), 'z', z - t, z), 'carbon', 40)
    def skirts(s, w=.90): s.p.add(box((.07, 1.15, .05), (w, 0, .125), .012), 'carbon', mirror=True)
    def diffuser(s, w=.66, n=5):
        y = W[s.name][-1][0]; s.p.add(prism([(y + .34, .12), (y - .04, .27), (y - .04, .30), (y + .34, .16)], 'x', -w, w), 'carbon')
        for x in np.linspace(-w, w, n): s.p.add(prism([(y + .30, .10), (y - .07, .13), (y - .07, .28), (y + .30, .17)], 'x', x - .008, x + .008), 'carbon')
    def wing(s, y, z, span=1.62, chord=.30, style='swan', tilt=.16, mat='paint'):
        prof = [(chord * (.5 - t), .035 * math.sin(math.pi * t ** .6) + .05 * (t - .5) ** 2 * 4) for t in np.linspace(0, 1, 13)]; prof += [(chord * (.5 - t), -.012 * math.sin(math.pi * t) + .05 * (t - .5) ** 2 * 4 - .004) for t in np.linspace(1, 0, 13)[1:-1]]
        c, d = math.cos(-tilt), math.sin(-tilt); prof = [(y + a * c - b * d, z + a * d + b * c) for a, b in prof]; s.p.add(prism(prof, 'x', -span / 2, span / 2), mat, 50)
        s.p.add(prism(rounded([(y - chord * .7, z - .10), (y + chord * .62, z - .07), (y + chord * .62, z + .05), (y - chord * .7, z + .15)], .03), 'x', span / 2, span / 2 + .016), 'accent', mirror=True)
        for x in ((.42,) if style != 'wide' else (.62,)):
            zb = s.top(x, y + .05) - .02
            pts = [(y + .16, zb), (y + .02, zb), (y - .05, z + .02), (y - .02, z + .07), (y + .06, z + .05)] if style == 'swan' else [(y + .14, zb), (y - .06, zb), (y - .05, z), (y + .07, z)]
            s.p.add(prism(rounded(pts, .025), 'x', x - .011, x + .011), 'carbon', mirror=True)
    def pipes(s, xs, z, r=.045, mat='chrome'):
        y = W[s.name][-1][0]
        for x in xs: s.p.add(lathe([(y + .2, r), (y - .05, r), (y - .055, r * .9), (y + .02, r * .82), (y + .05, 0)], 24, 'y').id_data, mat); o = s.p; o.P[-1] = o.P[-1] + np.array([x, 0, z], 'f')
    def lamp_round(s, x, y, z, r, glow='led', axis=1): # a deep round lamp with bezel
        for prof, m in (([(-.05, r * 1.16), (.012, r * 1.16), (.02, r * 1.05), (.006, r)], 'chrome'), ([(.006, r), (.02, r * .7), (.026, 0)], 'lens'), ([(.026, r * .62), (.032, r * .5), (.034, 0)], glow)):
            o = lathe(prof if axis > 0 else [(-a, b) for a, b in prof][::-1], 32, 'y'); s.p.add(o, m); s.p.P[-1] = s.p.P[-1] + np.array([x, y, z], 'f')
            p = s.p; p.raw(p.P[-1] * [-1, 1, 1], p.N[-1] * [-1, 1, 1], p.C[-1], p.M[-1], (p.T[-1] - (p.n - len(p.P[-1])))[:, ::-1])
    def hoop(s, w=.34, h=.36, r=.026, mat='dark_metal'):
        y = s.back - .05; z = s.top(0, y) - .03; pts = [(-w, y, z)] + [(-w * math.cos(a) * (1 if abs(math.cos(a)) < .99 else 1), y - .02, z + h * (.55 + .45 * math.sin(a))) for a in np.linspace(.0, math.pi, 13)] + [(w, y, z)]
        s.p.add(tube(pts, r, 10), mat); s.p.add(tube([(w * .7, y - .02, z + h * .86), (w * .8, y - .42, s.top(w * .8, y - .42) - .02)], r * .8, 8), mat, mirror=True)
    def plate(s, z): y = W[s.name][-1][0]; s.p.add(box((.50, .05, .155), (0, y - .015, z), .012), 'black')
    def finish(s, sharp=30):
        s.plate({'corsa': .66, 'baron': .47, 'hammer': .73, 'pike': .62, 'vanta': .68, 'kaze': .70}[s.name])
        bm = bmesh.new(); bm.from_mesh(s.body.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(s.body.data); bm.free(); s.p.add(s.body, 'paint', sharp); return s

def corsa():
    b = Builder('corsa'); b.scoop([(.10, .17), (.62, .17), (.66, .29), (.16, .30)], 'y', 1.2, 2, True); b.scoop([(-.50, .36), (-.16, .33), (-.44, .62), (-.52, .62)], 'x', .5, 1.2, True, .03)
    b.scoop([(-.44, .96), (.44, .96), (.30, 1.20), (-.30, 1.20)], 'z', .3, 1.2, r=.05, depth=.06); b.arches(); b.cockpit(); b.screen()
    b.patch([(.40, 1.30), (.62, 1.08), (.74, 1.16), (.72, 1.40), (.56, 1.52)], 'z', .2, 1.2, 'lens', .004, True, .05); b.patch([(.47, 1.34), (.68, 1.18), (.70, 1.21), (.52, 1.42)], 'z', .2, 1.2, 'led', .008, True, .012)
    for x in (.40, .60): b.lamp_round(x, -1.70, .665, .072, 'tail', -1)
    b.scoop([(-.56, .34), (.56, .34), (.62, .54), (-.62, .54)], 'y', -2, -1.3, r=.04)
    for i in range(5): b.patch([(-.34 + i * .012, -.78 - i * .115), (.34 - i * .012, -.78 - i * .115), (.33 - i * .012, -.83 - i * .115), (-.33 + i * .012, -.83 - i * .115)], 'z', .5, 1.4, 'void', .003, r=.01)
    b.splitter(); b.skirts(); b.diffuser(); b.wing(-1.50, 1.20); b.pipes((-.09, .09), .40, .05); b.mirrors(); b.hoop(.30, .30)
    b.patch([(.84, .70), (.88, .98), (.9, .98), (.9, .70)], 'z', .5, 1, 'void', .004, True, .01); return b.finish()
def baron():
    b = Builder('baron'); b.scoop([(.34 * math.cos(a), .385 + .115 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)[:-1]], 'y', 1.2, 2.2, r=0, depth=.10); b.scoop([(.28, .40), (.50, .46), (.46, .66), (.30, .62)], 'x', .5, 1.2, True, .03)
    b.arches(); b.cockpit(.24, -.56); b.screen(.15, .12, .26)
    for z in np.linspace(.31, .46, 5): b.p.add(tube([(-.30, 1.74, z), (0, 1.80, z), (.30, 1.74, z)], .007, 6), 'chrome')
    b.p.add(tube([(.355 * math.cos(a), 1.845 - .18 * math.cos(a) ** 2, .385 + .125 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 41)], .014, 8, False), 'chrome'); b.lamp_round(.56, 1.685, .60, .105)
    b.patch([(-.13, .55), (.13, .55), (.10, 1.25), (-.10, 1.25)], 'z', .4, 1.3, 'paint', .035, r=.06); b.p.add(box((.16, .02, .05), (0, 1.25, b.top(0, 1.25) + .012), .008), 'void')
    for x in (.34, .48): b.lamp_round(x, -1.655, .565, .05, 'tail', -1)
    for z in (.27,): b.p.add(tube([(-.66, 1.66, z), (-.4, 1.88, z), (.4, 1.88, z), (.66, 1.66, z)], .03, 10), 'chrome'); b.p.add(tube([(-.66, -1.58, z + .08), (-.38, -1.80, z + .08), (.38, -1.80, z + .08), (.66, -1.58, z + .08)], .03, 10), 'chrome')
    for q in np.linspace(.34, .62, 4): b.p.add(box((.012, .03, .17), (b.side(q, .52) + .002, q, .52), .004), 'chrome', mirror=True)
    b.pipes((-.34, -.24, .24, .34), .24, .04); b.mirrors()
    hump = subdiv(obj_from([(-.2, -.58, .74), (.2, -.58, .74), (.2, -.58, 1.02), (-.2, -.58, 1.02), (-.06, -1.45, .70), (.06, -1.45, .70), (.06, -1.45, .80), (-.06, -1.45, .80)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]), 3); b.p.add(hump, 'paint'); b.p.add(lathe([(0, .08), (.014, .075), (.018, 0)], 28, 'z'), 'chrome'); b.p.P[-1] = b.p.P[-1] + np.array([.52, -1.15, b.top(.52, -1.15) - .002], 'f'); return b.finish()
def hammer():
    b = Builder('hammer'); b.scoop([(-.74, .46), (.74, .46), (.74, .645), (-.74, .645)], 'y', 1.3, 2.2, r=.03, depth=.06); b.scoop([(-.5, .19), (.5, .19), (.46, .33), (-.46, .33)], 'y', 1.3, 2.2, r=.03); b.arches(); b.cockpit(.30, -.54, .54); b.screen(.18, .14, .26)
    for z in np.linspace(.485, .62, 5): b.p.add(box((.92, .012, .010), (0, 1.69, z), .003), 'chrome')
    for x in (.53, .67): b.lamp_round(x, 1.665, .553, .062)
    b.patch([(-.30, .48), (.30, .48), (.26, 1.28), (-.26, 1.28)], 'z', .5, 1.4, 'paint', .07, r=.05); b.p.add(box((.48, .02, .05), (0, 1.285, b.top(0, 1.28) + .035), .01), 'void')
    for i in range(3): b.patch([(.44 + i * .13, .665), (.53 + i * .13, .665), (.53 + i * .13, .79), (.44 + i * .13, .79)], 'y', -2, -1.3, 'tail', .010, True, .012)
    b.patch([(-.82, .64), (.82, .64), (.82, .815), (-.82, .815)], 'y', -2, -1.3, 'lens', .004, r=.02)
    for z, y in ((.37, 1.76), (.44, -1.735)): b.p.add(box((1.66, .07, .09), (0, y, z), .03, 3), 'chrome')
    b.p.add(prism([(-1.46, .88), (-1.76, 1.02), (-1.78, 1.0), (-1.70, .84)], 'x', -.80, .80), 'paint'); b.splitter(.84, .06); b.skirts(.93); b.diffuser(.5, 3); b.pipes((-.52, -.42, .42, .52), .22, .05); b.mirrors(); b.hoop(.36, .36, .03)
    for y in (.5, -.5): b.p.add(tube([(.95, y + .45, .17), (.97, y - .45, .17)], .045, 12), 'steel', mirror=True)
    return b.finish()
def pike():
    b = Builder('pike'); b.scoop([(-.46, .20), (.46, .20), (.50, .40), (-.50, .40)], 'y', 1, 2.2, r=.04, depth=.07); b.scoop([(-.2, .68), (.2, .68), (.17, .88), (-.17, .88)], 'z', .4, 1.3, r=.03, depth=.05); b.arches(); b.cockpit(.28, -.50, .52, .3); b.screen(.19, .12, .24)
    b.patch([(.34, .50), (.72, .50), (.74, .645), (.40, .62)], 'y', .9, 2, 'lens', .005, True, .03); b.patch([(.40, .535), (.70, .535), (.70, .565), (.40, .565)], 'y', .9, 2, 'led', .010, True, .008)
    for x in (.14, .36): b.lamp_round(x, 1.47, .72, .085)
    b.p.add(tube([(-.5, 1.42, .66), (.5, 1.42, .66)], .015, 8), 'dark_metal'); b.patch([(-.30, .47), (.30, .47), (.30, .56), (-.30, .56)], 'y', .9, 2, 'black', .006, r=.02)
    b.patch([(.60, .60), (.80, .60), (.80, .88), (.64, .88)], 'y', -2, -1, 'tail', .007, True, .02); b.splitter(.86, .05); b.skirts(.92); b.diffuser(.6, 5); b.wing(-1.34, 1.24, 1.5, .26, 'post', .2); b.pipes((.42,), .26, .06, 'steel'); b.mirrors(); b.hoop(.38, .44, .03, 'white')
    for y in (.92, -.92): b.p.add(prism([(y - .46, .04), (y - .43, .04), (y - .43, .28), (y - .46, .28)], 'x', .70, .94), 'accent', mirror=True)
    return b.finish()
def vanta():
    b = Builder('vanta'); b.scoop([(.12, .13), (.50, .13), (.44, .26), (.14, .27)], 'y', 1.2, 2.2, True, .02); b.scoop([(-.02, .24), (.42, .30), (.42, .46), (-.02, .44)], 'x', .5, 1.2, True, .04, depth=.10); b.scoop([(.34, .58), (.66, .64), (.62, .84), (.36, .74)], 'z', .2, 1, True, .03); b.arches(); b.cockpit(.34, -.50, .46, .2); b.screen(.17, .2, .32)
    b.patch([(.44, 1.44), (.82, 1.22), (.90, 1.34), (.84, 1.60), (.66, 1.66)], 'z', .1, 1, 'lens', .004, True, .05)
    for i in range(3): b.patch([(.52 + i * .09, 1.47 - i * .035), (.575 + i * .09, 1.445 - i * .035), (.60 + i * .09, 1.55 - i * .03), (.56 + i * .09, 1.57 - i * .03)], 'z', .1, 1, 'led', .008, True, .008)
    b.patch([(-.80, .565), (.80, .565), (.80, .60), (-.80, .60)], 'y', -2.2, -1.3, 'tail', .012, r=.01); b.scoop([(-.6, .32), (.6, .32), (.64, .5), (-.64, .5)], 'y', -2.2, -1.3, r=.04)
    fin = prism(rounded([(-.56, .74), (-.60, 1.16), (-.80, 1.18), (-1.62, 1.10), (-1.66, .62)], .05), 'x', -.012, .012); b.p.add(fin, 'stripe'); b.p.add(subdiv(box((.26, .3, .24), (0, -.66, .98), .07, 2), 1), 'paint'); b.p.add(box((.17, .03, .15), (0, -.505, .99), .05, 4), 'void')
    b.splitter(.93, .04, z=.095); b.skirts(.94); b.diffuser(.74, 7); b.wing(-1.60, 1.10, 1.78, .30, 'wide', .14); b.pipes((-.3, .3), .41, .05); b.mirrors()
    for x in (.84,): b.p.add(prism([(1.3, .30), (1.62, .22), (1.62, .24), (1.3, .42)], 'x', .925, .94), 'carbon', mirror=True)
    return b.finish()
def kaze():
    b = Builder('kaze'); b.scoop([(-.52, .19), (.52, .19), (.58, .36), (-.58, .36)], 'y', 1.2, 2.2, r=.04, depth=.09); b.scoop([(.12, .74), (.34, .74), (.32, .96), (.14, .96)], 'z', .4, 1.2, True, .03); b.arches(); b.cockpit(); b.screen(.18, .14, .28)
    b.p.add(box((.9, .05, .1), (0, 1.52, .275), .01), 'steel'); b.patch([(.36, .425), (.74, .43), (.76, .535), (.42, .50)], 'y', 1.1, 2.2, 'lens', .004, True, .025)
    for x in (.50, .64): b.p.add(box((.07, .02, .03), (x, 1.63 - (x - .5) * .5, .473), .006), 'led', mirror=True)
    for x, r in ((.40, .07), (.60, .085)): b.lamp_round(x, -1.695, .70, r, 'tail', -1)
    b.scoop([(-.5, .30), (.5, .30), (.54, .44), (-.54, .44)], 'y', -2.2, -1.3, r=.04); b.splitter(.88, .06); b.skirts(.93); b.diffuser(.62, 5); b.wing(-1.50, 1.16, 1.56, .25, 'post', .14); b.pipes((.46,), .25, .075, 'steel'); b.mirrors(); b.hoop(.32, .34)
    return b.finish()

def wheel(kind):
    """Tyre and rim, facing +x. Radius 1, scaled in the game."""
    p = Part(); w = .36
    tread = [(-w, .70), (-w * 1.05, .80), (-w * 1.03, .92), (-w * .86, .985)] + [(x, r) for x0 in (-.44, 0, .44) for x, r in ((x0 * w - .055, 1.0), (x0 * w - .05, .965), (x0 * w + .05, .965), (x0 * w + .055, 1.0))] + [(w * .86, .985), (w * 1.03, .92), (w * 1.05, .80), (w, .70)]
    p.add(lathe(tread, 56), 'tyre', 30); p.add(lathe([(w * 1.045, .83), (w * 1.062, .84), (w * 1.062, .875), (w * 1.045, .885)], 56), 'accent')
    p.add(lathe([(w * .98, .70), (w * 1.0, .69), (w * .96, .655), (w * .5, .64), (-w * .9, .64)], 48), 'chrome' if kind == 1 else 'dark_metal', 40); p.add(lathe([(-.05, 0), (-.05, .56), (-.01, .56), (-.01, 0)], 40), 'steel', 30)
    for a in np.linspace(0, 2 * math.pi, 24)[:-1]:
        pass
    n = {0: 5, 1: 24, 2: 6}[kind]
    for i in range(n):
        A = Matrix.Rotation(2 * math.pi * i / n, 4, 'X')
        if kind == 0:
            for d in (-.16, .16): o = tube([(w * .60, 0, .10), (w * .78, d * .35, .36), (w * .93, d, .655)], [.06, .052, .046], 8); o.data.transform(A); p.add(o, (.72, .73, .76, .3, .85, 0, 0))
        elif kind == 1:
            for s in (-1, 1): o = tube([(w * (.95 if s > 0 else .5), 0, .12), (w * .72, s * .16, .655)], .012, 5); o.data.transform(A); p.add(o, 'chrome')
        else: o = prism(rounded([(-.075, .08), (.075, .08), (.12, .66), (-.12, .66)], .03), 'x', w * .66, w * .88); o.data.transform(Matrix(((1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)))); o.data.transform(A); p.add(o, 'steel' if kind == 2 else 'dark_metal')
    p.add(lathe([(w * .5, .15), (w * .92, .13), (w * 1.0, .10), (w * 1.02, 0)], 24), 'accent' if kind != 1 else 'chrome', 30); return p

if __name__ == '__main__':
    import sys
    pk = Pack(); only = sys.argv[1:]
    for name, make in dict(corsa=corsa, baron=baron, hammer=hammer, pike=pike, vanta=vanta, kaze=kaze).items():
        if only and name not in only: continue
        clean(); b = make(); P, N, C, M, T = b.p.weld(); ao = shade(P, N, T, rays=30, dist=.9, ground=0.0); q = b.q
        pk.put('car_' + name, P, N, C, M, T, ao, {'fy': q['fy'], 'ry': q['ry'], 'r': q['r'], 'rr': q['rr'], 'rim': q['rim'], 'seat': [0, round(float(b.zc) + .02, 3), round(b.back + .30, 3)], 'hoop': round(float(b.zc), 3)}); pk.put('car_' + name + '_far', *thin(P, N, C, M, T, ao, .055)); g = b.glass.weld(); pk.put('glass_' + name, *g)
    for k in range(3): clean(); P, N, C, M, T = wheel(k).weld(); ao = shade(P, N, T, rays=20, dist=.6); pk.put(f'wheel_{k}', P, N, C, M, T, ao); pk.put(f'wheel_{k}_far', *thin(P, N, C, M, T, ao, .13))
    pk.save('../assets/cars.bin.gz')
