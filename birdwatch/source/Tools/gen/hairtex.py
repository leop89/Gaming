"""Hair and feather alpha cards: 4 cells across. RGB = strand shade, A = coverage."""
import numpy as np, os
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
def hair():
    n = 1024; A = np.zeros((n, n)); S = np.zeros((n, n)); g = np.random.default_rng(4); c = n//4; y = np.arange(n)/n
    for cell in range(4):
        for i in range([90, 70, 55, 100][cell]):
            x0 = g.normal(.5, .17); x1 = x0+g.normal(0, .13)+(.5-x0)*.35; ph = g.uniform(0, 6); L = g.uniform(.55, .99); w0 = g.uniform(1.3, 2.8); sh = g.uniform(.45, 1)
            t = np.clip(y/L, 0, 1); x = (x0+(x1-x0)*t**1.4+.03*np.sin(t*5+ph)*t)*c; wd = w0*(1-t**2.2)*(y < L)
            for r in range(n):
                if wd[r] <= .15: continue
                a = max(2, int(x[r]-wd[r]-1)); b = min(c-3, int(x[r]+wd[r]+2)); 
                if b <= a: continue
                q = np.arange(a, b); cov = np.clip(wd[r]+.5-np.abs(q-x[r]), 0, 1); m = cov > A[r, cell*c+a:cell*c+b]*.8; A[r, cell*c+a:cell*c+b] = np.maximum(A[r, cell*c+a:cell*c+b], cov); S[r, cell*c+a:cell*c+b] = np.where(m, sh*(1-.25*np.abs(q-x[r])/w0), S[r, cell*c+a:cell*c+b])
    S = np.where(A > 0, S, .6); Image.fromarray((np.stack([S, S, S, A], -1)*255).clip(0, 255).astype('u1')).save(f'{ROOT}/RawAssets/tex/Hair_CA.png')
def feather():
    """flight feather, covert, soft contour feather, wispy head plume; root at the top, tip at the bottom. Drawn from separate barbs"""
    from scipy.ndimage import gaussian_filter1d; H, c = 1024, 512; Y, X = np.meshgrid((np.arange(H)+.5)/H, (np.arange(c)+.5)/c*2-1, indexing='ij'); out = []; g = np.random.default_rng(6)
    for k, (wd, sweep, nb, loose, tip) in enumerate(((.80, .20, 190, .10, .10), (.90, .17, 120, .25, .22), (.92, .24, 80, .75, .34), (.86, .42, 42, 1., .5))):
        ax = np.abs(X); side = (X > 0).astype(int); w = wd*np.clip(Y*7, 0, 1)**.5*np.clip(1-np.clip((Y-(1-tip)+.02)/tip, 0, 1)**2.2, 0, 1)**.55; o = Y-ax*sweep*(1+.5*ax); b = o*nb; bi = np.clip(np.floor(b), -60, nb+60).astype(int)+80; fr = b-np.floor(b)
        ln = 1-g.uniform(0, .10+.30*loose, (2, nb+200))**1.3; ln = np.stack([gaussian_filter1d(q, .6) for q in ln]); tone = g.uniform(-1, 1, (2, nb+200)); gap = np.stack([gaussian_filter1d(q, 1.2) for q in g.uniform(0, 1, (2, nb+200))]); L = w*ln[side, bi]; u = ax/np.maximum(L, 1e-3)
        thin = np.clip((u-(1-.55*loose-.08))/(.55*loose+.08), 0, 1); half = .5-.40*thin**.8-.22*loose*np.clip(.22-Y, 0, .22)/.22; e = np.abs(fr-.5); a = np.clip((half-e)*c/nb*2.2/2+.5, 0, 1)*np.clip((1-u)*L*c*.4, 0, 1)*(Y < .995); a *= 1-.9*((gap[side, bi] > .60) & (u > .45+.3*(1-loose)))
        sh = .74+.10*np.cos((fr-.5)*np.pi)+.07*tone[side, bi]-.10*np.exp(-Y/.12)+.05*np.clip(u, 0, 1); q = .010*(1.15-Y); shaft = np.clip((q-ax)*c*.5+.5, 0, 1)*(Y < .93); sh = sh*(1-.30*shaft*(1-.5*loose)); a = np.maximum(a, shaft*(k < 3)); out.append(np.stack([sh]*3+[a], -1))
    Image.fromarray((np.concatenate(out, 1)*255).clip(0, 255).astype('u1')).save(f'{ROOT}/RawAssets/tex/Feather_CA.png')
def coat():
    """Bigfoot's coat, eight cards across, root at the top. Each card is a handful of thin bundles with daylight between them, so it still reads as hair when it is a few pixels wide.
    R strand shade, G how deep it lies, B which bundle, A coverage"""
    import cv2
    K, H, c = 2, 2048, 512; H2, c2 = H*K, c*K; g = np.random.default_rng(21); out = []; t = np.linspace(0, 1, 44)
    #        bundles hairs width spread long  wave  meet  stray
    kinds = ((11, 26, .030, .36, .97, .020, .55, 26), (14, 22, .025, .38, .95, .030, .40, 30), (8, 34, .037, .33, .98, .018, .70, 22), (5, 9, .014, .36, .97, .050, .10, 14), (3, 6, .010, .30, .99, .080, .05, 10), (12, 20, .026, .38, .93, .085, .30, 34), (40, 16, .026, .46, .80, .030, .05, 90), (0, 0, .0, .46, .0, .0, .0, 120))
    for k, (nb, nh, wd, spr, longest, wave, meet, stray) in enumerate(kinds):
        R = np.zeros((H2, c2), 'u1'); D = np.zeros((H2, c2), 'u1'); I = np.zeros((H2, c2), 'u1'); A = np.zeros((H2, c2), 'u1'); hairs = []; mx = g.normal(.5, .10)
        xs = np.sort(.5+spr*np.linspace(-1, 1, max(nb, 1))+g.normal(0, spr*.35/max(nb, 1)**.5, max(nb, 1))) if nb else []
        for x0 in xs:
            z = g.uniform(); L = longest*g.uniform(.58 if k != 6 else .35, 1.); ph, fr = g.uniform(0, 6.28), g.uniform(3, 7); sh = g.uniform(.34, .92); bend = g.normal(0, .04); idn = g.uniform()
            for i in range(nh):
                u = np.clip(g.normal(0, .5), -1, 1); l = L*g.uniform(.72, 1.); s = t*l; q = s/L; w = wd*(1.25-.25*q)*(1-q**1.7)+.0025; ctr = x0+(mx-x0)*meet*q**1.3+bend*q*q+wave*np.sin(q*fr+ph)*q; fz = .006*np.sin(q*g.uniform(5, 14)+g.uniform(0, 6))*q
                hairs.append((z+g.uniform(0, .10), ctr+u*w+fz, s, np.clip(sh*g.uniform(.72, 1.2)*(1-.25*abs(u)), .1, 1), idn, g.uniform(.9, 1.5)))
        for i in range(stray):
            x0 = g.uniform(.05, .95); l = g.uniform(.2, .98) if k != 7 else g.uniform(.30, .95); s = t*l; q = t; x = x0+g.normal(0, .06)*q+(mx-x0)*meet*.4*q+.03*np.sin(q*g.uniform(3, 9)+g.uniform(0, 6))*q; hairs.append((g.uniform(), x, s, g.uniform(.25, 1.), g.uniform(), g.uniform(.6, 1.1) if k != 7 else g.uniform(1.6, 2.6)))
        for z, x, s, sh, idn, th in sorted(hairs, key=lambda q: q[0]):
            p = np.stack([np.clip(x, .02, .98)*c2, s*(H2-8)+1], 1); p16 = np.round(p*16).astype(int)
            for i in range(43):
                w = max(1, int(round((th*3.1)*(1-(i/43)**2.5*.75)))); a, b = tuple(p16[i].tolist()), tuple(p16[i+1].tolist())
                for im, val in ((A, 255), (R, int(sh*255)), (D, int(255*min(z, 1))), (I, int(idn*255))): cv2.line(im, a, b, val, w, cv2.LINE_AA if im is A else cv2.LINE_8, 4)
        m = (A > 0).astype('f4'); small = lambda im: cv2.resize(im.astype('f4')*m, (c, H), interpolation=cv2.INTER_AREA)/np.maximum(cv2.resize(m, (c, H), interpolation=cv2.INTER_AREA), 1e-3); al = cv2.resize(A, (c, H), interpolation=cv2.INTER_AREA); ch = []
        for im in (I, D, R):
            x = small(im); mk = (cv2.resize(m, (c, H), interpolation=cv2.INTER_AREA) > .02).astype('f4'); bl = x*mk; ww = mk.copy()
            for sg in (3, 9, 27): b1 = cv2.GaussianBlur(x*mk, (0, 0), sg); b2 = cv2.GaussianBlur(mk, (0, 0), sg); f = np.where(ww > 0, 0, b2 > 1e-3); bl = np.where(f > 0, b1/np.maximum(b2, 1e-3), bl); ww = np.maximum(ww, f)
            ch.append(np.where(ww > 0, bl, 128))
        out.append(np.dstack(ch+[al]))
    cv2.imwrite(f'{ROOT}/RawAssets/tex/Coat_CA.png', np.concatenate(out, 1).clip(0, 255).astype('u1'))
if __name__ == '__main__':
    import sys
    for f in (hair, feather, coat):
        if len(sys.argv) < 2 or f.__name__ in sys.argv: f()
