import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from sculpt import *
H = ROOT+'/RawAssets/tex/Hair_CA.png'
def rib(P, axis, f, a): return a*np.sin(P@v3(*axis)*f)
def crawler():
    c = Creature('Crawler', 5); hip = v3(-.52, 0, .70); ch = v3(.12, 0, .80); nk = v3(.30, 0, .84); hd = v3(.42, 0, .86)
    c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('pelvis', 'root', hip, (-.3, 0, .77)); c.bone('spine1', 'pelvis', (-.3, 0, .77), (-.08, 0, .82)); c.bone('spine2', 'spine1', (-.08, 0, .82), nk); c.bone('neck', 'spine2', nk, hd); c.bone('head', 'neck', hd, (.66, 0, .82)); c.bone('jaw', 'head', (.47, 0, .80), (.63, 0, .74))
    sh = v3(.16, .19, .78); el = v3(.20, .40, .47); wr = v3(.34, .33, .10); hp = v3(-.52, .11, .68); kn = v3(-.24, .33, .52); an = v3(-.56, .27, .11)
    c.bone2('arm1', 'spine2', sh, el, False); c.bone2('arm2', 'arm1', el, wr); c.bone2('arm3', 'arm2', wr, (.50, .33, .02)); c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (-.36, .29, .02))
    c.ell('pelvis', (-.50, 0, .70), (.13, .125, .10)); c.cap('spine1', (-.40, 0, .73), (-.12, 0, .775), .078, .082, .07); c.ell('spine2', (.06, 0, .765), (.225, .155, .145), .07); c.ell2('arm1', (.14, .15, .80), (.085, .07, .075), .05)
    c.cap('neck', (.20, 0, .82), (.42, 0, .855), .062, .048, .05); c.ell('head', (.50, 0, .885), (.135, .083, .088), .03); c.ell('head', (.585, 0, .835), (.085, .058, .055), .04); c.cap('jaw', (.50, 0, .795), (.635, 0, .775), .038, .024, .02); c.ellm('head', (.575, .05, .875), (.045, .026, .018), .02)
    c.cap2('arm1', sh, el, .046, .031, .04); c.cap2('arm1', (.17, .26, .66), (.19, .34, .56), .048, .036, .04); c.cap2('arm2', el, wr, .036, .021, .02); c.cap2('arm2', (.215, .395, .43), (.26, .37, .30), .040, .026, .03); c.ell2('arm3', (.375, .33, .055), (.055, .042, .028), .025)
    for i, (dy, l) in enumerate(((-.040, .15), (-.014, .185), (.014, .18), (.040, .155))): c.cap2('arm3', (.40, .33+dy*.7, .05), (.40+l*.5, .33+dy*1.35, .052), .0125, .0115, .012); c.cap2('arm3', (.40+l*.5, .33+dy*1.35, .052), (.40+l, .33+dy*1.6, .016), .0115, .007, .008)
    c.cap2('arm3', (.35, .295, .05), (.40, .245, .02), .012, .007, .012)
    c.cap2('leg1', hp, kn, .070, .042, .05); c.cap2('leg1', (-.46, .16, .66), (-.33, .28, .56), .068, .05, .04); c.cap2('leg2', kn, an, .043, .023, .02); c.cap2('leg2', (-.29, .325, .455), (-.42, .30, .30), .045, .027, .03); c.cap2('leg3', an, (-.44, .28, .035), .027, .024, .03); c.cap2('leg3', (-.58, .27, .05), (-.44, .28, .03), .022, .025, .03)
    for dy in (-.03, 0, .03): c.cap2('leg3', (-.45, .28+dy*.7, .03), (-.355, .28+dy*1.5, .013), .013, .008, .012)
    c.cutm((.575, .043, .872), (.030, .021, .0165), .012); c.cut((.60, 0, .803), (.075, .045, .009), .010); c.cutm((.665, .010, .848), (.012, .005, .008), .006)
    for i in range(9): x = -.45+i*.075; c.ell('spine1' if x < -.08 else 'spine2', (x, 0, .815+.075*math.exp(-((x-.05)/.2)**2)), (.017, .013, .022), .018)
    n = c.noise
    def disp(V, N, W):
        ribs = np.exp(-((V[:, 0]-.05)/.17)**2)*np.clip(np.abs(V[:, 1])/.09, 0, 1)*np.clip((V[:, 2]-.64)*12, 0, 1)*(np.abs(V[:, 1]) < .19)*np.clip((.89-V[:, 2])*14, 0, 1); d = .0085*np.sin((V[:, 0]*1.0+(V[:, 2]-.76)*.42)*142)*ribs
        limb = np.clip(1-V[:, 2]/.55, 0, 1); d += .0022*n(V*v3(1, 1, .25), 60)*(.4+limb); d += .0016*n(V, 45)+.0010*n(V, 110); return d
    def col(V, N, W):
        a = n(V, 7); b = n(V, 26); base = np.array([.50, .44, .39])[None]*(1+.11*a[:, None])*(1+.09*b[:, None]); dirt = np.clip((.22-V[:, 2])/.2, 0, 1)*.85+np.clip(a-.9, 0, 1)*.4; base = base*(1-dirt[:, None])+np.array([.09, .065, .045])*dirt[:, None]; vein = np.clip(1-np.abs(n(V, 16))*7, 0, 1)*.35; base *= 1-vein[:, None]*np.array([.55, .45, .25])
        e = np.exp(-(np.linalg.norm((V*[1, 0, 1]+[0, 0, 0])-[.585, 0, .872], axis=1)/.045)**2)*(np.abs(V[:, 1]) > .015); base = base*(1-.75*e[:, None])+np.array([.10, .03, .03])*.75*e[:, None]; m = np.exp(-((V[:, 2]-.803)/.012)**2)*np.clip((V[:, 0]-.52)*30, 0, 1); return base*(1-.8*m[:, None])+np.array([.10, .015, .015])*.8*m[:, None]
    c.build(.0072, disp, col, .02)
    for s in (1, -1): c.sphere('Eye', 'head', (.578, .040*s, .871), .0155, (.95, .93, .82)); 
    for i in range(9):
        t = (i-4)/4; x = .652-.06*t*t; y = .036*t
        for z, d, b in ((.812, -.020, 'head'), (.791, .017, 'jaw')): c.spike('Bone', b, (x, y, z), (x+.004, y*1.02, z+d*c.g.uniform(.75, 1.25)), .0048, (.62, .54, .38))
    for s in (1, -1):
        for dy, l in ((-.040, .15), (-.014, .185), (.014, .18), (.040, .155)): c.spike('Bone', 'arm3L' if s > 0 else 'arm3R', (.395+l, (.33+dy*1.6)*s, .018), (.445+l, (.33+dy*1.72)*s, .002), .0075, (.14, .11, .09), (0, 0, .02))
        for dy in (-.03, 0, .03): c.spike('Bone', 'leg3L' if s > 0 else 'leg3R', (-.36, (.28+dy*1.5)*s, .014), (-.322, (.28+dy*1.6)*s, .002), .007, (.14, .11, .09))
    c.fur(260, lambda V: np.full(len(V), .16), .03, lambda V, N: np.tile([-.6, 0, -.8], (len(V), 1)), lambda V, N, W: ((V[:, 0] > .42)&(V[:, 0] < .54)&(V[:, 2] > .915)).astype(float), lambda V: np.tile([.10, .09, .08], (len(V), 1)), .15); return c
def nightcrawler():
    c = Creature('Nightcrawler', 8); c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('pelvis', 'root', (0, 0, 1.00), (0, 0, 1.06)); c.bone('spine1', 'pelvis', (0, 0, 1.06), (0, 0, 1.12)); c.bone('head', 'spine1', (0, 0, 1.12), (0, 0, 1.26)); hp = v3(0, .036, 1.00); kn = v3(.05, .085, .52); an = v3(-.05, .10, .06)
    c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (.08, .10, .015))
    c.ell('pelvis', (0, 0, 1.01), (.050, .066, .055), .04); c.cap('spine1', (0, 0, 1.03), (.004, 0, 1.13), .040, .025, .03); c.ell('head', (.014, 0, 1.195), (.055, .044, .066), .02); c.cap2('leg1', hp, kn, .044, .028, .035); c.cap2('leg2', kn, (-.035, .098, .20), .028, .034, .03); c.cap2('leg2', (-.035, .098, .20), an, .036, .058, .04); c.cap2('leg3', (-.04, .10, .025), (.07, .10, .016), .026, .015, .03); c.cutm((.062, .020, 1.203), (.014, .012, .021), .008); n = c.noise
    def disp(V, N, W): a = np.arctan2(V[:, 1]-np.sign(V[:, 1])*.09, V[:, 0]); low = np.clip((.62-V[:, 2])/.5, 0, 1); return .0085*low*np.sin(a*6+V[:, 2]*8+n(V, 6)*2.2)*np.clip(V[:, 2]*14, 0, 1)+.0034*n(V*v3(1, 1, .25), 46)-.0040*np.exp(-(np.abs(n(V*v3(1, 1, .6), 17))/.07)**2)+.0016*n(V, 120)
    def col(V, N, W): b = np.array([.40, .38, .35])[None]*(1+.13*n(V, 9)[:, None]+.06*n(V, 50)[:, None]); d = np.clip((.40-V[:, 2])/.40, 0, 1)**1.3*.9; e = np.exp(-((V[:, 2]-1.203)/.026)**2-((np.abs(V[:, 1])-.020)/.015)**2)*(V[:, 0] > .03); v = np.clip(1-np.abs(n(V, 20))*7, 0, 1)*.3; b = b*(1-v[:, None]); b = b*(1-d[:, None])+np.array([.085, .062, .042])*d[:, None]; return b*(1-.94*e[:, None])
    c.build(.0052, disp, col, .02)
    for s in (1, -1): c.sphere('Eye', 'head', (.056, .020*s, 1.203), .0105, (.02, .02, .025))
    return c
def sasquatch():
    c = Creature('Sasquatch', 11); c.bone('root', None, (0, 0, 0), (0, 0, .15)); c.bone('pelvis', 'root', (-.05, 0, 1.28), (-.03, 0, 1.45)); c.bone('spine1', 'pelvis', (-.03, 0, 1.45), (0, 0, 1.75)); c.bone('spine2', 'spine1', (0, 0, 1.75), (.10, 0, 2.12)); O = v3(.115, 0, -.150); c.bone('neck', 'spine2', (.10, 0, 2.06), v3(.19, 0, 2.25)+O); c.bone('head', 'neck', v3(.19, 0, 2.25)+O, v3(.30, 0, 2.62)+O); c.bone('jaw', 'head', v3(.24, 0, 2.27)+O, v3(.38, 0, 2.20)+O)
    sh = v3(.04, .40, 2.03); el = v3(-.02, .56, 1.48); wr = v3(.14, .56, 1.00); hp = v3(-.05, .17, 1.24); kn = v3(.05, .21, .68); an = v3(-.07, .21, .11)
    c.bone2('arm1', 'spine2', sh, el, False); c.bone2('arm2', 'arm1', el, wr); c.bone2('arm3', 'arm2', wr, (.20, .55, .80)); c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (.17, .24, .03))
    c.ell('pelvis', (-.05, 0, 1.30), (.21, .275, .19), .1); c.ell('spine1', (.02, 0, 1.55), (.25, .305, .26), .16); c.cap('spine1', (-.01, 0, 1.38), (.0, 0, 1.80), .235, .265, .16); c.ell('spine2', (.02, 0, 1.90), (.275, .395, .285), .12); c.ellm('spine2', (.155, .16, 1.93), (.13, .165, .125), .06); c.ellm('spine2', (.0, .23, 2.12), (.15, .19, .105), .1); c.ell2('arm1', (.03, .41, 2.02), (.145, .125, .15), .09)
    c.cap('neck', (.03, 0, 2.08), v3(.17, 0, 2.31)+O, .20, .135, .10); c.ellm('spine2', (-.04, .13, 2.13), (.16, .17, .13), .12); HN = len(c.vol); c.ell('head', (.205, 0, 2.43), (.155, .125, .145), .05); c.ell('head', (.13, 0, 2.525), (.12, .060, .075), .07); c.ell('head', (.31, 0, 2.355), (.095, .082, .075), .05); c.ellm('head', (.340, .046, 2.462), (.058, .062, .026), .022); c.cap('jaw', (.25, 0, 2.275), (.355, 0, 2.27), .075, .052, .04); c.ell('head', (.383, 0, 2.395), (.040, .050, .028), .02)
    c.vol[HN:] = [(b, p+O, e if e is None else e+O, ra, rc, k, x) for b, p, e, ra, rc, k, x in c.vol[HN:]]
    c.cap2('arm1', sh, el, .115, .082, .07); c.cap2('arm1', (.05, .45, 1.86), (.02, .52, 1.62), .118, .09, .05); c.cap2('arm2', el, wr, .088, .052, .04); c.cap2('arm2', (.02, .57, 1.42), (.07, .57, 1.22), .098, .07, .05); c.ell2('arm3', (.155, .555, .93), (.052, .062, .095), .035)
    for i, (dx, l) in enumerate(((-.040, .12), (-.012, .15), (.018, .145), (.046, .12))): c.cap2('arm3', (.165+dx, .555, .87), (.185+dx*1.2, .545, .87-l*.55), .023, .021, .015); c.cap2('arm3', (.185+dx*1.2, .545, .87-l*.55), (.19+dx*1.2, .515, .87-l), .021, .015, .01)
    c.cap2('arm3', (.19, .52, .95), (.245, .485, .87), .024, .017, .02); c.cap2('leg1', hp, kn, .165, .095, .1); c.cap2('leg1', (-.02, .20, 1.10), (.03, .22, .85), .165, .115, .08); c.cap2('leg2', kn, an, .098, .058, .05); c.cap2('leg2', (.0, .22, .58), (-.05, .215, .32), .110, .072, .06); c.cap2('leg3', (-.12, .21, .06), (.14, .235, .045), .062, .062, .05)
    for i, dy in enumerate((-.055, -.02, .012, .040, .066)): c.cap2('leg3', (.13, .235+dy, .04), (.215-.013*i, .238+dy*1.15, .025), .027, .024-.002*i, .012)
    c.cutm((.352, .050, 2.432), (.026, .024, .015), .014); c.cut((.385, 0, 2.316), (.06, .055, .007), .01); c.cutm((.421, .020, 2.392), (.014, .012, .010), .006); c.neg = [(p+O, ra, k) for p, ra, k in c.neg]; n = c.noise
    face = lambda V: np.clip(1-np.linalg.norm((V-O-[.37, 0, 2.38])/[.085, .085, .115], axis=1), 0, 1)*3; hand = lambda V, W: (W[:, c.order.index('arm3L')]+W[:, c.order.index('arm3R')]+(W[:, c.order.index('leg3L')]+W[:, c.order.index('leg3R')])*(V[:, 2] < .10))
    def disp(V, N, W): f = face(V).clip(0, 1); return (.010*n(V*v3(1, 1, .28), 17)+.006*n(V*v3(1, 1, .3), 42))*(1-f)+.003*n(V, 55)*f+.0015*n(V, 100)
    def col(V, N, W): f = np.maximum(face(V).clip(0, 1), hand(V, W).clip(0, 1))[:, None]; hr = np.array([.040, .023, .013])[None]*(1+.3*n(V, 9)[:, None]); sk = np.array([.085, .060, .048])[None]*(1+.16*n(V, 40)[:, None]); m = np.exp(-((V[:, 2]-O[2]-2.316)/.011)**2)*(V[:, 0] > .33+O[0]); return (hr*(1-f)+sk*f)*(1-.75*m[:, None])
    c.build(.0125, disp, col, .05)
    for s in (1, -1): c.sphere('Eye', 'head', v3(.350, .050*s, 2.431)+O, .0130, (.16, .075, .02))
    for i in range(7): t = (i-3)/3; c.spike('Bone', 'head', v3(.41-.035*t*t, .040*t, 2.324)+O, v3(.413-.035*t*t, .040*t, 2.324-(.020 if abs(i-3) == 2 else .008))+O, .0065, (.26, .21, .13)); c.spike('Bone', 'jaw', v3(.40-.035*t*t, .036*t, 2.303)+O, v3(.402-.035*t*t, .036*t, 2.303+(.016 if abs(i-3) == 2 else .007))+O, .0060, (.26, .21, .13))
    def flow(V, N): f = np.tile([-.18, 0, -1.], (len(V), 1)); h = (V[:, 2] > 2.17)&(V[:, 0] > .1); f[h] = np.c_[-1.0*np.ones(h.sum()), np.sign(V[h, 1])*.35, -.75*np.ones(h.sum())]; a = (np.abs(V[:, 1]) > .47)&(V[:, 2] < 1.5); f[a] = [-.6, 0, -.8]; return f
    def dens(V, N, W): f = face(V); return np.where((f > .35)|(hand(V, W) > .5)|(V[:, 2] < .05)|(np.linalg.norm((np.abs(V-O*[1, 1, 1])*[1, 1, 1]-[.350, .050, 2.431])/[.09, .06, .05], axis=1) < 1), 0, 1.)*(1+.9*(V[:, 2] > 1.95)+.5*(V[:, 2] > 1.3))
    length = lambda V: np.interp(V[:, 2], [.1, .5, 1.2, 1.5, 1.95, 2.1, 2.2, 2.5], [.10, .14, .20, .22, .22, .19, .080, .090])*(1+.30*n(V, 7)).clip(.55, 1.5); tint = lambda V: np.array([.078, .043, .023])[None]*(1+.30*n(V, 4)[:, None]+.30*n(V, 13)[:, None]).clip(.35, 2.0)*(1+.5*np.clip(V[:, [2]]-2.0, 0, .3)*(V[:, [0]] < .1)/.3)
    c.fur(24000, length, .088, flow, dens, tint, .34, root=.38); return c
def mothman():
    c = Creature('Mothman', 14); c.bone('root', None, (0, 0, 0), (0, 0, .15)); c.bone('pelvis', 'root', (-.03, 0, 1.02), (-.02, 0, 1.18)); c.bone('spine1', 'pelvis', (-.02, 0, 1.18), (0, 0, 1.42)); c.bone('spine2', 'spine1', (0, 0, 1.42), (.06, 0, 1.75)); c.bone('head', 'spine2', (.06, 0, 1.75), (.12, 0, 2.05))
    hp = v3(-.03, .11, 1.0); kn = v3(.08, .14, .56); an = v3(-.08, .14, .12); w0 = v3(-.09, .15, 1.68); w1 = v3(-.16, .98, 1.98); w2 = v3(-.24, 2.06, 1.72)
    c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (.10, .15, .02)); c.bone2('wing1', 'spine2', w0, w1, False); c.bone2('wing2', 'wing1', w1, w2)
    c.ell('pelvis', (-.03, 0, 1.06), (.12, .145, .15), .08); c.cap('spine1', (-.02, 0, 1.18), (0, 0, 1.45), .125, .165, .09); c.ell('spine2', (.0, 0, 1.58), (.185, .235, .22), .09); c.ell('spine2', (.01, 0, 1.74), (.15, .17, .11), .08); c.ell('head', (.07, 0, 1.87), (.115, .115, .115), .07); c.ellm('head', (.135, .062, 1.875), (.052, .05, .056), .03); c.cap('head', (.14, 0, 1.82), (.175, 0, 1.79), .028, .012, .02)
    c.cap2('leg1', hp, kn, .085, .045, .05); c.cap2('leg2', kn, an, .043, .024, .03); c.cap2('leg3', an, (-.02, .145, .035), .026, .022, .02)
    for dy, l in ((-.05, .10), (0, .13), (.05, .10)): c.cap2('leg3', (-.02, .145, .035), (.02+l*.6, .145+dy, .03), .017, .011, .015)
    c.cap2('wing1', w0, w1, .048, .026, .04); c.cap2('wing2', w1, (-.20, 1.62, 1.90), .026, .014, .02); c.cap2('wing2', (-.20, 1.62, 1.90), w2, .014, .007, .01); n = c.noise
    def disp(V, N, W): return .007*n(V*v3(1, 1, .4), 30)+.003*n(V, 80)
    def col(V, N, W): return np.array([.040, .037, .036])[None]*(1+.3*n(V, 14)[:, None])
    c.build(.0095, disp, col, .04)
    for s in (1, -1): c.sphere('EyeRed', 'head', (.158, .067*s, 1.882), (.036, .040, .043), (1, .05, .02), 24)
    for s, S in ((1, 'L'), (-1, 'R')):
        for dy, l in ((-.05, .10), (0, .13), (.05, .10)): c.spike('Bone', 'leg3'+S, (.02+l*.6, (.145+dy)*s, .03), (.075+l*.6, (.145+dy*1.25)*s, .003), .011, (.06, .05, .045), (0, 0, .03))
        c.spike('Bone', 'leg3'+S, (-.06, .145*s, .04), (-.13, .145*s, .008), .010, (.06, .05, .045), (0, 0, .03))
        c.spike('Bone', 'head', (.10, .045*s, 1.965), (.05, .17*s, 2.20), .007, (.07, .06, .055), (.16, 0, .05))
        nu, nv = 40, 26; lead = np.array([w0, (w0+w1)/2+[0, 0, .05], w1, (-.20, 1.62, 1.90), w2]); lu = np.array([0, .22, .46, .78, 1.]); V = []; C = []; W = []; U = []
        for i in range(nu+1):
            u = i/nu; L = np.array([np.interp(u, lu, lead[:, k]) for k in range(3)]); drop = np.interp(u, [0, .12, .35, .62, .85, 1], [.62, .80, .98, .92, .55, .03])*(1+.045*math.cos(u*30)); 
            for j in range(nv+1):
                v = j/nv; p = L+np.array([-.10*v-.05*math.sin(v*3.1), -.10*v*u, -drop*v]); p[0] += .030*math.sin(u*31)*v*(1-v*.4)+.006*c.g.normal()*(v > .97); V.append([p[0], p[1]*s, p[2]])
                d1 = math.hypot((u-.40)/.8, (v-.48)*.75); d2 = math.hypot((u-.72)/.8, (v-.36)*.75); eye = lambda d, r: (1 if d < r*.45 else 0)*np.array([.012, .010, .010])+(1 if r*.45 <= d < r*.72 else 0)*np.array([.23, .13, .06])+(1 if r*.72 <= d < r else 0)*np.array([.02, .017, .016]); q = eye(d1, .115)+eye(d2, .085); bnd = .5+.5*math.sin(v*17+math.sin(u*19)*.9); b = np.array([.062, .055, .050])*(.55+.7*bnd)*(1.2-.5*v)*(1+.25*c.noise(np.array([[u*2, v*2, 0]]), 9)[0]); C.append(q if q.sum() else b.clip(.008))
                w = np.zeros(len(c.order)); a = np.clip((u-.36)/.2, 0, 1); body = np.clip(1-u/.14, 0, 1)*.8; w[c.order.index('wing1'+S)] = (1-a)*(1-body); w[c.order.index('wing2'+S)] = a; w[c.order.index('spine2')] = body*(1-v*.6); w[c.order.index('spine1')] = body*v*.6; W.append(w); U.append((u, v))
        F = [t for i in range(nu) for j in range(nv) for t in ((i*(nv+1)+j, (i+1)*(nv+1)+j, (i+1)*(nv+1)+j+1), (i*(nv+1)+j, (i+1)*(nv+1)+j+1, i*(nv+1)+j+1))]; F = np.array(F); c.sheet('Wing', V, F if s > 0 else F[:, ::-1], C, W, np.array(U))
    dens = lambda V, N, W: ((V[:, 2] > .62)&(np.abs(V[:, 1]) < .32)&~((V[:, 0] > .13)&(V[:, 2] > 1.80)&(V[:, 2] < 1.94))).astype(float)*(1+1.4*(V[:, 2] > 1.55)); c.fur(8500, lambda V: np.interp(V[:, 2], [.6, 1.1, 1.6, 1.78, 2.], [.06, .09, .13, .13, .055]), .055, lambda V, N: np.tile([-.15, 0, -1.], (len(V), 1)), dens, lambda V: np.array([.105, .093, .085])[None]*(1+.3*n(V, 7)[:, None]).clip(.5, 1.7), .42); return c
if __name__ == '__main__':
    A = dict(crawler=(crawler, (0, 0, .5), 3.6), nightcrawler=(nightcrawler, (0, 0, .62), 3.4), sasquatch=(sasquatch, (0, 0, 1.33), 7.4), mothman=(mothman, (0, 0, 1.1), 7.6))
    for k in sys.argv[1:]: f, t, d = A[k]; f().export(); preview(f'/tmp/{k}.png', [(.35, .1), (1.45, .08), (2.6, .2)], target=t, dist=d, hair=H)
