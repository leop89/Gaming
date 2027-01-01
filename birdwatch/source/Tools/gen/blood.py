"""Blood on the ground: four splashes and four spreading pools. R splash cover, G order in which a pool fills, B thickness."""
import numpy as np, cv2, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); n = 1024; out = np.zeros((2*n, 2*n, 3), 'f4')
yy, xx = np.mgrid[0:n, 0:n].astype('f4'); u, v = (xx+.5)/n*2-1, (yy+.5)/n*2-1; r, th = np.hypot(u, v), np.arctan2(v, u)
def smooth_noise(g, k): return cv2.resize(g.standard_normal((k, k)).astype('f4'), (n, n), interpolation=cv2.INTER_CUBIC)
for c in range(4):
    g = np.random.default_rng(40+c); m = np.zeros((n, n), 'f4'); edge = .30+sum(g.uniform(.01, .05)*np.sin(k*th+g.uniform(0, 6.28)) for k in (2, 3, 5, 7, 11))+.025*smooth_noise(g, 40)
    h = np.clip((edge-r)/.05, 0, 1)
    for _ in range(46):  # spikes thrown outward, each ending in a bead
        a = g.uniform(0, 6.283); L = .30+g.random()**1.7*.55; w = g.uniform(.006, .022); d = np.abs(np.angle(np.exp(1j*(th-a))))*r; t = np.clip(r/L, 0, 1); body = np.clip((w*(1.25-t)-d)/.004, 0, 1)*(r < L)*(np.cos(th-a) > 0); bx, by = np.cos(a)*L, np.sin(a)*L; bead = np.clip((w*g.uniform(.8, 1.5)-np.hypot(u-bx, v-by))/.004, 0, 1); h = np.maximum(h, np.maximum(body*(g.random() < .7), bead))
    for _ in range(170): a = g.uniform(0, 6.283); L = .28+.66*g.random(); s = .003+.018*g.random()**3; h = np.maximum(h, np.clip((s-np.hypot((u-np.cos(a)*L), (v-np.sin(a)*L)))/.004, 0, 1))
    h *= np.clip((.97-r)/.03, 0, 1)
    f = 1-r/(.86+.10*np.sin(2*th+c)+.07*np.sin(3*th+2*c)+.05*np.sin(5*th+c))+.085*smooth_noise(g, 7)+.045*smooth_noise(g, 18)+.018*smooth_noise(g, 60); f = np.clip(f, 0, 1)*np.clip((.96-r)/.08, 0, 1)
    thick = np.clip(.5+.28*smooth_noise(g, 12)+.18*smooth_noise(g, 50), 0, 1); j, i = c//2, c % 2; out[j*n:(j+1)*n, i*n:(i+1)*n] = np.stack([h, f, thick], -1)
cv2.imwrite(ROOT+'/RawAssets/tex/Blood_M.png', (out[..., ::-1]*255).clip(0, 255).astype('u1'))
