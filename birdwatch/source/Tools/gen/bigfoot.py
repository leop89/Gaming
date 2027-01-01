"""Bigfoot. A silverback's bulk on a walker's frame, over scanned skin, with a face that can move: eyes, lids, brow, lip, jaw, fists."""
import sys
from scans import *
SC = 1.10                      # everything below is worked out for a 2.65 m animal, then he is made this much bigger
O = v3(.155, 0, -.165)         # the head is carried forward and low, with no neck to speak of
SH, EL, WR = v3(.05, .475, 2.045), v3(-.05, .665, 1.455), v3(.14, .675, .915)
HP, KN, AN = v3(-.05, .182, 1.22), v3(.08, .245, .67), v3(-.07, .245, .11)
EYE = v3(.0905, .031, 1.4935)  # in the pose of the scan
def skeleton():
    c = Creature('Sasquatch', 11); c.bone('root', None, (0, 0, 0), (0, 0, .15)); c.bone('pelvis', 'root', (-.05, 0, 1.28), (-.03, 0, 1.45)); c.bone('spine1', 'pelvis', (-.03, 0, 1.45), (0, 0, 1.75)); c.bone('spine2', 'spine1', (0, 0, 1.75), (.10, 0, 2.12)); c.bone('neck', 'spine2', (.10, 0, 2.06), v3(.19, 0, 2.25)+O); c.bone('head', 'neck', v3(.19, 0, 2.25)+O, v3(.30, 0, 2.62)+O); c.bone('jaw', 'head', v3(.24, 0, 2.27)+O, v3(.38, 0, 2.20)+O)
    c.bone2('arm1', 'spine2', SH, EL, False); c.bone2('arm2', 'arm1', EL, WR); c.bone2('arm3', 'arm2', WR, (.20, .665, .715)); c.bone2('leg1', 'pelvis', HP, KN, False); c.bone2('leg2', 'leg1', KN, AN); c.bone2('leg3', 'leg2', AN, (.19, .27, .03)); return c
def face(b):
    """an ape's face pulled out of a man's: a shelf of a brow, sunk eyes, flat wide nose, long lip, deep muzzle, and the crest that anchors the jaw"""
    B, G = b.bump, b.grow
    B((.055, 0, 1.570), (.07, .08, .045), (-.022, 0, -.010)); B((.093, .027, 1.5205), (.036, .036, .0225), (.0165, .006, -.0010)); B((.100, 0, 1.519), (.03, .024, .020), (.008, 0, -.001)); G((.085, .031, 1.4935), (.05, .022, .018), (1., .80, .80)); B((.088, .031, 1.4935), (.04, .022, .016), (-.018, -.002, 0))
    B((.128, 0, 1.462), (.028, .019, .024), (-.024, 0, .000)); B((.115, 0, 1.490), (.03, .016, .020), (-.015, 0, 0)); G((.105, 0, 1.458), (.040, .032, .017), (1., 2.02, .90)); B((.112, .021, 1.4545), (.016, .012, .011), (.006, .002, .002)); B((.110, 0, 1.4475), (.02, .008, .010), (-.004, 0, 0))
    B((.075, .024, 1.430), (.06, .044, .032), (.066, .010, -.003)); B((.075, 0, 1.425), (.06, .040, .034), (.030, 0, 0)); B((.09, 0, 1.4335), (.05, .05, .012), (.007, 0, .000)); B((.07, .0, 1.398), (.05, .050, .022), (.050, 0, -.004)); B((.105, .036, 1.470), (.03, .016, .016), (.009, .008, .004))
    G((.14, 0, 1.4225), (.07, .05, .010), (1., 1.60, .42), ('teeth',)); B((.150, 0, 1.4420), (.05, .045, .012), (.004, 0, .000)); b.P['teeth'] = (b.P['teeth'][0]+v3(.0300, 0, 0), *b.P['teeth'][1:])
    B((.03, .066, 1.440), (.05, .030, .050), (0, .032, 0)); G((-.008, .080, 1.485), (.040, .026, .045), (.45, .25, .42)); B((.055, .062, 1.478), (.03, .02, .016), (.010, .015, 0))          # jaw muscle, folded ears, cheekbone
    B((-.050, 0, 1.590), (.095, .058, .055), (-.026, 0, .020)); B((.000, 0, 1.600), (.075, .022, .035), (-.004, 0, .009)); B((-.06, .03, 1.46), (.06, .06, .06), (-.03, .016, 0)); b.jaw(1.5)
def lay(b):
    P = [(-.05, 0, 1.29), (-.045, 0, 1.36), (-.035, 0, 1.45), (-.015, 0, 1.57), (.01, 0, 1.74), (.060, 0, 1.92), (.155, 0, 2.045), (.250, 0, 2.078), (.340, 0, 2.105)]
    torso(b, [v3(*p) for p in P], [(2.0, 2.0), (2.1, 2.15), (2.3, 2.35), (2.4, 2.55), (2.45, 2.62), (2.5, 2.75), (3.0, 3.0), (2.5, 2.7)], v3(1, 0, -.1), 2.04*rot('y', 12.))
    for S, s in (('l', 1), ('r', -1)):
        m = lambda p: v3(p[0], p[1]*s, p[2]); b.lay('clavicle_'+S, m((.09, .05, 2.05)), m(SH), (1, 0, 0), (1, 0, 0), 2.5, tail='upperarm_'+S); b.lay('upperarm_'+S, m(SH), m(EL), (-1, 0, 0), m((-1, .15, 0)), (2.6, 2.7), tail='lowerarm_'+S); b.lay('lowerarm_'+S, m(EL), m(WR), (-1, 0, 0), m((-1, .15, 0)), 2.6, tail='hand_'+S)
        b.hand(S, m(WR), m((.22, -.04, -1)), m((.25, 1, 0)), 2.0, 1.08, 1.42, .34); leg(b, S, m, HP, KN, AN, (.14, .260, .042), (.27, .272, .024), 2.2, 2.1, 2.05)
    b.pose()
def build():
    c = skeleton(); b = Body(); face(b); w = b.G[:, 0]*np.exp(-(b.V[:, 1]/.075)**2); b.V[:, 2] += w*np.clip(.86-b.V[:, 2], 0, 1)*.6; lay(b); n = c.noise; G = b.G; f = fine(b); V = b.smooth(b.V, np.clip(1-f*1.3, 0, 1), 18, .55); N = b.normals(V)
    arm = gsum(b, 'upperarm', 'lowerarm').clip(0, 1); body = gsum(b, 'pelvis', 'spine', 'clavicle', 'neck').clip(0, 1); lg = gsum(b, 'thigh', 'calf').clip(0, 1)
    # muscle: (centre, spread, swell)
    V = muscle(b, V, N, [((.30, .20, 1.93), (.13, .15, .11), .060), ((.31, 0, 1.93), (.10, .022, .13), -.022), ((.30, .19, 1.80), (.09, .16, .030), -.014),      # chest, the groove down it, the fold under it
                         ((-.14, .30, 1.82), (.13, .13, .22), .070), ((.03, .25, 2.17), (.14, .15, .09), .085), ((-.12, .0, 2.08), (.12, .20, .13), .065), ((-.20, 0, 1.75), (.08, .022, .30), -.020), ((-.17, .10, 1.62), (.08, .07, .22), .030),   # lats, traps, hump, spine and its two columns
                         ((.22, 0, 1.52), (.15, .25, .17), .052), ((.19, 0, 1.68), (.05, .02, .16), -.012), ((.22, .16, 1.70), (.06, .05, .05), .012), ((.21, .20, 1.60), (.06, .05, .05), .010), ((-.18, .13, 1.27), (.12, .12, .13), .050)], body)
    N = b.normals(V); V = muscle(b, V, N, [((.06, .58, 1.97), (.14, .11, .13), .062), ((-.08, .56, 1.97), (.09, .10, .11), .034), ((.08, .60, 1.70), (.075, .09, .13), .046), ((-.13, .61, 1.70), (.08, .10, .16), .046), ((.02, .60, 1.83), (.12, .12, .022), -.012), ((.01, .72, 1.33), (.11, .09, .13), .046), ((-.03, .62, 1.30), (.10, .07, .14), .030), ((.06, .67, 1.10), (.08, .06, .10), .012)], arm)
    N = b.normals(V); V = muscle(b, V, N, [((.12, .27, 1.00), (.12, .12, .20), .050), ((.07, .33, .98), (.10, .07, .20), .010), ((-.14, .24, .95), (.09, .11, .20), .034), ((-.12, .25, .45), (.08, .09, .15), .046), ((.10, .245, .67), (.05, .07, .06), .012), ((.07, .245, .40), (.05, .05, .20), .010)], lg)
    N = b.normals(V); U = b.U; hx = np.clip(1-np.linalg.norm((U-[.115, 0, 1.455])/[.10, .070, .075], axis=1), 0, 1)*b.head
    fold = np.sin((U[:, 2]*1.0+np.abs(U[:, 1])*.75+.010*n(U, 30))*1250)*sm(.0, .4, hx)*sm(.018, .034, np.abs(U[:, 1])+np.abs(U[:, 2]-1.462)*.6)*.0010+np.sin((U[:, 1]+.006*n(U, 40))*1500)*np.exp(-((U[:, 2]-1.441)/.011)**2)*b.head*.0009+np.sin((np.linalg.norm((U-[.09, 0, 1.4935])*[0, 1, 1]-0, axis=1)+.003*n(U, 60))*2300)*np.exp(-((U[:, 2]-1.4800)/.007)**2)*b.head*sm(.012, .02, np.abs(U[:, 1]))*.0007
    ch = np.exp(-(((np.abs(V)-[.36, .15, 1.875])*[1, 1, 1]/[.42, .24, .17])**2).sum(1))*body*(N[:, 0] > 0); crack = n(V*v3(1, 1, 2.2), 34)*.0024*ch+np.sin((V[:, 2]+.02*n(V, 9))*190)*.0010*ch*sm(1.86, 1.80, V[:, 2])
    # old wounds: a split brow, claw marks across the chest, a nick in the lip
    ln = lambda P, a, e, r: np.exp(-((np.linalg.norm(P-(v3(*a)+np.clip(((P-v3(*a))@(v3(*e)-v3(*a)))/((v3(*e)-v3(*a))@(v3(*e)-v3(*a))), 0, 1)[:, None]*(v3(*e)-v3(*a))), axis=1))/r)**2)
    scar = ln(U, (.112, .036, 1.532), (.116, .024, 1.474), .0011)*b.head; w3 = sum(ln(V*[0, 1, 1], (0, -.34+.035*i, 2.02-.01*i), (0, -.10+.03*i, 1.83), .0055) for i in range(3))*(V[:, 0] > .15)*body; f0 = f
    V = b.weld(V+N*((1-f0)*(1-ch)*(.007*n(V*v3(1, 1, .35), 15))+.0016*n(V, 60)+.0012*n(V, 130)*np.maximum(b.head, f0 > .5)+fold+crack-.0024*scar-.0040*w3)[:, None]); N = b.normals(V)
    ape = b.head*np.clip(1.25-np.linalg.norm((U-[.118, 0, 1.466])/[.100, .056, .056], axis=1), 0, 1)*4; ape = ape.clip(0, 1)*sm(1.532, 1.514, U[:, 2]+.12*np.abs(U[:, 1])+.004*n(U, 60)); fing = gsum(b, *FING); palm = gsum(b, 'hand')*sm(.1, -.5, N[:, 1]*np.sign(V[:, 1])); bare = np.maximum(ape, (fing*sm(.02, .35, fing)+palm+gsum(b, 'ball', 'foot')*sm(.085, .055, V[:, 2])).clip(0, 1)); chest = sm(.34, .80, ch+.30*n(V, 17)*(ch > .05)+.14*n(V, 45)*(ch > .05))*(ch > .10)
    sk = np.array([.0285, .0240, .0218])[None]*(1+.22*n(V, 22)+.16*n(V, 70)+.12*n(V, 150))[:, None]; lipk = np.exp(-((U[:, 2]-1.4335)/.007)**2)*b.head*(hx > .1); sk *= (1-.30*lipk)[:, None]; sk = sk*(1+.50*np.exp(-(((U-[.12, 0, 1.448])/[.05, .04, .010])**2).sum(1))*b.head)[:, None]; sk = sk*(1-scar.clip(0, 1)[:, None]*.0)+np.array([.030, .017, .015])*(scar+w3).clip(0, 1)[:, None]; sk += np.array([.010, .009, .0085])*(ch*n(V, 26).clip(0, 1))[:, None]
    hr = np.array([.014, .0095, .0068])[None]*(1+.3*n(V, 9))[:, None]; bz = np.maximum(bare, chest)[:, None]; sk = sk*(1-.35*gsum(b, 'hand', *FING).clip(0, 1))[:, None]; C = hr*(1-bz)+sk*bz; C *= 1-.66*np.clip(hollow(U, (.09, .031, 1.4935), (.05, .021, .016)), 0, 1)[:, None]; C *= (1-.35*np.clip(-fold/.0011, 0, 1))[:, None]; C *= 1-.55*np.clip(hollow(U, (.118, .0125, 1.4515), (.02, .006, .0045)), 0, 1)[:, None]   # nostrils
    ins = (b.head & (b.UV[:, 1] > .93) & (np.abs(b.UV[:, 0]-.5) > .38)).astype(float)[:, None]; C = C*(1-ins)+np.array([.05, .008, .008])*ins; b.ch, b.ins = chest, ins
    return c, b, V, C, bare
def rig(c, b, V, C):
    """skin weights, then the parts of the face and hands that move by themselves"""
    M, o = b.hm; at = lambda p: M@v3(*p)+o; e = at(EYE); X = v3(.05, 0, 0); eyes = {}
    for k, s in (('eyeLeft', 1), ('eyeRight', -1)): eyes[s] = b.P[k][0].mean(0)+v3(-.0030, 0, 0)
    mid = (eyes[1]+eyes[-1])/2; c.bone('lid', 'head', mid, mid+X); c.bone('brow', 'head', at((.10, 0, 1.52)), at((.10, 0, 1.52))+X); c.bone('lip', 'head', at((.12, 0, 1.44)), at((.12, 0, 1.44))+X); c.bone('eyeL', 'head', eyes[1], eyes[1]+X); c.bone('eyeR', 'head', eyes[-1], eyes[-1]+X)
    mp = {'pelvis': 'pelvis', 'spine_01': 'pelvis', 'spine_02': 'spine1', 'spine_03': 'spine1', 'spine_04': 'spine2', 'spine_05': 'spine2', 'neck_01': 'neck', 'neck_02': 'neck', 'head': 'head'}
    for s in 'lr':
        J = [sum(b.T[f'{q}_0{i}_{s}'][0]@b.J[f'{q}_0{i}_{s}']+b.T[f'{q}_0{i}_{s}'][1] for q in FING[:4])/4 for i in (1, 2, 3)]; c.bone('fingA'+s.upper(), 'arm3'+s.upper(), J[0], J[1]); c.bone('fingB'+s.upper(), 'fingA'+s.upper(), J[1], J[2])
        for q in FING[:4]: mp[f'{q}_01_{s}'] = 'fingA'+s.upper(); mp[f'{q}_02_{s}'] = mp[f'{q}_03_{s}'] = 'fingB'+s.upper()
    fin = c.norm4; U = b.U; ix = {k: i for i, k in enumerate(c.order)}; r = np.linalg.norm((U-v3(EYE[0], 0, EYE[2]))*[.55, 0, 1]+np.c_[0*U[:, 0], np.abs(U[:, 1])-EYE[1], 0*U[:, 0]]*[0, .62, 0], axis=1)
    lid = b.head*sm(.0165, .0085, r)*sm(-.0008, .0014, U[:, 2]-EYE[2])*(U[:, 0] > .055); brow = b.head*np.exp(-(((np.abs(U)-[.11, .018, 1.5185])/[.05, .030, .0095])**2).sum(1))*(1-lid); lip = b.head*np.exp(-(((np.abs(U)-[.13, .019, 1.4385])/[.045, .021, .0125])**2).sum(1))*sm(1.4222, 1.4262, U[:, 2])*(1-b.jw)
    def more(W):
        h = W[:, ix['head']].copy(); [W.__setitem__((slice(None), ix[k]), h*w) for k, w in (('lid', lid), ('brow', brow), ('lip', lip))]; W[:, ix['head']] = h*(1-lid-brow-lip).clip(0, 1); return fin(W)
    # the scan's lips are joined by a web of skin: cut it, so the mouth can open
    j = b.jw[b.F]; cut = b.head[b.F[:, 0]] & (np.ptp(j, axis=1) > .45) & (np.abs(U[b.F][:, :, 1]).max(1) < .040) & (U[b.F][:, :, 0].min(1) > .040); q_ = U[b.F]; line = b.head[b.F].all(1) & (b.ins[:, 0][b.F].min(1) > 0) & (q_[:, :, 2].min(1) > 1.4215) & (q_[:, :, 0].max(1) > .05); print('cut', cut.sum(), 'lining', line.sum()); b.F = b.F[~(cut | line)]  # the lining of the upper lip would show through the drawn-out muzzle; the hide is drawn on both sides instead
    c.norm4 = more; N = finish(c, b, V, C, mp, teeth=False, names=('ApeHead', 'ApeBody')); c.norm4 = fin
    for k, s in (('eyeL', 1), ('eyeR', -1)): c.eyeball(k, eyes[s], .0236, (1, -.03*s, -.04), (.052, .023, .009), 46, .46, (.030, .019, .013), .5, 5+s); c.parts[-1] = ('EyeApe', *c.parts[-1][1:])
    mouth(c, b, V)
    return N
def mouth(c, b, V):
    """an ape's own teeth: broad incisors, a gap, the great canines, then grinding teeth, set in wet gums that follow the lips"""
    U = b.U; M, o = b.hm; q = b.head & (np.abs(U[:, 2]-1.4225) < .0035) & (np.abs(U[:, 1]) < .040); L = np.linalg.solve(M, (V[q]-o).T).T; ys = np.linspace(0, .036, 13); xs = np.array([L[np.abs(np.abs(L[:, 1])-y) < .0032][:, 0].max() for y in ys]); k = np.polyfit(ys**2, xs, 1); g = np.random.default_rng(8)
    # the arch runs inside the lips
    y_ = np.linspace(-.0265, .0265, 121); x_ = k[1]-.0205+k[0]*1.25*y_**2-.010*np.clip((np.abs(y_)-.019)/.0075, 0, 1)**2; A = np.stack([x_, y_, 0*y_], 1); s_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))]; s_ -= s_[60]; at = lambda s: np.array([np.interp(s, s_, A[:, i]) for i in range(3)])
    out = lambda s: (lambda t: np.array([t[1], -t[0], 0])/np.linalg.norm(t))(at(s+.0004)-at(s-.0004)); W = lambda P: P@M.T+o; Z0 = 1.4228
    def add(P, F, C, bone): N_ = len(P); P = W(P-(v3(.0055, 0, 0) if bone == 'jaw' else v3(.0050, 0, .0060))); fn = np.cross(P[F[:, 1]]-P[F[:, 0]], P[F[:, 2]]-P[F[:, 0]]); ce = P.mean(0); F = F if (fn*(P[F].mean(1)-ce)).sum() > 0 else F[:, ::-1]; c.parts.append(('Bone', P, F, C, c.w1(N_, bone), None))
    def tooth(s, w, d, h, up, kind, bone):
        c0 = at(s); n = out(s); t = np.array([-n[1], n[0], 0]); z = 1 if up else -1; m, a = 11, 20; v = np.linspace(0, 1, m); th = np.linspace(0, 2*np.pi, a, endpoint=False); P = []
        for i, q in enumerate(v):  # q 0 in the gum, 1 at the tip
            if kind == 'canine': rw, rd = w*(1-q**1.5)**.8*.5+w*.02, d*(1-q**1.5)**.8*.5+d*.02; bx = .0042*np.sin(q*1.5)-.0035*q*q
            elif kind == 'cut': rw, rd = w*.5*(.80+.22*np.sin(q*2.0)), d*.5*(1-.72*q); bx = .0008*np.sin(q*3)
            else: rw, rd = w*.5*(.86+.16*np.sin(q*2.6)), d*.5*(.88+.14*np.sin(q*2.6)); bx = 0
            e = .72 if kind != 'canine' else .95; ct, st = np.cos(th), np.sin(th); lid = 1 if q < .97 or kind == 'canine' else .55; over = .0125 if kind == 'canine' else 0
            zz = Z0+z*(h*(1-q)-over)+(z*.0006*np.cos(2*th) if kind == 'mill' and q > .8 else 0*th); P.append(c0+n*bx+np.outer(np.sign(ct)*np.abs(ct)**e*rw*lid, t)+np.outer(np.sign(st)*np.abs(st)**e*rd*lid, n)+np.outer(zz, [0, 0, 1]))
        P = np.concatenate(P+[P[-1].mean(0)[None]]); F = [[i*a+j, i*a+(j+1) % a, (i+1)*a+j] for i in range(m-1) for j in range(a)]+[[i*a+(j+1) % a, (i+1)*a+(j+1) % a, (i+1)*a+j] for i in range(m-1) for j in range(a)]+[[(m-1)*a+j, (m-1)*a+(j+1) % a, m*a] for j in range(a)]
        q = np.r_[np.repeat(v, a), 1][:, None]; tn = g.uniform(.82, 1.08); C = np.array([.30, .20, .10])*(1-q)**1.2+np.array([.50, .42, .27])*(1-(1-q)**1.2); C = C*tn*(1+.18*c.noise(P, 900)[:, None])*(.45+.55*np.clip((q-.12)/.25, 0, 1)); add(P, np.array(F), C, bone)
    def gum(up, bone):
        z = 1 if up else -1; ss = np.linspace(s_[2], s_[-3], 150); th = np.linspace(0, 2*np.pi, 18, endpoint=False); sc = .0009*np.cos(ss*2*np.pi/.0062); P = np.concatenate([at(s)*([1, .93, 1] if up else [1, 1, 1])-out(s)*(.0062 if up else 0)*np.clip(.55+.45*np.sin(th), 0, 1)[:, None]+np.outer(np.cos(th)*(.0034 if up else .0056), out(s))+np.outer(np.sin(th)*(.0062+q)+z*(.0120)+Z0, [0, 0, 1]) for s, q in zip(ss, sc)]); a = 18; F = np.array([t for i in range(149) for j in range(a) for t in ([i*a+j, i*a+(j+1) % a, (i+1)*a+j], [i*a+(j+1) % a, (i+1)*a+(j+1) % a, (i+1)*a+j])]); C = np.array([.115, .038, .034])*(1+.35*c.noise(P, 500)[:, None]); C = np.where(c.noise(P, 160)[:, None] > .4, C*[.42, .5, .5], C); add(P, F, C.clip(.004), bone)
    for up, bone in ((True, 'head'), (False, 'jaw')):
        gum(up, bone); lay_ = [('cut', .0066, .0052, .0085)]*2+[('gap', .0016 if up else .0002, 0, 0), ('canine', .0082, .0088, .0235 if up else .021)]+[('gap', .0004, 0, 0)]+[('mill', .0064, .0078, .0072)]*4
        for sg in (1, -1):
            s = .0002
            for kd, w, d, h in lay_:
                if kd != 'gap': (lambda hh: tooth(sg*(s+w/2), w*.97, d, hh, up, kd, bone))(h)
                s += w
                if s > s_[-6]: break
    throat(c, b, k[1])
    # canines cross the bite; everything else meets edge to edge
    X, Y = np.meshgrid(np.linspace(0, 1, 40), np.linspace(-1, 1, 24), indexing='ij'); half = .0150*np.sqrt(np.clip(1-(X*1.02)**4, 0, 1)); Tx = k[1]-.062+.044*X; Tz = Z0-.0085+.0045*np.sin(X*2.4)-.0025*np.exp(-(Y/.10)**2)*(X < .9)
    P = np.concatenate([np.stack([Tx, Y*half, Tz-.0035*Y**2], -1).reshape(-1, 3), np.stack([Tx, Y*half, Tz-.0095+.004*Y**2], -1).reshape(-1, 3)]); I = np.arange(960).reshape(40, 24); f = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); P = P*[1, 1, 1]; C = np.array([.16, .050, .048])*(1+.4*c.noise(P, 700)[:, None]); add(P, np.concatenate([f, f[:, ::-1]+960]), C, 'jaw')
def throat(c, b, k1):
    M, o = b.hm; th = np.linspace(0, np.pi, 26); ph = np.linspace(0, 2*np.pi, 40); T, Q = np.meshgrid(th, ph, indexing='ij'); X = np.stack([k1-.046+.0385*np.cos(T), .0290*np.sin(T)*np.cos(Q), 1.4215+.0215*np.sin(T)*np.sin(Q)], -1); D = T/np.pi; P = X.reshape(-1, 3); I = np.arange(26*40).reshape(26, 40); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)])
    keep = P[F][:, :, 0].max(1) < k1-.020; F = F[keep]; W = P@M.T+o; fn = np.cross(W[F[:, 1]]-W[F[:, 0]], W[F[:, 2]]-W[F[:, 0]]); ce = np.array([k1-.046, 0, 1.4215])@M.T+o; F = F if (fn*(W[F].mean(1)-ce)).sum() < 0 else F[:, ::-1]; C = np.array([.045, .012, .011])[None]*np.clip(1.1-1.3*D.reshape(-1, 1), .16, 1)*(1+.4*c.noise(P, 500)[:, None]); w = np.zeros((len(P), len(c.order))); q = np.clip(.5-(P[:, 2]-1.4215)/.010, 0, 1); w[:, c.order.index('jaw')] = q; w[:, c.order.index('head')] = 1-q; c.parts.append(('Bone', W, F, C.clip(.0005), w, None))
def grow_up(c):
    for k, (p, h, t) in list(c.bones.items()): c.bones[k] = (p, h*SC, t*SC)
    c.parts = [(q[0], q[1]*SC, *q[2:]) for q in c.parts]
def bend(c, pose):
    """for looking at: the parts as they would sit with these bones turned (degrees about x, y, z) and shifted"""
    from mathutils import Matrix, Vector
    M = {}
    for k in c.order:
        p, h, _ = c.bones[k]; r = pose.get(k, ((0, 0, 0), (0, 0, 0))); L = Matrix.Translation(Vector(h)+Vector(r[1]))@Matrix.Rotation(math.radians(r[0][2]), 4, 'Z')@Matrix.Rotation(math.radians(r[0][1]), 4, 'Y')@Matrix.Rotation(math.radians(r[0][0]), 4, 'X')@Matrix.Translation(-Vector(h)); M[k] = (M[p]@L) if p else L
    A = np.array([np.array(M[k]) for k in c.order]); out = []
    for i, q in enumerate(c.parts):
        X = np.einsum('ij,jkl->ikl', q[4], A); V = (X[:, :3, :3]@q[1][..., None])[..., 0]+X[:, :3, 3]; out.append((q[0], V, *q[2:]))
        if getattr(c, 'normals', None) and i in c.normals: c.normals[i] = (X[:, :3, :3]@c.normals[i][..., None])[..., 0]
    c.parts = out
SNARL = {'jaw': ((0, 26, 0), (0, 0, 0)), 'lip': ((0, 0, 0), (.006, 0, .030)), 'brow': ((0, 0, 0), (.004, 0, -.012)), 'lid': ((0, 6, 0), (0, 0, 0))}
LOOK = dict(body=[((0, 0, 1.45), 6.3, .5, .0), ((0, 0, 1.45), 6.3, 1.57, .0), ((0, 0, 1.45), 6.3, 2.8, .0), ((.1, 0, 2.0), 3., .25, .05)], hero=[((0, 0, 1.45), 6.2, .45, .0), ((.1, 0, 1.9), 3.2, .15, .02)], maw=[((.50, 0, 2.30), 1.1, .0, .0), ((.50, 0, 2.30), 1.1, .45, -.25), ((.50, 0, 2.30), 1.1, 1.0, .0), ((.50, 0, 2.30), 1.1, .3, -.6)], face=[((.50, 0, 2.38), 1.25, .0, .0), ((.50, 0, 2.38), 1.25, .75, .03), ((.50, 0, 2.38), 1.25, 1.5, .0), ((.55, 0, 2.38), .8, .35, .1)])
if __name__ == '__main__':
    a = sys.argv[1:]; c, b, V, C, bare = build(); N = rig(c, b, V, C)
    if 'fur' in a or 'save' in a: import coat; coat.grow(c, b, V, N, bare)
    grow_up(c)
    if 'snarl' in a: bend(c, SNARL)
    if 'save' in a: c.export()
    else: c.objects()
    from scanpv import pv
    for k in LOOK:
        if k in a: pv(f'/tmp/bf_{k}.png', LOOK[k])
