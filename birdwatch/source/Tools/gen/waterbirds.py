"""The two birds of the pond, modelled from the skeleton up: a drake mallard afloat and a great blue heron on its long legs."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from sculpt import *
import birds; from birds import sm, mix, FT, BLK, WHT
NZ = Noise(77); A = lambda *c: np.array(c, float); nrm = lambda v: v/(np.linalg.norm(v, axis=-1, keepdims=True)+1e-9)
class Bird(Creature):
    def __init__(s, name, seed=3): super().__init__('Bird_'+name, seed); s.NM = {}
    def shape(s, res, rule): s.build(res, lambda V, N, W: 0*V[:, 0], lambda V, N, W: rule(V, N), .03); s.NM[0] = s.N.copy(); s.rule = rule
    def quill(s, bone, P, N, wd, col, cell=0, cols=5, camber=.10):
        k = len(P); P, N = np.array(P), nrm(np.array(N, float)); D = nrm(np.gradient(P, axis=0)); S_ = nrm(np.cross(N, D)); E = np.linspace(-1, 1, cols); T = np.linspace(0, 1, k); X = P[:, None]+S_[:, None]*(E[None, :, None]*wd*.5)-N[:, None]*(E[None, :, None]**2*wd*camber); ns = N[:, None]+S_[:, None]*(E[None, :, None]*camber*3.4); tt, ee = np.repeat(T, cols), np.tile(E, k); U = np.stack([(cell+.5+.47*ee)*.25, 1-tt], 1); I = np.arange(k*cols).reshape(k, cols)
        F = np.concatenate([np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3)]); s.NM[len(s.parts)] = ns.reshape(-1, 3); s.parts.append(('Feather', X.reshape(-1, 3), F, col(tt, ee).clip(.002), s.w1(k*cols, bone), U))
    def plume(s, cnt, ln, flow, asp, cells, lift, seed, where=None, vary=.09):
        """small feathers all over the skin: ln their length and flow the way they lie, both by place"""
        g = np.random.default_rng(seed); l0 = ln(s.V); w = 1/l0**2*(1 if where is None else where(s.V)); ix = g.choice(len(s.V), cnt, p=w/w.sum()); V, N = s.V[ix], s.N[ix]; l = l0[ix]*g.uniform(.8, 1.2, cnt); d = nrm(flow(V))+g.normal(0, .10, V.shape); d = nrm(d-N*(d*N).sum(1, keepdims=True)); sd = nrm(np.cross(N, d)); w = l*asp*g.uniform(.85, 1.15, cnt); cell = np.array(cells)[g.integers(0, len(cells), cnt)]; k = 4; T = np.linspace(0, 1, k); lay = g.uniform(0, .08, cnt)*l
        Q = V[:, None]+d[:, None]*(l[:, None]*T)[..., None]+N[:, None]*(.0006+lay[:, None]+lift*l[:, None]*np.sin(T*1.7))[..., None]; X = np.stack([Q-sd[:, None]*w[:, None, None]*.5, Q+sd[:, None]*w[:, None, None]*.5], 2); ns = np.broadcast_to(np.stack([N-sd*.35, N+sd*.35], 1)[:, None], X.shape); c0 = s.rule(V, N); cc = c0[:, None]*(.62+.5*T[None, :, None])*(1+g.normal(0, vary, (cnt, 1, 1))); cc = np.repeat(cc[:, :, None], 2, 2)
        U = np.empty(X.shape[:3]+(2,)); U[..., 0] = (cell*.25)[:, None, None]+.25*np.array([.03, .97]); U[..., 1] = (1-T)[None, :, None]; b = np.arange(cnt)[:, None, None]*2*k; o = np.arange(k-1)[None, :, None]*2; F = np.stack([np.stack([b+o, b+o+3, b+o+1], -1), np.stack([b+o, b+o+2, b+o+3], -1)], 2).reshape(-1, 3); s.NM[len(s.parts)] = ns.reshape(-1, 3); s.parts.append(('Feather', X.reshape(-1, 3), F, cc.reshape(-1, 3).clip(.002), np.repeat(s.W[ix], 2*k, 0), U.reshape(-1, 2)))
    def eye(s, at, d, r, iris):
        ts = np.linspace(0, .12, 400); d = nrm(A(*d)); pt = A(*at)+d*ts[:, None]; e = pt[np.argmax(s.field(pt) > 0)]-d*(r*.55); m = len(s.parts); s.sphere('Eye', 'head', e, r, (1, 1, 1), 28); P = s.parts[m]; k = ((P[1]-e)/r)@d; s.parts[m] = (P[0], P[1], P[2], mix(np.tile(iris, (len(k), 1)), [.002]*3, sm(.80, .85, k)), *P[4:]); s.NM[m] = (P[1]-e)/r
        u = nrm(np.cross(d, [0, 0, 1.])); w = np.cross(u, d); aa, bb = np.linspace(0, 2*np.pi, 29), np.linspace(0, 2*np.pi, 9); ring = np.array([[e+d*r*.40+(u*math.cos(a)+w*math.sin(a)*.9)*(r*.93+r*.17*math.cos(b))+d*r*.17*math.sin(b) for b in bb] for a in aa]); I = np.arange(29*9).reshape(29, 9); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); s.parts.append(('Skin', ring.reshape(-1, 3), F, np.tile(BLK*1.5, (29*9, 1)), s.w1(29*9, 'head'), None)); return e
    def bill(s, b0, ln, prof, col):
        """prof(t) -> half width, height above and below the gape line, rise"""
        for sg in (1, -1):
            k, m = 30, 16; V, C = [], []
            for t in np.linspace(0, 1, k):
                hw, up, dn, z = prof(t)
                for a in np.linspace(0, np.pi, m): V.append((b0[0]+ln*t, math.cos(a)*hw, b0[2]+z+sg*math.sin(a)**.8*(up if sg > 0 else dn))); C.append(col(t, a, sg))
                V.append((b0[0]+ln*t, 0, b0[2]+z-sg*.0005)); C.append(A(*col(t, 0, sg))*.4)
            w = m+1; F = np.array([q for i in range(k-1) for j in range(w) for q in ((i*w+j, i*w+(j+1) % w, (i+1)*w+(j+1) % w), (i*w+j, (i+1)*w+(j+1) % w, (i+1)*w+j))])[:, ::sg]; s.parts.append(('Skin', np.array(V), F, np.array(C, float), s.w1(len(V), 'head'), None))
    def wings(s, w0, w1, w2, sec, prim, wc, cov, colour, L):
        """the open pair: secondaries on the arm, primaries fanning from the hand, coverts over both"""
        def one(bone, a, d, ln, wd, kind, i, cell, sg): k = 12; T = np.linspace(0, 1, k); P = a+nrm(A(*d))*ln*T[:, None]-A(0, 0, .02)*ln*T[:, None]**2; s.quill(bone, P, np.tile([0., 0, 1.], (k, 1)), wd, lambda t, e: colour(kind, i, t, e*sg), cell)
        for sg, X in ((1, 'L'), (-1, 'R')):
            q = A(1, sg, 1)
            for i in range(sec): t = i/(sec-1); one('wing1'+X, (w0*(1-t)+w1*t)*q, (-1, (.05+.2*t)*sg, 0), wc*(1-.06*t), wc*.24, 'sec', i, 0, sg)
            for i in range(prim): t = i/(prim-1); one('wing2'+X, (w1*(1-t)+w2*t)*q, (-1+.80*t, (.25+.75*t)*sg, 0), wc*(1+.28*math.sin(t*2.8)-.12*t), wc*.25, 'prim', i, 0, sg)
            for r, (dx, l, kd) in enumerate(cov):
                for i in range(22): t = i/21; a = (w0*(1-t*2)+w1*t*2) if t < .5 else (w1*(2-t*2)+w2*(t*2-1)); one('wing1'+X if t < .5 else 'wing2'+X, (a+[dx*L, 0, .006*L*(r+1)])*q, (-1+.55*t, (.12+.55*t)*sg, 0), l*wc*(1-.35*t), l*wc*.42, kd, i, 1, sg)
            for a, d, bn, r0 in ((w0, w1, 'wing1', .030*L), (w1, w2, 'wing2', .018*L)): s.spike('Skin', bn+X, a*q, d*q, r0, colour('skin', 0, np.zeros(1), np.zeros(1))[0])
    def lay(s, kind, i, a, b, wd, off, cell, colour, sag=0., k=14):
        """one feather of the closed wing, from a to b along the flank (x, z), hugging the body"""
        if not hasattr(s, 'fl'): q = s.V[(s.V[:, 1] > 0) & (s.W[:, s.order.index('body')] > .3)]; s.fl = (cKDTree(q[:, [0, 2]]), q)
        tr, q = s.fl; ys = lambda x, z: (lambda d, j: ((q[j, 1]/(d+.012)**2).sum(-1)/(1/(d+.012)**2).sum(-1)))(*tr.query(np.stack([x, z], -1), k=24)); T = np.linspace(0, 1, k); x, z = a[0]+(b[0]-a[0])*T, a[1]+(b[1]-a[1])*T+sag*T*(1-T)*4; y = np.polyval(np.polyfit(T, ys(x, z), 3), T)+off*(1-.4*T); h = .012; n = np.stack([.10*np.ones(k), np.ones(k), -np.clip((ys(x, z+h)-ys(x, z-h))/(2*h), -2.2, 1.2)], 1)
        for sg, X in ((1, 'L'), (-1, 'R')): s.quill('fold'+X, np.stack([x, y*sg, z], 1), n*[1, sg, 1], wd, lambda t, e: colour(kind, i, t, -e*sg), cell, camber=.07)
    def finish(s): s.normals = s.NM; return s
def mallard():
    c = Bird('Mallard'); c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('body', 'root', (-.05, 0, .05), (.10, 0, .07)); c.bone('head', 'body', (.125, 0, .10), (.175, 0, .21)); c.bone('tail', 'body', (-.15, 0, .075), (-.25, 0, .10)); w0, w1, w2 = A(.09, .075, .105), A(.05, .24, .12), A(-.02, .46, .115); c.bone2('wing1', 'body', w0, w1); c.bone2('wing2', 'wing1', w1, w2); c.bone2('fold', 'body', w0, (-.12, .07, .10))
    c.ell('body', (-.02, 0, .040), (.165, .098, .080), .05); c.ell('body', (.070, 0, .050), (.088, .078, .070), .05); c.ell('body', (-.03, 0, .075), (.13, .074, .050), .05); c.cap('tail', (-.12, 0, .058), (-.215, 0, .092), .052, .014, .06); c.cap('head', (.115, 0, .085), (.140, 0, .150), .041, .0245, .045); c.cap('head', (.140, 0, .150), (.158, 0, .200), .0245, .025, .03); c.ell('head', (.172, 0, .211), (.041, .0255, .030), .025); c.cap('head', (.185, 0, .206), (.214, 0, .200), .024, .012, .03)
    def rule(P, N):
        x, z = P[:, 0], P[:, 2]; n = NZ(P, 130)*.5+NZ(P, 300)*.5; up = N[:, 2]; ver = np.sin(z*2400+NZ(P, 60)*5+x*300)*.5+.5; k = np.tile([.27, .262, .248], (len(P), 1))*(.72+.38*ver)[:, None]; k = mix(k, [.135, .105, .080], sm(.35, .8, up)*sm(-.13, .04, x)*.85); k = mix(k, A(.068, .028, .018), sm(.055, .075, x+.10*(z-.05)+.006*n)*sm(.140, .125, z)); k = mix(k, BLK*1.1, sm(-.125, -.140, x+.004*n)); k = mix(k, WHT, sm(-.175, -.190, x))
        h = sm(.120, .128, z+.4*(x-.13)); k = mix(k, WHT*1.0, h*sm(.140, .136, z+.25*(x-.13))); hd = sm(.137, .142, z+.25*(x-.13)); s_ = np.abs(N[:, 1]); return mix(k, np.array([.004, .036, .018])*(1-s_[:, None]*.35)+np.array([.010, .012, .050])*(1-np.abs(up))[:, None]**3*.6, hd)
    c.shape(.0042, rule); g = lambda z: .5
    for s in (1, -1): c.eye((.180, .010*s, .218), (.18, .95*s, .16), .0062, (.05, .020, .010))
    c.bill((.206, 0, .1985), .062, lambda t: (np.interp(t, [0, .25, .6, .85, 1], [.0135, .0118, .0130, .0135, .0075]), np.interp(t, [0, .3, .7, 1], [.0165, .0088, .0045, .0020]), np.interp(t, [0, .5, 1], [.0050, .0035, .0015]), np.interp(t, [0, .5, 1], [0, -.0035, -.0030])), lambda t, a, sg: A(.40, .345, .050)*(1 if sg > 0 else .7)*(1-.2*math.sin(a)**2) if t < .94 else BLK*1.4)
    for s in (1, -1): c.sphere('Bone', 'head', (.224, .0068*s, .2090), (.0040, .0012, .0014), BLK, 8)
    flow = lambda V: np.c_[-np.ones(len(V)), 0*V[:, 1], -.10*np.ones(len(V))]*sm(.150, .110, V[:, 2])[:, None]+(V-[.225, 0, .205]+[-.004, 0, 0])/np.linalg.norm(V-[.225, 0, .205], axis=1, keepdims=True)*sm(.110, .150, V[:, 2])[:, None]*1.0
    ln = lambda V: np.interp(V[:, 2]+.35*V[:, 0], [.02, .08, .16, .21, .27, .30], [.036, .034, .024, .014, .011, .008]); keep = lambda V: (np.linalg.norm(V-[.206, 0, .2], axis=1) > .013)*1.*np.min([np.linalg.norm(V-[.182, .030*k, .2205], axis=1) > .0078 for k in (1, -1)], 0)
    c.plume(9000, ln, flow, .52, (2, 2, 3), .05, 1, keep)
    def col(kind, i, t, e):
        n = len(t); b = np.tile([.120, .096, .074], (n, 1))*(.62+.5*t)[:, None]; b = mix(b, b*2.0, sm(.35, .95, np.abs(e))*.45)
        if kind in ('sec', 'spec'): v = np.tile([.012, .030, .165], (n, 1)); b = mix(b, v, sm(.38, .42, t)*(kind == 'sec' or True)); b = mix(b, BLK, sm(.84, .87, t)); b = mix(b, WHT, sm(.92, .94, t))
        if kind == 'gcov': b = mix(mix(b, WHT, sm(.70, .74, t)), BLK, sm(.86, .90, t))
        if kind == 'scap': b = mix(np.tile([.235, .220, .200], (n, 1))*(.7+.4*t)[:, None], [.075, .050, .036], sm(.35, .0, np.abs(e))*.8)
        if kind == 'tail': b = mix(np.tile(WHT*.95, (n, 1)), [.12, .10, .08], sm(.35, .0, np.abs(e))*.7)
        return b
    for i in range(6): c.lay('prim', i, (-.07-.008*i, .088+.003*i), (-.225-.007*i, .100+.0035*i), .022, .006+.001*i, 0, col, .004)
    for i in range(4): c.lay('spec', i, (-.015-.012*i, .070+.004*i), (-.120-.010*i, .080+.004*i), .024, .008+.001*i, 0, col, .003)
    for i in range(7): c.lay('scap', i, (.060-.012*i, .098+.0035*i), (-.075-.013*i, .106+.0035*i), .034, .009+.0012*i, 1, col, .006)
    for i in range(5): c.lay('cov', i, (.075-.010*i, .078+.006*i), (-.005-.012*i, .080+.006*i), .030, .012+.0008*i, 1, col, .003, 10)
    for i in sorted(range(12), key=lambda i: -abs(i-5.5)): q = (i-5.5)/5.5; T = np.linspace(0, 1, 12); c.quill('tail', np.stack([-.185-.085*T*(1-.25*abs(q)), q*(.014+.034*T), .088+.022*T-.006*abs(q)-.0010*abs(i-5.5)], 1), np.tile([0., q*.25, 1.], (12, 1)), .026, lambda t, e, i=i: col('tail', i, t, e))
    for s in (1, -1): T = np.linspace(0, 1, 16); an = T*4.4; c.quill('tail', np.stack([-.190-.030*np.sin(an*.7), s*(.007+.004*T), .108+.026*(1-np.cos(an*.8))*.75], 1), np.stack([np.cos(an), 0*T+s*.6, np.sin(an)], 1), .013, lambda t, e: np.tile(BLK*1.2, (len(t), 1)))  # the drake's curl
    c.wings(w0, w1, w2, 11, 10, .165, ((.02, .50, 'gcov'), (.04, .32, 'cov'), (.06, .2, 'cov')), lambda k, i, t, e: col({'sec': 'sec', 'gcov': 'gcov'}.get(k, 'cov'), i, t, e), .58)
    for s in (1, -1): c.spike('Bone', 'body', (-.03, .030*s, -.02), (-.05, .035*s, -.075), .006, (.42, .15, .02), (0, 0, 0), 10)
    return c.finish()
def heron():
    c = Bird('Heron'); L = 1.1; pts = [A(.115, 0, .585), A(.205, 0, .650), A(.175, 0, .760), A(.110, 0, .850), A(.135, 0, .945), A(.190, 0, .985)]; c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('body', 'root', (-.08, 0, .47), (.10, 0, .56)); c.bone('head', 'body', pts[0], pts[-1]); c.bone('legs', 'body', (-.005, 0, .40), (.0, 0, .02)); c.bone('tail', 'body', (-.16, 0, .43), (-.30, 0, .36)); w0, w1, w2 = A(.09, .075, .590), A(.03, .42, .62), A(-.12, .88, .60); c.bone2('wing1', 'body', w0, w1); c.bone2('wing2', 'wing1', w1, w2); c.bone2('fold', 'body', w0, (-.18, .07, .47))
    c.cap('body', (-.13, 0, .455), (.085, 0, .575), .072, .078, .06); c.ell('body', (.0, 0, .515), (.13, .082, .085), .06); c.cap('tail', (-.14, 0, .445), (-.24, 0, .385), .050, .014, .06)
    for a, b, r0, r1 in zip(pts[:-1], pts[1:], (.050, .038, .029, .026, .024), (.038, .029, .026, .024, .023)): c.cap('head', a, b, r0, r1, .035)
    c.ell('head', (.205, 0, .992), (.052, .023, .027), .025); c.cap('head', (.22, 0, .988), (.262, 0, .984), .019, .010, .02)
    for s in (1, -1): c.cap('body', (-.015, .042*s, .455), (.012, .044*s, .345), .036, .012, .04)
    def rule(P, N):
        x, z = P[:, 0], P[:, 2]; n = NZ(P, 60)*.5+NZ(P, 150)*.5; k = np.tile([.115, .138, .168], (len(P), 1)); be = sm(-.1, -.5, N[:, 2])*sm(.60, .52, z)*sm(.40, .44, z); k = mix(k, WHT*.8, be*.7); k = mix(k, A(.20, .085, .045), sm(.43, .40, z)); nk = sm(.600, .660, z); k = mix(k, [.215, .185, .165], nk); fr = N[:, 0]; k = mix(k, WHT*.95, nk*sm(.35, .65, fr)*sm(.95, .90, z)); st = nk*sm(.45, .62, fr)*sm(.94, .90, z)*(np.sin(z*230+n*3) > .1)*(np.abs(np.abs(P[:, 1])-.008) < .0052); k = mix(k, BLK, st)
        h = sm(.955, .972, z+.12*(x-.17)); k = mix(k, WHT*1.02, h); return mix(k, BLK, h*np.exp(-((z-1.004-.02*(.2-x))/.0068)**4)*sm(.228, .212, x)*sm(.004, .010, np.abs(P[:, 1])))
    c.shape(.0060, rule)
    for s in (1, -1): c.eye((.222, .006*s, .9955), (.16, .97*s, .10), .0068, (.52, .40, .05))
    c.bill((.250, 0, .9835), .148, lambda t: (.0092*(1-t)**.75+.0006, .0105*(1-t)**.8+.0005, .0088*(1-t)**.8+.0005, .003*t), lambda t, a, sg: mix(np.array([[.46, .30, .055]]), [.10, .085, .055], np.array([sm(.2, 1.4, math.sin(a))*(sg > 0)*.9]))[0])
    up = lambda V: np.interp(V[:, 2], [.40, .58, .66, .95, 1.], [0, 0, 1, 1, 1])[:, None]
    def flow(V): i = np.argmin([np.linalg.norm(V-(a+b)/2, axis=1) for a, b in zip(pts[:-1], pts[1:])], 0); d = nrm(np.array([a-b for a, b in zip(pts[:-1], pts[1:])]))[i]; f = np.where((V[:, 2] > .965)[:, None], [-1., 0, .06], d); return f*up(V)+np.where((V[:, 2] < .42)[:, None], [-.15, 0, -1.], [-1., 0, -.55])*(1-up(V))
    keep = lambda V: (np.linalg.norm(V-[.25, 0, .985], axis=1) > .013)*1.*np.min([np.linalg.norm(V-[.224, .022*k, .996], axis=1) > .0085 for k in (1, -1)], 0)*(V[:, 2] > .350)
    c.plume(11000, lambda V: np.interp(V[:, 2], [.36, .45, .58, .66, .92, .97, 1.], [.035, .062, .060, .034, .026, .018, .013]), flow, .42, (2, 3, 3), .05, 1, keep)
    def col(kind, i, t, e):
        n = len(t); b = np.tile([.105, .130, .163], (n, 1))*(.62+.5*t)[:, None]; b = mix(b, b*1.8, sm(.4, .95, np.abs(e))*.4)
        if kind == 'prim': b = np.tile([.020, .024, .032], (n, 1))*(.8+.4*t)[:, None]
        if kind == 'black': b = np.tile(BLK*1.3, (n, 1))
        if kind == 'pl': b = np.tile([.20, .205, .205], (n, 1))*(.6+.6*t)[:, None]
        return b
    for i in range(8): c.lay('prim', i, (-.10-.012*i, .475+.006*i), (-.300-.006*i, .368+.008*i), .040, .008+.0015*i, 0, col, .006)
    for i in range(8): c.lay('sec', i, (.0-.014*i, .485+.010*i), (-.215-.008*i, .400+.0115*i), .052, .014+.0015*i, 0, col, .008)
    for i in range(9): c.lay('cov', i, (.060-.010*i, .500+.011*i), (-.085-.012*i, .452+.0125*i), .046, .026+.001*i, 1, col, .006, 11)
    for i in range(9): c.lay('cov', i, (.098-.010*i, .520+.0095*i), (.012-.012*i, .490+.011*i), .038, .031+.001*i, 1, col, .004, 10)
    for i in range(4): c.lay('black', i, (.125-.004*i, .530+.013*i), (.045-.006*i, .505+.013*i), .030, .035+.001*i, 1, col, .003, 9)
    gg = np.random.default_rng(4)
    def strand(bone, a, d, ln, wd, kind, sag): T = np.linspace(0, 1, 12); P = A(*a)+nrm(A(*d))*ln*T[:, None]-A(0, 0, sag)*T[:, None]**2; sd = A(0, gg.normal(0, .5), 1); c.quill(bone, P, np.tile(sd, (12, 1)), wd, lambda t, e: col(kind, 0, t, e), 3)
    for i in range(26): y = gg.uniform(-.034, .034); z = gg.uniform(.575, .65); strand('head' if z > .60 else 'body', (.150+.5*(z-.6)-abs(y)*.6, y, z), (.22+gg.normal(0, .06), y*2, -1), gg.uniform(.09, .17), .010, 'pl', .0)  # the shaggy bib
    for i in range(14): y = gg.uniform(-.045, .045); strand('body', (-.02-gg.uniform(0, .10), y, .585-abs(y)*.7-gg.uniform(0, .03)), (-1, y*2, -.48), gg.uniform(.13, .22), .009, 'pl', .02)
    for s in (1, -1): strand('head', (.165, .010*s, 1.004), (-1, .05*s, -.10), .15, .007, 'black', .035); strand('head', (.170, .013*s, 1.001), (-1, .10*s, -.16), .10, .007, 'black', .025)
    for i in sorted(range(10), key=lambda i: -abs(i-4.5)): q = (i-4.5)/4.5; T = np.linspace(0, 1, 12); c.quill('tail', np.stack([-.20-.13*T, q*(.018+.030*T), .420-.078*T-.0015*abs(i-4.5)], 1), np.tile([-.3, q*.25, 1.], (12, 1)), .042, lambda t, e, i=i: col('sec', i, t, e))
    c.wings(w0, w1, w2, 16, 11, .30, ((.03, .55, 'cov'), (.055, .35, 'cov'), (.075, .22, 'cov')), lambda k, i, t, e: col('prim' if k == 'prim' or (k == 'sec') else 'cov', i, t, e), .9)
    lg = A(.090, .080, .062)
    for s in (1, -1):
        y = .046*s; kn = A(-.022, y, .205); an = A(.022, y, .012); c.spike('Bone', 'legs', (.010, y, .38), kn, .0105, lg, (0, 0, 0), 12); c.spike('Bone', 'legs', kn-[0, 0, -.02], an-[0, 0, .012], .0080, lg, (0, 0, 0), 12); c.spike('Bone', 'legs', an, kn+[0, 0, .03], .0078, lg, (0, 0, 0), 12); c.sphere('Bone', 'legs', kn, (.0098, .0092, .0150), lg, 12)
        for a, ln in ((0, .090), (-28, .078), (28, .078), (180, .058)):
            d = A(math.cos(math.radians(a)), math.sin(math.radians(a)), 0); c.spike('Bone', 'legs', an-[0, 0, .004], an+d*ln*.62-[0, 0, .006], .0066, lg, (0, 0, .004), 10); c.spike('Bone', 'legs', an+d*ln*.50-[0, 0, .006], an+d*ln-[0, 0, .009], .0050, lg, (0, 0, .002), 10); c.spike('Bone', 'legs', an+d*ln*.94-[0, 0, .008], an+d*(ln+.014)-[0, 0, .013], .0030, BLK*2, (0, 0, .003), 8)
    return c.finish()
if __name__ == '__main__':
    for n in sys.argv[1:] or ('Mallard', 'Heron'):
        c = dict(Mallard=mallard, Heron=heron)[n](); o, ao = c.export(); fly = 'fly' in os.environ; H = .24 if n == 'Mallard' else 1.02; [setattr(ao.pose.bones[w+q], 'scale', (.001,)*3) for q in 'LR' for w in (('fold',) if fly else ('wing1', 'wing2'))]
        preview(f'/tmp/b_{n}.png', [(.9, .1), (1.57, .04), (.12, .1)], size=(1800, 640), target=(-.02 if n == 'Mallard' else .03, 0, H*.5), dist=H*(4.4 if n == 'Mallard' else 1.95)*(1.6 if fly else 1), hair=FT, lens=60, samples=24, k=H)
