"""Six real North American species, life size, feather-carded, with flapping wings."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from sculpt import *
FT = ROOT+'/RawAssets/tex/Feather_CA.png'
RED, BLK, WHT, GRY = np.array([.36, .020, .012]), np.array([.012, .012, .014]), np.array([.44, .425, .39]), np.array([.17, .17, .175])
NZ = Noise(31)
def sm(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def mix(c, d, w): return c*(1-w[:, None])+np.asarray(d)*w[:, None]
# colour rules use body coordinates scaled so the bird is 1 long: x forward, z up from belly; every bird sits level, then is pitched up
# U = -1 underneath .. 1 on the back; P in body units: x forward, z up
def grain(P, k=1.): return NZ(P*v3(.5, 1, 1), 40*k)*.5+NZ(P, 95*k)*.5
def cardinal(P, U): c = np.tile(RED*.86, (len(P), 1)); c = mix(c, RED*.42+GRY*.22, sm(.15, .85, U)*sm(.16, -.15, P[:, 0])*.85); c = mix(c, RED*1.18+[0, .012, .004], sm(.2, -.5, U)*.5); m = np.exp(-(np.linalg.norm((P-[.335, 0, .222])/[.060, .075, .058], axis=1))**5); return mix(c, BLK, m)
def bluejay(P, U):
    c = np.tile([.085, .165, .33], (len(P), 1)); c = mix(c, [.38, .375, .37], sm(.10, -.35, U+.12*grain(P))); h = sm(.14, .20, P[:, 0]); face = h*sm(.252, .238, P[:, 2]+.03*(P[:, 0]-.25)); c = mix(c, WHT*.95, face)
    col = np.exp(-((P[:, 0]-.150-.40*(P[:, 2]-.12)-.10*np.abs(P[:, 1]))/.013)**2)*(P[:, 2] < .30); lore = np.exp(-((P[:, 2]-.232-.22*(P[:, 0]-.30))/.0065)**2)*sm(.265, .29, P[:, 0]); return mix(c, BLK, np.clip(col+lore, 0, 1))
def chickadee(P, U): c = np.tile([.135, .135, .125], (len(P), 1)); c = mix(c, [.46, .40, .31], sm(.2, -.3, U)); c = mix(c, WHT*.95, sm(.25, -.75, U)*sm(-.2, .1, P[:, 0])*.8); h = sm(.105, .145, P[:, 0]); c = mix(c, WHT*1.05, h); c = mix(c, BLK, sm(.09, .13, P[:, 0])*sm(.243, .251, P[:, 2]+.006*grain(P))); return mix(c, BLK, h*sm(.178, .166, P[:, 2]+.008*grain(P))*sm(.15, .18, P[:, 0])*sm(.088, .112, P[:, 2]+.01*grain(P)))
def robin(P, U): c = np.tile([.085, .082, .076], (len(P), 1)); b = sm(.16, -.10, U+.1*grain(P)); c = mix(c, np.array([.40, .125, .032]), b); c = mix(c, WHT*.9, b*sm(-.13, -.2, P[:, 0])); h = sm(.165, .215, P[:, 0]+.01*grain(P))*sm(.125, .165, P[:, 2]); c = mix(c, BLK*1.9, h); th = h*sm(.185, .165, P[:, 2])*(np.sin(P[:, 1]*330+P[:, 0]*60) > .1); return mix(c, WHT*.8, th*.8)
def woodpecker(P, U): c = np.tile(BLK*1.35, (len(P), 1)); st = np.exp(-(((P[:, 2]-.215+.45*(.26-P[:, 0]))/.017)**4))*sm(.05, .12, P[:, 0])*sm(.02, .035, np.abs(P[:, 1])); c = mix(c, WHT, st); mu = np.exp(-((P[:, 2]-.200)/.007)**4)*sm(.29, .30, P[:, 0]); c = mix(c, RED, mu*sm(.02, .035, np.abs(P[:, 1]))); return mix(c, RED*1.0, sm(.268, .28, P[:, 2])*sm(-.05, .0, P[:, 0]))
def owl(P, U): n = np.sin(P[:, 0]*95+np.sin(P[:, 1]*60)*.7+grain(P))*.5+.5; c = mix(np.tile([.11, .075, .048], (len(P), 1)), [.36, .30, .23], n*.75); b = sm(.0, -.5, U); c = mix(c, [.44, .38, .29], b*.8); s = (np.sin(P[:, 1]*120+grain(P))*.5+.5)**3*b*(P[:, 0] < .12); c = mix(c, [.10, .06, .035], s); q = np.hypot(np.abs(P[:, 1])-.060, P[:, 2]-.30); f = (P[:, 0] > .25); c = mix(c, [.40, .34, .27], f*(q < .072)); return mix(c, [.09, .055, .038], f*np.exp(-((np.minimum(q % .018, .018-q % .018))/.0035)**2)*(q < .075))
def goldfinch(P, U): c = np.tile([.33, .245, .040], (len(P), 1)); c = mix(c, [.20, .165, .045], sm(.0, .9, U)*.8); c = mix(c, WHT*.95, sm(-.12, -.2, P[:, 0])); return mix(c, BLK*1.4, sm(.235, .255, P[:, 0]+.30*(P[:, 2]-.24)+.006*grain(P))*sm(.225, .24, P[:, 2]))
def bluebird(P, U): c = np.tile([.052, .090, .19], (len(P), 1)); b = sm(.14, -.12, U+.1*grain(P)); c = mix(c, np.array([.235, .098, .045]), b*sm(.24, .20, P[:, 2])); return mix(c, WHT*.95, b*sm(-.03, -.10, P[:, 0]))
def junco(P, U): c = np.tile([.066, .070, .078], (len(P), 1)); c = mix(c, [.085, .074, .066], sm(.3, .9, U)*sm(.14, .05, P[:, 0])*.7); return mix(c, WHT*.98, sm(.05, -.25, U)*sm(.055, .035, P[:, 0]+.02*grain(P)))
def crow(P, U): c = np.tile([.013, .013, .017], (len(P), 1)); return c*(1+.35*sm(.2, 1, U)[:, None]*np.array([.8, .9, 1.7]))
SP = dict(  # length m, colour rule, body fat, crest, beak(len, depth, colour), wing colour, tail(len, colour), leg colour, pitch
 Cardinal=(.22, cardinal, 1.0, .125, (.056, .043, (.55, .13, .03)), (.22, .030, .022), (.46, (.26, .024, .018)), (.13, .06, .045), .62),
 BlueJay=(.28, bluejay, .95, .10, (.066, .019, (.018, .018, .02)), (.055, .15, .36), (.46, (.06, .15, .35)), (.025, .025, .026), .50),
 Chickadee=(.135, chickadee, 1.15, 0, (.044, .015, (.018, .018, .018)), (.085, .085, .085), (.44, (.085, .085, .085)), (.06, .07, .085), .45),
 Robin=(.25, robin, 1.03, 0, (.062, .017, (.50, .28, .035)), (.065, .061, .056), (.40, (.042, .040, .037)), (.10, .065, .04), .62),
 Woodpecker=(.44, woodpecker, .80, .14, (.125, .019, (.075, .07, .066)), (.016, .016, .018), (.38, (.014, .014, .016)), (.06, .06, .062), 1.12),
 Goldfinch=(.13, goldfinch, 1.08, 0, (.050, .024, (.46, .24, .10)), (.020, .020, .022), (.40, (.020, .020, .022)), (.28, .17, .12), .52),
 Bluebird=(.18, bluebird, 1.06, 0, (.048, .017, (.020, .020, .022)), (.048, .085, .19), (.38, (.042, .076, .175)), (.025, .024, .024), .66),
 Junco=(.155, junco, 1.10, 0, (.044, .020, (.50, .34, .28)), (.062, .062, .066), (.44, (.055, .056, .062)), (.24, .15, .12), .40),
 Crow=(.45, crow, .92, 0, (.098, .036, (.012, .012, .013)), (.014, .014, .020), (.44, (.013, .013, .018)), (.016, .016, .017), .46),
 Owl=(.50, owl, 1.28, 0, (.040, .020, (.48, .37, .10)), (.12, .082, .053), (.34, (.12, .085, .058)), (.40, .33, .24), 1.02))
def wingcol(name, kind, i, t, e, wc):
    """colour along a wing or tail feather; e runs -1..1 across, +1 is the edge you see on a folded wing"""
    c = np.tile(np.array(wc)*(.94+.10*((i*7) % 3)/2), (len(t), 1)); edge = sm(.35, .95, e); dark = lambda w: mix(c, c*.35+BLK*.3, w)
    if name == 'BlueJay':
        if kind in ('sec', 'gcov', 'tail', 'tert'): bar = np.exp(-(((t*(11 if kind != 'gcov' else 5)) % 1-.5)/.17)**4); c = mix(c, BLK, bar*.92*sm(.10, .2, t)); 
        else: c = dark(1-edge)
        return mix(c, WHT, sm(.90, .94, t)*(kind in ('sec', 'gcov') or (kind == 'tail' and abs(i-5.5) > 2.5)))
    if name == 'Cardinal': c = dark(.75*(1-edge)*(kind in ('prim', 'sec', 'tert'))); return mix(c, np.array([.10, .035, .025]), sm(.7, 1, t)*.5*(kind == 'prim'))
    if name == 'Chickadee': return mix(dark(.35*(1-edge)), WHT*.85, edge*(.85 if kind in ('sec', 'tert') else .5 if kind in ('prim', 'gcov') else 0))
    if name == 'Robin': c = mix(dark(.3*(1-edge)), np.array([.15, .14, .125]), edge*.55*(kind in ('prim', 'sec', 'tert', 'gcov'))); return mix(c, WHT*.8, sm(.93, .97, t)*(kind == 'tail' and abs(i-5.5) > 4))
    if name == 'Owl': bar = sm(.35, .6, np.sin(t*(38 if kind in ('prim', 'sec', 'tail') else 16)+i)); return mix(c, np.array([.36, .29, .21]), bar*.75)
    if name == 'Goldfinch': c = mix(c, WHT*.9, edge*(.75 if kind in ('sec', 'tert') else 0)); return mix(c, WHT*.9, sm(.84, .90, t)*(kind == 'gcov'))
    if name == 'Bluebird': return mix(dark(.55*(1-edge)*(kind in ('prim', 'sec', 'tert'))), c*1.25, edge*.4)
    if name == 'Junco': return mix(mix(c, c*1.7, edge*.5), WHT, np.full(len(t), float(kind == 'tail' and abs(i-5.5) > 3.5)))
    return mix(c, c*1.9, edge*.35)
def wingshade(f):
    def go(name, kind, i, t, e, wc): c = f(name, kind, i, t, e, wc); w = 1. if kind != 'tail' else .5; return c*(1+w*(-.42+.62*sm(-.1, .85, e)-.30*sm(.90, 1., e))*(1-.0*t))[:, None]*(.80+.28*t)[:, None]
    return go
wingcol = wingshade(wingcol)
def bird(name):
    L, rule, fat, crest, bk, wc, tl, legc, pitch = SP[name]; ow = name == 'Owl'; c = Creature('Bird_'+name, 3); R = np.array([[math.cos(pitch), 0, -math.sin(pitch)], [0, 1, 0], [math.sin(pitch), 0, math.cos(pitch)]]); f = fat; g = np.random.default_rng(5)
    hc = v3(.248, 0, .222) if not ow else v3(.20, 0, .285); hr = v3(.078, .066, .068) if not ow else v3(.110, .128, .112)
    if name == 'Woodpecker': hc = v3(.265, 0, .228); hr = v3(.088, .054, .058)
    if name in ('Chickadee', 'Goldfinch', 'Junco'): hr = v3(.086, .080, .080); hc = v3(.225, 0, .215)
    if name == 'Crow': hr = v3(.082, .060, .062); hc = v3(.258, 0, .215)
    c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('body', 'root', (-.1, 0, .1), (.12, 0, .14)); c.bone('head', 'body', (.15, 0, .16), hc); c.bone('tail', 'body', (-.2, 0, .1), (-.5, 0, .1)); w0, w1, w2 = v3(.10, .085*f, .165), v3(.02, .33, .18), v3(-.10, .74, .16); c.bone2('wing1', 'body', w0, w1); c.bone2('wing2', 'wing1', w1, w2); c.bone2('fold', 'body', w0, v3(-.2, .06, .12))
    # one flowing shape: full breast, tapering rump, no pinched neck
    c.ell('body', (-.045, 0, .098), (.205, .100*f, .098*f), .06); c.ell('body', (.070, 0, .108), (.135, .108*f, .110*f), .07); c.ell('body', (.02, 0, .135), (.15, .092*f, .080*f), .05); c.cap('tail', (-.15, 0, .100), (-.31, 0, .104), .055*f, .016, .07)
    nk = hr[1]*1.02; c.cap('head', (.105, 0, .150), hc-[.022, 0, .010], .086*f, nk, .075); c.ell('head', hc, hr, .04); c.cap('head', hc+[hr[0]*.30, 0, -.004], hc+[hr[0]*.98, 0, -.012 if not ow else -.02], hr[2]*.60, bk[1]*.62, .03)
    if crest: q = .62 if name != 'Woodpecker' else .30; c.cap('head', hc+[.022, 0, hr[2]*.62], hc+[-crest*.70, 0, hr[2]+crest*q*.72], .028, .006, .04); c.cap('head', hc+[-.012, 0, hr[2]*.5], hc+[-crest*.62, 0, hr[2]+crest*q*.30], .034, .008, .045)
    up = lambda N: N[:, 2]; n = c.noise; c.build(.0062, lambda V, N, W: .0014*n(V*v3(.4, 1, 1), 60)-.003, lambda V, N, W: rule(V, up(N))*(1+.10*n(V*v3(.5, 1, 1), 60)[:, None]), .035); NM = {0: c.N.copy()}
    tree = cKDTree(c.V); b0 = hc+v3(0, 0, -.010 if not ow else -.018); xs = np.linspace(0, .3, 600); b0 = b0+[xs[np.argmax(c.field(b0+np.outer(xs, [1., 0, 0])) > 0)]-.006, 0, 0]
    # eyes sit in the head with a dark lid; only the front of the ball shows
    er = .0125 if not ow else .024; eyes = []
    for s in (1, -1):
        q = v3(hc[0]+.42*hr[0], 0, hc[2]+.16*hr[2]) if not ow else v3(hc[0]+.075, .058*s, hc[2]+.018); d = v3(.30, .95*s, .10) if not ow else v3(.96, .26*s, .02); d /= np.linalg.norm(d); t = np.linspace(0, .2, 400); pt = q+d*t[:, None]; e = pt[np.argmax(c.field(pt) > 0)]-d*(er*.52+.003); eyes.append(e); m = len(c.parts); c.sphere('Eye', 'head', e, er, (1, 1, 1), 28)
        P_ = c.parts[-1]; k = ((P_[1]-e)/er)@d; iris = (np.array([.055, .022, .010]) if not ow else np.array([.010, .007, .005])) if name != 'Woodpecker' else np.array([.42, .30, .06]); pu = sm(.80, .84, k) if name != 'Woodpecker' else sm(.88, .91, k); c.parts[-1] = (P_[0], P_[1], P_[2], mix(np.tile(iris, (len(k), 1)), [.002, .002, .002], pu), *P_[4:]); NM[m] = (P_[1]-e)/er
        u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u); w = np.cross(u, d); A = np.linspace(0, 6.2832, 29); B = np.linspace(0, 6.2832, 9); r1, r2 = er*.93, er*.17; ring = np.array([[e+d*er*.40+(u*math.cos(a)+w*math.sin(a)*.92)*(r1+r2*math.cos(b))+d*r2*math.sin(b) for b in B] for a in A]); I = np.arange(29*9).reshape(29, 9); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); lid = WHT*.55 if name in ('Robin',) else BLK*1.6; c.parts.append(('Skin', ring.reshape(-1, 3), F, np.tile(lid, (29*9, 1)), c.w1(29*9, 'head'), None))
    # bill: two curved halves with a gape line and nostrils
    def bill(z0, ln, dp, wdt, curve, sg, col):
        k, m = 22, 14; T = np.linspace(0, 1, k); V, C = [], []
        for t in T:
            r = (1-t)**(.72 if name == 'Cardinal' else .80)+.02; x = b0[0]-.014+(ln+.014)*t; z = b0[2]+z0*(1-t)+curve*ln*t*t
            for a in np.linspace(0, np.pi, m): V.append((x, math.cos(a)*wdt*r, z+sg*math.sin(a)**.85*dp*r)); C.append(np.array(col)*(1.0-.35*(t > .9)*(name == 'Robin')-.25*np.exp(-t*9)+.12*math.sin(a)))
            V.append((x, 0, z-sg*.0006)); C.append(np.array(col)*.35)
        w = m+1; F = [q for i in range(k-1) for j in range(w) for q in ((i*w+j, i*w+(j+1) % w, (i+1)*w+(j+1) % w), (i*w+j, (i+1)*w+(j+1) % w, (i+1)*w+j))]; F = np.array(F)[:, ::sg]; c.parts.append(('Bone', np.array(V), F, np.array(C), c.w1(len(V), 'head'), None))
    bl, bd, bc = bk; hook = -.42 if ow else -.16 if name == 'Cardinal' else -.07; bill(.001, bl, bd*.62, bd*.52, hook, 1, bc); bill(-.001, bl*.90, bd*.40, bd*.48, hook*.45, -1, np.array(bc)*.85)
    for s in (1, -1): c.sphere('Bone', 'head', b0+v3(bl*.16, s*bd*.40, bd*.26), (.0045, .0016, .0018), BLK, 8)
    # legs and gripping toes, scaled skin and dark claws
    ft = v3(.02, 0, -.088); toe = lambda *q: ft+(v3(*q)-ft)@R; thin = .0062 if not ow else .010
    for s in (1, -1):
        c.spike('Bone', 'body', (-.004, .046*s, .03), (.018, .046*s, -.080), thin*1.25, legc, (.01, 0, 0), 10); c.spike('Bone', 'body', toe(.020, .046*s, -.072), (.0, .046*s, .02), thin*1.05, legc, (0, 0, 0), 10)
        for m, a, ln in ((0, 0, .050), (-1, -24, .044), (1, 24, .044), (0, 180, .036)):
            cd, sd = math.cos(math.radians(a)), math.sin(math.radians(a)); p = [toe(.018, .046*s, -.079), toe(.018+cd*ln*.5, .046*s+sd*ln*.5, -.079), toe(.018+cd*ln, .046*s+sd*ln, -.094), toe(.018+cd*ln*1.18, .046*s+sd*ln*1.18, -.112)]
            for i in range(3): c.spike('Bone', 'body', p[i], p[i]+(p[i+1]-p[i])*(1.35 if i < 2 else 1), thin*(.80-.08*i) if i < 2 else thin*.55, legc if i < 2 else BLK*2, (0, 0, .004), 9); c.sphere('Bone', 'body', p[i], thin*(.72-.06*i), np.array(legc)*.9, 10)
    # plumage: small soft feathers that lie along the body and fan back from the bill
    ey = np.array(eyes); sh = lambda V: (V[:, 0] < .115) & (V[:, 0] > -.24) & (np.abs(V[:, 1]) > .045*f) & (V[:, 2] > .055) & (V[:, 2] < .165)
    def plume(cnt, sel, Lf, asp, cells, lift, seed):
        g = np.random.default_rng(seed); ln = Lf(c.V); e = np.min([np.linalg.norm(c.V-q, axis=1) for q in ey], 0) > er*1.12; ok = sel(c.V)*e*(np.linalg.norm(c.V-b0, axis=1) > bd*.75)*(c.V[:, 0] < b0[0]+.004); p = ok/ln**2; ix = g.choice(len(c.V), cnt, p=p/p.sum()); V, N = c.V[ix], c.N[ix]; l = ln[ix]*g.uniform(.8, 1.2, cnt); hd = sm(.12, .24, V[:, 0])[:, None]
        d = (V-(b0+[.02, 0, 0])); d /= np.linalg.norm(d, axis=1, keepdims=True); d = d*hd+np.array([-1., 0, -.10])*(1-hd); d += g.normal(0, .10, d.shape); 
        if crest: cr = (sm(hc[2]+hr[2]*.6, hc[2]+hr[2]*.95, V[:, 2]))[:, None]; d = d*(1-cr)+np.array([-.8, 0, .50 if name != 'Woodpecker' else .22])*cr
        d -= N*(d*N).sum(1, keepdims=True)*(1-.9*cr if crest else 1); d /= np.linalg.norm(d, axis=1, keepdims=True)+1e-9; sd = np.cross(N, d); sd /= np.linalg.norm(sd, axis=1, keepdims=True)+1e-9; w = l*asp*g.uniform(.85, 1.15, cnt); cell = np.array(cells)[g.integers(0, len(cells), cnt)]; k = 4; T = np.linspace(0, 1, k); rad = np.where(V[:, 0] > .17, hr[1]*1.1, .115*f); lay = g.uniform(0, .0022, cnt)
        Q = V[:, None]+d[:, None]*(l[:, None]*T)[..., None]+N[:, None]*(.0005+lay[:, None]+lift*l[:, None]*np.sin(T*1.7)-(l[:, None]*T)**2/(2*rad[:, None])*.8)[..., None]; X = np.stack([Q-sd[:, None]*w[:, None, None]*.5, Q+sd[:, None]*w[:, None, None]*.5], 2); ns = np.stack([N-sd*.35, N+sd*.35], 1)[:, None]-d[:, None, None]*0; ns = np.broadcast_to(ns, X.shape); tipc = rule((V+d*l[:, None]*.6), N[:, 2]); rc = rule(V, N[:, 2]); cc = (rc[:, None]*(1-T[None, :, None])+tipc[:, None]*T[None, :, None])*(1+g.normal(0, .055, (cnt, 1, 1)))*(.86+.18*T[None, :, None]); cc = np.repeat(cc[:, :, None], 2, 2)
        U = np.empty(X.shape[:3]+(2,)); U[..., 0] = (cell*.25)[:, None, None]+.25*np.array([.03, .97]); U[..., 1] = (1-T)[None, :, None]; b = np.arange(cnt)[:, None, None]*2*k; o = np.arange(k-1)[None, :, None]*2; F = np.stack([np.stack([b+o, b+o+3, b+o+1], -1), np.stack([b+o, b+o+2, b+o+3], -1)], 2).reshape(-1, 3); NM[len(c.parts)] = ns.reshape(-1, 3); c.parts.append(('Feather', X.reshape(-1, 3), F, cc.reshape(-1, 3), np.repeat(c.W[ix], 2*k, 0), U.reshape(-1, 2)))
    big = 1.25 if ow else 1.; ln = lambda V: big*np.interp(V[:, 0], [-.3, -.05, .10, .19, .26, .34], [.080, .066, .050, .030, .017, .010]); ish = lambda V: V[:, 0] > .17
    plume(6200, lambda V: (~ish(V) & (V[:, 0] > -.26) & ~(sh(V) & (V[:, 2] > .07))).astype(float), ln, .62, (2, 2, 1), .05, 1); plume(6500, lambda V: (ish(V) & ~((V[:, 2] > hc[2]+hr[2]*.9) & (V[:, 0] < hc[0]-crest*.55)) if crest else ish(V)).astype(float), ln, .55, (2, 3, 3), .06, 2)
    if crest: plume(900, lambda V: ((V[:, 2] > hc[2]+hr[2]*.72) & (V[:, 0] > hc[0]-crest*.52)).astype(float), lambda V: np.full(len(V), .055), .24, (3, 2), .03, 3)
    def quill(bone, P, N, wd, col, cell, cols=5, camber=.10):
        """a flight feather along the points P, facing N"""
        k = len(P); P, N = np.array(P), np.array(N); N /= np.linalg.norm(N, axis=1, keepdims=True); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); S_ = np.cross(N, D); S_ /= np.linalg.norm(S_, axis=1, keepdims=True); E = np.linspace(-1, 1, cols); T = np.linspace(0, 1, k); X = P[:, None]+S_[:, None]*(E[None, :, None]*wd*.5)-N[:, None]*(E[None, :, None]**2*wd*camber); ns = N[:, None]+S_[:, None]*(E[None, :, None]*camber*3.4); tt, ee = np.repeat(T, cols), np.tile(E, k); C = col(tt, ee); U = np.stack([(cell+.5+.47*ee)*.25, 1-tt], 1); I = np.arange(k*cols).reshape(k, cols); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3)]); NM[len(c.parts)] = ns.reshape(-1, 3); c.parts.append(('Feather', X.reshape(-1, 3), F, C, c.w1(k*cols, bone), U))
    # tail: twelve feathers stacked like a closed fan
    for i in sorted(range(12), key=lambda i: -abs(i-5.5)): q = (i-5.5)/5.5; T = np.linspace(0, 1, 16); ln_ = tl[0]*(1-.10*abs(q)); P = np.stack([-.20-ln_*T, q*(.016+.050*T), .108-.010*abs(q)-.02*T*T-.0012*abs(i-5.5)], 1); quill('tail', P, np.tile([0., q*.25, 1.], (16, 1)), .062, lambda t, e, i=i, q=q: wingcol(name, 'tail', i, t, e*np.sign(q), tl[1]), 0)
    # the closed wing, layer over layer: primaries, secondaries, tertials, then three rows of coverts
    bs = c.V[(c.V[:, 1] > 0)]; bt = cKDTree(bs[:, [0, 2]])
    def ys(x, z): d, i = bt.query(np.stack([x, z], -1), k=24); w = 1/(d+.012)**2; return (bs[i, 1]*w).sum(-1)/w.sum(-1)
    def lay(kind, i, x0, z0, x1, z1, wd, off, cell, k=14, sag=0.):
        T = np.linspace(0, 1, k); x, z = x0+(x1-x0)*T, z0+(z1-z0)*T+sag*T*(1-T)*4; y = ys(x, z); y = np.polyval(np.polyfit(T, y, 3), T); y = np.maximum(y, .030+.02*(1-T))+off*(1-.55*T); h = .010; ny = (ys(x, z+h)-ys(x, z-h))/(2*h); nn = np.stack([.10*np.ones(k), np.ones(k), -np.clip(ny, -1.2, 1.2)], 1)
        for s, X_ in ((1, 'L'), (-1, 'R')): P = np.stack([x, y*s, z], 1); quill('fold'+X_, P, nn*[1, s, 1], wd, lambda t, e, s=s: wingcol(name, kind, i, t, -e*s, wc), cell, camber=.07)
    zz = .012*(f-1)
    for i in range(7): t = i/6; lay('prim', i, -.09-.012*i, .070+.007*i+zz, -.335-.012*(6-i)*(-1 if i > 3 else 1)-.02*t, .098+.004*i, .030, .005+.0012*i, 0, sag=-.004)
    for i in range(8): t = i/7; lay('sec', i, .000-.004*i, .064+.0080*i+zz, -.205-.006*i, .074+.0085*i, .038, .013+.0011*i, 0, sag=-.004)
    for i in range(3): lay('tert', i, .010-.006*i, .128+.010*i+zz, -.185+.030*i, .128+.010*i, .046, .0225+.0015*i, 1)
    for i in range(9): t = i/8; lay('gcov', i, .052-.030*t, .060+.088*t+zz, -.040-.012*t, .062+.088*t, .028, .0235+.0006*i, 1, 10)
    for i in range(9): t = i/8; lay('mcov', i, .080-.030*t, .064+.086*t+zz, .012-.026*t, .064+.088*t, .028, .0265+.0005*i, 1, 8)
    for r_ in range(3):
        for i in range(9): t = i/8; j = g.uniform(-.004, .004); lay('lcov', i, .102+.014*r_-.028*t+j, .072+.076*t+zz, .050+.016*r_-.024*t+j, .070+.080*t, .026, .0275+.0012*r_, 2, 7)
    # open wings, shown only in flight
    fl = lambda a, d, ln, k: np.array(a)[None]+np.array(d)[None]/np.linalg.norm(d)*ln*np.linspace(0, 1, k)[:, None]-np.array([0, 0, .02])[None]*ln*np.linspace(0, 1, k)[:, None]**2
    def open_(bone, a, d, side, ln, wd, kind, i, cell, s): k = 12; P = fl(a, d, ln, k); quill(bone, P, np.tile([0., 0, 1.], (k, 1)), wd, lambda t, e: wingcol(name, kind, i, t, e*s, wc), cell)
    for s, X in ((1, 'L'), (-1, 'R')):
        for i in range(10): t = i/9; a = w0*(1-t)+w1*t; a = v3(a[0], a[1]*s, a[2]); open_('wing1'+X, a, (-1, (.05+.22*t)*s, -.02), 0, .30-.02*t, .062, 'sec', i, 0, s)
        for i in range(12): t = i/11; a = w1*(1-t)+w2*t; a = v3(a[0], a[1]*s, a[2]); open_('wing2'+X, a, (-1+.80*t, (.27+.75*t)*s, -.02), 0, .29+.09*math.sin(t*3)-.05*t, .064, 'prim', i, 0, s)
        for row, (dx, ln_, kd) in enumerate(((.012, .15, 'gcov'), (.022, .085, 'mcov'))):
            for i in range(18): t = i/17; a = (w0*(1-t*2)+w1*t*2) if t < .5 else (w1*(2-t*2)+w2*(t*2-1)); a = v3(a[0]+dx, a[1]*s, a[2]+.004+.004*row); open_('wing1'+X if t < .5 else 'wing2'+X, a, (-1+.55*t, (.12+.55*t)*s, 0), 0, ln_*(1-.35*t), .058, kd, i, 1, s)
        for a, d, bn, r0 in ((w0, w1, 'wing1', .020), (w1, w2*.8+w1*.2, 'wing2', .013)): a, d = v3(a[0]+.01, a[1]*s, a[2]), v3(d[0]+.01, d[1]*s, d[2]); c.spike('Skin', bn+X, a, a+(d-a)*1.02, r0, wc)
    # pitch up into the perched pose and scale to life size (1 unit of length = bill to tail)
    foot = v3(.02, 0, -.088); tot = 1.10+bk[0]*.3; k = L/tot
    def tf(V): return (np.asarray(V)-foot)@R.T*k
    if True:  # heads stay level however steeply the bird sits
        pv, a = v3(.13, 0, .15), dict(Goldfinch=.40, Bluebird=.50, Junco=.30, Crow=.34, Woodpecker=.95, Owl=.72, Cardinal=.46, Robin=.44, BlueJay=.36, Chickadee=.34)[name]
        def nod(V):
            V = np.asarray(V, float); w = sm(.10, .25, V[..., 0]); w = np.where(np.abs(V[..., 1]) > .165, 0, w)*a*sm(-.03, .06, V[..., 2]); q = V-pv; return pv+np.stack([np.cos(w)*q[..., 0]+np.sin(w)*q[..., 2], q[..., 1], -np.sin(w)*q[..., 0]+np.cos(w)*q[..., 2]], -1)
        for i, p in enumerate(c.parts):
            if i in NM: e_ = 1e-3; NM[i] = nod(p[1]+NM[i]*e_)-nod(p[1])
            c.parts[i] = (p[0], nod(p[1]), *p[2:])
        q, h, t = c.bones['head']; c.bones['head'] = (q, h, nod(t))
    c.normals = {i: q@R.T for i, q in NM.items()}
    for i, p in enumerate(c.parts): c.parts[i] = (p[0], tf(p[1]), p[2], p[3], p[4], p[5])
    for b in c.order: p, h, t = c.bones[b]; c.bones[b] = (p, tf(h), tf(t)) if b != 'root' else (p, v3(0, 0, 0), v3(0, 0, .02))
    return c
if __name__ == '__main__':
    for nme in sys.argv[1:]:
        b = bird(nme); o, ao = b.export(); L = SP[nme][0]
        for q in ('L', 'R'): 
            for w in ('wing1', 'wing2'): ao.pose.bones[w+q].scale = (.001,)*3
        preview(f'/tmp/b_{nme}.png', [(.75, .08), (1.40, .05), (-2.3, .35)], target=(-L*.10, 0, L*.20), dist=L*2.0, hair=FT, size=(1800, 600), samples=40, k=max(L, .05))
