"""Creature skin maps from the City Sample scans: colour with the pores and creases multiplied in, and normals. Clothing in the scans is painted out."""
import cv2, numpy as np, os
from sculpt import ROOT
D = os.environ.get('BW_SCANMAPS', '/mnt/user-data/uploads/Documents/Birdwatch/Scan/'); T = os.environ.get('BW_SCAN', '/tmp/scan'); S = 4096
def fill(a, m, s=60):
    """soft fill of the masked area from what surrounds it"""
    q = cv2.resize(a, (512, 512), interpolation=cv2.INTER_AREA).astype('f4'); k = cv2.resize(1-m, (512, 512), interpolation=cv2.INTER_AREA); k[k < .98] = 0; n = np.zeros_like(q); w = np.zeros_like(k)
    for r in (6, 14, 30, 60, 120): g = cv2.GaussianBlur(q*k[..., None], (0, 0), r); h = cv2.GaussianBlur(k, (0, 0), r); u = 10.**-np.log2(r); n += g*u; w += h*u
    return cv2.resize(n/w[..., None].clip(1e-9), (a.shape[1], a.shape[0]), interpolation=cv2.INTER_CUBIC)
def main():
    F = cv2.imread(D+'face_atlas.png')[:2048, 2048:4096]; B = cv2.imread(D+'body_atlas.png')[4096:6144, 2048:4096]; hsv = cv2.cvtColor(B, cv2.COLOR_BGR2HSV); m = ((hsv[..., 0] > 24) & (hsv[..., 0] < 150)).astype('f4'); m[:745] = 0; m[745:910, 700:1350] = 1; m[910:1480, 640:1410] = 0; m[1480:, 760:1290] *= 0; m[1690:, :760] = 1; m[1690:, 1290:] = 1; m = (cv2.GaussianBlur(cv2.dilate(m, np.ones((17, 17))), (0, 0), 5)).clip(0, 1); m = np.where(m > .25, 1, m*4)
    for y, x in ((417, 872), (420, 1180)): cv2.circle(m, (x, y), 40, 1., -1)
    ref = B[1150:1400, 800:1250].reshape(-1, 3).mean(0); hr = F[1850:2000, 300:1750].reshape(-1, 3).mean(0); F = (F*(1+(ref/hr-1)[None, None]*np.clip((np.arange(2048)-1100)/650, 0, 1)[:, None, None])).clip(0, 255).astype('u1')
    g = np.random.default_rng(3); plain = fill(B, m); src = B.astype('f4')-cv2.GaussianBlur(B, (0, 0), 25).astype('f4'); tile = src[1000:1300, 760:1290]; det = np.tile(tile, (8, 5, 1))[:2048, :2048]; ms = cv2.GaussianBlur(m, (0, 0), 6)[..., None]; B = (B*(1-ms)+(plain+det)*ms).clip(0, 255)
    for n, a, cav in (('Head', F, 'head_cavity'), ('Body', B, 'body_cavity')):
        a = cv2.resize(a.astype('f4'), (S, S), interpolation=cv2.INTER_CUBIC)/255.; lin = a**2.2; c = cv2.imread(D+cav+'.png', -1); c = cv2.resize(c, (S, S), interpolation=cv2.INTER_AREA)[..., 1].astype('f4'); c /= 65535. if c.max() > 300 else 255.
        if n == 'Body': mm = cv2.resize(ms[..., 0], (S, S)); c = c*(1-mm)+.86*mm
        c = c/np.median(c); gr = lin@np.array([.15, .5, .35], 'f4'); lin = gr[..., None]*.55+lin*.45; lin /= np.median(gr); out = lin*.62*(c[..., None].clip(0, 1.15)**1.9); cv2.imwrite(f'{ROOT}/RawAssets/tex/Scan{n}_C.jpg', (out.clip(0, 1)**(1/2.2)*255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 96]); cv2.imwrite(f'{T}/c_{n.lower()}.png', cv2.resize((out.clip(0, 1)**(1/2.2)*255).astype('u1'), (2048, 2048), interpolation=cv2.INTER_AREA))
        N = cv2.imread(D+n.lower()+'_normal.png', -1); N = cv2.resize(N, (S, S), interpolation=cv2.INTER_AREA).astype('f4')[..., :3]; N = N/257. if N.max() > 300 else N
        if n == 'Body': md = cv2.GaussianBlur(cv2.dilate(mm, np.ones((41, 41))), (0, 0), 10)[..., None]; fine = N-cv2.GaussianBlur(N, (0, 0), 8); N = N*(1-md)+(np.array([255, 128, 128], 'f4')+fine*0)*md
        N = N.clip(0, 255).astype('u1'); cv2.imwrite(f'{ROOT}/RawAssets/tex/Scan{n}_N.png', N); cv2.imwrite(f'{T}/n_{n.lower()}.png', cv2.resize(N, (2048, 2048), interpolation=cv2.INTER_AREA))
if __name__ == '__main__': main()
