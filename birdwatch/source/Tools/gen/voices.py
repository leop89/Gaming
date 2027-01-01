"""The creatures' voices, built from recordings (CC0, see CREDITS.txt): bears, and people making monster noises. A short recording becomes a
long call by re-laying it in overlapping grains, each at its own pitch, so the throat in it survives; then layers, breath and the wood's echo."""
import subprocess, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from audio import *
V_ = ROOT+'/RawAssets/voices/'; G = np.random.default_rng(91)
def rec(n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{V_}{n}.flac', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout; x = np.frombuffer(r, 'f4').astype(float); e = np.convolve(np.abs(x), np.ones(400)/400, 'same'); k = np.where(e > e.max()*.04)[0]; x = x[k[0]:k[-1]]; return x/np.abs(x).max()
def lay(x, d, pitch=1., grain=.085, over=5, jit=.012, a=.05, b=.95):
    """x, made to last d seconds: read from fraction a to b of it, at a pitch that may change (number or list of points over time)"""
    n = int(d*SR); w = int(grain*SR); hop = w//over; o = np.zeros(n+2*w); win = np.hanning(w); pt = np.atleast_1d(pitch); f = lambda t: np.interp(t, np.linspace(0, 1, len(pt)), pt); prev = None
    for i in range(0, n, hop):
        t = i/n; p = f(t); need = int(w*p)+2; c = (a+(b-a)*t)*(len(x)-need-1)+G.normal(0, jit*SR); c = int(np.clip(c, 0, max(0, len(x)-need-1)))
        if prev is not None:  # slide a little to where the waves meet, or the voice goes hoarse
            q = np.arange(max(0, c-280), min(len(x)-need-1, c+280), 8)
            if len(q) > 1: m = np.stack([np.interp(np.arange(0, w-hop, 6)*p+s, np.arange(len(x)), x) for s in q]); r = prev[hop::6][:m.shape[1]]; m = m[:, :len(r)]; c = int(q[(m@r/(np.linalg.norm(m, axis=1)+1e-6)).argmax()])
        g_ = np.interp(np.arange(w)*p+c, np.arange(len(x)), x); prev = g_; o[i:i+w] += g_*win
    o = o[w//2:w//2+n]/(over/2); return o/(np.abs(o).max()+1e-9)
def shape(d, *pts): p = np.array(pts, float); s = np.interp(T(d)/d, p[:, 0], p[:, 1]); k = int(.012*SR); return np.convolve(np.pad(s, k, mode='edge'), np.hanning(2*k+1)/k, 'same')[k:k+len(s)]
def mix(d, *L): o = np.zeros(int(d*SR)); [o.__iadd__(np.pad(x[:len(o)], (0, max(0, len(o)-len(x))))*g_) for x, g_ in L]; return o
def warm(x, k=2.): return np.tanh(x*k)/np.tanh(k)
def lungs(d, hz, q=.5): x = lay(rec('breath_02'), d, .42, .11)*.6+bp(nz(d), hz*(1-q), hz*(1+q))*2.2; return x/np.abs(x).max()
def wood(x, d=2.6, wet=.4, bright=1900):
    """trees give a call back in pieces, late and dull"""
    n = int((d+.1)*SR); h = np.zeros(n); t = np.sort(.03+G.exponential(d/4, 90)); t = t[t < d]; h[(t*SR).astype(int)] = G.normal(0, 1, len(t))*np.exp(-t*3.2/d); h = lp(h, bright)+lp(nz(d+.1), bright*.7)[:n]*np.exp(-np.arange(n)/SR*5/d)*.05; h /= np.sqrt((h**2).sum()); y = fftconvolve(x, h); return pad(x, y*wet)
def flutter(d, hz, k): t = T(d); return 1-k+k*(.5+.5*np.sin(2*np.pi*np.cumsum(hz*(1+.25*smooth(d, 9, -1)))/SR))**1.5
def bigfoot():
    d = 2.6; g_ = mix(d, (lay(rec('grunt_09'), d, [.62, .55, .5], .13), 1.), (lay(rec('monster-3'), d, [.55, .48], .10), .55), (lay(rec('bear_02'), d, [.30, .26], .12), .45), (lungs(d, 420), .22)); save('Sasq_Growl', wood(warm(g_*flutter(d, 17, .45), 1.8)*shape(d, (0, 0), (.12, .8), (.45, 1), (.7, .75), (1, 0)), 1.6, .22, 1500), .80)
    d = 3.4; r = mix(d, (lay(rec('monster_roar'), d, [.95, 1.12, .9, .7], .12, a=.10, b=.60), 1.), (lay(rec('bear_02'), d, [.40, .52, .46, .30], .10), .85), (lay(rec('roar_05'), d, [.62, .85, .70, .5], .10), .75), (lay(rec('monster-1'), d, [.8, 1., .7], .10), .45), (lungs(d, 1100, .8), .06)); s = osc(np.interp(T(d)/d, [0, .2, 1], [44, 58, 30]))*.55
    save('Sasq_Shriek', wood((warm(r*flutter(d, 24, .30), 1.9)+s)*shape(d, (0, 0), (.05, .75), (.18, 1), (.45, .92), (.72, .5), (1, 0)), 3.4, .5, 2300), .97)
    d = .95; r = mix(d, (lay(rec('bear_02'), d, [.62, .48, .4], .07), 1.), (lay(rec('roar_04'), d, [.7, .5], .08), .8), (lay(rec('attack_01'), d, [.7, .55], .06), .5), (lungs(d, 900, .8), .10)); save('Sasq_Attack', warm(r, 1.9)*shape(d, (0, 0), (.06, 1), (.4, .85), (1, 0)), .9)
    d = 1.5; r = mix(d, (lay(rec('bear_01'), d, [.62, .70, .44, .34], .09), .8), (lay(rec('roar_05'), d, [.9, .7, .5], .09), .9), (lay(rec('human_06'), d, [.55, .42], .09), .5)); save('Sasq_Hurt', wood(warm(r*flutter(d, 20, .3), 2.2)*shape(d, (0, 0), (.05, 1), (.35, .8), (1, 0)), 2., .32), .86)
    # what you hear long before you see him
    def lung(d, hz, up): return lungs(d, hz, .55)*shape(d, (0, 0), (.55 if up else .16, 1), (.75 if up else .5, .7 if up else .55), (1, 0))
    b = np.concatenate([lung(1.25, 620, True)*.75, np.zeros(int(.12*SR)), lung(1.7, 330, False)+lay(rec('grunt_06'), 1.7, [.55, .45], .13)*shape(1.7, (0, 0), (.2, .20), (.7, .10), (1, 0))]); save('Sasq_Breath_0', b, .62)
    b = np.concatenate([lung(.8, 700, True)*.6, np.zeros(int(.06*SR)), lung(1.1, 360, False), np.zeros(int(.25*SR)), lung(.7, 640, True)*.5, lung(1.4, 300, False)*.8]); save('Sasq_Breath_1', b, .58)
    for i, (n, p) in enumerate((('snore_02', .62), ('grunt_07', .5))): d = .55; save(f'Sasq_Huff_{i}', mix(d, (lay(rec(n), d, [p, p*.8], .06), .8), (lungs(d, 520, .7), .8))*shape(d, (0, 0), (.1, 1), (.45, .45), (1, 0)), .7)
    # a call across the valley: up, held, let go. Far away, so mostly echo
    for i, (d, c) in enumerate(((2.3, [.36, .40, .62, .70, .69, .60]), (3.1, [.42, .46, .50, .74, .78, .52, .40]))):
        v = mix(d, (lay(rec('human_03'), d, c, .10, 5, .006, .25, .6), 1.), (lay(rec('human_07'), d, [q*1.18 for q in c], .10, 5, .006, .3, .6), .5), (lay(rec('bear_01'), d, [q*.92 for q in c], .10), .35)); v = lp(v*shape(d, (0, 0), (.18, .5), (.45, 1), (.8, .8), (1, 0)), 1500); save(f'Sasq_Whoop_{i}', wood(v, 4.2, 1.15, 1300), .8)
    def knock(k): d = .5; t = T(d); m = sum(a*np.sin(2*np.pi*f*k*t+q)*np.exp(-t*r) for f, a, r, q in ((196, 1., 19, 0), (437, .8, 30, 1), (811, .5, 46, 2), (1430, .28, 70, 0), (2380, .12, 110, 1))); return m+bp(nz(d), 700, 5200)*np.exp(-t*240)*1.4
    for i, tm in enumerate(((0,), (0, .62), (0, .48, 1.02))): x = sum(at(knock(1+.02*G.normal())*G.uniform(.8, 1.), s, tm[-1]+.6) for s in tm); save(f'Sasq_Knock_{i}', wood(lp(x, 3600), 2.8, .75, 2100), .86)
    d = 3.; order = ['human_02', 'human_06', 'misc', 'human_05', 'grunt_08', 'human_08', 'human_01']; o = np.zeros(int(d*SR)); s = 0.
    for n in order:
        if n == 'misc': s += .16; continue
        q = G.uniform(.26, .44); x = lay(rec(n), q, [G.uniform(.36, .46), G.uniform(.30, .40)], .07, a=.05, b=.7)*shape(q, (0, 0), (.2, 1), (.7, .8), (1, 0)); i = int(s*SR); o[i:i+len(x)] += x[:len(o)-i]; s += q*G.uniform(.8, 1.02)
    save('Sasq_Mutter', wood(lp(o, 1500)+lungs(d, 380)*.10, 1.6, .3, 1400), .66)
def crawler():
    def rattle(d, f0, f1, tone, p):
        """single slow clicks of a dry throat, each one a scrap of a real voice"""
        x = rec(tone); o = np.zeros(int((d+.2)*SR)); t = 0.
        while t < d: f = np.interp(t/d, [0, 1], [f0, f1])*G.lognormal(0, .16); L = int(.045*SR); c = int(G.uniform(.2, .7)*(len(x)-L*2)); g_ = np.interp(np.arange(L)*p*G.uniform(.94, 1.06)+c, np.arange(len(x)), x)*np.exp(-np.arange(L)/SR*95); i = int(t*SR); o[i:i+L] += g_*G.uniform(.6, 1.); t += 1/f
        return o[:int(d*SR)]/np.abs(o).max()
    d = 2.1; save('Crawler_Growl', wood((rattle(d, 13, 27, 'human_02', .75)+.55*rattle(d, 9, 21, 'monster_15', .8)+.25*lungs(d, 1500, .6)*shape(d, (0, .2), (.7, 1), (1, .1)))*shape(d, (0, 0), (.15, .7), (.75, 1), (1, 0)), 1.4, .3, 2600), .66)
    d = 1.7; s = mix(d, (lay(rec('human_04'), d, [.9, 1.25, 1.35, 1.05], .07), 1.), (lay(rec('human_08'), d, [.8, 1.1, 1.2, .8], .07), .8), (lay(rec('monster_17'), d, [.9, 1.1, .8], .07), .5), (rattle(d, 60, 38, 'human_02', .9), .35)); save('Crawler_Shriek', wood(warm(s*flutter(d, 31, .35), 2.)*shape(d, (0, 0), (.04, .8), (.3, 1), (.7, .7), (1, 0)), 2.6, .45, 3400), .76)
    d = .62; save('Crawler_Attack', warm(mix(d, (lay(rec('human_08'), d, [1.0, .7], .06), 1.), (lay(rec('attack_02'), d, [.8, .6], .06), .7), (lay(rec('monster_16'), d, [.8, .6], .05), .5)), 2.2)*shape(d, (0, 0), (.08, 1), (.5, .7), (1, 0)), .76)
    d = 1.; save('Crawler_Hurt', wood(warm(mix(d, (lay(rec('die_02'), d, [1.1, .7], .07), 1.), (lay(rec('human_04'), d, [1.3, .75], .07), .8)), 1.8)*shape(d, (0, 0), (.05, 1), (.5, .7), (1, 0)), 1.6, .3, 3000), .7)
def nightcrawler():
    bugs = ['bug_05', 'bug_06', 'bug_08', 'bug_10', 'bug_11', 'bug_12', 'bug_13']; B = [rec(b) for b in bugs]
    def chatter(d, rate, lo, hi):
        o = np.zeros(int((d+.6)*SR)); t = 0.
        while t < d: x = B[G.integers(len(B))]; p = G.uniform(lo, hi); L = int(min(len(x)/p, .16*SR)); g_ = np.interp(np.arange(L)*p, np.arange(len(x)), x)*np.hanning(L)**.5; i = int(t*SR); o[i:i+L] += g_*G.uniform(.4, 1.); t += G.exponential(1/rate)+.018
        return o[:int(d*SR)]/np.abs(o).max()
    save('Night_Growl', wood(chatter(1.4, 14, .55, .85)*shape(1.4, (0, 0), (.2, 1), (.7, .8), (1, 0)), 1.2, .3, 4000), .52)
    d = 1.1; save('Night_Shriek', wood(mix(d, (chatter(d, 30, .9, 1.5), .8), (lay(rec('alien_09'), d, [.7, .95, .6], .05), .7), (lay(rec('human_04'), d, [1.7, 2.1, 1.5], .05), .5))*shape(d, (0, 0), (.06, 1), (.6, .8), (1, 0)), 1.6, .4, 5000), .58)
    d = .4; save('Night_Attack', mix(d, (chatter(d, 34, .7, 1.1), .8), (lay(rec('attack_03'), d, [.7, .5], .05), .9))*shape(d, (0, 0), (.06, 1), (.6, .7), (1, 0)), .62); d = .6; save('Night_Hurt', wood(mix(d, (lay(rec('alien_11'), d, [.8, .4], .05), 1.), (chatter(d, 20, .8, 1.2), .5))*shape(d, (0, 0), (.05, 1), (1, 0)), 1., .3, 4500), .54)
def mothman():
    d = 2.; save('Moth_Growl', wood(mix(d, (lay(rec('monster_20'), d, [.72, .6], .11), 1.), (lay(rec('monster_19'), d, [.5, .42], .09), .45))*flutter(d, 11, .6)*shape(d, (0, 0), (.2, .9), (.7, 1), (1, 0)), 1.8, .35, 2400), .64)
    d = 2.3; s = mix(d, (lay(rec('human_04'), d, [1.5, 2.1, 1.9, 1.3], .06), 1.), (lay(rec('human_08'), d, [1.55, 2.2, 1.95, 1.25], .06), .8), (lay(rec('monster_17'), d, [1.1, 1.5, 1.1], .06), .5), (lay(rec('bear_02'), d, [1.1, 1.5, 1.], .06), .4)); save('Moth_Shriek', wood(warm(s, 2.)*shape(d, (0, 0), (.06, .8), (.3, 1), (.65, .7), (1, 0)), 3.4, .6, 3800), .78)
    d = .85; save('Moth_Attack', pad(warm(mix(d, (lay(rec('human_08'), d, [1.5, 1.1], .05), 1.), (lay(rec('monster_16'), d, [1.1, .8], .05), .7)), 2.)*shape(d, (0, 0), (.06, 1), (.5, .7), (1, 0)), lp(nz(.7), 600)*env(.7, .2, .2)*1.2), .76); d = 1.2; save('Moth_Hurt', wood(warm(mix(d, (lay(rec('human_04'), d, [1.9, 1.1, .8], .06), 1.), (lay(rec('die_02'), d, [1.6, .9], .06), .7)), 1.8)*shape(d, (0, 0), (.05, 1), (.5, .6), (1, 0)), 2.2, .4, 3400), .7)
def wendigo():
    """a dry chest with wind in it, and a borrowed human voice that does not quite fit"""
    from audio import speak
    d = 2.8; g_ = mix(d, (lay(rec('human_02'), d, [.42, .36, .40], .12), 1.), (lay(rec('monster_19'), d, [.42, .36], .11), .55), (lungs(d, 700, .7)*shape(d, (0, .1), (.35, 1), (.6, .3), (1, .1)), .55)); save('Wend_Growl', wood(warm(g_*flutter(d, 14, .65), 1.7)*shape(d, (0, 0), (.2, .8), (.6, 1), (1, 0)), 2.2, .4, 1900), .74)
    # an elk's bugle gone wrong: climbs, breaks, falls into a roar
    d = 3.2; s = mix(d, (lay(rec('human_04'), d, [.55, .95, 1.55, 1.62, 1.5, .8, .5], .08), 1.), (lay(rec('human_07'), d, [.60, 1.02, 1.64, 1.72, 1.55, .8, .5], .08), .7), (lay(rec('monster_roar'), d, [.6, .7, .9, 1., .8, .6], .11, a=.1, b=.6)*shape(d, (0, .3), (.6, .4), (.8, 1), (1, .6)), .8), (lungs(d, 2400, .6), .10)); t = T(d); s += .22*np.sin(2*np.pi*np.cumsum(np.interp(t/d, [0, .25, .5, .7, 1], [420, 780, 1180, 1120, 380]))/SR+2.2*np.sin(2*np.pi*31*t))*shape(d, (0, 0), (.3, 1), (.65, .8), (.8, 0), (1, 0))
    save('Wend_Shriek', wood(warm(s*flutter(d, 27, .25), 1.9)*shape(d, (0, 0), (.08, .6), (.35, 1), (.75, .85), (1, 0)), 3.6, .6, 2900), .92)
    d = .8; save('Wend_Attack', warm(mix(d, (lay(rec('human_08'), d, [.75, .5], .06), 1.), (lay(rec('bear_02'), d, [.7, .5], .07), .8), (lungs(d, 1600, .7), .25)), 2.)*shape(d, (0, 0), (.06, 1), (.45, .8), (1, 0)), .86)
    d = 1.5; save('Wend_Hurt', wood(warm(mix(d, (lay(rec('die_02'), d, [.75, .5, .4], .08), 1.), (lay(rec('human_04'), d, [1.05, .7, .45], .08), .8), (lay(rec('monster-3'), d, [.7, .5], .09), .5)), 1.9)*shape(d, (0, 0), (.05, 1), (.45, .7), (1, 0)), 2.4, .4, 2600), .82)
    def borrowed(line, rate):
        v = speak(line, rate); v = v/np.abs(v).max(); d = len(v)/SR; o = v*1.
        for p, g__ in ((.90, .5), (.60, .75)): o = o+lay(v, d, p, .06, 5, .002, 0., 1.-(1-p)*0)[:len(o)]*g__
        b = lungs(len(o)/SR, 900, .7); return bp(o+.10*b[:len(o)], 180, 3000)
    save('Wend_Call_0', wood(borrowed('hh eh* l p __ m iy* __ oh* v er __ hh iy* r __ hh eh* l p __ m iy*', 1.35), 3.0, .45, 2100), .72); save('Wend_Call_1', wood(borrowed('k ah* m __ hh iy* r __ k ah* m __ hh iy* r', 1.5), 3.0, .45, 2100), .78)
    # hooves of bone and a dry stick giving way
    for i in range(3): d = .42; t = T(d); save(f'Wend_Step_{i}', pad(np.sin(2*np.pi*(92+9*i)*t)*np.exp(-t*30)*.9+bp(nz(d), 300, 1500)*np.exp(-t*60)*.7, sum(at(bp(nz(.015), 1800, 7000)*np.exp(-T(.015)*260)*.5, G.uniform(.01, .20), .42) for _ in range(6))), .66)
if __name__ == '__main__': [f() for f in (bigfoot, crawler, nightcrawler, mothman, wendigo) if len(sys.argv) < 2 or f.__name__ in sys.argv]
