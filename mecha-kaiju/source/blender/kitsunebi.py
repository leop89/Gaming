"""Kitsunebi, the foxfire machine. Original design."""
from forge import *
from raiko import sk
def kitsunebi():
    bones = sk(dict(hips=(0, 3.85, 0), chest=(0, 4.75, 0), head=(0, 6.1, .12), armL=(.98, 5.55, 0), foreL=(1.3, 4.42, -.06), handL=(1.5, 3.3, .1), legL=(.48, 3.7, 0), shinL=(.62, 2.15, .16), footL=(.68, .62, -.18), wingL1=(.3, 4.75, -.62), wingL2=(.42, 4.5, -.7)))
    pal = dict(plate=('#e3ddd2', .2, .1), red=('#c32a1b', .22, .2), dark=('#15161b', .45, .7), steel=('#7a7f88', .28, .95), chrome=('#c4cad0', .14, 1.), rubber=('#101014', .75, 0), gold=('#d6a040', .22, .95), black=('#20202a', .28, .5), flame=('#9a7bff', .3, 0, 3.6), core=('#8d8bff', .2, 0, 3.6), eye=('#b9a8ff', .2, 0, 4), ink=('#0d0d10', .6, 0), purple=('#3a2768', .26, .35))
    s = Forge(bones, pal)
    def spine(bone, path, prof, mat, n=None, up=(0, 0, 1), **k):
        """a shape along a curve. prof: [(t, width, thick)]"""
        P = np.array(path, float); m = len(P) - 1; V = []
        for t, w, h in prof:
            c = sum(math.comb(m, i) * (1 - t) ** (m - i) * t ** i * P[i] for i in range(m + 1)); d = unit(sum(math.comb(m - 1, i) * (1 - t) ** (m - 1 - i) * t ** i * (P[i + 1] - P[i]) for i in range(m))); u = unit(np.cross(d, up)); v = np.cross(u, d); V += [c + u * w, c + u * w * .55 + v * h, c - u * w * .55 + v * h, c - u * w, c - u * w * .55 - v * h, c + u * w * .55 - v * h]
        q = len(prof); return s.put(bone, V, [(i * 6 + j, i * 6 + (j + 1) % 6, i * 6 + 6 + (j + 1) % 6, i * 6 + 6 + j) for i in range(q - 1) for j in range(6)] + [tuple(range(6))[::-1], tuple((q - 1) * 6 + j for j in range(6))], mat, **k)
    # ---- waist, hips
    s.turn('hips', [(-.45, .34), (-.1, .42), (.3, .34), (.62, .3)], (0, 3.95, 0), (0, 1, 0), 'dark', 20)
    for i in range(5): s.turn('hips' if i < 2 else 'chest', [(0, .35), (.03, .39), (.1, .39), (.13, .35)], (0, 4.02 + i * .15, 0), (0, 1, 0), 'steel' if i % 2 else 'black', 20)
    s.loft('hips', [(3.25, cr(.3, .4, .3)), (3.5, cr(.72, .66, .3)), (3.82, cr(1.02, .76, .28)), (4.0, cr(.86, .66, .28))], 'plate', bevel=.035, inset=(.05, -.02, 'red', .06, 1)); s.slab('hips', [(-.16, .2), (.16, .2), (.2, 0), (0, -.62), (-.2, 0)], .09, 'red', (0, 3.78, .36), (0, -.05, 1), taper=.1, bevel=.02); s.turn('hips', [(0, .1), (.05, .12), (.09, .08), (.1, .001)], (0, 3.82, .44), (0, 0, 1), 'gold', 16, mats=['gold', 'gold', 'core', 'core'])
    def hip():
        for i in range(3): s.slab('hips', [(-.2, .12), (.2, .12), (.26, -.3), (0, -.62), (-.26, -.3)], .05, ('red', 'plate', 'black')[i], (.58 + .05 * i, 3.86 - i * .13, .2 - i * .24), (1, .25, .55 - i * .55), taper=.05, bevel=.016, bow=.04, inset=(.045, -.015, None, .05, 1))
        s.hose('hips', [(.28, 3.95, .3), (.5, 4.2, .36), (.3, 4.55, .34)], .035); s.hose('hips', [(.25, 3.95, -.3), (.5, 4.2, -.42), (.3, 4.6, -.36)], .045)
    s.both(hip)
    # ---- chest
    s.loft('chest', [(4.6, cr(.72, .62, .3)), (4.85, cr(1.0, .86, .28), 0, .04), (5.25, cr(1.5, 1.04, .26), 0, .06), (5.6, cr(1.4, .92, .28), 0, 0), (5.82, cr(.8, .6, .3), 0, -.04)], 'black', bevel=.04, inset=(.06, -.025, 'dark', .1, 1))
    def chest():
        s.slab('chest', [(.04, 5.62), (.5, 5.78), (.92, 5.62), (.86, 5.28), (.5, 5.02), (.12, 4.98)], .22, 'plate', (0, 0, .58), (.22, .14, 1), taper=.1, bevel=.035, inset=(.06, -.025, 'plate', .08, 1)); s.slab('chest', [(.06, 4.98), (.46, 5.02), (.34, 4.66), (.1, 4.58)], .14, 'red', (0, 0, .5), (.15, -.2, 1), taper=.08, bevel=.025); s.slab('chest', [(-.28, .36), (.3, .4), (.32, -.1), (0, -.5), (-.26, -.2)], .1, 'plate', (.68, 5.2, -.02), (1, .0, 0), taper=.1, bevel=.025, inset=(.05, -.02, 'red', .05, 1))
        s.slab('chest', [(.3, .0), (.62, .05), (.56, .13), (.28, .06)], .05, 'core', (0, 5.34, .8), (.25, .1, 1), bevel=.008); s.slab('chest', [(-.2, .24), (.2, .24), (.3, -.1), (.1, -.3), (-.1, -.3), (-.3, -.1)], .1, 'plate', (.72, 5.72, 0), (.5, 1, 0), taper=.1, bevel=.025, inset=(.05, -.02, 'red', .03, 1)); s.hose('chest', [(.2, 5.75, .3), (.5, 6., .36), (.75, 5.85, .1)], .035); s.thruster('chest', (.3, 5.2, -.62), (.1, -.5, -1), .2, .4)
    s.both(chest); s.turn('chest', [(0, .22), (.08, .24), (.13, .2), (.13, .16), (.08, .14), (.1, .001)], (0, 5.2, .62), (0, .05, 1), 'gold', 6, mats=['dark', 'gold', 'gold', 'dark', 'core', 'core'], bevel=.015)
    s.turn('chest', [(0, .24), (.2, .2), (.55, .16)], (0, 5.72, 0), (0, 1, .1), 'dark', 16); s.loft('chest', [(4.62, cr(.6, .4)), (4.9, cr(.9, .5)), (5.5, cr(.9, .46)), (5.75, cr(.5, .3))], 'plate', (0, 0, -.5), bevel=.035, inset=(.06, -.025, 'red', .08, 1)); s.mark('狐', (0, 5.28, -.74), (0, 0, -1), .44, 'red', 'chest')
    # ---- nine tails
    def tail(bone, root, a, L, k=1., mir=0):
        r = A(*root); d = A(math.sin(a), math.cos(a), -.42); p = [r, r + A(math.sin(a) * .5, -.25, -.9) * k, r + A(d[0] * L * .62, d[1] * L * .55 - .1, -1.5 * k), r + A(d[0] * L * .95, d[1] * L * .9 + .25, -1.1 * k), r + A(d[0] * L * .86, d[1] * L * 1.0 + .75, -.55 * k)]; W = lambda t: (.06 + .27 * math.sin(min(1, t * 1.12) ** 1.25 * math.pi) ** .85) * k; up = (math.cos(a), -math.sin(a), .35); nseg = 6
        spine(bone, p, [(t, .05 * k, .05 * k) for t in np.linspace(0, .9, 12)], 'dark', up=up, bevel=0)
        for i in range(nseg):
            t0 = .03 + i * .15; t1 = t0 + .185; tip = i == nseg - 1
            if tip: t1 = 1.
            w0, w1 = W(t0), W(t1); mid = (t0 + t1) / 2; spine(bone, p, [(t0, w0 * .62, .07 * k), (t0 + .035, w0 * 1.0 + .03, .105 * k), (mid, W(mid) + .035, .125 * k), (t1 - .03, (w1 + .05) if not tip else .09, .1 * k if not tip else .05), (t1, w1 * .78 if not tip else .004, .05 * k if not tip else .004)], 'flame' if tip else ('plate', 'plate', 'plate', 'red', 'red')[i], up=up, bevel=.014, seg=1)
            if not tip and i: spine(bone, p, [(t0 + .05, .02, .14 * k), (mid, .035, .165 * k), (t1 - .04, .016, .14 * k)], 'gold' if i < 3 else 'core', up=up, bevel=0)
        s.turn(bone, [(-.1, .14), (-.08, .19), (.08, .19), (.12, .12)], r, p[1] - p[0], 'steel', 14)
    tail('chest', (0, 4.72, -.78), 0., 3.0); s.both(lambda: (tail('wingL1', (.2, 4.78, -.74), .46, 3.0), tail('wingL1', (.32, 4.68, -.72), .9, 2.9, .97), tail('wingL2', (.38, 4.54, -.7), 1.34, 2.75, .94), tail('wingL2', (.34, 4.4, -.68), 1.8, 2.5, .88)))
    s.both(lambda: (s.turn('chest', [(-.16, .2), (-.12, .26), (.12, .26), (.16, .2)], (.3, 4.62, -.64), (1, 0, 0), 'black', 18),))
    # ---- arms: slim, with wrist blades
    def arm():
        P = s.P; a, b, c = P['armL'], P['foreL'], P['handL']; s.limb('armL', 'foreL', 'handL', .22, .27); s.loft('armL', [(-.3, cr(.44, .5, .3), .05), (0, cr(.62, .74, .28), .08), (.26, cr(.6, .7, .28), .05), (.42, cr(.3, .4, .3), .0)], 'plate', a + A(.06, .04, 0), rot((0, 0, 1), -10), bevel=.035, inset=(.06, -.025, 'red', .06, 1))
        for i in range(3): s.slab('armL', [(-.3 + i * .04, 0), (.3 - i * .04, 0), (.22 - i * .03, .34), (0, .62 - i * .1), (-.22 + i * .03, .34)], .05, ('red', 'plate', 'gold')[i], a + A(.28 + i * .07, .1 - i * .06, 0), (1, .55 - i * .1, 0), taper=.06, bow=.06, bevel=.016)
        s.loft('armL', [(.1, cr(.34, .38)), (.35, cr(.42, .46)), (.75, cr(.34, .4))], 'black', b + A(-.02, 0, 0), rot((0, 0, 1), 15), bevel=.025, inset=(.04, -.015, 'dark', .04, 1)); d = unit(c - b); s.joint('foreL', b, (1, 0, 0), .2, .25); s.rod('foreL', b, c, .12, 'dark'); R = np.stack([unit(np.cross(-d, (0, 0, 1.))), -d, A(0, 0, 1)], 1)
        s.loft('foreL', [(.1, cr(.34, .36)), (.3, cr(.44, .5)), (.72, cr(.54, .6)), (.98, cr(.36, .42))], 'plate', c, R, bevel=.03, inset=(.05, -.02, 'red', .05, 1)); u = R[:, 0] * (-1 if R[0, 0] < 0 else 1)
        for k in (-.13, .13): s.slab('foreL', [(-.07, .1), (.07, .1), (.1, -.3), (.05, -1.1), (0, -1.5), (-.04, -1.0), (-.1, -.3)], .035, 'chrome', c + u * .34 + A(0, .5, k), (1, .0, 0), taper=.25, bevel=.01, seg=1); s.box('foreL', c + u * .32 + A(0, .52, k), (.14, .36, .2), 'black', bevel=.025)
        s.slab('foreL', [(-.03, .3), (.03, .3), (.03, -.3), (-.03, -.3)], .04, 'core', c - d * .52 + A(0, 0, .28), (0, 0, 1), bevel=.006); s.fist('handL', c + A(0, -.06, 0), .82, 'black', claw=True)
    s.both(arm)
    # ---- legs: long, on a fox's toes
    def leg():
        P = s.P; a, b, c = P['legL'], P['shinL'], P['footL']; s.limb('legL', 'shinL', 'footL', .25, .25); s.loft('legL', [(2.4, cr(.44, .5), .1, .12), (2.75, cr(.6, .72), .08, .09), (3.25, cr(.7, .84), .04, .04), (3.62, cr(.5, .6), 0, 0)], 'plate', (a[0], 0, 0), bevel=.04, inset=(.06, -.025, 'plate', .1, 1)); s.slab('legL', [(-.16, .42), (.16, .42), (.22, 0), (0, -.55), (-.22, 0)], .08, 'red', (a[0] + .08, 3.05, .46), (.1, .12, 1), taper=.12, bevel=.022, inset=(.045, -.018, None, .04, 1)); s.slab('legL', [(-.05, .35), (.05, .35), (.03, -.4), (-.03, -.4)], .05, 'core', (a[0] + .42, 3.0, .05), (1, 0, 0), bevel=.008)
        s.joint('shinL', b, (1, 0, 0), .23, .27); s.rod('shinL', b, c, .14, 'dark'); s.slab('shinL', [(-.2, -.1), (.2, -.1), (.16, .22), (0, .46), (-.16, .22)], .13, 'plate', (b[0], b[1] + .0, .34), (0, .25, 1), taper=.15, bevel=.03, inset=(.045, -.018, 'red', .03, 1))
        d = unit(b - c); R = np.stack([A(1, 0, 0), d, np.cross((1, 0, 0), d)], 1); s.loft('shinL', [(.12, cr(.32, .36)), (.35, cr(.4, .46)), (.95, cr(.58, .7), 0, -.05), (1.3, cr(.5, .56), 0, -.02), (1.44, cr(.34, .38))], 'plate', c, R, bevel=.035, inset=(.055, -.022, 'black', .08, 1)); s.slab('shinL', [(-.13, .5), (.13, .5), (.17, .1), (0, -.75), (-.17, .1)], .08, 'red', c + d * .85 + R[:, 2] * .3, R[:, 2], up=d, taper=.14, bevel=.02); s.thruster('shinL', c + d * .8 - R[:, 2] * .34, (0, -.8, -.7), .15, .32); s.slab('shinL', [(-.03, 0), (.03, 0), (.16, .5), (.1, .95), (-.02, 1.15), (-.06, .5)], .05, 'gold', c + d * .9 - R[:, 2] * .3 + A(.2, 0, 0), (1, 0, 0), up=(0, .8, -.6), taper=.1, bevel=.012)
        s.joint('footL', c, (1, 0, 0), .18, .22); x = c[0]; s.loft('footL', [(0, cr(.34, .36)), (.3, cr(.38, .42)), (.74, cr(.46, .34))], 'plate', c + A(0, .02, .02), rot((1, 0, 0), 122), bevel=.03, inset=(.045, -.018, 'red', .04, 1)); s.loft('footL', [(0, cr(.56, .7, .25), 0, .5), (.14, cr(.54, .64, .25), 0, .48), (.3, cr(.36, .4, .28), 0, .4)], 'black', (x, 0, 0), bevel=.03)
        for i in range(3): s.loft('footL', [(0, cr(.17, .22)), (.3, cr(.13, .16)), (.52, cr(.02, .02), 0, -.05)], 'gold', (x + (i - 1) * .18, .1, .74), rot((1, 0, 0), 82) @ rot((0, 0, 1), (i - 1) * -8), bevel=.015)
        s.slab('footL', [(-.06, 0), (.06, 0), (.04, -.6), (-.04, -.6)], .1, 'steel', (x, .62, -.34), (0, .2, -1), bevel=.015)
    s.both(leg)
    # ---- head: fox mask, ears, hair cables
    H = A(0, 6.42, .14); s.loft('head', [(-.34, cr(.28, .36), 0, .0), (-.1, cr(.52, .62), 0, -.02), (.2, cr(.56, .64), 0, -.06), (.42, cr(.32, .36), 0, -.1)], 'black', H, bevel=.035)
    V = []; prof = [(-.02, .33, .25, .30), (.16, .31, .2, .2), (.34, .22, .1, .1), (.55, .12, .0, .04), (.72, .07, -.03, .0)] # z, half width, top, bottom drop
    for z, w, top, bot in prof: y0 = -.12; V += [H + A(w, y0 + top * .25, z + .2), H + A(w * .72, y0 + top + .06, z + .2), H + A(0, y0 + top + .13, z + .21), H + A(-w * .72, y0 + top + .06, z + .2), H + A(-w, y0 + top * .25, z + .2), H + A(-w * .6, y0 - bot * .7 - .03, z + .2), H + A(w * .6, y0 - bot * .7 - .03, z + .2)]
    s.put('head', V, [(i * 7 + j, i * 7 + (j + 1) % 7, i * 7 + 7 + (j + 1) % 7, i * 7 + 7 + j) for i in range(4) for j in range(7)] + [tuple(range(7))[::-1], tuple(28 + j for j in range(7))], 'plate', bevel=.02); s.box('head', H + A(0, -.1, .94), (.09, .07, .06), 'ink', bevel=.02); s.slab('head', [(-.05, -.1), (.05, -.1), (.07, .16), (0, .32), (-.07, .16)], .03, 'red', H + A(0, .17, .4), (0, .75, 1), bevel=.008)
    def face():
        s.slab('head', [(.0, -.02), (.14, .05), (.24, .15), (.1, .11)], .05, 'eye', H + A(.09, .0, .46), (.55, .5, 1), bevel=.006); s.slab('head', [(-.04, -.05), (.14, .01), (.3, .17), (.14, .07)], .05, 'red', H + A(.09, -.01, .44), (.55, .5, 1), bevel=.008)
        for i in range(3): s.slab('head', [(0, 0), (.2, .05 - i * .05), (.2, .075 - i * .05), (0, .03)], .02, 'red', H + A(.14, -.12 - i * .035, .56 - i * .02), (.9, .1, .6), bevel=0)
        s.slab('head', [(-.14, 0), (.15, 0), (.12, .4), (.04, 1.1), (-.08, .42)], .1, 'plate', H + A(.22, .28, .0), (.25, .05, 1), taper=.2, bevel=.025); s.slab('head', [(-.07, .08), (.08, .08), (.06, .38), (.02, .7), (-.03, .38)], .03, 'red', H + A(.235, .28, .09), (.25, .05, 1), bevel=.008)
        s.slab('head', [(-.2, .2), (.16, .24), (.3, -.02), (.06, -.34), (-.16, -.2)], .07, 'plate', H + A(.31, .0, .02), (1, 0, .15), taper=.1, bevel=.02, inset=(.04, -.015, 'red', .03, 1)); s.hose('head', [(.2, 6.2, .1), (.45, 5.95, .2), (.3, 5.8, .05)], .03); s.hose('head', [(.33, 6.35, .2), (.5, 6., .35), (.42, 5.6, .55), (.5, 5.35, .6)], .028, 'red')
        s.turn('head', [(0, .045), (.1, .05), (.14, .02)], (.5, 5.33, .62), (0, -1, 0), 'gold', 10)
    s.both(face); s.turn('head', [(0, .09), (.04, .1), (.06, .06), (.07, .001)], H + A(0, .33, .3), (0, .6, 1), 'gold', 14, mats=['gold', 'gold', 'core', 'core'])
    for i in range(5): s.hose('head', [H + A((i - 2) * .1, .1, -.3), H + A((i - 2) * .16, .0, -.7), H + A((i - 2) * .2, -.7, -.75 - .06 * abs(i - 2)), H + A((i - 2) * .22, -1.3, -.55)], .05, 'black', seg=6)
    return s, dict(chip=.3, dirt=.4, rust=.05), '#8d7bff'
