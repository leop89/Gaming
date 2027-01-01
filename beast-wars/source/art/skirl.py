"""Skirl: a marsh crane who duels with the edge of his wings."""
from kit import *
PLUME, NECK, SCALE, HAKAMA, SASH, LINEN, LACQ, GOLD, BEAK = range(9); FEATH, FEATW, CREST, EYE, LID, TALON, COAT, BLADE, BREAST, TAIL, HAT = range(20, 31)
PAL = {PLUME: '#dfe6ea', NECK: '#1c2530', SCALE: '#3a4148', HAKAMA: '#1f3d47', SASH: '#c62b2b', LINEN: '#e9dfc8', LACQ: '#8e1f22', GOLD: '#dba442', BEAK: '#e9c56b', LID: '#0d1116', TALON: '#20252b', COAT: '#c62b2b', BLADE: '#dff3ee', HAT: '#c9a35c'}
RIG = dict(hips=[0, 1., 0], chest=[0, 1.28, .02], neck=[0, 1.42, .06], sh=[.19, 1.36, 0], arm=[.33, .36], armDir=[1, -.85, 0], hip=[.1, .94, 0], leg=[.42, .44], ankle=.08, knee=-1, tail=[[0, .98, -.18], [0, .88, -.42]], ex=[.05, 1.9, .02], exOn=2, jaw=[0, 1.855, .13])
FLEX = {CREST: .8, COAT: 1., FEATH: .3, FEATW: .2, BREAST: .35, TAIL: .5}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; u = .92; P, A = anatomy(r, u, .86, PLUME, PLUME, NECK); pt = Parts(); rng = np.random.default_rng(6); sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    P += [cap(1, (0, 1.38, .03), (0, 1.5, .075), .09, .066, PLUME, .04), cap(2, (0, 1.5, .075), (0, 1.66, .07), .064, .052, NECK, .02), cap(2, (0, 1.66, .07), (0, 1.84, .03), .052, .058, NECK, .02), ball(2, (0, 1.89, .045), (.074, .072, .096), PLUME, .012), ball(2, (0, 1.935, .05), (.05, .035, .075), SASH, .006), cap(2, (0, 1.885, .11), (0, 1.868, .2), .042, .026, BEAK, .008), cap(2, (0, 1.868, .2), (0, 1.846, .42), .026, .006, BEAK, .01), cap(17, (0, 1.85, .11), (0, 1.84, .2), .026, .016, BEAK, .004), cap(17, (0, 1.84, .2), (0, 1.832, .38), .016, .004, BEAK, .008)]
    P += both(ball(2, (.046, 1.9, .1), (.026, .02, .03), PLUME, -.008, 0, -.3), cap(2, (.02, 1.93, .13), (.06, 1.94, .05), .014, .014, PLUME, .005)); eye(pt, (.05, 1.9, .092), (1.1, .05, 1), (.026, .015), .34, EYE, LID, lidk=1.1, deep=.016)
    P += fist(wr, d, .105, 4, NECK, pt, TALON, .3); P += rings(el, d, [.06 + i * .024 for i in range(7)], .041, LINEN, 4, .0135, .96)
    # hakama, deep pleats, over long scaled legs
    hx = .1; P += [ball(0, (0, .97, 0), (.155, .12, .125), HAKAMA, .03)]; P += both(cap(7, (hx, .94, 0), (hx + .02, .58, 0), .105, .125, HAKAMA, .012), cap(8, (hx + .02, .54, -.01), (hx + .03, .36, -.03), .125, .14, HAKAMA, .03)); P += [ball(0, (0, .6, 0), (.012, .34, .3), HAKAMA, -.015)]
    for i in range(11): a = i * .571; P += both(cap(7, (hx + np.cos(a) * .1, .9, np.sin(a) * .1), (hx + .02 + np.cos(a) * .125, .55, np.sin(a) * .125), .009, .018, HAKAMA, .004), cap(8, (hx + .02 + np.cos(a) * .125, .55, np.sin(a) * .125 - .01), (hx + .03 + np.cos(a) * .15, .34, np.sin(a) * .15 - .03), .018, .02, HAKAMA, .004))
    P += both(ball(8, (hx + .03, .31, -.03), (.118, .085, .118), HAKAMA, -.006), cap(8, (hx, .52, 0), (hx, .08, 0), .036, .024, SCALE, .01), ball(8, (hx, .52, -.02), (.04, .05, .042), SCALE, .02), *[cap(9, (hx, .05, .0), (hx + w, .018, .2 - abs(w) * .5), .024, .013, SCALE, .008) for w in (-.08, 0, .08)], cap(9, (hx, .05, 0), (hx, .02, -.11), .022, .012, SCALE, .008))
    for w, zz, dz in ((-.08, .16, 1), (0, .2, 1), (.08, .16, 1), (0, -.11, -1)): [pt.spike(((hx + w) * z, .02, zz * 1.), (w * 5 * z, .1, dz), .075, .013, bone_of(z, 9), TALON, bend=(0, -.5, 0), flat=.9, belly=.05) for z in (1, -1)]
    P += belt(1.03, .15, .128, SASH, .92, 3); P += [ball(0, (-.06, 1.06, .125), (.034, .028, .024), SASH, .005), ball(1, (0, 1.24, .145), (.05, .05, .018), LACQ, .003), ball(1, (0, 1.24, .155), (.032, .032, .018), GOLD, .002)]
    for x0, L, dx in ((-.055, .44, 0), (-.085, .34, -.05)): pt.ribbon([(x0, 1.05, .145), (x0 - .01 + dx * .3, 1.05 - L * .4, .17), (x0 + dx, 1.05 - L, .165)], [.018, .03, .042], (1, .1, 0), 0, COAT, n=5)
    # lacquered half armour on the sword side, and a torn half-cape on the other
    for k in range(4): P += [ball(3, along(sh, norm((1, -.5, 0)), .015 + k * .042, (0, .05 - k * .012, 0)), (.088 - k * .003, .026, .1 - k * .004), LACQ if k % 2 == 0 else GOLD, .002, 0, -.6 - k * .12)]
    for i, a in enumerate(np.linspace(1.75, 4.5, 8)): t = np.linspace(0, 1, 7); L = .5 + .08 * (i % 2); pt.ribbon([(np.sin(a) * (.15 + .1 * x) - .03, 1.44 - L * x, np.cos(a) * (.1 + .16 * x) - .02) for x in t], .045 + .03 * t, (np.cos(a), 0, -np.sin(a)), 1, COAT, n=5)
    # wings along the arms: long primaries with edges like razors
    for z in (1, -1):
        for bn0, a0, a1, n, L0, L1 in ((3, sh, el, 7, .2, .3), (4, el, wr, 9, .32, .56)):
            for k in range(n): t = (k + .5) / n; p = np.array(side(z, a0 + (a1 - a0) * t)) + (0, -.02, -.035); q = norm(side(z, d)); feather(pt, p, q * (.05 + .55 * t * (bn0 == 4)) + np.array([0, -.5, -.85]), L0 + (L1 - L0) * t, .034, np.cross(norm((0, -.5, -.85)), norm((z * .3, .8, -.5))), bone_of(z, bn0), FEATH, .12)
            for k in range(n): t = (k + .5) / n; p = np.array(side(z, a0 + (a1 - a0) * t)) + (0, .0, -.035); feather(pt, p, np.array([.1 * z, -.35, -.9]), (L0 + (L1 - L0) * t) * .5, .032, np.cross(norm((0, -.5, -.85)), norm((z * .3, .8, -.5))), bone_of(z, bn0), FEATW, .1)
        for k in range(3): w = np.array(side(z, along(el, d, .27 + k * .03))); pt.spike(w + (0, 0, -.03), np.array(side(z, d)) * .9 + (0, -.15, -.25), .36 - k * .06, .02, bone_of(z, 4), BLADE, bend=(0, -.15, -.1), flat=.3)
    for k in range(7): x = (k - 3) / 3; pt.spike((x * .03, 1.945 - abs(x) * .012, .01), (x * .3, .42 - abs(x) * .28, -1), .46 - .13 * abs(x), .022, 2, CREST, bend=(0, -.25, 0), flat=.55, K=8)
    for k in range(12): a = (k / 12) * 2 * np.pi; o = np.array([np.sin(a), 0, np.cos(a)]); pt.spike((o[0] * .07, 1.5, o[2] * .07 + .065), (o[0] * .8, -1, o[2] * .8), .17, .026, 1, BREAST, bend=(0, -.2, 0), flat=.5)
    for k in range(9): x = (k - 4) / 4; feather(pt, (x * .06, .98, -.12), (x * .5, -.35 - .2 * abs(x), -1), .5 - .1 * abs(x), .042, (1, .25 * x, 0), 13, TAIL, .3)
    return P, pt
def paint(P, N, mat, info, part=None):
    c, sh, ink, gl = base(P, N, mat, info, part, PAL, {CREST: ('#8e1f22', '#e23a30', '#1c2530', .8, .5), BREAST: ('#b8c4cc', '#eef3f5', '#ffffff', .6, .5), BLADE: ('#3a4a50', '#cfe9e2', '#ffffff', .55, .3)}, {GOLD: .95, LACQ: .9, BEAK: .6, TALON: .9, BLADE: .95, SCALE: .5}, {EYE: dict(iris='#ffd23a', rim='#d9731c', top='#e59a22', slit=.2, ground='#200d08')}, (((-.11, 1.36), (.08, 1.16), .006, '#e59a8a'),), (COAT,), '#f0c96a', (PLUME,), .2); a = np.abs(P[:, 0])
    if part is None:
        hd = (mat == PLUME) & (info['bone'] == 2); c[hd & (np.abs(P[:, 1] - 1.898 + (P[:, 2] - .1) * .15) < .016) & (P[:, 2] > -.02)] = lin('#1c2530'); m = (mat == PLUME) & (np.sin(P[:, 1] * 70 + np.abs(np.sin(a * 60)) * 2.2) > .86) & ~hd; c[m] = lin('#a9b7c2'); m = (mat == SCALE) & (np.abs(np.sin(P[:, 1] * 150)) < .25); ink[m] = .8; h = mat == HAKAMA; c[h & (N[:, 1] < -.35) & (P[:, 1] < .5)] = lin('#0d1a20'); c[h & (P[:, 1] < .375) & (N[:, 1] > -.35)] = lin('#dba442'); wv = h & (P[:, 1] < .5) & (P[:, 1] > .385) & (np.abs(P[:, 1] - .44 - .022 * np.sin(np.arctan2(P[:, 2], a - .12) * 7)) < .008); c[wv] = lin('#7fc4b8'); b = (mat == BEAK) & (P[:, 2] > .3); c[b] = lin('#8e1f22'); ink[(mat == BEAK) & (np.abs(P[:, 1] - 1.853 + (P[:, 2] - .11) * .05) < .0022)] = 1
    else:
        u, w = part[:, 0], part[:, 1]
        for k, (c0, c1) in {FEATH: ('#dfe6ea', '#17202a'), FEATW: ('#eef3f5', '#9fb0bc'), TAIL: ('#cfd8de', '#17202a')}.items():
            m = mat == k; t = u[m] + .06 * np.abs(w[m]); g = np.where((t > .52)[:, None], lin(c1), lin(c0)); g = np.where(((t > .46) & (t <= .52) & (k != FEATW))[:, None], lin('#3e8f8a'), g); c[m] = g; ink[m] = np.maximum(ss(.09, .03, np.abs(w[m])) * .7, (np.abs(np.sin(u[m] * 42 + np.abs(w[m]) * 7)) < .09) * .35)
    return c, sh, ink, gl
