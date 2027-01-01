"""The four cryptids, each rebuilt on scanned human anatomy (human.py) and laid on the skeleton the game animates."""
import sys, math, cv2
from human import *
from sculpt import Creature, Noise, mirror
from scipy.spatial import cKDTree
SP = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'spine_04', 'spine_05', 'neck_01', 'neck_02', 'head']; LIMB = {'upperarm': 'arm1', 'lowerarm': 'arm2', 'thigh': 'leg1', 'calf': 'leg2', 'foot': 'leg3', 'ball': 'leg3'}; ARM = ('clavicle', 'upperarm', 'lowerarm', 'hand')+FING
def tone(b):
    """evens out the colour where two pieces of the skin maps meet"""
    q = np.zeros((len(b.V), 3))
    for hd, f in ((True, 'head'), (False, 'body')): im = cv2.GaussianBlur(cv2.resize(cv2.imread(f'{SRC}/c_{f}.png'), (1024, 1024), interpolation=cv2.INTER_AREA), (0, 0), 7)[..., ::-1].astype(float)/255; m = b.head == hd; u = b.UV[m]; q[m] = im[np.clip(((1-u[:, 1])*1023).astype(int), 0, 1023), np.clip((u[:, 0]-(0 if hd else 1))*1023, 0, 1023).astype(int)]**2.2
    q = np.log(q.clip(.01)); n = np.bincount(b.H.pi); sm_ = n[b.H.pi] > 1; d = (b.weld(q)-q)*sm_[:, None]; A = neighbours(b.F, len(b.V)); k = np.asarray(A.sum(1)).ravel().clip(1)[:, None]; x = d.copy()
    for _ in range(70): x = np.where(sm_[:, None], d, (A@x)/k*.985)
    return np.exp(x.clip(-1.2, 1.2))
def torso(b, pts, girth, poles, head):
    for i in range(8): b.lay(SP[i], pts[i], pts[i+1], (1, 0, 0), poles[i] if isinstance(poles, list) else poles, girth[i], tail=SP[i+1])
    b.T['head'] = (head, v3(*pts[8])-head@b.J['head'])
def noarms(b, at):
    """folds the arms away inside the chest and drops their triangles"""
    for k in KEYS:
        if k.split('_')[0] in ARM: s = 1 if k[-1] == 'l' else -1; M = np.eye(3)*.02; b.T[k] = (M, v3(at[0], at[1]*s, at[2])-M@b.J[k])
    g = sum(b.G[:, i] for i, k in enumerate(KEYS) if k.split('_')[0] in ARM); b.F = b.F[~(g[b.F] > .97).all(1)]
def leg(b, S, m, hp, kn, an, ball, toe, gt, gc, gf, p1=(1, .1, 0)): b.lay('thigh_'+S, m(hp), m(kn), (1, 0, 0), m(p1), gt, tail='calf_'+S); b.lay('calf_'+S, m(kn), m(an), (1, 0, 0), m(p1), gc, tail='foot_'+S); b.lay('foot_'+S, m(an), m(ball), (0, 0, 1), (.3, 0, 1), gf, tail='ball_'+S); b.lay('ball_'+S, m(ball), m(toe), (0, 0, 1), (0, 0, 1), gf, t0=b.J['ball_'+S]+v3(.06, 0, 0))
def fine(b): return sum(b.G[:, i] for i, k in enumerate(KEYS) if k.split('_')[0] in FING+('hand', 'ball', 'foot', 'head'))
def gsum(b, *ks): return sum(b.G[:, i] for i, k in enumerate(KEYS) if any(k.startswith(q) for q in ks))
def hollow(U, c0, r): return sum(np.exp(-(((U-v3(c0[0], c0[1]*s, c0[2]))/v3(*r))**2).sum(1)) for s in (1, -1))
def finish(c, b, V, C, mp, teeth=True, names=('ScanHead', 'ScanBody')):
    """hands the skin to the game's own bones"""
    G = b.G; N = b.normals(V); C = C*tone(b); W = np.zeros((len(V), len(c.order))); o = {k: i for i, k in enumerate(c.order)}
    for i, k in enumerate(KEYS): S = k[-1].upper(); t = mp.get(k) or (LIMB[k[:-2]]+S if k[:-2] in LIMB and LIMB[k[:-2]]+S in o else 'arm3'+S if 'arm3'+S in o and not k.startswith('clav') else 'spine2' if 'spine2' in o else 'spine1'); W[:, o[t]] += G[:, i]
    if 'jaw' in o: j = b.jw*W[:, o['head']]; W[:, o['jaw']] += j; W[:, o['head']] -= j
    W = c.norm4(W); c.V, c.N, c.W = V, N, W; c.parts = []; hf = b.head[b.F[:, 0]]
    for mt, q, u0 in ((names[0], hf, 0), (names[1], ~hf, 1)): f = b.F[q]; use, inv = np.unique(f, return_inverse=True); c.parts.append((mt, V[use], inv.reshape(-1, 3), C[use], W[use], (b.UV-[u0, 0])[use]))
    if teeth: T, Ft, Ut = b.P['teeth']; tx = cv2.cvtColor(cv2.imread(f'{SRC}/t_teeth_color.png'), cv2.COLOR_BGR2RGB)/255.; ct = tx[np.clip(((1-Ut[:, 1])*511).astype(int), 0, 511), np.clip((Ut[:, 0]*511).astype(int), 0, 511)]**2.2; gum = (ct[:, 0]-ct[:, 1] > .22)[:, None]; ct = np.where(gum, ct*[.38, .24, .24], ct*[.72, .60, .38]); wt = np.zeros((len(T), len(c.order))); wt[:, o['head']] = 1-b.tj; wt[:, o['jaw']] = b.tj; c.parts.append(('Bone', T, Ft, ct, wt, Ut))
    return N
def crawler():
    c = Creature('Crawler', 5); hip = v3(-.52, 0, .70); nk = v3(.30, 0, .84); hd = v3(.42, 0, .86)
    c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('pelvis', 'root', hip, (-.3, 0, .77)); c.bone('spine1', 'pelvis', (-.3, 0, .77), (-.08, 0, .82)); c.bone('spine2', 'spine1', (-.08, 0, .82), nk); c.bone('neck', 'spine2', nk, hd); c.bone('head', 'neck', hd, (.66, 0, .82)); c.bone('jaw', 'head', (.47, 0, .80), (.63, 0, .74))
    sh = v3(.16, .19, .78); el = v3(.20, .40, .47); wr = v3(.34, .33, .10); hp = v3(-.52, .11, .68); kn = v3(-.24, .33, .52); an = v3(-.56, .27, .11)
    c.bone2('arm1', 'spine2', sh, el, False); c.bone2('arm2', 'arm1', el, wr); c.bone2('arm3', 'arm2', wr, (.50, .33, .02)); c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (-.36, .29, .02))
    b = Body(); J = b.J
    # face: starved, sockets opened wide, nose gone, mouth torn long
    b.grow((.088, .031, 1.4935), (.05, .024, .021), (1., 1.22, 1.16)); b.bump((.092, .033, 1.4935), (.05, .026, .024), (-.0105, 0, 0)); b.bump((.100, .030, 1.517), (.03, .024, .010), (.0050, 0, .001))
    b.grow((.112, 0, 1.462), (.040, .026, .030), (.10, .62, .80)); b.bump((.120, 0, 1.462), (.03, .020, .024), (-.010, 0, .004)); b.bump((.100, .010, 1.448), (.02, .008, .008), (-.006, 0, .002)); b.bump((.075, .050, 1.440), (.05, .017, .024), (-.007, -.010, 0)); b.bump((.070, .060, 1.480), (.04, .016, .012), (.002, .0045, 0))
    b.grow((.10, 0, 1.4225), (.06, .040, .013), (1., 1.42, 1.), ('teeth',)); b.bump((.0, .075, 1.485), (.030, .018, .036), (-.004, -.012, 0)); b.grow((.0, .080, 1.485), (.035, .022, .040), (.75, .55, .8)); b.bump((-.05, 0, 1.56), (.10, .10, .07), (-.045, 0, .016)); b.bump((.02, 0, 1.60), (.07, .09, .05), (0, 0, .014)); b.bump((.10, .012, 1.4325), (.02, .016, .006), (.002, 0, .0055)); b.bump((.045, .055, 1.545), (.04, .03, .03), (0, -.007, 0))
    b.jaw(30); w = b.G[:, 0]*np.exp(-(b.V[:, 1]/.075)**2); b.V[:, 2] += w*np.clip(.86-b.V[:, 2], 0, 1)*.72; ey = {s: b.P[k][0].mean(0) for s, k in ((1, 'eyeLeft'), (-1, 'eyeRight'))}
    # torso along a low, stretched spine: belly to the ground
    pt = [v3(*p) for p in ((-.52, 0, .725), (-.43, 0, .765), (-.32, 0, .795), (-.18, 0, .82), (-.02, 0, .83), (.14, 0, .825), (.30, 0, .815), (.375, 0, .835), (.43, 0, .875))]; ks = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'spine_04', 'spine_05', 'neck_01', 'neck_02', 'head']; g = [(.86, .84), (.74, .74), (.64, .66), (.70, .74), (.88, .86), (.96, .90), (.80, .80), (.85, .85)]
    pole = [v3(0, 0, -1)]*5+[v3(.12, 0, -1), v3(.75, 0, -.75), v3(1, 0, -.35)]
    for i in range(8): b.lay(ks[i], pt[i], pt[i+1], (1, 0, 0), pole[i], g[i], tail=ks[i+1])
    M = 1.10*rot('y', 6.); b.T['head'] = (M, pt[8]-M@J['head'])
    for S, s in (('l', 1), ('r', -1)):
        m = lambda p: v3(p[0], p[1]*s, p[2]); b.lay('clavicle_'+S, m((.17, .025, .815)), m(sh), (1, 0, 0), (0, 0, -1), .95, tail='upperarm_'+S); b.lay('upperarm_'+S, m(sh), m(el), (-1, 0, 0), m((-.4, .8, .5)), .84, tail='lowerarm_'+S); b.lay('lowerarm_'+S, m(el), m(wr), (-1, 0, 0), m((-.4, .8, .5)), .80, tail='hand_'+S)
        b.hand(S, m(wr), m((1, .12, -.42)), m((.3, 0, 1)), 1.22, 1.55, .80, .10); b.lay('thigh_'+S, m(hp), m(kn), (1, 0, 0), m((.4, .1, 1)), (.80, .78), tail='calf_'+S); b.lay('calf_'+S, m(kn), m(an), (1, 0, 0), m((1, .2, -.2)), .78, tail='foot_'+S)
        f0 = J['ball_'+S]; b.lay('foot_'+S, m(an), m((-.415, .285, .028)), (0, 0, 1), (.3, 0, 1), .95, tail='ball_'+S); b.lay('ball_'+S, m((-.415, .285, .028)), m((-.33, .295, .014)), (0, 0, 1), (0, 0, 1), .95, t0=f0+v3(.06, 0, 0))
    b.pose(); G = b.G; ix = {k: i for i, k in enumerate(KEYS)}; body = ~b.head; fine = sum(G[:, i] for k, i in ix.items() if k.split('_')[0] in FING+('hand', 'ball', 'foot', 'head')); V = b.smooth(b.V, np.clip(1-fine*1.3, 0, 1), 14, .55); N = b.normals(V); n = c.noise
    # starvation: ribs, knobs of the spine, cords along the limbs
    x, y, z = V.T; tor = sum(G[:, ix[k]] for k in ('spine_03', 'spine_04', 'spine_05', 'spine_02')); rib = np.exp(-((x-.02)/.19)**2)*sm(.035, .085, np.abs(y))*sm(.68, .77, z)*sm(.93, .86, z)*tor; d = .0092*np.sin((x+(z-.76)*.55)*150)*rib
    sp = (np.abs(N[:, 2]) > .3)*(N[:, 2] > 0)*np.exp(-(y/.016)**2)*sm(-.56, -.46, x)*sm(.34, .26, x)*(~b.head); d += sp*(.0070+.0048*np.sin(x*118)); d -= .012*np.exp(-((x+.22)/.12)**2)*sm(.02, -.6, N[:, 2])*tor
    limb = sum(G[:, ix[k+'_'+S]] for k in ('upperarm', 'lowerarm', 'thigh', 'calf') for S in 'lr'); d += limb*(.0026*n(V*v3(1, 1, .35), 42)+.0018*n(V, 80)); d += body*.0012*n(V, 60); V = b.weld(V+N*d[:, None]); N = b.normals(V)
    # colour: drained skin, bruised hollows, filth on whatever touches the ground
    a, e, f = n(V, 6), n(V, 24), n(V, 70); C = np.array([.43, .40, .365])[None]*(1+.17*a+.11*e+.06*f)[:, None]; br = np.clip(n(V*.9+7, 9)-.55, 0, 1)[:, None]*.75; C = C*(1-br*np.array([.35, .55, .42])); dirt = np.clip(sm(.26, .02, V[:, 2])*.95+.35*np.clip(a-.6, 0, 1)+.25*np.clip(e-.9, 0, 1), 0, 1)[:, None]; C = C*(1-dirt)+np.array([.20, .155, .115])*(1+.3*f)[:, None]*dirt; U = b.U
    hol = lambda c0, r: sum(np.exp(-(((U-v3(c0[0], c0[1]*s, c0[2]))/v3(*r))**2).sum(1)) for s in (1, -1)); eye = hol((.085, .031, 1.4935), (.05, .023, .019)); lip = np.exp(-((b.UV[:, 1]-.416)/.022)**2-((b.UV[:, 0]-.5)/.10)**2)*b.head; ins = (b.head & (b.UV[:, 1] > .93) & (np.abs(b.UV[:, 0]-.5) > .38)).astype(float)
    C = C*(1-.93*np.clip(eye*1.5, 0, 1)[:, None]*np.array([.86, 1., .97])); C = C*(1-.62*lip[:, None]*np.array([.55, 1., .95])); C = C*(1-ins[:, None])+np.array([.10, .012, .014])*ins[:, None]; vein = np.clip(1-np.abs(n(V, 13))*7, 0, 1)*.52*sm(.0, .5, n(V, 5)+.4); C *= 1-vein[:, None]*np.array([.9, .6, .3])
    N = finish(c, b, V, C, {'pelvis': 'pelvis', 'spine_01': 'pelvis', 'spine_02': 'spine1', 'spine_03': 'spine1', 'spine_04': 'spine2', 'spine_05': 'spine2', 'neck_01': 'neck', 'neck_02': 'neck', 'head': 'head'})
    # what is left of its hair: a few wet strands stuck to the scalp
    ar = np.zeros(len(V)); q = np.linalg.norm(np.cross(V[b.F[:, 1]]-V[b.F[:, 0]], V[b.F[:, 2]]-V[b.F[:, 0]]), axis=1); [np.add.at(ar, b.F[:, i], q) for i in range(3)]; patch = np.clip(n(U, 22)*1.6+.5, 0, 1); hz = V[b.head][:, 2].max(); mid_ = V[b.head][:, 0].mean()
    from scipy.spatial import cKDTree; near = b.head | (V[:, 0] > .30); Vh, Nh = V[near], N[near]; tr = cKDTree(Vh); g_ = np.random.default_rng(12); p_ = ar*b.head*(U[:, 2] > 1.550)*(U[:, 0] < .070)*patch; ks = 13; SV, SF, SC, SU, SN = [], [], [], [], []
    for q in g_.choice(len(V), 420, p=p_/p_.sum()):  # each strand slides over the skull, then falls free
        P_ = V[q]+N[q]*.002; o = P_-v3(mid_, 0, hz-.09); d = v3(-.35, o[1]*4+g_.normal(0, .25), -.2+g_.normal(0, .2)); ln = g_.uniform(.10, .26); wd = g_.uniform(.004, .011); cell = g_.integers(0, 4)*.25; sh = g_.uniform(.6, 1.4); L_ = []; lay = g_.uniform(.0015, .0045)
        for m in range(ks):
            L_.append(P_.copy()); d = d/np.linalg.norm(d); d = d*.80+v3(0, 0, -1)*.20+g_.normal(0, .05, 3); P_ = P_+d/np.linalg.norm(d)*ln/ks; dd, ii = tr.query(P_); h_ = (P_-Vh[ii])@Nh[ii]
            if h_ < lay and dd < .03: P_ = P_+Nh[ii]*(lay-h_); d = d-Nh[ii]*(d@Nh[ii])
        L_ = np.array(L_); D_ = np.gradient(L_, axis=0); ii = tr.query(L_)[1]; Sd = np.cross(Nh[ii], D_); Sd /= np.linalg.norm(Sd, axis=1, keepdims=True)+1e-9; b0 = len(SV); T_ = np.linspace(0, 1, ks)
        for m in range(ks):
            for e in (-1, 1): SV.append(L_[m]+Sd[m]*e*wd*(1-.6*T_[m])); SC.append(np.array([.028, .022, .018])*sh); SU.append((cell+.125+.12*e, 1-T_[m]))
        for m in range(ks-1): a_ = b0+m*2; SF += [(a_, a_+1, a_+3), (a_, a_+3, a_+2)]
    c.sheet('Fur', SV, SF, SC, c.w1(len(SV), 'head'), np.array(SU))
    for s, k in ((1, 'eyeLeft'), (-1, 'eyeRight')): c.eyeball('head', b.P[k][0].mean(0)+v3(-.0030, 0, 0), .0140, (1, -.10*s, -.04), (.17, .19, .18), 27, .22, (.21, .175, .13), .95, 3+s)
    for s, S in ((1, 'l'), (-1, 'r')):
        for f in ('index', 'middle', 'ring', 'pinky', 'thumb'): q, dr = b.tip[f+S]; c.spike('Bone', 'arm3'+S.upper(), q-dr*.016+v3(0, 0, .003), q+dr*.022+v3(0, 0, -.007), .0062, (.10, .075, .055), (0, 0, .02))
    return c
def nightcrawler():
    """a starved figure, too tall and too thin, with arms that reach its shins and a face that never finished"""
    c = Creature('Nightcrawler', 8); c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('pelvis', 'root', (0, 0, 1.00), (0, 0, 1.08)); c.bone('spine1', 'pelvis', (0, 0, 1.08), (.02, 0, 1.52)); c.bone('head', 'spine1', (.045, 0, 1.56), (.08, 0, 1.80)); hp = v3(0, .072, 1.00); kn = v3(.05, .095, .52); an = v3(-.05, .10, .06); sh = v3(-.01, .150, 1.475); el = v3(-.05, .225, 1.02); wr = v3(.03, .215, .60)
    c.bone2('arm1', 'spine1', sh, el, False); c.bone2('arm2', 'arm1', el, wr); c.bone2('arm3', 'arm2', wr, (.06, .21, .42)); c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (.08, .10, .015)); b = Body(); J = b.J
    b.grow((.088, .031, 1.4935), (.05, .024, .021), (1., 1.18, 1.15)); b.bump((.092, .034, 1.4935), (.05, .028, .026), (-.014, 0, 0)); b.grow((.112, 0, 1.462), (.040, .026, .030), (.05, .5, .7)); b.bump((.120, 0, 1.462), (.03, .020, .024), (-.013, 0, 0)); b.bump((.10, .0, 1.4225), (.05, .035, .012), (-.004, 0, 0)); b.bump((.07, .05, 1.445), (.05, .02, .03), (-.006, -.013, 0)); b.grow((.0, .080, 1.485), (.035, .022, .040), (.6, .3, .6)); b.bump((0, 0, 1.60), (.09, .08, .06), (-.01, 0, .02)); b.grow((.05, 0, 1.40), (.10, .08, .06), (1., .82, 1.25)); b.jw = np.zeros(len(b.V))
    w = b.G[:, 0]*np.exp(-(b.V[:, 1]/.075)**2); b.V[:, 2] += w*np.clip(.86-b.V[:, 2], 0, 1)*.72; P = [(0, 0, 1.01), (-.004, 0, 1.05), (-.010, 0, 1.12), (-.022, 0, 1.21), (-.034, 0, 1.33), (-.022, 0, 1.45), (.010, 0, 1.545), (.030, 0, 1.59), (.050, 0, 1.635)]
    torso(b, [v3(*q) for q in P], [(.72, .74), (.62, .66), (.52, .60), (.60, .66), (.74, .74), (.74, .74), (.64, .64), (.66, .66)], v3(1, 0, -.1), 1.02*rot('y', 12.))
    for S, s in (('l', 1), ('r', -1)):
        m = lambda p: v3(p[0], p[1]*s, p[2]); leg(b, S, m, hp, kn, an, (.050, .105, .020), (.125, .112, .010), .60, .62, .90)
        b.lay('clavicle_'+S, m((.005, .020, 1.485)), m(sh), (1, 0, 0), (1, 0, 0), .78, tail='upperarm_'+S); b.lay('upperarm_'+S, m(sh), m(el), (-1, 0, 0), m((-1, .15, 0)), .66, tail='lowerarm_'+S); b.lay('lowerarm_'+S, m(el), m(wr), (-1, 0, 0), m((-1, .15, 0)), .66, tail='hand_'+S); b.hand(S, m(wr), m((.16, -.03, -1)), m((.25, 1, 0)), 1.05, 1.75, .80, .10)
    b.pose(); f = fine(b); V = b.smooth(b.V, np.clip(1-f*1.3, 0, 1), 14, .55); N = b.normals(V); n = c.noise; x, y, z = V.T; tor = gsum(b, 'spine_02', 'spine_03', 'spine_04', 'spine_05'); front = sm(-.3, .5, N[:, 0])+.8*sm(.2, .7, np.abs(N[:, 1]))
    rib = tor*sm(1.17, 1.25, z)*sm(1.47, 1.40, z)*sm(.012, .045, np.abs(y))*np.clip(front, 0, 1); d = .0062*np.sin((z+np.abs(y)*.55-x*.35)*150)*rib-.016*np.exp(-((z-1.16)/.055)**2)*sm(0, .7, N[:, 0])*(1-f); sp = (N[:, 0] < -.4)*np.exp(-(y/.013)**2)*sm(1.04, 1.12, z)*sm(1.60, 1.52, z)*(~b.head); d += sp*(.0050+.0040*np.sin(z*120)); d += (1-f)*(.0026*n(V*v3(1, 1, .3), 40)+.0012*n(V, 70)); V = b.weld(V+N*d[:, None]); U = b.U
    a, e = n(V, 7), n(V, 26); C = np.array([.27, .255, .235])[None]*(1+.18*a+.11*e)[:, None]; br = np.clip(n(V*.9+7, 9)-.45, 0, 1)[:, None]*.8; C = C*(1-br*np.array([.35, .55, .42])); hand = gsum(b, 'hand', *FING); dirt = np.clip(sm(.60, .05, V[:, 2])+.55*np.clip(n(V*v3(1, 1, .4), 8)-.35, 0, 1)*(~b.head)+.9*hand*sm(.75, .45, V[:, 2])+.25*np.clip(e, 0, 1), 0, 1)[:, None]*.93; C = C*(1-dirt)+np.array([.105, .080, .060])*(1+.3*n(V, 60))[:, None]*dirt; vein = np.clip(1-np.abs(n(V, 14))*7, 0, 1)*.48*(1-.85*b.head); C *= 1-vein[:, None]*np.array([.85, .6, .35]); C *= (1-.22*rib*np.clip(-np.sin((z+np.abs(y)*.55-x*.35)*150), 0, 1))[:, None]
    C = C*(1-.96*np.clip(hollow(U, (.085, .033, 1.4935), (.05, .023, .019))*1.7, 0, 1)[:, None]*np.array([.93, 1., 1.])); C *= 1-.5*(np.exp(-((b.UV[:, 1]-.416)/.018)**2-((b.UV[:, 0]-.5)/.09)**2)*b.head)[:, None]*np.array([.6, 1., 1.])
    finish(c, b, V, C, {'pelvis': 'pelvis', 'spine_01': 'pelvis', 'head': 'head', 'neck_01': 'spine1', 'neck_02': 'head'}, False)
    for k in ('eyeLeft', 'eyeRight'): c.sphere('Eye', 'head', b.P[k][0].mean(0)+v3(-.0065, 0, 0), .0098, (.012, .012, .014), 20)
    return c
def muscle(b, V, N, L, on):
    """swells the skin along its own direction round each (centre, radii, amount), both sides"""
    d = np.zeros(len(V))
    for p, r, a in L:
        for s in ((1, -1) if p[1] else (1,)): d += a*np.exp(-(((V-v3(p[0], p[1]*s, p[2]))/v3(*r))**2).sum(1))
    return V+N*(d*on)[:, None]
def wingmap():
    """moth wing: scales, veins, two false eyes and a torn hem"""
    S = 2048; g = np.random.default_rng(4); v, u = np.mgrid[0:S, 0:S].astype('f4')/S
    def ns(fx, fy, o=4, seed=0):
        r = np.random.default_rng(seed); a = np.zeros((S, S), 'f4')
        for k in range(o): a += cv2.resize(r.standard_normal((max(2, int(fy*2**k)), max(2, int(fx*2**k)))).astype('f4'), (S, S), interpolation=cv2.INTER_CUBIC)*.55**k
        return a/a.std()
    w1, w2 = ns(5, 5, 4, 1), ns(9, 9, 3, 2); sc = ns(420, 70, 2, 3); fz = ns(60, 12, 4, 5); mo = ns(14, 14, 5, 6); vv = v+.022*w1; B = np.stack([np.full_like(v, q) for q in (.30, .225, .165)], -1)*(1.12-.45*v)[..., None]
    for c0, wd, k in ((.10, .02, -.4), (.19, .012, .45), (.30, .035, -.45), (.62, .05, .35), (.70, .014, -.65), (.76, .02, .4), (.88, .035, -.45), (.95, .012, .5)): B *= 1+k*np.exp(-((vv+.03*np.sin(u*24)*(c0 > .5)-c0)/wd)**2)[..., None]
    for uc, vc, r in ((.40, .47, .095), (.72, .36, .070)):
        d = np.hypot((u-uc)*1.55, v-vc)/r*(1+.035*w2)
        for a0, a1, col in ((0, .42, (.012, .010, .012)), (.42, .62, (.52, .30, .09)), (.62, .70, (.03, .02, .02)), (.70, .86, (.36, .27, .20)), (.86, 1.05, (.035, .028, .024))): k = (sm(a0-.03, a0+.03, d) if a0 else 1)*sm(a1+.03, a1-.03, d); B = B*(1-k[..., None])+np.array(col, 'f4')*k[..., None]
        k = np.exp(-(((u-uc+.012)*1.55)**2+(v-vc+.022)**2)/(r*.13)**2)[..., None]; B = B*(1-k)+np.array([.55, .55, .6])*k
    B *= (1+.16*mo+.13*fz+.17*sc).clip(.25, 2)[..., None]; H = np.zeros((S, S), 'f4'); 
    for i, e in enumerate(np.linspace(.02, 1.02, 13)): 
        s0 = min(.46, e*.52)*(1 if i < 9 else 1.25); p = np.array([[(s0+(e-s0)*t**.85+.008*math.sin(t*9+i))*S, t*S*1.0] for t in np.linspace(0, 1, 40)], 'i4'); [cv2.line(H, tuple(map(int, p[j])), tuple(map(int, p[j+1])), 1., max(2, int(11*(1-j/42))), cv2.LINE_AA) for j in range(39)]
    H = cv2.GaussianBlur(H, (0, 0), 2.2); B *= (1-.55*H)[..., None]; hem = .965-.035*np.abs(np.sin(u*3.1416*12))+.018*w2; rip = ns(38, 5, 3, 9)*sm(.55, 1, v); al = sm(hem+.004, hem-.004, v)*(rip < 2.15); al[H > .5] = np.maximum(al, sm(1., .985, v))[H > .5]; root = .15*np.exp(-u/.05); B = B*(1-root[..., None]*2)
    B *= .42; cv2.imwrite(f'{ROOT}/RawAssets/tex/Wing_CA.png', np.dstack([(B.clip(0, 1)**(1/2.2)*255)[..., ::-1], al*255]).astype('u1')); h = H*3+.25*sc+.35*fz; gx, gy = cv2.Sobel(h, cv2.CV_32F, 1, 0), cv2.Sobel(h, cv2.CV_32F, 0, 1); N = np.dstack([-gx*.35, -gy*.35, np.ones_like(h)]); N /= np.linalg.norm(N, axis=2, keepdims=True); cv2.imwrite(f'{ROOT}/RawAssets/tex/Wing_N.png', ((N*.5+.5)*255).astype('u1')[..., ::-1])
def mothman():
    c = Creature('Mothman', 14); c.bone('root', None, (0, 0, 0), (0, 0, .15)); c.bone('pelvis', 'root', (-.03, 0, 1.02), (-.02, 0, 1.18)); c.bone('spine1', 'pelvis', (-.02, 0, 1.18), (0, 0, 1.42)); c.bone('spine2', 'spine1', (0, 0, 1.42), (.06, 0, 1.75)); c.bone('head', 'spine2', (.06, 0, 1.75), (.12, 0, 2.05))
    hp = v3(-.03, .11, 1.0); kn = v3(.08, .14, .56); an = v3(-.08, .14, .12); w0 = v3(-.09, .15, 1.68); w1 = v3(-.16, .98, 1.98); w2 = v3(-.24, 2.06, 1.72); c.bone2('leg1', 'pelvis', hp, kn, False); c.bone2('leg2', 'leg1', kn, an); c.bone2('leg3', 'leg2', an, (.10, .15, .02)); c.bone2('wing1', 'spine2', w0, w1, False); c.bone2('wing2', 'wing1', w1, w2); b = Body(); J = b.J
    # a man's skull with the face smoothed shut round two enormous eyes
    b.grow((.112, 0, 1.460), (.045, .032, .034), (.05, .45, .7)); b.bump((.120, 0, 1.462), (.03, .025, .030), (-.012, 0, 0)); b.grow((.088, .036, 1.4935), (.06, .030, .028), (1., 1.55, 1.75)); b.bump((.090, .036, 1.4935), (.05, .034, .032), (-.020, .005, 0)); b.grow((.10, 0, 1.4225), (.06, .040, .02), (.9, .25, .3)); b.bump((.06, .05, 1.43), (.06, .03, .04), (-.008, -.016, .004)); b.bump((.09, 0, 1.40), (.05, .04, .03), (-.014, 0, .010)); b.grow((.0, .080, 1.485), (.035, .022, .040), (.2, .0, .2)); b.bump((.0, .080, 1.485), (.04, .03, .05), (0, -.012, 0)); b.jw = np.zeros(len(b.V))
    w = b.G[:, 0]*np.exp(-(b.V[:, 1]/.075)**2); b.V[:, 2] += w*np.clip(.86-b.V[:, 2], 0, 1)*.6; P = [(-.03, 0, 1.03), (-.03, 0, 1.08), (-.025, 0, 1.16), (-.015, 0, 1.26), (-.01, 0, 1.40), (.0, 0, 1.57), (.035, 0, 1.70), (.05, 0, 1.735), (.070, 0, 1.775)]
    torso(b, [v3(*p) for p in P], [(1.08, 1.02), (1.02, .98), (1.08, .98), (1.25, 1.12), (1.40, 1.24), (1.35, 1.25), (1.5, 1.7), (1.5, 1.6)], v3(1, 0, -.1), 1.42*rot('y', 8.)); noarms(b, (-.02, .15, 1.62))
    for S, s in (('l', 1), ('r', -1)): leg(b, S, lambda p: v3(p[0], p[1]*s, p[2]), hp, kn, an, (.055, .152, .030), (.155, .162, .014), (.98, 1.0), .86, .95)
    b.pose(); f = fine(b); V = b.smooth(b.V, np.clip(1-f*1.2, 0, 1), 26, .55); N = b.normals(V); n = c.noise; U = b.U; V = b.weld(V+N*((1-f)*.004*n(V*v3(1, 1, .4), 26))[:, None]); N = b.normals(V); G = b.G; shin = sm(.62, .40, V[:, 2])
    C = np.array([.058, .062, .066])[None]*(1+.3*n(V, 14)+.2*n(V, 50))[:, None]*(1-.25*shin)[:, None]; C *= 1-.8*np.clip(hollow(U, (.09, .040, 1.4935), (.06, .034, .032)), 0, 1)[:, None]
    N = finish(c, b, V, C, {'pelvis': 'pelvis', 'spine_01': 'pelvis', 'spine_02': 'spine1', 'spine_03': 'spine1', 'spine_04': 'spine2', 'spine_05': 'spine2', 'neck_01': 'spine2', 'neck_02': 'head', 'head': 'head'}, False); em = []; arms = []
    for k, s in (('eyeLeft', 1), ('eyeRight', -1)): o = b.P[k][0].mean(0)+v3(.004, .007*s, 0); em.append(o); c.sphere('EyeRed', 'head', o, (.030, .037, .039), (1, .05, .02), 32)
    top = V[(G[:, KEYS.index('head')] > .9)][:, 2].max(); wingmap()
    for s, S in ((1, 'L'), (-1, 'R')):
        ft = (gsum(b, 'ball_'+S.lower()) > .8); vf = V[ft]; ys = np.quantile(vf[vf[:, 0] > .09][:, 1], np.linspace(.03, .97, 5))
        for y in ys: near = vf[np.abs(vf[:, 1]-y) < .008]; q = near[near[:, 0].argmax()]; c.spike('Bone', 'leg3'+S, q-v3(.022, 0, -.004), q+v3(.050, 0, -.004), .0068, (.05, .042, .038), (0, 0, .03))
        c.spike('Bone', 'leg3'+S, (-.10, .145*s, .035), (-.17, .148*s, .006), .009, (.05, .042, .038), (0, 0, .03)); a0 = v3(.085, .035*s, top-.030); a1 = v3(.13, .20*s, top+.20); cv = v3(.10, .02*s, .07); q = lambda t: a0+(a1-a0)*t+cv*t*(1-t)*4*.5
        for i in range(12): c.spike('Bone', 'head', q(i/12), q((i+1)/12)+(q((i+1)/12)-q(i/12))*.4, .0048*(1-i/16), (.07, .058, .05), seg=5)
        for i in range(2, 26):
            t = i/26; o = q(t); tg = q(t+.03)-o; tg /= np.linalg.norm(tg); l = .050*math.sin(min(1, t*1.25)*2.6)**.7
            for e in (1, -1): sd = np.cross(tg, [1, 0, 0]); sd /= np.linalg.norm(sd); c.spike('Bone', 'head', o, o+(sd*e+tg*.55)*l, .0019, (.09, .072, .060), (.02, 0, 0), seg=4)
        nu, nv = 64, 40; lead = np.array([w0, (w0+w1)/2+[0, 0, .05], w1, (-.20, 1.62, 1.90), w2]); lead[0, 0] = -.10; lu = np.array([0, .22, .46, .78, 1.]); Y = []; W = []; Q = []; from scipy.interpolate import PchipInterpolator as pc; LP = pc(lu, lead); DP = pc([0, .12, .35, .62, .85, 1], [.66, .84, 1.00, .93, .58, .06])
        for i in range(nu+1):
            u = i/nu; L = LP(u); drop = float(DP(u))
            for j in range(nv+1):
                v = j/nv; p = L+np.array([-.10*v-.05*math.sin(v*3.1), -.10*v*u, -drop*v]); p[0] += (.026*math.sin(u*31)+.012*math.sin(u*67+2))*v*(1-v*.35)+.010*math.sin(v*14+u*9)*v; Y.append([p[0], p[1]*s, p[2]]); w = np.zeros(len(c.order)); a = np.clip((u-.36)/.2, 0, 1); body = np.clip(1-u/.14, 0, 1)*.8; w[c.order.index('wing1'+S)] = (1-a)*(1-body); w[c.order.index('wing2'+S)] = a; w[c.order.index('spine2')] = body*(1-v*.6); w[c.order.index('spine1')] = body*v*.6; W.append(w); Q.append((u, 1-v))
        F = np.array([t for i in range(nu) for j in range(nv) for t in ((i*(nv+1)+j, (i+1)*(nv+1)+j, (i+1)*(nv+1)+j+1), (i*(nv+1)+j, (i+1)*(nv+1)+j+1, i*(nv+1)+j+1))]); c.sheet('Wing', Y, F if s > 0 else F[:, ::-1], np.ones((len(Y), 3)), W, np.array(Q))
        # the arm of the wing: one long furred bone
        nr, ns_ = 60, 12; T = np.linspace(0, 1, nr); X = LP(T); D = np.gradient(X, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); A1 = np.cross(D, [1, 0, 0]); A1 /= np.linalg.norm(A1, axis=1, keepdims=True); A2 = np.cross(A1, D); rad = np.interp(T, [0, .1, .40, .46, .52, .8, 1], [.070, .050, .026, .034, .022, .011, .004]); an_ = np.arange(ns_+1)/ns_*2*np.pi; Y2 = (X[:, None]+(A1[:, None]*np.cos(an_)[None, :, None]+A2[:, None]*np.sin(an_)[None, :, None]*1.35)*rad[:, None, None]).reshape(-1, 3)*[1, s, 1]; W2 = np.zeros((len(Y2), len(c.order))); a = np.repeat(np.clip((T-.36)/.2, 0, 1), ns_+1); bd = np.repeat(np.clip(1-T/.14, 0, 1)*.8, ns_+1); W2[:, c.order.index('wing1'+S)] = (1-a)*(1-bd); W2[:, c.order.index('wing2'+S)] = a; W2[:, c.order.index('spine2')] = bd
        F2 = np.array([t for i in range(nr-1) for k in range(ns_) for t in ((i*(ns_+1)+k, (i+1)*(ns_+1)+k, (i+1)*(ns_+1)+k+1), (i*(ns_+1)+k, (i+1)*(ns_+1)+k+1, i*(ns_+1)+k+1))]); N2 = Y2-np.repeat(X, ns_+1, 0)*[1, s, 1]; N2 /= np.linalg.norm(N2, axis=1, keepdims=True); fl = np.cross(Y2[F2[:, 1]]-Y2[F2[:, 0]], Y2[F2[:, 2]]-Y2[F2[:, 0]]); F2 = F2 if (fl*N2[F2[:, 0]]).sum() > 0 else F2[:, ::-1]; c.parts.append(('ScanBody', Y2, F2, np.tile([.05, .046, .044], (len(Y2), 1)), W2, np.c_[.35+.1*np.tile(an_/6.28, nr), .30+.35*np.repeat(T, ns_+1)])); arms.append((Y2, N2, W2))
    area = np.zeros(len(V)); q = np.linalg.norm(np.cross(V[b.F[:, 1]]-V[b.F[:, 0]], V[b.F[:, 2]]-V[b.F[:, 0]]), axis=1); [np.add.at(area, b.F[:, i], q) for i in range(3)]; ed = np.min([np.linalg.norm((V-o)/[.075, .046, .048], axis=1) for o in em], 0)
    dens = lambda P, Nn, W: area*(V[:, 2] > .50)*(ed > 1)*(1+1.6*(V[:, 2] > 1.5)+4*G[:, KEYS.index('head')])
    def flow(P, Nn): f = np.tile([-.15, 0, -1.], (len(P), 1)); h = P[:, 2] > 1.80; f[h] = np.c_[-.9*np.ones(h.sum()), P[h, 1]*9, .25-6*(1.90-P[h, 2]).clip(0, .3)]; return f
    FT = lambda P: np.array([.125, .105, .092])[None]*(1+.35*n(P, 7)[:, None]).clip(.45, 1.8)
    c.fur(26000, lambda P: np.interp(P[:, 2], [.5, .8, 1.1, 1.5, 1.72, 1.82, 2.], [.045, .06, .075, .105, .125, .060, .042])*(1+.25*n(P, 9)).clip(.6, 1.4), .034, flow, dens, lambda P: np.array([.125, .105, .092])[None]*(1+.35*n(P, 7)[:, None]).clip(.45, 1.8)*np.interp(P[:, 2], [1.45, 1.62, 1.75, 1.85], [1, 1.9, 1.7, 1.])[:, None], .42, root=.42); sv = (c.V, c.N, c.W); c.V, c.N, c.W = [np.concatenate([a[i] for a in arms]) for i in range(3)]; c.fur(7000, lambda P: np.interp(np.abs(P[:, 1]), [.15, .5, 1., 2.], [.11, .075, .055, .025]), .030, lambda P, Nn: np.c_[-.5*np.ones(len(P)), np.sign(P[:, 1])*.8, -.8*np.ones(len(P))], lambda P, Nn, W: np.ones(len(P)), lambda P: FT(P)*1.1, .35, root=.45); c.V, c.N, c.W = sv; return c
VIEW = dict(crawler=[((0, 0, .5), 2.5, .45, .12), ((0, 0, .5), 2.5, 1.5, .1), ((.5, 0, .87), .75, .25, .02), ((.1, 0, .75), 1.7, 2.4, .5)], nightcrawler=[((0, 0, .95), 3.9, .4, .0), ((0, 0, .95), 3.9, 1.5, .0), ((.04, 0, 1.72), .75, .3, .0), ((0, 0, 1.36), 1.35, .5, .0)], mothman=[((0, 0, 1.15), 7.4, .15, .0), ((0, 0, 1.1), 3.6, .8, .0), ((.1, 0, 1.85), 1.0, .3, .0), ((-.1, .8, 1.5), 3., .2, .0)])
if __name__ == '__main__':
    for k in sys.argv[1:]: c = dict(crawler=crawler, nightcrawler=nightcrawler, mothman=mothman)[k](); c.export(); from scanpv import pv; pv(f'/tmp/{k}.png', VIEW[k])
