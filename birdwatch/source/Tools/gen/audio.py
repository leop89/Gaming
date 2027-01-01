"""Every sound in the game but the creatures' voices (voices.py), synthesised."""
import numpy as np, os, wave, math
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); SR = 44100; g = np.random.default_rng(9)
T = lambda d: np.arange(int(d*SR))/SR
nz = lambda d: g.standard_normal(int(d*SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [max(lo, 15)/(SR/2), min(hi, 21000)/(SR/2)], 'band', output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, min(f, 21000)/(SR/2), 'low', output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f/(SR/2), 'high', output='sos'), x)
def env(d, a, r, p=1.): t = T(d); return np.clip(t/max(a, 1e-4), 0, 1)*np.exp(-np.maximum(t-a, 0)/r)**p
def osc(f): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f, np.shape(f)))/SR)
def saw(f, n=18, roll=1.): ph = 2*np.pi*np.cumsum(f)/SR; return sum(np.sin(ph*k)/k**roll*(f*k < 16000) for k in range(1, n+1))
def pad(*xs): n = max(len(x) for x in xs); return sum(np.pad(x, (0, n-len(x))) for x in xs)
def at(x, s, n): o = np.zeros(int(n*SR)); i = int(s*SR); m = min(len(x), len(o)-i); o[i:i+m] += x[:m]; return o
def room(x, d=1.2, wet=.25, bright=4000): r = lp(nz(d), bright)*np.exp(-T(d)*5/d); r /= np.sqrt((r**2).sum()); y = fftconvolve(x, r); return pad(x, y*wet)
def loop(x, f=1.): n = int(f*SR); w = np.linspace(0, 1, n); y = x[:-n].copy(); y[:n] = x[:n]*np.sqrt(w)+x[-n:]*np.sqrt(1-w); return y
def smooth(d, rate, lo=0, hi=1): k = int(d*rate)+4; return np.interp(T(d)*rate, np.arange(k), g.uniform(lo, hi, k))
def formant(x, fs): return sum(bp(x, f*.86, f*1.16)*a for f, a in fs)
def save(name, x, peak=.8, fade=.008, isloop=False):
    x = np.asarray(x, float); x = x-x.mean(); n = int(fade*SR)
    if not isloop: x[:32] *= np.linspace(0, 1, 32); x[-n:] *= np.linspace(1, 0, n)
    x = np.tanh(x/np.abs(x).max()*1.15)/np.tanh(1.15)*peak
    with wave.open(f'{ROOT}/RawAssets/audio/{name}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
def note(f0, f1, d, c=.5, h=.18, trem=0): t = np.linspace(0, 1, int(d*SR)); f = f0+(f1-f0)*t**c; s = osc(f)+h*osc(f*2)+h*.3*osc(f*3); e = np.sin(np.pi*np.clip(t, 0, 1))**.45; return s*e*(1+trem*np.sin(2*np.pi*trem*60*t*d)) 
def seq(notes, tail=.3): n = sum(d for *_, d in notes)+tail; o = np.zeros(int(n*SR)); p = 0; [(o.__setitem__(slice(int(p*SR), int(p*SR)+len(x)), x) if x is not None else None, p := p+d) for x, d in notes]; return o
def birds():
    save('Bird_Cardinal', room(seq([(note(4400, 2100, .34, .7), .42)]*3+[(note(2300, 3300, .13), .17)]*7), .9, .3), .7)
    save('Bird_BlueJay', room(seq([(note(3300, 2500, .32, .6, .5)*(1+.5*np.sin(2*np.pi*95*T(.32)))+bp(nz(.32), 2500, 5000)*.15*env(.32, .03, .2), .44)]*3), .9, .3), .7)
    save('Bird_Chickadee', room(seq([(note(6800, 7400, .07), .09), (note(5600, 4200, .08), .10)]+[(note(3700, 3500, .17, 1, .5)*(1+.6*np.sin(2*np.pi*260*T(.17))), .20)]*4), .8, .28), .6)
    r = [(note(a, b, .19), w) for a, b, w in ((2300, 3000, .24), (3100, 2400, .24), (2500, 3300, .30), (2900, 2200, .42), (2400, 3100, .24), (3200, 2500, .24), (2200, 2900, .3))]; save('Bird_Robin', room(seq(r), .9, .3), .65)
    k = np.zeros(int(2.2*SR)); t = .0; i = 0
    while t < 1.35: x = bp(nz(.05), 700, 2600)*np.exp(-T(.05)*110)+.8*np.sin(2*np.pi*950*T(.05))*np.exp(-T(.05)*90); a = int(t*SR); k[a:a+len(x)] += x*np.sin(np.pi*min(1, t/1.4))**.4; t += .062-.012*np.sin(t*2); 
    save('Bird_Woodpecker', room(k, 1.2, .4), .7)
    def hoot(d, f): t = T(d); return (np.sin(2*np.pi*np.cumsum(f*(1+.06*np.sin(np.pi*t/d)))/SR)+.25*np.sin(4*np.pi*np.cumsum(f*(1+.06*np.sin(np.pi*t/d)))/SR)+.05*lp(nz(d), 900))*np.sin(np.pi*t/d)**.6
    o = seq([(hoot(.18, 390), .32), (hoot(.18, 390), .30), (hoot(.15, 400), .24), (hoot(.65, 370), .8)]*2); save('Bird_Owl', room(o, 1.8, .5, 2000), .7)
    save('Bird_Goldfinch', room(seq([(note(a, b, .075), w) for _ in range(2) for a, b, w in ((4600, 5400, .10), (5600, 4700, .11), (4300, 4000, .10), (5000, 5900, .30))]+[(note(3900+300*(i % 3), 5200-250*(i % 4), .06), .075) for i in range(12)]), .8, .28), .55)
    save('Bird_Bluebird', room(seq([(note(a, b, d, 1, .25), w) for a, b, d, w in ((2300, 1900, .17, .24), (2650, 2050, .15, .21), (2100, 2500, .12, .17), (2400, 1750, .24, .5), (2300, 2000, .15, .22), (2550, 1850, .22, .3))]), .9, .3), .6)
    save('Bird_Junco', room(seq([(note(4700, 4100, .048), .072)]*20), .8, .28), .5)
    cw = lambda d, f: bp(saw(np.interp(T(d), [0, d*.2, d], [f*.92, f*1.08, f*.86])*(1+.05*np.sin(2*np.pi*75*T(d))), 26, .55), 800, 3200)*env(d, .02, d*.55)+bp(nz(d), 900, 3000)*.10*env(d, .02, d*.4)
    save('Bird_Crow', room(seq([(cw(.30, 470), .52), (cw(.30, 480), .52), (cw(.36, 455), .7)]), 1.5, .4, 2600), .75)
    fl = sum(at(bp(nz(.09), 300, 3500)*env(.09, .02, .03), .02+i*.085, 1.1)*(1-i*.07) for i in range(12)); save('Bird_Fly', fl, .6)
def more_birds():
    """ten more voices, each after the shape of the real song"""
    n = note; R = lambda *q: g.uniform(*q); S = lambda q, d=.9, w=.3, lv=.6, k=4000: (lambda name: save('Bird_'+name, room(seq(q), d, w, k), lv))
    S([(n(a, b, d, 1, .22), w) for a, b, d, w in ((1900, 2300, .16, .22), (2350, 1950, .15, .21), (2600, 2500, .10, .15), (2050, 2550, .20, .30), (2500, 1800, .17, .24), (1750, 2150, .13, .18), (2300, 2050, .24, .5))], 1., .32, .65)('Oriole')
    S([(n(a, b, .26, .8, .35)*(1+.75*np.sin(2*np.pi*62*T(.26)))+bp(nz(.26), 2200, 4800)*.05*env(.26, .02, .2), w) for a, b, w in ((2900, 2300, .34), (2350, 3000, .34), (3050, 2450, .36), (2500, 2950, .33), (2850, 2150, .5))], 1., .3, .65)('Tanager')   # a robin with a sore throat
    S([(n(7600+R(-120, 120), 7300, .42, 1, .05)*(1+.35*np.sin(2*np.pi*70*T(.42))), .62) for _ in range(3)], .8, .3, .30, 9000)('Waxwing')
    S([(n(a, b, .10, 1, .15), .14) for f in ((4800, 5900), (5600, 4300), (6300, 5200), (4200, 5000), (5400, 4100)) for a, b in (f, (f[0]*.985, f[1]*.985))], .8, .28, .5, 6000)('Bunting')
    S([(n(3300, 3250, .10), .19)]*3+[(n(4700, 4300, .07)*(1+.8*np.sin(2*np.pi*90*T(.07))), .10)]+[(n(3900+300*np.sin(i*1.9), 3500+300*np.cos(i*2.3), .032), .043) for i in range(13)]+[(n(2700, 3100, .12), .15), (n(5200, 4600, .08), .2)], .8, .28, .55, 6000)('Sparrow')
    tr = np.linspace(0, 1, int(.95*SR)); gur = lambda a, b, d: n(a, b, d, 1, .5); S([(gur(900, 1150, .09), .11), (gur(1500, 1250, .10), .12), ((osc(2850+190*np.sign(np.sin(2*np.pi*33*T(.95))))*.7+osc(3900+160*np.sin(2*np.pi*33*T(.95)))*.3)*np.sin(np.pi*tr)**.4*(1+.4*np.sin(2*np.pi*66*T(.95))), 1.0)], 1., .3, .6)('Blackbird')   # conk-la-ree
    S([(n(5100, 4700, .30, .8, .05), .36), (n(4350, 5300, .22, 1, .05), .27), (n(5000, 3500, .46, .7, .05), .5), (n(3700, 3000, .30, .8, .05), .4)], 1.2, .35, .5, 6000)('Meadowlark')
    S([(n(R(3200, 5600), R(3000, 6200), R(.03, .07), 1, .2), R(.05, .10)) for _ in range(17)]+[(bp(nz(.32), 2600, 5200)*np.clip(np.sin(2*np.pi*42*T(.32)), 0, 1)*env(.32, .02, .3)*1.4, .36)], .7, .22, .5, 6000)('Swallow')
    qk = lambda f, d: formant(saw(f*(1.06-.22*np.linspace(0, 1, int(d*SR))**.6), 30, .55), ((950, 1.), (1900, .9), (3100, .45)))*env(d, .012, d*.55); S([(qk(215, .26), .30), (qk(205, .22), .25), (qk(196, .20), .23), (qk(188, .18), .22), (qk(180, .16), .3)], 1.2, .35, .7, 3000)('Mallard')
    kr = lambda d: formant(saw(118*(1+.05*np.sin(2*np.pi*31*T(d)))*(1.05-.2*np.linspace(0, 1, int(d*SR))), 40, .35), ((620, 1.), (1250, .9), (2400, .5)))*env(d, .03, d*.5)*(1+.5*np.sin(2*np.pi*55*T(d))); S([(kr(.55), .8), (kr(.38), .6)], 1.8, .45, .75, 2600)('Heron')
def storm():
    """wind, rain and thunder, the strike itself, and what is left of your hearing afterwards"""
    d = 14.; w = sum(bp(nz(d), f*.7, f*1.45, 2)*(smooth(d, r, .1, 1.)**1.7)*a for f, a, r in ((130, 1.3, .35), (260, 1., .5), (520, .60, .7), (1050, .26, .9), (2300, .10, 1.2))); save('Storm_Wind', loop(w, 1.5), .75, isloop=True)
    lv = bp(nz(d), 1800, 9000)*smooth(d, 1.4, .1, 1.)**2.2*(1+.4*smooth(d, 9, -1, 1)); save('Storm_Leaves', loop(lv, 1.2), .5, isloop=True)
    def rain(d, rate, body):
        o = bp(nz(d), 900, 11000)*body+bp(nz(d), 250, 1400)*body*.6; tt = np.arange(900)/SR; n = int(rate*d)
        for i, a, f, q in zip(g.integers(0, len(o)-900, n), g.pareto(2.2, n).clip(0, 6)*.22, g.uniform(900, 5200, n), g.uniform(160, 700, n)): o[i:i+900] += a*np.sin(2*np.pi*f*tt)*np.exp(-tt*q)
        return o
    save('Storm_Rain', loop(rain(9., 420, .22), 1.), .6, isloop=True); save('Storm_Drizzle', loop(rain(9., 60, .035), 1.), .4, isloop=True)
    def thunder(d, crack, far, seed): t = T(d); rum = lp(nz(d), 95 if far else 150, 3)*6*sum(a*np.exp(-np.maximum(t-c, 0)/q)*sm_(t, c, .05+.25*far) for c, a, q in zip(np.sort(g.uniform(.05, d*.45, 7)), g.uniform(.4, 1., 7), g.uniform(.5, 1.6, 7))); mid = bp(nz(d), 90, 420)*2.2*smooth(d, 3.2, 0, 1)**2*np.exp(-t/(d*.28))*(.35 if far else 1.); o = rum+mid; o += crack*(hp(nz(d), 700)*np.exp(-t/.05)*2.4+bp(nz(d), 200, 3800)*np.exp(-t/.28)*smooth(d, 38, 0, 1)**2*3.2) if crack else 0; return room(np.tanh(o*1.2), 3., .5, 700 if far else 1800)
    sm_ = lambda t, c, w: np.clip((t-c)/w, 0, 1)
    for i in range(3): save(f'Thunder_Far_{i}', thunder(7.5, 0, 1, i), .7)
    for i in range(2): save(f'Thunder_Near_{i}', thunder(7., .8, 0, i), .9)
    t = T(5.); buzz = np.sin(2*np.pi*118*t)*np.sign(np.sin(2*np.pi*236*t+3*np.sin(2*np.pi*7*t)))*.35+hp(nz(5.), 3500)*(g.random(len(t)) < .02)*2.; save('Storm_Charge', (buzz*np.clip(t/1.0, 0, 1)**3)[:int(1.05*SR)], .55, .004)
    k = thunder(6., 2.2, 0, 9); k[:int(.004*SR)] *= 0; b = np.exp(-T(len(k)/SR)[:len(k)]*7)*np.sin(2*np.pi*(38+50*np.exp(-T(len(k)/SR)[:len(k)]*18))*T(len(k)/SR)[:len(k)]); save('Storm_Strike', np.tanh((k[:len(b)]+b*2.2)*1.6), .98)
    t = T(16.); ring = (osc(4186+0*t)*.5+osc(4212+6*np.sin(2*np.pi*.3*t))*.35+osc(6270+0*t)*.12)*np.exp(-t/5.5)*np.clip(t/.05, 0, 1); hum = lp(nz(16.), 160)*1.5*np.exp(-t/6.)*np.clip(t/.3, 0, 1); save('EarRing', ring*.5+hum*.5, .42, .5)
    fall = pad(at(lp(nz(.5), 140)*env(.5, .004, .10)*5, 0, .9), at(bp(nz(.6), 700, 5000)*env(.6, .01, .16)*.5, .02, .9), at(lp(nz(.3), 200)*env(.3, .004, .06)*2.5, .24, .9)); save('BodyFall', fall, .85)
    gr = lambda f0, f1, d, a: formant(saw(np.linspace(f0, f1, int(d*SR))*(1+.03*smooth(d, 9, -1, 1)), 30, .8), ((480, 1.), (980, .55), (2300, .18)))*env(d, .10, d*.6)*a+bp(nz(d), 500, 3000)*env(d, .15, d*.6)*.10; save('Groan', seq([(gr(118, 96, .85, .6), 1.25), (bp(nz(.9), 400, 2600)*env(.9, .35, .3)*.35, 1.0), (gr(108, 88, .6, .4), .8)]), .5)
def steps():
    for i in range(5):
        th = np.sin(2*np.pi*np.cumsum(np.linspace(95, 45, int(.12*SR)))/SR)*np.exp(-T(.12)*38); gr = sum(at(bp(nz(.02), 900, 6500)*np.exp(-T(.02)*260)*g.uniform(.2, 1), g.uniform(.0, .13), .3) for _ in range(22)); save(f'Step_Dirt_{i}', pad(th*1.1, gr*.34, lp(nz(.09), 700)*env(.09, .004, .02)*.6), .5)
        lv = sum(at(bp(nz(.03), 1400, 9500)*np.exp(-T(.03)*190)*g.uniform(.2, 1), g.uniform(0, .2)**1.2, .36) for _ in range(46)); save(f'Step_Leaf_{i}', pad(th*.55, lv*.5), .5)
        wd = sum(np.sin(2*np.pi*f*T(.25)*g.uniform(.96, 1.04))*np.exp(-T(.25)*q)*a for f, q, a in ((112, 26, 1), (205, 34, .6), (390, 52, .3), (720, 80, .15))); save(f'Step_Wood_{i}', pad(wd, bp(nz(.03), 600, 4000)*env(.03, .001, .006)*.6), .5)
def gear():
    c = lambda f, q, d=.05: bp(nz(d), f*.6, f*1.7)*np.exp(-T(d)*q)
    save('Shutter', pad(at(c(2600, 190), 0, .3), at(c(1500, 140)*.9, .045, .3), at(c(3400, 260)*.5, .062, .3), at(np.sin(2*np.pi*150*T(.05))*np.exp(-T(.05)*80)*.6, .044, .3)), .55)
    fl = pad(np.sin(2*np.pi*np.cumsum(np.linspace(240, 60, int(.2*SR)))/SR)*np.exp(-T(.2)*24)*1.2, hp(nz(.12), 1500)*np.exp(-T(.12)*60), at(osc(np.linspace(2500, 9500, int(1.3*SR)))*.05*env(1.3, .5, .6), .12, 1.6)); save('Flash', fl, .75)
    save('FlashEmpty', pad(c(3200, 220), at(c(2400, 260)*.7, .07, .2)), .4); save('Zoom', bp(saw(np.full(int(.12*SR), 210.), 12), 500, 3000)*env(.12, .02, .06)+.2*bp(nz(.12), 1800, 5000), .18); save('CamRaise', pad(bp(nz(.18), 400, 3500)*env(.18, .05, .05)*.6, at(c(1800, 150)*.6, .14, .3)), .3)
    save('Focus', seq([(np.sin(2*np.pi*2350*T(.05))*np.sin(np.pi*T(.05)/.05), .085)]*2, .05), .2)
    sh = pad(lp(nz(.5), 1500)*np.exp(-T(.5)*17)*1.6, np.sin(2*np.pi*np.cumsum(np.linspace(150, 38, int(.4*SR)))/SR)*np.exp(-T(.4)*12)*1.5, bp(nz(.9), 900, 6500)*env(.9, .03, .28)*.45, hp(nz(.05), 2500)*np.exp(-T(.05)*110)*1.1); save('FlareShot', room(sh, 1.9, .5, 2600), .92)
    b = bp(nz(5), 900, 9000)*(.65+.35*smooth(5, 14))+lp(nz(5), 300)*.5*smooth(5, 9); cr = sum(at(hp(nz(.012), 2000)*np.exp(-T(.012)*400), g.uniform(0, 4.9), 5)*g.uniform(.5, 2.2) for _ in range(120)); save('FlareBurn', loop(b+cr, .8), .5, isloop=True)
    save('FlareReload', pad(at(c(1500, 95, .09), 0, .8), at(c(2600, 140), .20, .8)*.6, at(bp(nz(.14), 500, 2200)*env(.14, .05, .04), .33, .8)*.7, at(c(1100, 85, .09), .60, .8)*1.1), .55); save('DryFire', c(2100, 170), .35); save('SprayLoop', loop(hp(nz(2.6), 2300)*(.85+.15*smooth(2.6, 25))+bp(nz(2.6), 500, 1500)*.25, .5), .42, isloop=True)
    def bang(d, low, bite, body, tail, wet, cut, name, mech=None, gain=.95):
        """crack, thump and the echo off the trees"""
        x = pad(hp(nz(.02), 1800)*np.exp(-T(.02)*260)*bite*2.2, bp(nz(.16), 350, 5200)*np.exp(-T(.16)*34)*bite*1.5, lp(nz(d), 900)*np.exp(-T(d)*body)*1.5, np.sin(2*np.pi*np.cumsum(np.interp(T(.35), [0, .05, .35], [low*3.2, low*1.2, low*.6]))/SR)*np.exp(-T(.35)*13)*1.7, bp(nz(d+.6), 250, 2600)*np.exp(-T(d+.6)*tail)*.22); x = np.tanh(x*1.5); ec = sum(at(lp(x, 1500-280*i)*(.20*.62**i), .16+.19*i+.03*(i % 2), 3.2) for i in range(5)); x = pad(at(x, 0, 3.2), ec); x = room(x, 2.4, wet, cut); save(name, pad(x, mech) if mech is not None else x, gain)
    bang(.5, 62, 1., 15, 5.5, .35, 3000, 'RevolverShot'); bang(.8, 44, .8, 9, 3.6, .45, 2200, 'ShotgunShot', pad(at(bp(nz(.10), 600, 3200)*env(.10, .02, .04)*.5, .42, 1.2), at(c(900, 60, .10)*1.0, .50, 1.2), at(bp(nz(.10), 700, 3600)*env(.10, .02, .04)*.5, .62, 1.2), at(c(1250, 55, .12)*1.2, .70, 1.2))*.45)
    bang(.7, 50, 1.25, 11, 3.0, .5, 3400, 'RifleShot', pad(at(c(2100, 110, .06), .55, 1.6), at(bp(nz(.12), 900, 4200)*env(.12, .03, .04)*.4, .62, 1.6), at(bp(nz(.12), 900, 4200)*env(.12, .03, .04)*.4, .86, 1.6), at(c(1700, 80, .08)*1.2, 1.0, 1.6))*.40)
    save('GunReload', pad(at(c(1300, 80, .09), 0, 2.1), *[at(c(g.uniform(1900, 2700), 130, .06)*.6, .45+.24*i, 2.1) for i in range(5)], *[at(bp(nz(.06), 900, 3600)*env(.06, .015, .02)*.3, .40+.24*i, 2.1) for i in range(5)], at(c(950, 60, .12)*1.3, 1.78, 2.1)), .5)
    save('JumpUp', pad(at(bp(nz(.16), 500, 2600)*env(.16, .05, .07)*.5, 0, .4), at(bp(nz(.13), 700, 1500)*env(.13, .03, .07)*.35, .03, .4)), .4)
    save('JumpLand', pad(at(np.sin(2*np.pi*np.cumsum(np.interp(T(.16), [0, .16], [105, 48]))/SR)*np.exp(-T(.16)*26), 0, .5), at(bp(nz(.18), 300, 2400)*env(.18, .008, .10)*.45, .008, .5), at(bp(nz(.14), 900, 4000)*env(.14, .02, .08)*.16, .05, .5)), .5)
    save('Pickup', pad(bp(nz(.13), 700, 4500)*env(.13, .03, .04)*.6, at(note(660, 662, .16, 1, .1)*.35, .05, .5), at(note(990, 992, .22, 1, .1)*.35, .13, .5)), .42); save('KeyItem', room(pad(at(note(523, 523, .5, 1, .2), 0, 2), at(note(784, 784, .6, 1, .2), .13, 2), at(note(1047, 1047, .9, 1, .15), .26, 2)), 1.6, .4), .42)
    save('Heal', pad(at(bp(nz(.25), 1200, 7000)*env(.25, .08, .07), 0, 1.1), at(bp(nz(.22), 800, 5000)*env(.22, .06, .07), .32, 1.1)*.8, at(lp(nz(.45), 1300)*env(.45, .18, .12), .6, 1.1)*.7), .4); save('TorchClick', pad(c(2700, 260, .03), at(c(1700, 260, .03)*.6, .03, .1)), .3); save('Battery', pad(c(2300, 130), at(c(1400, 100)*1, .11, .35), at(c(3100, 200)*.5, .2, .35)), .42)
    save('Lever', room(pad(at(c(420, 24, .2)*1.4, 0, .6), at(np.sin(2*np.pi*74*T(.3))*np.exp(-T(.3)*13), .02, .6), at(c(1900, 60, .1), .04, .6)*.5), .7, .3), .7)
    def eng(d, f, rough, br): t = T(d); w = f*(1+.012*smooth(d, 6, -1)); ph = np.cumsum(w)/SR; p = (ph % 1); x = np.exp(-p*7)*np.sin(2*np.pi*p*3.2); return lp(x*(1+rough*smooth(d, float(np.mean(f))*.7, -1)), br)+.18*bp(nz(d), 200, br)*(np.exp(-p*5))
    save('GenStart', pad(at(eng(1.2, 9, .5, 900)*1.2, 0, 3.2), at(eng(2.1, np.interp(T(2.1), [0, 1.4, 2.1], [14, 31, 31]), .3, 1600)*np.clip(T(2.1)/.5, 0, 1), 1.05, 3.2)), .7); save('GenLoop', loop(eng(4.6, 31, .22, 1700), .6), .62, isloop=True); save('TruckLoop', loop(eng(4.6, 47, .15, 900)+.3*np.sin(2*np.pi*47*T(4.6)), .6), .62, isloop=True)
    save('GateOpen', room(bp(saw(np.interp(T(2.4), [0, .6, 1.4, 2.4], [330, 520, 410, 610])*(1+.03*smooth(2.4, 40, -1)), 14, .7), 400, 4200)*(.2+.8*smooth(2.4, 5)**2)*np.sin(np.pi*T(2.4)/2.4)**.5+at(c(260, 13, .4)*2, 2.0, 2.4)[:int(2.4*SR)], 1.4, .35), .55); save('ChainRattle', sum(at(c(g.uniform(1800, 4200), g.uniform(70, 160)), g.uniform(0, .55), .8)*g.uniform(.3, 1) for _ in range(20)), .5); save('Door', room(bp(saw(np.interp(T(.9), [0, .9], [150, 260])*(1+.05*smooth(.9, 50, -1)), 16, .7), 300, 2500)*np.sin(np.pi*T(.9)/.9), .8, .3), .35)
def radio():
    st = lambda d: bp(nz(d), 500, 3200)*(.6+.4*smooth(d, 30)); save('RadioStatic', loop(st(3.6)+.1*np.sin(2*np.pi*1000*T(3.6))*smooth(3.6, 2)**3, .5), .35, isloop=True); save('RadioOpen', pad(st(.16)*env(.16, .003, .08), at(np.sin(2*np.pi*1450*T(.06))*.4, .03, .25)), .4)
    for i, l in enumerate(LINES): v = speak(l); v = np.tanh(v*2.6/np.abs(v).max()); d = len(v)/SR; fade = np.resize(.75+.25*smooth(d, 3.5), len(v)); save(f'RadioVoice_{i}', bp(bp(v, 420, 2900), 420, 2900)*fade+.11*np.resize(st(d), len(v)), .5)
# A small talking machine: each sound is a set of three resonances fed by a buzz (voice) or by hiss. Behind a radio's narrow band and static it is just about understandable, and the words are always on screen.
#        f1   f2    f3   length voice hiss-centre hiss
PH = dict(iy=(280, 2250, 2900, .12, 1), ih=(400, 1920, 2560, .08, 1), eh=(550, 1770, 2490, .10, 1), ae=(680, 1660, 2430, .13, 1), aa=(730, 1090, 2440, .13, 1), ao=(570, 860, 2410, .13, 1), uh=(440, 1020, 2240, .08, 1), uw=(310, 900, 2240, .12, 1), ah=(620, 1190, 2390, .08, 1), ax=(500, 1450, 2450, .05, .9), er=(480, 1330, 1680, .12, 1), oh=(480, 900, 2350, .09, 1),
          w=(300, 650, 2200, .06, .8), l=(360, 1150, 2650, .06, .8), r=(330, 1100, 1560, .06, .8), y=(270, 2250, 3000, .05, .8), m=(250, 1050, 2200, .07, .55), n=(250, 1500, 2500, .06, .55), ng=(250, 2000, 2700, .08, .5),
          s=(300, 1700, 2600, .10, 0, 2850, .5), z=(280, 1700, 2600, .08, .5, 2800, .3), sh=(300, 1800, 2500, .10, 0, 2300, .6), f=(300, 1200, 2400, .08, 0, 1700, .22), th=(320, 1400, 2550, .07, .1, 1900, .18), dh=(300, 1400, 2550, .04, .7, 1900, .1), hh=(500, 1500, 2500, .05, .1, 1300, .28), v=(280, 1100, 2300, .05, .6, 1600, .1),
          p=(300, 900, 2300, .06, -1, 1000, .5), b=(280, 900, 2300, .05, -1, 800, .3), t=(300, 1750, 2650, .06, -1, 2700, .7), d=(280, 1700, 2600, .05, -1, 2400, .4), k=(300, 1900, 2500, .07, -1, 1800, .65), g=(280, 1800, 2400, .05, -1, 1600, .4), ch=(300, 1800, 2500, .10, -1, 2400, .7), jh=(280, 1800, 2500, .08, -1, 2200, .5), _=(400, 1400, 2450, .10, 0), __=(400, 1400, 2450, .38, 0))
LINES = ("l oh* uw __ h:hh uw* z _ aa n dh ax h:hh aa* l oh uw p aa* ih n s eh* t __ dh ae* t t r eh* ih l k l oh* uw z d ae t d ah* s k",
         "t eh* ih k dh ax g eh* ih t k iy* ae n d dh ax r eh* ih d iy oh* aa f dh ax jh eh* n er eh ih t er __ g eh* t t ax dh ax t r eh* ih l h:hh eh d __ aa* ih m aa n m aa ih w eh* ih",
         "aa* ih k ae n s iy* y ao r l aa* ih t __ s t eh* ih b aa ih dh ax g eh* ih t _ ae n d h:hh oh* uw l d aa* n",
         "g eh* t ih* n __ y ao r ao* l r aa* ih t n aa* uh",
         "dh eh* n hh eh* ih l w ah* z ax n t l aa* ih ih ng __ hh iy w eh n t ah* p ih n aa k t oh* b er __ ae n d n eh* v er s aa* ih n d aa* uh t",
         "hh eh* ih l k ae* m p t jh ah s t ao* f dh ax t r eh* ih l __ p ae s t dh ax m ae* s t __ s iy* ih f hh iy l eh* f t eh n iy th ih ng",
         "s t aa* p __ d oh* n t t eh* ih k dh ae t r oh* uh d __ dh ax b r ih* jh ih z g ao* n",
         "n oh* uh b aa d iy k ae n r iy* ch y uw b ax f ao r d eh* ih l aa ih t",
         "ih f dh oh z t eh* ih p s w er* k __ dh ax m ae* s t s p iy* k er z r iy* ch dh ax hh oh* l v ae* l iy",
         "aa ih k ae n hh iy* r b er* d z __ k iy* p ih t p l eh* ih ih ng",
         "s ah* n z ah* p __ w iy g aa* t ax t r ah* k ax k r ao* s dh ax f ao* r d __ k ah m d aa* uh n t uw dh ax g eh* ih t",
         "w iy f aa* uh n d hh eh* ih l z p ae* k ah n d er dh ax b r ih* jh __ hh iy n ih* r l iy m eh* ih d ih t",
         "hh aa* l oh uw p aa* ih n __ dh ih s ih z k oh* uh l __ aa* ih m s t ih* l ae t dh ax f ao* r d __ hh uw* z d r aa* ih v ih ng m aa* ih t r ah* k")
def speak(line, rate=1.12):
    seg = []; seq_ = [q.split(':')[-1] for q in line.split()]; fr, amp, hs, hc, f0 = [], [], [], [], []; step = .005; n = len(seq_)
    for i, q in enumerate(seq_):
        st_ = q.endswith('*'); q = q.rstrip('*'); f1, f2, f3, d, vo, *h = PH[q]; k = max(4, int(d*rate*(1.35 if st_ else 1.)/step)); last = i == n-1 or seq_[i+1] == '__'; k = int(k*(1.5 if last and vo > 0 else 1)); pitch = 132-26*i/n+(20 if st_ else 0)-(16 if last else 0)
        for j in range(k):
            t = j/k; burst = vo == -1; fr.append((f1, f2, f3)); amp.append((vo*(1.25 if st_ else 1.) if vo > 0 else 0.)); hs.append(0. if not h else h[1]*((t > .55)*(1.6-1.2*t) if burst else 1.)); hc.append(h[0] if h else 1500.); f0.append(pitch)
    sm_ = lambda x, w: np.convolve(np.pad(x, w, mode='edge'), np.hanning(2*w+3)[1:-1]/np.hanning(2*w+3)[1:-1].sum(), 'same')[w:-w]
    F = np.array(fr, float); F = np.stack([sm_(F[:, i], 5) for i in range(3)], 1); A, H, HC, P0 = sm_(np.array(amp), 3), sm_(np.array(hs), 1), np.array(hc), sm_(np.array(f0, float), 14); m = len(A); N = int(m*step*SR); up = lambda x: np.interp(np.arange(N)/(step*SR), np.arange(m), x)
    f = up(P0)*(1+.012*np.interp(np.arange(N), np.arange(0, N+900, 900), g.uniform(-1, 1, len(np.arange(0, N+900, 900))))); ph = np.cumsum(f)/SR; src = -np.diff(np.maximum(0, np.sin(np.pi*np.minimum(1, (ph % 1)/.62)))**2, prepend=0)*60+.02*g.standard_normal(N); src = src*up(A); hiss = g.standard_normal(N)*up(H); y = np.zeros(N); B = (70, 95, 140); G = (.8, 1., .6)
    for i in range(3):  # resonators whose pitch glides with the speech
        z1 = z2 = 0.; w = up(F[:, i]); r = math.exp(-math.pi*B[i]/SR); c1 = 2*r*np.cos(2*np.pi*w/SR); o = np.empty(N); x = (src if i == 0 else hp(src, [0, 900, 1900][i], 3))*(1-r)*2  # the upper two would otherwise be drowned by the lowest
        for t in range(N): v = x[t]+c1[t]*z1-r*r*z2; z2 = z1; z1 = v; o[t] = v
        y += o/max(np.abs(o).max(), 1e-9)*G[i]
    z1 = z2 = 0.; r = math.exp(-math.pi*700/SR); c1 = 2*r*np.cos(2*np.pi*up(HC)/SR); o = np.empty(N)
    for t in range(N): v = hiss[t]+c1[t]*z1-r*r*z2; z2 = z1; z1 = v; o[t] = v
    return y+o/max(np.abs(o).max(), 1e-9)*.5
def beasts():  # their steps and blows; voices.py makes what comes out of their throats
    def growl(d, f0, f1, fs, rough=.6, br=.35): f = np.linspace(f0, f1, int(d*SR))*(1+.05*smooth(d, 22, -1)); s = saw(f, 34, .75)*(1+rough*np.sin(2*np.pi*np.cumsum(f*.5)/SR))*(1+.5*rough*smooth(d, 45, -1)); return formant(s, fs)+formant(nz(d), fs)*br*3
    E = lambda d, a, r: np.clip(T(d)/a, 0, 1)*np.clip((d-T(d))/r, 0, 1)
    for i in range(3): save(f'Crawler_Step_{i}', pad(bp(nz(.04), 900, 6000)*np.exp(-T(.04)*130)*.7, np.sin(2*np.pi*88*T(.08))*np.exp(-T(.08)*55)*.6), .4)
    for i in range(3): save(f'Night_Step_{i}', lp(nz(.07), 1500)*env(.07, .008, .02), .28)
    for i in range(3): save(f'Moth_Step_{i}', lp(nz(.34), 420+80*i)*np.sin(np.pi*np.clip(T(.34)/.3, 0, 1))**1.4+.12*bp(nz(.34), 900, 3000)*env(.34, .1, .07), .62)
    lo_ = lambda f0, f1, d: np.sin(2*np.pi*np.cumsum(np.linspace(f0, f1, int(d*SR)))/SR)
    for i in range(3): save(f'Sasq_Step_{i}', pad(np.sin(2*np.pi*np.cumsum(np.linspace(66, 28, int(.34*SR)))/SR)*np.exp(-T(.34)*11)*1.4, lp(nz(.12), 900)*env(.12, .003, .03)*.7, sum(at(bp(nz(.02), 1200, 6000)*np.exp(-T(.02)*200)*.3, g.uniform(.01, .15), .4) for _ in range(9))), .85)
    # what he does to the ground, to his own chest, and to the trees
    lo = lambda f0, f1, d, k: np.sin(2*np.pi*np.cumsum(np.linspace(f0, f1, int(d*SR)))/SR)*np.exp(-T(d)*k)
    save('Sasq_Beat', room(pad(lo(118, 74, .22, 19)*1.3, lp(nz(.09), 1400)*env(.09, .002, .02)*.9, at(lo(236, 160, .10, 38)*.35, 0, .22)), .7, .22, 2400), .72)
    save('Sasq_Slam', room(pad(lo(58, 21, .9, 4.6)*1.6, lp(nz(.5), 700)*env(.5, .003, .12)*1.2, sum(at(bp(nz(.05), 500, 4500)*np.exp(-T(.05)*90)*g.uniform(.1, .45), g.uniform(.03, .7), .95) for _ in range(34))), 1.5, .30, 2200), .93)
    save('TreeBreak', room(pad(sum(at(bp(nz(.05), 700, 7000)*np.exp(-T(.05)*g.uniform(70, 160))*g.uniform(.3, 1.2), q, 1.9) for q in np.sort(g.uniform(0, .5, 26)**1.4)), at(lo(160, 60, .4, 9)*.8, .05, 1.9), at(bp(nz(1.0), 900, 6500)*env(1.0, .45, .2)*.40, .35, 1.9), at(lo(70, 34, .4, 9)*1.0+lp(nz(.4), 1800)*env(.4, .004, .1)*.7, 1.0, 1.9)), 1.6, .30, 4200), .86)
    save('RockThrow', bp(nz(.7), 180, 1500)*np.sin(np.pi*np.clip(T(.7)/.7, 0, 1))**2*(1+.5*np.sin(2*np.pi*7*T(.7))), .55)
    save('Banish', room(pad(bp(nz(1.8), 200, 2200)*env(1.8, .5, .5), osc(np.linspace(220, 55, int(1.8*SR)))*env(1.8, .2, .6)*.6), 2.2, .5, 2500), .55)
def dawn():
    """the dawn chorus Hale taped, and a generator giving out"""
    wav = lambda n: (lambda w: np.frombuffer(w.readframes(w.getnframes()), '<i2')/32768.)(wave.open(f'{ROOT}/RawAssets/audio/{n}.wav')); B = {k: wav('Bird_'+k) for k in ('Robin', 'Cardinal', 'Chickadee', 'Bluebird', 'Goldfinch', 'Junco', 'BlueJay')}; r = np.random.default_rng(21)
    def chorus(d, n, wet): 
        o = np.zeros(int((d+6)*SR))
        for i in range(n): x = B[r.choice(list(B), p=(.26, .17, .12, .20, .11, .08, .06))]; sp = r.uniform(.94, 1.07); x = np.interp(np.arange(0, len(x)-1, sp), np.arange(len(x)), x); far = r.uniform(0, 1); x = lp(x, 9000-5500*far)*(1-.72*far); s = int(r.uniform(0, d)*SR); m = min(len(x), len(o)-s); o[s:s+m] += x[:m]
        o[:len(o)-int(d*SR)] += o[int(d*SR):]; return room(o[:int(d*SR)], 2.2, wet, 5200)[:int(d*SR)]
    c = chorus(30, 64, .55); save('Amb_Dawn', loop(c+.02*bp(nz(30), 1500, 7000)*np.abs(c).max(), 3), .55, isloop=True)
    # out of four horns on a mast: no bass, no air, a little wow, and the hillsides answering
    h = chorus(24, 52, .15); h = np.interp(np.arange(len(h))+170*np.sin(2*np.pi*.55*T(24)[:len(h)]), np.arange(len(h)), h); h = np.tanh(bp(h/np.abs(h).max()*2.2, 520, 4600))+.012*bp(nz(24), 700, 4200)[:len(h)]; dl = lambda q, a, f: np.roll(lp(q, f), int(a*SR)); h = h+.36*dl(h, .42, 2300)+.20*dl(h, .81, 1500)+.10*dl(h, 1.33, 1000); save('TapeMast', h, .72, isloop=True)
    q = chorus(7, 13, .1)[:int(6.2*SR)]; q = np.tanh(bp(q/np.abs(q).max()*2., 420, 5200))+.02*bp(nz(6.2), 900, 5000)[:len(q)]; t = T(6.2)[:len(q)]; sp = np.interp(t, [0, .35, 5.5, 6.2], [.35, 1, 1, .25]); ph = np.cumsum(sp); q = np.interp(ph, np.arange(len(q)), q)*np.clip(t/.15, 0, 1)*np.clip((6.2-t)/.5, 0, 1); save('TapeSong', pad(at(bp(nz(.05), 900, 3500)*np.exp(-T(.05)*110)*.7, 0, .1), q), .72)
    f = np.interp(T(3.6), [0, .5, .9, 1.4, 1.9, 3.0, 3.6], [31, 24, 30, 17, 22, 7, 3]); p = np.cumsum(f)/SR; x = np.exp(-(p % 1)*7)*np.sin(2*np.pi*(p % 1)*3.2)*(1+.5*smooth(3.6, 14, -1))*np.interp(T(3.6), [0, 2.6, 3.4, 3.6], [1, .8, .2, 0]); save('GenDie', pad(lp(x, 1500), at(np.sin(2*np.pi*np.cumsum(np.linspace(90, 40, int(.25*SR)))/SR)*np.exp(-T(.25)*16)*1.3, 3.1, 3.7), at(hp(nz(.9), 1500)*env(.9, .05, .3)*.10, 2.8, 3.7)), .75)
def body():
    save('Hurt', pad(np.sin(2*np.pi*np.cumsum(np.linspace(130, 42, int(.25*SR)))/SR)*np.exp(-T(.25)*17)*1.5, lp(nz(.1), 2200)*env(.1, .002, .03), at(formant(saw(np.linspace(165, 120, int(.3*SR)), 20, .8), [(600, 1), (1150, .6), (2500, .2)])*env(.3, .03, .1)*.7, .05, .5)), .74); b = lambda a: np.sin(2*np.pi*np.cumsum(np.linspace(72, 40, int(.16*SR)))/SR)*np.exp(-T(.16)*24)*a; save('Heartbeat', pad(at(b(1), 0, .85), at(b(.75), .24, .85)), .72, isloop=True)
    br = np.concatenate([bp(nz(.85), 500, 2600)*np.sin(np.pi*T(.85)/.85)**1.2, np.zeros(int(.12*SR)), bp(nz(.95), 350, 1700)*np.sin(np.pi*T(.95)/.95)**1.2*1.2, np.zeros(int(.2*SR))]); save('Breath', np.concatenate([br, br*.93]), .3, isloop=True); save('Death', room(pad(np.sin(2*np.pi*np.cumsum(np.linspace(95, 26, int(1.6*SR)))/SR)*env(1.6, .01, .6)*1.4, lp(nz(.5), 800)*env(.5, .005, .12), at(bp(nz(2.2), 100, 700)*env(2.2, .9, .5)*.6, .2, 2.6)), 2.6, .5, 1500), .84)
    for i in range(3): save(f'Snap_{i}', room(pad(bp(nz(.05), 900, 6500)*np.exp(-T(.05)*120)*1.2, at(bp(nz(.05), 700, 5000)*np.exp(-T(.05)*150)*.7, .035+.02*i, .2)), 1.3, .35), .55)
def ambience():
    d = 24; w = lambda lo, hi, r: bp(nz(d), lo, hi)*(.35+.65*smooth(d, r)**1.5); day = w(150, 900, .35)*.55+w(1500, 7000, .5)*.16
    for i in range(20): f = g.uniform(2400, 6200); n = g.integers(2, 6); s = seq([(note(f*g.uniform(.85, 1.15), f*g.uniform(.85, 1.2), g.uniform(.05, .16)), g.uniform(.09, .22)) for _ in range(n)]); day = pad(day, at(lp(room(s, 1.4, .8), 7000)*g.uniform(.012, .05), g.uniform(.5, 20.5), d))[:int(d*SR)]
    ins = bp(nz(d), 5200, 7600)*(.5+.5*np.sin(2*np.pi*23*T(d)))*smooth(d, .4)**2*.03; save('Amb_Day', loop(day+ins, 2.5), .42, isloop=True)
    n = w(60, 380, .28)*1.3+w(700, 2600, .4)*.10; cr = sum(np.sin(2*np.pi*f*T(d))*(np.sin(2*np.pi*r*T(d)) > .55)*(np.sin(2*np.pi*(1/q)*T(d)+p) > .1) for f, r, q, p in ((4350, 31, 3.1, 0), (4720, 27, 4.7, 2)))*.010; ck = sum(at(bp(saw(np.linspace(80, 105, int(1.1*SR))*(1+.05*smooth(1.1, 30, -1)), 14, .7), 200, 1400)*np.sin(np.pi*T(1.1)/1.1)*.16, s, d) for s in (4.2, 13.8, 18.6)); save('Amb_Night', loop(n+cr+ck, 2.5), .5, isloop=True); save('Amb_Silence', loop(w(40, 200, .25)+w(300, 900, .3)*.05, 2.5), .34, isloop=True)
def music():
    d = 32; t = T(d); tone = lambda f, a=1, det=.0035: a*(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*(1+det)*t+1)+.4*np.sin(2*np.pi*f*2*t+2)+.15*np.sin(2*np.pi*f*3.003*t))
    lo = tone(41.2)+tone(43.65, .55)*smooth(d, .16)+tone(61.7, .4)*smooth(d, .2)+bp(nz(d), 90, 300)*.5*smooth(d, .3); save('Mus_Dread', loop(room(lp(lo, 420), 2, .4, 800)[:int(d*SR)], 3), .55, isloop=True)
    v = sum(tone(f, .5, .006)*smooth(d, .3, .2, 1)*(1+.3*np.sin(2*np.pi*(5+i*.3)*t)) for i, f in enumerate((311, 329.6, 349.2, 466))); save('Mus_Tension', loop(room(lp(hp(v, 220), 2600), 3, .7, 3000)[:int(d*SR)], 3), .36, isloop=True)
    bpm = 132; bt = 60/bpm; bars = 8; D = bars*4*bt; p = np.zeros(int((D+2)*SR)); 
    def hit(s, x): i = int(s*SR); p[i:i+len(x)] += x[:len(p)-i]
    for b in range(bars*4):
        hit(b*bt, np.sin(2*np.pi*np.cumsum(np.linspace(96, 38, int(.3*SR)))/SR)*np.exp(-T(.3)*12)*(1 if b % 4 in (0, 3) else .55)); 
        if b % 2: hit(b*bt+bt/2, lp(nz(.12), 1400)*env(.12, .002, .03)*.5)
        for k in range(4): hit(b*bt+k*bt/4, bp(nz(.03), 3000, 9000)*np.exp(-T(.03)*190)*(.22 if k else .4))
        f = [55, 55, 58.27, 51.91][(b//8) % 4]; hit(b*bt, lp(saw(np.full(int(bt*.9*SR), f), 16, .8), 520)*env(bt*.9, .01, .16)*.42)
    n = int(D*SR); y = p[:n]; y[:len(p)-n] += p[n:]; save('Mus_Chase', y, .62, isloop=True)
    d = 36; o = np.zeros(int((d+4)*SR)); ch = [(220, 261.6, 329.6), (174.6, 261.6, 349.2), (196, 246.9, 392), (164.8, 246.9, 329.6)]
    def pl(s, f, a): x = (np.sin(2*np.pi*f*T(4))+.4*np.sin(4*np.pi*f*T(4))*np.exp(-T(4)*2)+.12*np.sin(6*np.pi*f*T(4))*np.exp(-T(4)*5))*env(4, .006, 1.1)*a; i = int(s*SR); o[i:i+len(x)] += x[:len(o)-i]
    for b in range(12): c = ch[b % 4]; pl(b*3, c[0]/2, .6); [pl(b*3+.75*(k+1)*1.0*.9, c[[0, 1, 2, 1][(k+b) % 4]]*(2 if (k+b) % 5 == 0 else 1), .34) for k in range(3)]
    y = lp(o, 2400); n = int(d*SR); z = y[:n]; z[:len(y)-n] += y[n:]; z = fftconvolve(z, (lambda r: r/np.sqrt((r**2).sum()))(lp(nz(2.4), 2500)*np.exp(-T(2.4)*2)))[:n]*.4+z; save('Mus_Safe', z, .42, isloop=True)
    save('Mus_Menu', loop(room(lp(sum(tone(f, a)*smooth(32, .2, .25, 1) for f, a in ((55, .8), (82.4, .5), (110, .35), (130.8, .22), (164.8, .14))), 1200), 3, .5, 1500)[:int(32*SR)], 3), .45, isloop=True)
    save('Sting', room(pad(sum(osc(np.full(int(2.2*SR), f*1.))*env(2.2, .005, .7) for f in (233, 247, 330, 349, 466))*.5, np.sin(2*np.pi*np.cumsum(np.linspace(120, 30, int(1.4*SR)))/SR)*env(1.4, .004, .4)*2), 2.6, .5, 4000), .74); save('Win', room(sum(at(note(f, f, 2.4, 1, .2)*env(2.4, .02, .9), s, 5) for f, s in ((220, 0), (261.6, .35), (329.6, .7), (440, 1.05), (523.2, 1.6), (659.2, 2.1)))*.6, 3, .6, 3000), .5); save('Lose', room(sum(at(note(f, f*.97, 2.8, 1, .3)*env(2.8, .05, 1.1), s, 5) for f, s in ((220, 0), (207.6, .5), (164.8, 1.0), (103.8, 1.6))), 3, .6, 2000), .5)
def ui():
    save('UI_Click', pad(bp(nz(.03), 900, 4000)*np.exp(-T(.03)*200), np.sin(2*np.pi*420*T(.05))*np.exp(-T(.05)*80)*.5), .32); save('UI_Hover', bp(nz(.02), 1500, 5000)*np.exp(-T(.02)*260), .12); save('UI_Back', pad(bp(nz(.03), 600, 2500)*np.exp(-T(.03)*170), np.sin(2*np.pi*290*T(.06))*np.exp(-T(.06)*70)*.5), .3); save('UI_Good', pad(at(note(880, 880, .1, 1, .1), 0, .4), at(note(1318, 1318, .18, 1, .1), .09, .4)), .28); save('Page', bp(nz(.32), 1200, 8000)*env(.32, .12, .06), .35); save('Objective', room(pad(at(note(392, 392, .3, 1, .15), 0, 1), at(note(587, 587, .5, 1, .15), .16, 1)), 1.2, .4), .32)
if __name__ == '__main__':  # name a group to remake only that one
    import sys
    for f in (birds, steps, gear, radio, dawn, beasts, body, ambience, music, ui, more_birds, storm):
        if len(sys.argv) < 2 or f.__name__ in sys.argv: f(); print(f.__name__)
