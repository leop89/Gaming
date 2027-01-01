"""Where the ground cover grows, one value per metre: grass likes light, low herbs like shade. Output: Content/Data/cover.bin"""
import numpy as np, json, os
from scipy.ndimage import gaussian_filter, zoom
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); S, HALF = 521, 260
W = json.load(open(f'{ROOT}/Content/Data/world.json')); H = np.load(f'{ROOT}/RawAssets/height.npy'); D = np.load(f'{ROOT}/RawAssets/dtrail.npy')
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); X, Y = np.meshgrid(np.arange(S)-HALF, np.arange(S)-HALF, indexing='ij')
def noise(scale, seed): n = int(S/scale)+3; g = np.random.default_rng(seed).standard_normal((n, n)); return zoom(g, (S+2)/(n-1), order=3)[:S, :S]
shade = np.zeros((S, S))
for k in ('pine', 'leaf'):
    for q in W[k]: i, j = int(q[0]/100+HALF), int(q[1]/100+HALF); shade[min(max(i, 0), S-1), min(max(j, 0), S-1)] += 1 if k == 'pine' else .6
shade = gaussian_filter(shade, 3.2); shade /= np.percentile(shade, 90)
n = .55*noise(17, 1)+.35*noise(7, 2)+.22*noise(3.2, 3); gx, gy = np.gradient(H); flat = sm(1.15, .60, np.hypot(gx, gy)); pl = W['places']; P = lambda k: np.array(pl[k][:2])/100
dp = np.hypot((X-P('pond')[0])/24, (Y-P('pond')[1])/15); wet = sm(1.02, 1.12, dp)*(1+.5*sm(1.9, 1.2, dp)); ok = wet*flat*sm(.95, 1.9, D+.35*noise(2.2, 4))
for k, r in (('hide', 4.0), ('cabin', 6.2), ('mast', 4.2), ('gate', 2.6), ('camp', 3.4), ('boat', 1.6)): ok *= sm(r, r+1.6, np.hypot(X-P(k)[0], Y-P(k)[1]))
g0 = P('gate'); a = np.radians(pl['gate'][3]); u = (X-g0[0])*np.cos(a)+(Y-g0[1])*np.sin(a); v = -(X-g0[0])*np.sin(a)+(Y-g0[1])*np.cos(a); ok *= 1-(np.abs(u) < 80)*(u < 8)*sm(3.6, 2.4, np.abs(v))  # the road the truck comes up
edge = np.exp(-((D-2.6)/2.2)**2); grass = ok*np.clip(sm(-.55, .75, .55-.95*shade+.62*n+.55*edge), 0, 1)
herb = ok*sm(-.1, .9, .75*shade-.55*n-.1)*(1-grass); tall = ok*sm(.25, 1.0, .30-.45*shade+.75*noise(9, 5))*grass
C = P('field'); a = np.arctan2(Y-C[1], X-C[0]); e = np.hypot((X-C[0])/37, (Y-C[1])/33)/(1+.07*np.sin(3*a+1)+.05*np.sin(5*a+.4)+.03*np.sin(9*a)); inside = sm(1.04, .90, e)  # the open field: deep grass, taller in swathes
grass = np.maximum(grass, inside*ok*(.72+.28*sm(-.6, .6, n))); herb = np.maximum(herb*(1-inside), inside*ok*.25*sm(.2, .9, noise(6, 8))); tall = np.maximum(tall, inside*ok*sm(-.9, .7, noise(11, 9)+.4*n))
for q in W['perches']:  # nothing tall in front of birds that feed on the ground
    if q.get('ground'): tall *= sm(1.3, 3.0, np.hypot(X-q['pos'][0]/100, Y-q['pos'][1]/100))
o = (np.clip(np.stack([grass, herb, tall], -1), 0, 1)*255).astype(np.uint8); o.tofile(f'{ROOT}/Content/Data/cover.bin')
near = D < 45; print('grass', round(float(grass[near].mean()), 3), 'herb', round(float(herb[near].mean()), 3), 'tall', round(float(tall[near].mean()), 3), 'm2', int(near.sum()))
if __name__ == '__main__':
    from PIL import Image
    Image.fromarray(np.stack([o[..., 2], o[..., 0], o[..., 1]], -1)).resize((1042, 1042)).save('/tmp/cover.png')
