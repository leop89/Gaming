"""Every sound but the creatures' throats, cut and mixed from real recordings: the US National Park Service, Wikimedia Commons (public domain),
Lavender's CC0 collection and a free gun sound pack. See CREDITS.txt. Name a group to remake only that one."""
import sys, os, subprocess, functools, glob, wave; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio as A; from audio import *
from scipy.signal import stft, istft, resample_poly
CC = os.environ.get('CC0', '/tmp/cc0/r/'); FM = os.environ.get('SND', '/tmp/fm/Sounds/'); GUN = os.environ.get('GUNS', '/tmp/gunsnd/audio/ogg/'); r_ = np.random.default_rng(77)
S1, S2, WM, RP, KI, KR, KU = '100-CC0-SFX/', '100-cc0-sfx-2/sfx100v2_', '100-CC0-wood-metal-SFX/', '80-CC0-RPG-SFX/', 'kenney_impactsounds/Audio/', 'kenney_rpgaudio/Audio/', 'kenney_interfacesounds/Audio/'
TB, SM_, BP, PC, WO, EM, CH, CE, PB = 'bb - Toolbox Rummaging (Sept 2021)/', 'bb - Smol Mechanisms (May 2021)/', 'bb - Books, Paper, Writing (Jan 2021)/', 'Micro Pack - Paper Cutter/', 'Micro Pack - Organic Wooshes/', 'Micro Pack - NazdyNate - Electromagnetic Sounds/', 'Micro Pack - Chairmat/', 'bb - Novice Cello (Nov 2021)/', 'BB_2HTC Samples Vol 4/Pads/'
def find(p):
    for b in ('', CC, FM+'NPS/', FM+'Commons/', GUN):
        for e in ('', '.ogg', '.wav', '.mp3', '.flac'):
            if os.path.isfile(b+p+e): return b+p+e
        g_ = sorted(glob.glob(b+glob.escape(p)+'*')) if len(p) > 6 else []
        if g_ and os.path.isfile(g_[0]): return g_[0]
    raise FileNotFoundError(p)
@functools.lru_cache(400)
def raw(p, st=False):
    o = subprocess.run(['ffmpeg', '-v', 'error', '-i', find(p), '-ac', '2' if st else '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout; x = np.frombuffer(o, 'f4').astype(float); return x.reshape(-1, 2) if st else x
def cut(p, a=0., d=None, pitch=1., trim=True, th=.03):
    """a clip: silence cut from both ends, then slowed or quickened like a tape"""
    x = raw(p); 
    if trim: e = np.convolve(np.abs(x), np.ones(220)/220, 'same'); k = np.where(e > e.max()*th)[0]; x = x[max(0, k[0]-200):k[-1]+900]
    x = x[int(a*SR):None if d is None else int((a+d)*SR)]
    if pitch != 1: x = np.interp(np.arange(0, len(x)-1, pitch), np.arange(len(x)), x)
    n = min(400, len(x)//4); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x/(np.abs(x).max()+1e-9)
def put(d, *L):
    """clips laid out in time: (clip, second, loudness)"""
    o = np.zeros(int(d*SR)); 
    for x, s, g_ in L: i = int(s*SR); m = min(len(x), len(o)-i); o[i:i+m] += x[:m]*g_ if m > 0 else 0
    return o
def forest(x, d=2.4, wet=.3, bright=2400, seed=5):
    """the wood's answer: late, scattered and dull"""
    q = np.random.default_rng(seed); n = int(d*SR); h = np.zeros(n); t = np.sort(.05+q.exponential(d/4.5, 140)); t = t[t < d*.98]; h[(t*SR).astype(int)] = q.normal(0, 1, len(t))*np.exp(-t*3.6/d); h = lp(h, bright)+.35*lp(q.standard_normal(n), bright*.6)*np.exp(-np.arange(n)/SR*5.5/d)*.05; h /= np.sqrt((h**2).sum()); return pad(x, fftconvolve(x, h)*wet)
def tame(x, k=1.): return np.tanh(x/(np.abs(x).max()+1e-9)*k)
def fade(x, a=.01, b=.05): x = x.copy(); n, m = int(a*SR), int(b*SR); s = (slice(None), None) if x.ndim == 2 else slice(None); x[:n] *= np.linspace(0, 1, n)[s]; x[-m:] *= np.linspace(1, 0, m)[s]; return x
def quiet(x, k=1.6, floor=.06, lo=None):
    """takes the hiss and the rumble of the day out from behind a voice, judged by the quietest tenth of the clip"""
    f, t, Z = stft(x, SR, nperseg=1024, noverlap=768); M = np.abs(Z); n = np.percentile(M, 22, 1, keepdims=True)*k; g_ = np.clip((M-n)/(M+1e-9), 0, 1)**1.2; g_ = np.maximum(g_, floor); ker = np.outer(np.hanning(5)[1:-1], np.hanning(7)[1:-1]); ker /= ker.sum(); g_ = fftconvolve(g_, ker, 'same').clip(0, 1)
    if lo: g_ *= (1/(1+np.exp(-(f-lo)/(lo*.08))))[:, None]
    return istft(Z*g_, SR, nperseg=1024, noverlap=768)[1][:len(x)]
def stereo(name, x, peak=.8, fade_=0):
    x = x-x.mean(0); m = np.percentile(np.abs(x), 99.96)+1e-9; x = np.tanh(x/m*.9)/np.tanh(.9)*peak
    with wave.open(f'{ROOT}/RawAssets/audio/{name}.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.clip(-1, 1)*32767).astype('<i2').tobytes())
def round_(x, f=3.): n = int(f*SR); w = np.linspace(0, 1, n); w = w[:, None] if x.ndim == 2 else w; y = x[:-n].copy(); y[:n] = x[:n]*np.sqrt(w)+x[-n:]*np.sqrt(1-w); return y
def calm(p, d, lo=0., hi=1., flat=1.):
    """the steadiest d seconds of a long recording: no knocks, no passing engine"""
    x = raw(p, True); m = x.mean(1); h = SR//2; e = np.array([np.sqrt((m[i:i+h]**2).mean()) for i in range(0, len(m)-h, h)])+1e-7; lowe = lp(m, 220); q = np.array([np.sqrt((lowe[i:i+h]**2).mean()) for i in range(0, len(m)-h, h)])+1e-7; k = int(d*2); best = None
    for i in range(int(len(e)*lo), max(int(len(e)*lo)+1, int(len(e)*hi)-k)):
        s = np.log(e[i:i+k]).std()*flat+np.log(q[i:i+k]).std()+.35*np.log(q[i:i+k].mean()/np.median(q))
        if best is None or s < best[0]: best = (s, i)
    i = best[1]*h; return x[i:i+int(d*SR)]
# ---------------------------------------------------------------- birds
def phrases(files, lo, hi, d, n=3, band=None):
    """the n clearest moments of a bird, d seconds each, out of minutes of recording"""
    C = []
    for p in files:
        x = raw(p); b = bp(x, lo, hi, 4); h = 441; e = np.sqrt(np.convolve(b**2, np.ones(h)/h, 'same'))[::h]; o = np.sqrt(np.convolve((x-b)**2, np.ones(h)/h, 'same'))[::h]; nf = np.percentile(e, 20)+1e-7; s = np.clip(np.log(e/nf), 0, 4); bad = np.clip(np.log(o/(np.median(o)+1e-9)+1e-9), 0, 3); k = int(d*100); cs = np.cumsum(np.r_[0, s-.5*bad]); ends = np.convolve(s, np.ones(8)/8, 'same')
        for i in range(0, len(s)-k, 5): C.append(((cs[i+k]-cs[i])/k-.35*(ends[i+2]+ends[i+k-3]), p, i))
    C.sort(key=lambda q: -q[0]); out = []
    for s, p, i in C:
        if all(p != q or abs(i-j) > d*100 for q, j in out): out.append((p, i))
        if len(out) == n: break
    R = []
    for p, i in out:
        a = max(0, i*441-int(.35*SR)); x = raw(p)[a:a+int((d+.7)*SR)]; x = quiet(bp(x, lo*.75, min(hi*1.6, 16000), 3), 1.9, .02); x = fade(x, .12, .25); R.append(x/np.abs(x).max())
    return R
BIRDS = dict(Cardinal=(['Cardinal_0'], 1500, 6500, 3.6, .72), BlueJay=(['BlueJay_0'], 1500, 7000, 3., .75), Chickadee=(['romo-MOCHROMO6242015', 'romo-MOCHROMO6102015', 'romo-MOCHROMO5252016'], 2500, 8500, 2.8, .6), Robin=(['romo-AMROROMO6222016', 'romo-AMROROMO5302017', 'romo-AMROROMO5182016'], 1700, 5500, 4.5, .68), Woodpecker=(['romo-HAWOROMO5302017', 'romo-HAWOROMO6102015', 'romo-HAWOROMO5292017'], 500, 5000, 2.6, .75),
    Goldfinch=(['romo-PISIROMO6222015', 'romo-PISI2ROMO', 'romo-PISIROMO6102015'], 2200, 8000, 3.4, .55), Bluebird=(['romo-MOBLROMO5252016', 'romo-MOBLROMO5232017'], 1500, 6000, 3.6, .6), Junco=(['romo-DEJUROMO5252016', 'romo-GHJUROMO'], 2800, 8000, 2.8, .55), Crow=(['romo-AMCRROMO'], 600, 4000, 3.6, .78), Oriole=(['romo-BHGR3ROMO', 'romo-BHGR2ROMO'], 1400, 5000, 4., .66), Tanager=(['romo-WETA2ROMO', 'romo-WETA3ROMO', 'romo-WETAROMO5302017'], 1700, 6000, 3.6, .64),
    Waxwing=(['Waxwing_0'], 5000, 10500, 3., .45), Bunting=(['Bunting_0', 'Bunting_1'], 2500, 9500, 3.4, .56), Sparrow=(['romo-SOSP4ROMO', 'romo-SOSPROMO'], 1800, 9000, 3.4, .58), Blackbird=(['romo-RWBB2ROMO', 'romo-RWBBROMO', ], 1200, 6500, 3., .66), Meadowlark=(['yell-YELLWEME'], 1300, 6000, 3.4, .66), Swallow=(['romo-BASWROMO', 'romo-BASW2ROMO'], 1800, 9000, 4., .55), Mallard=(['romo-MALLROMO'], 350, 5000, 3.2, .75), Heron=(['Heron_1'], 200, 4500, 3.2, .8))
def birds():
    for k, (f, lo, hi, d, lv) in BIRDS.items():
        if ONLY and k not in ONLY: continue
        P = phrases(f, lo, hi, d); [save('Bird_'+k+('' if i == 0 else f'_{i}'), room(x, .7, .07, 5000), lv, .05) for i, x in enumerate((P*3)[:3])]
    if ONLY and 'Owl' not in ONLY: return
    # a great horned owl, spelled out in the hoots of a real spotted owl lowered to its pitch
    x = quiet(raw('nri-SpottedOwlYOSE'), 1.5, .02); b = bp(x, 250, 1100); e = np.sqrt(np.convolve(b**2, np.ones(1200)/1200, 'same')); on = e > e.max()*.22; ed = np.flatnonzero(np.diff(on.astype(int))); H = [x[max(0, a-900):c+1500] for a, c in zip(ed[::2], ed[1::2]) if (c-a) > .06*SR]; print('hoots', len(H), [round(len(h)/SR, 2) for h in H]); H.sort(key=len); f0 = lambda h: np.fft.rfftfreq(len(h), 1/SR)[np.abs(np.fft.rfft(h*np.hanning(len(h)))).argmax()]
    def hoot(h, hz, d): p = hz/f0(h); y = np.interp(np.arange(0, len(h)-1, p), np.arange(len(h)), h); y = lp(y, 1500); n = min(len(y), int(d*SR)); return fade(y[:n]/np.abs(y).max(), .03, min(.12, d*.4))
    for v, k in enumerate(((345, 1.), (330, .96), (352, 1.05))):
        w = k[0]; L = [(hoot(H[-1], w, .30), 0, .8), (hoot(H[0], w, .16), .42, .6), (hoot(H[-1], w*1.02, .50), .64, 1.), (hoot(H[-1], w, .34), 1.55, .85), (hoot(H[-1], w*.985, .40), 2.25, .85)]; save('Bird_Owl'+('' if v == 0 else f'_{v}'), forest(put(3.0, *[(x_, s*k[1], g_) for x_, s, g_ in L]), 1.4, .06, 1500, v), .72)
    f = put(1.2, *[(bp(cut(PC+'Paper Flutter', .1*i, .10, .62), 180, 5000)*np.hanning(int(.10*SR/.62)+4)[:len(cut(PC+'Paper Flutter', .1*i, .10, .62))], .02+.078*i, 1-.07*i) for i in range(12)], (lp(cut(WO+'Gentle Swish', pitch=.8), 3500), .05, .35)); save('Bird_Fly', f, .6)
# ---------------------------------------------------------------- the forest and the storm
def ambience():
    day = calm('romo-ForestAmbient', 48); cho = calm('romo-MoraineParkAmbient', 48, .1); w = calm('romo-WindAmbient', 48); norm = lambda x: x/(np.sqrt((x**2).mean())+1e-9)
    hpst = lambda x, f: np.stack([hp(x[:, i], f) for i in (0, 1)], 1); lpst = lambda x, f: np.stack([lp(x[:, i], f) for i in (0, 1)], 1)
    stereo('Amb_Day', round_(norm(hpst(day, 160))*.7+norm(hpst(cho, 350))*.5+norm(hpst(w, 120))*.35, 4), .5); d = calm('romo-DawnAmbientROMO6816', 48, .05); d2 = calm('nri-DawnchorusinAmph', 48) if os.path.exists(FM+'NPS/nri-DawnchorusinAmphitheater.mp3') else calm('romo-DawnAmbientROMO6916', 48, .05); stereo('Amb_Dawn', round_(norm(hpst(d, 300))+norm(hpst(d2, 400))*.8, 4), .6)
    # night: crickets close by, frogs a long way off, air moving in the crowns, and once in the loop something that howls
    c = raw('nri-Cricket', True); c = np.concatenate([round_(c[int(.5*SR):], 2)]*3)[:48*SR]; fr = calm('romo-MoraineParkWestern', 48); n = norm(hpst(c, 1500))*.42+norm(lpst(hpst(fr, 500), 2600))*.16+norm(lpst(w, 700))*.55; co = quiet(raw('romo-CoyotesHowling')[int(4*SR):int(22*SR)], 1.5, .02); co = forest(lp(hp(co, 300), 1500), 4., 1.5, 1100); i = 17*SR; k = min(len(co), len(n)-i-5*SR); co = fade(co[:k], 1.5, 3.); n[i:i+k] += (co/np.abs(co).max()*.55)[:, None]*[1., .7]; stereo('Amb_Night', round_(n, 4), .5)
    stereo('Amb_Silence', round_(norm(lpst(calm('romo-WindAmbient', 48, .4), 420)), 4), .4)
def storm():
    n_ = lambda x: x/(np.sqrt((x**2).mean())+1e-9); w = raw('romo-WindAmbient', True); m = w.mean(1); h = SR; e = np.array([np.sqrt((lp(m, 900)[i:i+h]**2).mean()) for i in range(0, len(m)-h, h)]); i = int(np.convolve(e, np.ones(30), 'valid').argmax())*h; g_ = w[i:i+30*SR]; hh = lambda x, a, b: np.stack([bp(x[:, k], a, b) for k in (0, 1)], 1)
    slow = np.stack([np.interp(np.arange(0, len(g_)-1, .72), np.arange(len(g_)), g_[:, k]) for k in (0, 1)], 1)[:30*SR]; stereo('Storm_Wind', round_(n_(hh(slow, 50, 2600))+.6*n_(hh(g_, 90, 900)), 4), .8); stereo('Storm_Leaves', round_(n_(hh(g_, 1800, 12000))*(.35+.65*smooth(30, .7, 0, 1)**1.5)[:, None], 4), .5)
    a, b = raw('30-cc0-sfx-loops/rain'), raw('40-cc0-water-splash-slime-sfx/loop_rain'); t0 = raw('Thunder_1', True); rp = lambda x, d: np.concatenate([round_(x, .4)]*int(d*SR/len(x)+3))[:int(d*SR)]; D = 20
    side = lambda f: np.stack([rp(a, D+f+1)[int(f*SR):][:D*SR], rp(b, D+f*2+1)[int(f*2*SR):][:D*SR]], 1); q = side(0); q2 = side(1.7)[:, ::-1]; m_ = min(len(q), len(q2)); rain = n_(q[:m_])+.8*n_(q2[:m_]); stereo('Storm_Rain', round_(rain, 2.5), .62); dr = calm('Thunder_1', 14, 0, 1); stereo('Storm_Drizzle', round_(hh(dr, 500, 12000), 2.5), .42)
    # thunder: the loud moments of three real storms
    ev = []
    for p in ('nri-Thunder', 'Thunder_0', 'Thunder_1'):
        x = raw(p); l = lp(x, 260); e = np.sqrt(np.convolve(l**2, np.ones(SR//4)/(SR//4), 'same')); k = np.percentile(e, 40); q = e.copy()
        for _ in range(4):
            i = int(q.argmax()); 
            if q[i] < k*2.2: break
            ev.append((q[i]/k, p, i)); q[max(0, i-6*SR):i+7*SR] = 0
    ev.sort(key=lambda z: -z[0]); print('thunder', [(round(a_, 1), p, round(i/SR, 1)) for a_, p, i in ev])
    def roll(j, d, dull, slow_): a_, p, i = ev[j % len(ev)]; x = raw(p); s = max(0, i-int(1.1*SR)); x = x[s:s+int(d*slow_*SR)]; x = np.interp(np.arange(0, len(x)-1, slow_), np.arange(len(x)), x); x = lp(quiet(x, 1.3, .10), dull); return fade(x/np.abs(x).max(), .5, 2.2)
    for j in range(3): save(f'Thunder_Far_{j}', forest(roll(j+1, 9.5, 420, .72), 3.5, .5, 500, j), .75, .3)
    crack = lambda s: pad(cut('25-CC0-bang-sfx/cannon_03', pitch=.55)*.9, cut('25-CC0-bang-sfx/bang_04', pitch=.6)*.7, forest(hp(cut(WM+'wood_breaking_01', pitch=.8), 600), 1.5, .6, 5000, s)*.6)
    for j in range(2): save(f'Thunder_Near_{j}', tame(pad(at(crack(j), .02, 3.2)*.8, roll(j, 9., 1500, .85)*1.1), 1.6), .92, .3)
    bz = raw(EM+'NazdyNate - Computer Monitor 1'); k = int(np.convolve(np.abs(bz), np.ones(SR), 'valid')[::4410].argmax())*4410; z = hp(bz[k:k+int(1.05*SR)], 90); z = pad(z/np.abs(z).max(), hp(cut(EM+'NazdyNate -Cell Reception 1', 0, 1.0), 900)*.4)[:int(1.05*SR)]; save('Storm_Charge', z*np.linspace(0, 1, len(z))**2.6, .6, .004)
    s = tame(pad(crack(7)*1.4, at(roll(0, 9., 2200, .8), .06, 9.2)*1.2, np.sin(2*np.pi*np.cumsum(np.linspace(70, 26, SR))/SR)*np.exp(-T(1.)*4)*1.3), 2.6); save('Storm_Strike', s, .98, .3)
    d_ = 16.; t = T(d_); ring = (osc(4186+0*t)*.5+osc(4212+6*np.sin(2*np.pi*.3*t))*.35)*np.exp(-t/5.5)*np.clip(t/.05, 0, 1); under = lp(rp(a, d_), 260); under = under/np.abs(under).max()*np.clip(t/3., 0, 1)*np.exp(-np.maximum(t-10, 0)/3); hb = put(d_, *[(lp(cut(TB+'Big Thump', pitch=.5), 140), .6+1.05*i, .8*np.exp(-i/7)) for i in range(13)], *[(lp(cut(TB+'Big Thump', pitch=.45), 120), .86+1.05*i, .55*np.exp(-i/7)) for i in range(13)]); save('EarRing', ring*.42+under*.45+hb*.7, .5, .5)
    save('BodyFall', put(1.3, (lp(cut(TB+'Big Thump', pitch=.62), 900), 0, 1.2), (cut(KR+'cloth3'), 0, .6), (cut('75-cc0-breaking-falling-hit-sfx/bfh1_wood_falling_01', pitch=.8), .03, .35), (cut('25-CC0-mud-sfx/mud_05', pitch=.8), .02, .5), (lp(cut(TB+'Big Thump', pitch=.8), 700), .26, .6), (cut(KR+'cloth1'), .30, .4)), .85)
    v = put(3.4, (cut('warfork-cc0/sounds/players/male/pain25', pitch=.80), .05, .8), (cut('80-CC0-creature-sfx-2/breath_02', pitch=.8), 1.15, .35), (cut('warfork-cc0/sounds/players/male/pain25', pitch=.70), 2.1, .55)); save('Groan', lp(v, 3200), .5)
# ---------------------------------------------------------------- what the walker does
def steps():
    leaf = lambda i: cut(PC+['Paper Scraps', 'Floppy Paper', 'Caress Paper', 'Paper Flutter 2', 'Paper Flutter 3'][i], .12+.09*i, .22, .9)
    for i in range(5):
        g_ = cut(KI+f'footstep_grass_00{i}', pitch=.82); sn = cut(KI+f'footstep_snow_00{i}', pitch=.8); rp_ = cut(KR+f'footstep0{i+3}', pitch=.8); th = lp(cut(TB+'Big Thump', pitch=1.1+.05*i), 170)[:int(.18*SR)]
        save(f'Step_Dirt_{i}', put(.42, (th, 0, .55), (rp_, .004, .55), (hp(sn, 300), .012, .30), (hp(g_, 500), .02, .25)), .5); save(f'Step_Leaf_{i}', put(.46, (th, 0, .40), (hp(g_, 250), .004, .85), (hp(sn, 700), .03, .40), (hp(leaf(i), 1500)*np.hanning(len(leaf(i))), .05, .16)), .52)
        wd = cut(KI+f'footstep_wood_00{i}', pitch=.78); w2 = cut(S2+f'footstep_wood_0{i % 4+1}', pitch=.92); save(f'Step_Wood_{i}', put(.45, (wd, 0, .9), (w2, .008, .5), (lp(th, 130), 0, .5), *([(cut(KR+'creak2', .2*i, .25, .8), .08, .10)] if i in (1, 3) else [])), .55)
    save('JumpUp', put(.45, (cut(KR+'cloth2', pitch=1.1), 0, .5), (cut(WO+'Twirl Smol 1', pitch=.9), .02, .22), (hp(cut(KI+'footstep_grass_001', pitch=.9), 300), 0, .5)), .42); save('JumpLand', put(.6, (lp(cut(TB+'Big Thump', pitch=.95), 260), 0, .9), (cut(KI+'footstep_snow_002', pitch=.7), .003, .6), (cut(KR+'footstep05', pitch=.7), 0, .6), (cut(KR+'cloth4'), .04, .25)), .55)
    for i, (a, b) in enumerate((('wood_breaking_02', 'wood_cracking_01'), ('wood_cracking_02', 'wood_cracking_03'), ('wood_cracking_04', 'wood_breaking_01'))): save(f'Snap_{i}', forest(put(.7, (hp(cut(WM+a, 0, .28, 1.05), 250), 0, 1.), (hp(cut(WM+b, 0, .2, 1.2), 400), .06+.03*i, .45)), 1.6, .4, 4500, i), .58)
    save('TreeBreak', forest(put(2.6, (cut(WM+'wood_cracking_01', pitch=.6), 0, .8), (cut(WM+'wood_cracking_04', pitch=.55), .22, .9), (cut(WM+'wood_breaking_01', pitch=.5), .42, 1.1), (cut(WM+'wood_breaking_02', pitch=.6), .60, 1.), (cut(PC+'Paper Flutter', 0, 1.2, .5), .7, .30), (cut(WM+'wood_falling_03', pitch=.55), 1.25, .8), (lp(cut(TB+'Big Thump', pitch=.45), 300), 1.32, 1.3)), 2., .4, 3600), .9)
def gear():
    save('Shutter', put(.34, (cut(SM_+'Click Button 2', 0, .05, 1.2), 0, .6), (cut(SM_+'Spring Loaded Blade 2', 0, .12, 1.5), .012, .8), (cut(TB+'Click 1', 0, .06, 1.1), .062, 1.), (hp(cut(SM_+'Spring Loaded Plastic 1', 0, .10, 1.6), 900), .10, .45)), .6)
    wh = raw(EM+'NazdyNate - Computer Monitor 2'); wh = hp(wh[SR:SR*3], 1200); wh = np.interp(np.cumsum(np.linspace(.45, 1.5, int(1.3*SR))), np.arange(len(wh)), wh); wh /= np.abs(wh).max(); save('Flash', put(1.7, (cut('25-CC0-bang-sfx/shot_01', 0, .10, 1.5), 0, .8), (cut(TB+'Good Thunk', 0, .1, 1.6), 0, .5), (wh*env(1.3, .5, .6), .12, .10), (cut(TB+'Click 2', 0, .05, 1.4), 1.45, .10)), .75)
    save('FlashEmpty', put(.3, (cut(SM_+'Click Button 1', 0, .08, 1.3), 0, .8), (cut(SM_+'Click Button 3', 0, .08, 1.4), .09, .5)), .4); save('Zoom', cut(SM_+'Ratchet Muted 3', .1, .13, 1.7)*np.hanning(int(.13*SR/1.7)+9)[:len(cut(SM_+'Ratchet Muted 3', .1, .13, 1.7))], .20); save('CamRaise', put(.4, (cut(KR+'handleSmallLeather', pitch=1.1), 0, .8), (cut(SM_+'Click Button 4', 0, .05, 1.2), .16, .35)), .32); A.save('Focus', seq([(np.sin(2*np.pi*2350*T(.05))*np.sin(np.pi*T(.05)/.05), .085)]*2, .05), .18)
    save('Pickup', put(.5, (cut(KR+'cloth1', pitch=1.1), 0, .7), (cut(KR+'handleSmallLeather2'), .08, .7)), .45); save('KeyItem', put(2.6, (cut(WM+'keys_02', 0, .7), 0, .45), (cut(KR+'cloth3'), 0, .4), *[(lp(cut(CE+n, pitch=p), 5000), s, .6) for n, p, s in (('D3 - Pluck 1', 1.0, .12), ('A3 - Pluck 1', 1.0, .30), ('D3 - Pluck 2', 2.0, .48))]), .5)
    save('Heal', put(1.35, (cut(TB+'Pull Tape 2', 0, .5, 1.0), 0, .7), (cut(KR+'cloth4'), .35, .8), (cut(KR+'cloth2', pitch=.9), .7, .7), (cut(PC+'Dry Cut 1', 0, .2), .55, .35)), .45); save('TorchClick', cut(TB+'Flashlight Clicky 1', 0, .16), .4); save('Battery', put(.6, (cut(SM_+'Spring Loaded Plastic 2', 0, .2), 0, .8), (cut(TB+'Click 2', 0, .1), .2, .8), (cut(TB+'Flashlight Clicky 2', 0, .14), .38, .7)), .45)
    save('DryFire', cut('357/357_dry_fire_01'), .4); air = np.concatenate([round_(hp(cut(S2+'air_01', .05, .8, 1.), 700), .1)]*8); av = hp(raw('bb - Fans and Drones (Jul 2021)/Air Vent')[SR*3:SR*6], 1500); av /= np.abs(av).max(); n = min(len(av), len(air)); save('SprayLoop', round_((av[:n]+.6*air[:n]/np.abs(air).max()), .4), .45, isloop=True)
    fz = raw('25-CC0-bang-sfx/fw_loop'); fz = np.concatenate([round_(fz, .15)]*int(6*SR/len(fz)+3))[:int(6*SR)]; sp = np.concatenate([cut(RP+'spell_fire_03')]*12)[:int(6*SR)]; save('FlareBurn', round_(fz/np.abs(fz).max()+.7*hp(sp, 300)+.5*av[:1].mean()*0, .8), .5, isloop=True)
    save('FlareShot', forest(tame(put(2., (cut('25-CC0-bang-sfx/shot_02', pitch=.8), 0, 1.1), (cut('45/45_Suppressed-001', pitch=.6), 0, .9), (cut('25-CC0-bang-sfx/fw_02', pitch=.9), .03, .5), (hp(cut(RP+'spell_fire_02', pitch=.9), 400), .06, .5)), 1.6), 2.6, .5, 2600), .92); save('FlareReload', put(1.5, (cut('357/357_action_01'), 0, .9), (cut('357/357_mag_out_01'), .22, .7), (cut('357/357_mag_in_01'), .75, .9), (cut('357/357_action_down_01'), 1.15, 1.)), .6)
    save('Hurt', put(.7, (lp(cut(TB+'Big Thump', pitch=.8), 700), 0, .9), (cut(S1+'hit_02', pitch=.8), 0, .4), (cut('warfork-cc0/sounds/players/male/pain50', pitch=.92), .04, .75)), .76); th = fade(lp(cut(TB+'Big Thump', pitch=.42), 130)[:int(.20*SR)], .002, .08); save('Heartbeat', put(.85, (th, 0, 1.), (th*.75, .24, 1.)), .74, isloop=True)
    import voices as V; air_ = lambda d, p, q: V.lay(cut('80-CC0-creature-sfx-2/breath_02'), d, p, .11)*np.sin(np.pi*T(d)[:int(d*SR)]/d)**q; br = hp(put(4.2, (air_(.85, [.9, 1.15], .9), 0, .8), (air_(1.0, [.85, .62], .8), 1.0, 1.), (air_(.8, [.92, 1.2], .9), 2.12, .75), (air_(1.0, [.83, .60], .8), 3.08, .95)), 220); save('Breath', br, .3, isloop=True); save('Death', forest(put(3., (lp(cut(TB+'Big Thump', pitch=.35), 260), 0, 1.4), (cut('warfork-cc0/sounds/players/male/death', pitch=.85), .1, .7), (cut(KR+'cloth3', pitch=.7), .6, .5), (lp(cut(TB+'Big Thump', pitch=.6), 500), 1.0, .9)), 3., .6, 1300), .85)
# ---------------------------------------------------------------- doors, engines, the gate, the radio
def works():
    save('Lever', room(put(1.1, (cut(S1+'switch_01', pitch=.7), 0, .9), (cut(TB+'Good Thunk', pitch=.8), .06, 1.), (cut(WM+'metal_slam_01', 0, .5, .8), .08, .5), (cut(TB+'Metal Hinge 1', 0, .3, .9), 0, .4)), .7, .25), .75); save('Door', room(put(1.3, (cut(TB+'Metal Hinge 2', 0, .5, .8), 0, .5), (cut(S1+'door_close_02', pitch=.85), .42, 1.)), .7, .2), .5); save('ChainRattle', put(1.0, (cut(RP+'chain_01'), 0, .9), (cut(RP+'chain_02'), .32, .8), (cut(WM+'keys_05', 0, .3, .8), .15, .3)), .55)
    save('GateOpen', forest(put(3.2, (cut(RP+'chain_03'), 0, .5), (cut(TB+'Metal Hinge 1', 0, None, .42), .25, .9), (cut(TB+'Metal Hinge 2', 0, None, .38), 1.25, .9), (cut(KR+'creak1', pitch=.6), .6, .5), (cut(WM+'metal_slam_01', pitch=.7), 2.6, .8), (cut(WM+'metal_sheet_03', pitch=.7), 2.62, .3)), 1.8, .35, 3000), .62)
    def engine(d, f, tex, tp, cr=.35, br=2400, rough=.12):
        """a real machine's noise, breathing at the rate its cylinders fire"""
        x = raw(tex); x = np.concatenate([round_(x, .3)]*int(d*SR*tp/len(x)+3)); x = np.interp(np.arange(int(d*SR))*tp, np.arange(len(x)), x); x /= np.sqrt((x**2).mean()); fr = np.broadcast_to(np.asarray(f, float), (int(d*SR),))*(1+.006*smooth(d, 5, -1)[:int(d*SR)]); p = (np.cumsum(fr)/SR) % 1; hit_ = np.exp(-p*6)*np.clip(p/.02, 0, 1); hit_ *= 1+rough*np.interp(np.cumsum(fr)/SR, np.arange(int(np.cumsum(fr)[-1]/SR)+3), r_.normal(0, 1, int(np.cumsum(fr)[-1]/SR)+3)); th = np.sin(2*np.pi*np.minimum(p*2.6, 1.6))*np.exp(-p*5); return lp(x*(.25+1.3*hit_), br)*.5+th*1.0+cr*bp(x*hit_, 300, br)
    m4, m1 = '100-cc0-sfx-2/sfx100v2_loop_machine_04.ogg', '100-cc0-sfx-2/sfx100v2_loop_machine_01.ogg'; save('GenLoop', round_(engine(8.6, 30, m4, 1.), .6), .62, isloop=True); save('TruckLoop', round_(engine(8.6, 46, m1, .62, .3, 1300, .08), .6), .62, isloop=True)
    pull = cut(SM_+'Ratchet Harsh 1', 0, .5, .8); up_ = engine(2.6, np.interp(T(2.6), [0, 1.2, 2., 2.6], [9, 22, 31, 30]), m4, 1., .4, 2400, .3)*np.clip(T(2.6)/.4, 0, 1); save('GenStart', put(4., (pull, 0, .6), (lp(cut(TB+'Big Thump', pitch=.7), 500), .30, .7), (pull, .72, .7), (lp(cut(TB+'Big Thump', pitch=.7), 500), 1.0, .8), (up_/np.abs(up_).max(), 1.4, 1.)), .72)
    dn = engine(3.4, np.interp(T(3.4), [0, .5, .9, 1.4, 1.9, 2.8, 3.4], [30, 23, 29, 16, 21, 7, 3]), m4, .9, .4, 2000, .5)*np.interp(T(3.4), [0, 2.4, 3.2, 3.4], [1, .8, .2, 0]); save('GenDie', put(4.2, (dn/np.abs(dn).max(), 0, 1.), (lp(cut(TB+'Big Thump', pitch=.55), 500), 3.05, .8), (hp(cut(S2+'air_02'), 900), 2.9, .16), (cut(TB+'Click 1'), 3.6, .15)), .78)
    ns = raw(EM+'NazdyNate - EM Room Noise 1'); k = int(np.convolve(np.abs(ns[:SR*20]), np.ones(SR), 'valid')[::4410].argmin())*4410; st = bp(ns[k:k+int(4*SR)], 450, 3400); st = st/np.sqrt((st**2).mean())*.15+.12*bp(nz(4.), 500, 3200); save('RadioStatic', round_(st, .5), .35, isloop=True); save('RadioOpen', put(.35, (cut(TB+'Click 2', 0, .06), 0, .7), (bp(cut(EM+'NazdyNate -Cell Reception 2', 0, .22), 500, 3500), .04, .5)), .4)
    save('Page', cut(BP+'Page Turn 2', 0, .7), .42); save('Banish', forest(put(2.4, (lp(cut(WO+'Twirl 1', pitch=.4), 2500), 0, .9), (lp(cut('80-CC0-creature-sfx-2/breath_02', pitch=.45), 1800), .1, .7)), 2.6, .7, 1800), .55)
# ---------------------------------------------------------------- voices
RANGER = ("...Hello? Who's on the Hollow Pine set? That trail closed at dusk.", "Take the gate key, and the radio, from beside the generator. Get to the trailhead. I'm on my way.", None, "Get in. Don't look back.", "Then Hale wasn't lying. He went up in October, and never signed out.", "Hale camped just off the trail, past the mast. See if he left anything.", "Stop! Don't take that road. The bridge is gone.", "Nobody can reach you before daylight. I'm sorry.", "If those tapes work, the mast speakers reach the whole valley.", "I can hear birds on this thing. Keep it playing!", "Sun's up. We got a truck across the ford. Come down to the gate.", "We found Hale's pack under the bridge. He nearly made it.", "Hollow Pine, this is Cole. I'm still at the ford. Who's driving my truck?")
@functools.lru_cache(1)
def talker(): from kokoro_onnx import Kokoro; k = os.environ.get('KOKORO', '/tmp/kk/'); return Kokoro(k+'m.onnx', k+'v.bin')
def say(text, voice, speed=1., pitch=1.):
    x, sr = talker().create(text, voice=voice, speed=speed/pitch, lang='en-us'); x = resample_poly(np.asarray(x, float), SR, sr); x = np.interp(np.arange(0, len(x)-1, pitch), np.arange(len(x)), x) if pitch != 1 else x; return x/np.abs(x).max()
def speech():
    ns = raw(EM+'NazdyNate - EM Room Noise 1')
    for i, l in enumerate(RANGER):
        if l is None: continue
        v = say(l, 'am_fenrir' if False else 'am_michael', .98, .94); d = len(v)/SR+.5; v = put(d, (v, .22, 1.)); v = np.tanh(bp(v, 380, 3000, 3)*3.); k = int(r_.uniform(1, 10)*SR); s = bp(ns[k:k+len(v)], 450, 3400); s = np.pad(s, (0, len(v)-len(s))); s /= np.sqrt((s**2).mean())+1e-9; drop = 1-.55*(smooth(d, 5)[:len(v)] > .93); save(f'RadioVoice_{i}', bp(v*drop*np.resize(.82+.18*smooth(d, 3), len(v)), 380, 3200)+.035*s+.02*bp(nz(d)[:len(v)], 500, 3200), .55, .06)
    # Tom Hale, on his own machine: a tired man close to the microphone, tape hiss, the click of the key
    hs = lambda d: hp(raw('Micro Pack - Record Fuzzies/Good Clean Noise')[SR:SR+int(d*SR)], 200)
    for i, l in enumerate(("Tom Hale. Hollow Pine. Sixth of May, ten to five in the morning. Listen to this.", "Second reel. They were in the trees again tonight. I played them the May tape. They ran. They ran from robins.", "If you find this... it isn't light they hate. It's morning. Play it loud.")):
        v = say(l, 'bm_lewis' if False else 'am_onyx', .88, .97); d = len(v)/SR+1.1; h = hs(d); h = np.pad(h, (0, int(d*SR)-len(h))); wow = np.arange(int(d*SR))+26*np.sin(2*np.pi*.9*T(d)); v = np.interp(wow, np.arange(int(d*SR)), put(d, (v, .55, 1.))); save(f'TapeHale_{i}', bp(np.tanh(v*1.6), 140, 6500)+h/np.abs(h).max()*.06+put(d, (cut(TB+'Click 1', 0, .08), .08, .7), (cut(TB+'Click 2', 0, .08), d-.25, .6)), .7)
    # the driver, who is nobody
    v = say("There you are. It's all right now. You can come", 'am_michael', .86, .93); w = say("There you are. It's all right now. You can come", 'am_onyx', .86, .86); n = max(len(v), len(w)); v, w = np.pad(v, (0, n-len(v))), np.pad(w, (0, n-len(w))); save('DriverVoice', forest(lp(v+.35*np.roll(w, 700), 5200), 1.4, .10, 2400), .62, .004)
    def borrowed(t, voices, sp): L = [say(t, a, sp, p) for a, p in voices]; n = max(map(len, L)); o = sum(np.pad(x, (0, n-len(x)))*g_ for x, g_ in zip(L, (1., .55, .7))); b = lp(cut('80-CC0-creature-sfx-2/breath_02', pitch=.6), 1800); return bp(o, 130, 3600)+np.resize(b, n)*.06
    # what the Wendigo says, in a voice it took from somebody
    save('Wend_Call_0', forest(borrowed('Help me. Over here. Help me.', (('af_sarah', .90), ('am_onyx', .66), ('af_sarah', .60)), .74), 3.4, .65, 2100), .74); save('Wend_Call_1', forest(borrowed('Come here. Come here.', (('af_nicole', .86), ('am_onyx', .62), ('af_sarah', .55)), .66), 3.4, .65, 2000), .80)
def tapes():
    B = {k: raw(f'{ROOT}/RawAssets/audio/Bird_{k}.wav') for k in ('Robin', 'Cardinal', 'Chickadee', 'Bluebird', 'Tanager', 'Junco', 'Sparrow')}; ch = raw('yell-YELLDawnChorus')
    q = quiet(ch[int(6*SR):int(12.2*SR)], 1.2, .1); q = q/np.abs(q).max()+put(6.2, (B['Robin'], .3, .9), (B['Cardinal'], 2.4, .8), (B['Bluebird'], 1.2, .6)); q = np.tanh(bp(q/np.abs(q).max()*2., 420, 5200)); t = T(6.2)[:len(q)]; sp = np.interp(t, [0, .35, 5.5, 6.2], [.35, 1, 1, .25]); q = np.interp(np.cumsum(sp), np.arange(len(q)), q)*np.clip(t/.15, 0, 1)*np.clip((6.2-t)/.5, 0, 1); save('TapeSong', put(6.3, (cut(TB+'Click 1', 0, .08), 0, .8), (q, .1, .9)), .74)
    d = 24; h = np.resize(quiet(ch, 1.1, .2), int((d+.0)*SR)); h = h/np.abs(h).max(); [h.__setitem__(slice(i, i+len(x)), h[i:i+len(x)]+x[:len(h)-i]*g_) for k, s, g_ in (('Robin', 1, .8), ('Cardinal', 6, .8), ('Tanager', 10, .7), ('Bluebird', 14, .6), ('Robin', 17, .8), ('Sparrow', 20, .5)) for x in [B[k]] for i in [int(s*SR)] if True]; h = np.interp(np.arange(len(h))+170*np.sin(2*np.pi*.55*T(d)[:len(h)]), np.arange(len(h)), h); h = np.tanh(bp(h/np.abs(h).max()*2.4, 520, 4600)); dl = lambda q, a, f: np.roll(lp(q, f), int(a*SR)); h = h+.36*dl(h, .42, 2300)+.20*dl(h, .81, 1500)+.10*dl(h, 1.33, 1000); save('TapeMast', round_(np.concatenate([h, h[:int(1.5*SR)]]), 1.5), .74, isloop=True)
# ---------------------------------------------------------------- guns
def guns():
    c = lambda p, pitch=1.: cut(p, pitch=pitch); sub = lambda f=46, d=.32: np.sin(2*np.pi*np.cumsum(np.linspace(f*2.2, f*.7, int(d*SR)))/SR)*np.exp(-T(d)*13)
    def shot(name, n, close, tail, low=46, wet=.42, cut_=2600, k=1.7, mech=(), gain=.95):
        """the bang up close, its tail in the open, a push in the chest, and the valley giving it back"""
        for i in range(n):
            body = put(1.6, *[(c(p % (i+1) if '%' in p else p, q*(1+.012*i)), 0, g_) for p, q, g_ in close], (sub(low), 0, .75)); x = tame(body, k); x = pad(x, put(3.2, *[(c(p % (i+1) if '%' in p else p, q), s, g_) for p, q, s, g_ in tail])); x = forest(x, 2.8, wet, cut_, i); x = pad(x, put(3., *[(c(p, q), s, g_) for p, q, s, g_ in mech])) if mech else x; save(name+(f'_{i}' if n > 1 else ''), x[:int(4.2*SR)], gain, .4)
    shot('RevolverShot', 3, (('9mm/9mm_Ext_Close-00%d', .80, 1.), ('makarov/makarov_fire_0%d', .85, .6)), (('762/762_Ext_Far-00%d', .95, .02, .35),), 52)
    shot('ColtShot', 3, (('USP/USP-%d', .95, 1.), ('9mm/9mm_Ext_Close-00%d', .9, .5)), (('9mm/9mm_Ext_Far-00%d', .92, .02, .35),), 50); shot('EagleShot', 3, (('762/762_Ext_Close-00%d', .92, .8), ('USP/USP-%d', .78, 1.)), (('762/762_Ext_Far-00%d', .85, .02, .45),), 42, .5, 2400, 2.1)
    shot('ShotgunShot', 1, (('762/762_Ext_Close-002', .66, 1.), ('25-CC0-bang-sfx/shot_03', .7, .6), ('Glock/Glock-1', .6, .5)), (('762/762_Ext_Far-003', .75, .02, .5),), 38, .5, 2000, 2.3, (('fal/fal_foley_boltforward_01', .85, .42, .40), ('fal/fal_foley_boltforward_02', .92, .62, .45)))
    shot('RifleShot', 1, (('762/762_Ext_Med1p-001', .92, 1.), ('762/762_Ext_Close-004', .9, .6)), (('762/762_Ext_Far-005', .85, .03, .6),), 44, .6, 3000, 1.9, (('357/357_action_01', .9, .52, .30), ('m14/m14_charge_hdl_01', .95, .66, .36), ('357/357_action_down_02', .9, 1.0, .34)))
    shot('LeverShot', 1, (('762/762_Ext_Med1p-004', .84, 1.), ('25-CC0-bang-sfx/shot_02', .8, .4)), (('762/762_Ext_Far-007', .8, .03, .55),), 42, .6, 2700, 2., (('357/357_action_down_01', .85, .34, .42), ('357/357_mechanics_02', .9, .44, .30), ('357/357_action_02', .85, .60, .44)))
    shot('M14Shot', 3, (('m14/m14_fire_0%d', .97, 1.), ('m14/m14_sweetener_0%d', 1., .5)), (('762/762_Ext_Far-00%d', .92, .03, .5),), 46, .5, 3000); shot('KalashShot', 3, (('ak47/ak47_fire_cl_0%d', 1., 1.), ('762/762_Ext_Close-00%d', .97, .4)), (('ak47/ak47_tail_cl_0%d', 1., .02, .4),), 48, .32); shot('HecklerShot', 3, (('Mp5/MP5-%d', 1., 1.), ('Mp5/mp5_punch_02_0%d', 1., .4)), (('Mp5/Mp5_Reflection_Ext_Base_01', 1., .02, .4),), 58, .26, 3200, 1.5, (), .85)
    def rl(name, *L): save('Reload_'+name, put(max(s for _, _, s, _ in L)+.6, *[(c(p, q), s, g_) for p, q, s, g_ in L]), .55)
    rl('Revolver', ('357/357_action_01', 1, 0, .8), ('9mm/9mmDirt_shell_drop01', 1, .35, .25), ('9mm/9mmDirt_shell_drop03', 1, .45, .22), ('357/357_mag_in_01', 1, .85, .8), ('357/357_mag_in_02', 1, 1.25, .7), ('357/357_action_down_01', 1, 1.75, 1.)); rl('Pistol', ('M9/M9_ReloadNormal_MagOut', 1, .15, .9), ('M9/M9_ReloadNormal_MagIn', 1, .85, 1.), ('M9/M9_ReloadEmpty_SlideRack', 1, 1.25, 1.)); rl('Magnum', ('USP/USP_ReloadNormal_MagOut', .85, .15, .9), ('USP/USP_ReloadNormal_MagIn', .85, .95, 1.), ('M9/M9_ReloadEmpty_SlideRack', .82, 1.45, 1.))
    rl('Shotgun', *[(f'357/357_mag_in_0{k % 3+1}', .85, .25+.42*k, .8) for k in range(4)], ('fal/fal_foley_boltforward_03', .85, 1.95, .9)); rl('Rifle', ('357/357_action_01', .9, .1, .8), *[(f'357/357_mechanics_0{k+1}', 1, .55+.38*k, .7) for k in range(4)], ('m14/m14_charge_hdl_02', .95, 2.1, .9)); rl('Lever', *[(f'357/357_mechanics_0{k % 4+1}', .95, .15+.36*k, .8) for k in range(5)], ('357/357_action_down_03', .85, 2.0, 1.))
    rl('M14', ('m14/m14_mag_out_01', 1, .2, .9), ('m14/m14_mag_in_01', 1, 1.1, 1.), ('m14/m14_charge_hdl_03', 1, 1.7, 1.)); rl('Kalash', ('ak102/ak102_mag_out_01', 1, .2, .9), ('ak102/ak102_mag_in_01', 1, 1.1, 1.), ('ak102/ak102_charge_hndl_01', 1, 1.75, 1.)); rl('Heckler', ('Mp5/Mp5_ReloadWetMagOut', 1, .15, .9), ('Mp5/Mp5_ReloadWetMagIn', 1, .95, 1.), ('Mp5/Mp5_ReloadDryBoltSlap', 1, 1.45, 1.))
    for i in range(3): save(f'Casing_{i}', put(.7, (c(f'9mm/9mmDirt_shell_drop0{i+1}'), 0, .8), (c(f'556/556Dirt_shell_drop0{i+2}'), .05, .3)), .25)
# ---------------------------------------------------------------- feet and blows of the creatures
def beasts():
    B = 'bb - Toolbox Rummaging (Sept 2021)/Big Thump'; import voices as V; V.bigfoot(); V.wendigo(); V.crawler(); V.nightcrawler(); V.mothman()  # their throats first; the rest is laid over them
    for i in range(3):
        save(f'Crawler_Step_{i}', put(.26, (hp(cut(KI+f'footstep_grass_00{i}', pitch=1.35), 300), 0, .7), (hp(cut(BP+f'Hardcover Tap {i % 2+1}', 0, .06, 1.3), 500), .01, .45), (lp(cut(B, pitch=1.5), 300), 0, .4)), .44); save(f'Night_Step_{i}', put(.3, (lp(cut(KR+f'cloth{i+1}', 0, .2, .8), 2500), 0, .9), (lp(cut('25-CC0-mud-sfx/mud_0%d' % (i+3), 0, .15, .9), 2000), .01, .5)), .32)
        save(f'Moth_Step_{i}', put(.55, (lp(cut(KR+f'cloth{i+2}', pitch=.42), 1800)[:int(.5*SR)], 0, .8), (lp(cut(WO+['Swish 1', 'Swish 3', 'Swish 5'][i], pitch=.4), 1200)[:int(.5*SR)], 0, .9)), .66); save(f'Sasq_Step_{i}', put(.75, (lp(cut(B, pitch=.38+.03*i), 220), 0, 1.4), (cut(KI+f'footstep_snow_00{i}', pitch=.45), .01, .6), (cut(KI+f'footstep_grass_00{i+1}', pitch=.5), .02, .55), (hp(cut(WM+f'wood_cracking_0{i+1}', 0, .12, 1.1), 500), .10, .14)), .88)
        save(f'Wend_Step_{i}', put(.55, (cut(WM+f'wood_hit_0{i+3}', 0, .3, .7), 0, .9), (lp(cut(B, pitch=.7), 260), 0, .7), (cut(RP+f'item_stone_0{i+1}', 0, .3, .8), .03, .3), (hp(cut(WM+f'wood_cracking_0{i+2}', 0, .1, 1.3), 700), .12, .22)), .68)
        w = cut(WM+f'wood_hit_0{i+5}', 0, .5, .62); save(f'Sasq_Knock_{i}', forest(put([.8, 1.4, 1.9][i], *[(w, s, g_) for s, g_ in (((0, 1.),), ((0, .9), (.62, 1.)), ((0, .85), (.48, .95), (1.02, 1.)))[i]]), 3.2, .85, 2000, i), .86)
    save('Sasq_Beat', room(put(.7, (lp(cut(B, pitch=.62), 420), 0, 1.2), (lp(cut(S1+'hit_01', pitch=.6), 900), 0, .5)), .7, .22, 2400), .74); save('Sasq_Slam', forest(put(2.2, (lp(cut(B, pitch=.30), 260), 0, 1.6), (cut('25-CC0-bang-sfx/cannon_02', pitch=.55), 0, .6), (cut('75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_03', pitch=.65), .06, .7), (cut(WM+'wood_falling_02', pitch=.6), .12, .5)), 1.8, .35, 2200), .94); save('RockThrow', put(.8, (lp(cut(WO+'Twirl 2', pitch=.6), 1800), 0, 1.), (lp(cut(WO+'Swish 4', pitch=.5), 1200), .1, .6)), .58)
    # the Wendigo and Bigfoot call with real animals somewhere inside the voice
    mix_ = lambda name, L, gain: (lambda x: save(name, pad(x/np.abs(x).max(), *L), gain, .3))(raw(f'{ROOT}/RawAssets/audio/{name}.wav'))
    elk = quiet(raw('nri-ElkBugling'), 1.4, .03); e = np.convolve(np.abs(elk), np.ones(4000)/4000, 'same'); k = int(e.argmax()); elk = fade(elk[max(0, k-int(1.4*SR)):k+int(1.8*SR)], .2, .5); slow = lambda x, p: np.interp(np.arange(0, len(x)-1, p), np.arange(len(x)), x); q = lp(slow(elk, .62), 3800); mix_('Wend_Shriek', [forest(q/np.abs(q).max(), 3.6, .7, 2600)*.85], .93)
    # the others too: an elk cow's mew and a frog marsh, slowed until nobody would know them; a raven for the winged one
    loud = lambda p, d, k=0: (lambda x, e: [fade(x[max(0, i-int(.15*SR)):i+int(d*SR)], .03, .15) for i in [int(e.argmax())+k*int(d*SR)]][0])(*(lambda x: (x, np.convolve(np.abs(x), np.ones(2000)/2000, 'same')))(quiet(raw(p), 1.4, .03))); nm = lambda x: x/(np.abs(x).max()+1e-9)
    mew, bark, glug, rav, frog = (nm(loud(p, d)) for p, d in (('romo-20170923ROMOMoraineParkExerpt-ElkMews', 1.6), ('romo-20170923ROMOMoraineParkExerpt-ElkBark', .8), ('romo-20170923ROMOMorainParkExerpt-ElkGlug', 1.6), ('romo-CORAROMO5312016', .9), ('romo-MoraineParkWestern', 1.4)))
    for n_, x, p, w, g_ in (('Crawler_Growl', glug, .62, .3, .55), ('Crawler_Shriek', mew, .85, .5, .8), ('Crawler_Attack', bark, 1.15, 0, .6), ('Crawler_Hurt', mew, 1.15, .4, .7), ('Night_Growl', frog, .48, .3, .7), ('Night_Shriek', frog, .85, .4, .5), ('Night_Attack', bark, 1.7, 0, .5), ('Night_Hurt', mew, 1.8, .3, .6), ('Moth_Growl', rav, .34, .4, .9), ('Moth_Shriek', rav, .62, .6, .8), ('Moth_Attack', rav, .8, 0, .7), ('Moth_Hurt', rav, .95, .5, .7), ('Wend_Attack', bark, .7, 0, .5), ('Wend_Growl', glug, .45, .4, .6)): q = slow(x, p); q = forest(q, 2.4, w, 3000) if w else q; mix_(n_, [nm(q)*g_], .8 if 'Night' not in n_ else .6)
    co = quiet(raw('nri-WolfDENA'), 1.4, .03); q = lp(slow(co, .55), 1300); q = fade(q[:int(5*SR)], .4, 1.2); [mix_(f'Sasq_Whoop_{i}', [forest(q/np.abs(q).max(), 4., 1., 1200, i)*.45], .82) for i in (0, 1)]
# ---------------------------------------------------------------- music: a cello, and a musician's own pads
def music():
    n_ = lambda x: x/(np.percentile(np.abs(x), 99.5)+1e-9)
    def pad_(p, d, a=0., f=None, pitch=1.):
        x = raw(PB+p, True); x = x[int(a*SR):]; e = np.convolve(np.abs(x).mean(1), np.ones(SR)/SR, 'same'); k = np.where(e > e.max()*.25)[0]; x = x[k[0]:k[-1]]; x = np.stack([np.interp(np.arange(0, len(x)-1, pitch), np.arange(len(x)), x[:, i]) for i in (0, 1)], 1); m = int(min(3, len(x)/SR/4)*SR); o = np.zeros((int((d+6)*SR), 2)); i = 0; w = np.linspace(0, 1, m)[:, None]**.5; y = x.copy(); y[:m] *= w; y[-m:] *= w[::-1]
        while i < len(o): q = min(len(y), len(o)-i); o[i:i+q] += y[:q]; i += len(y)-m
        o = np.stack([lp(o[:, i], f) for i in (0, 1)], 1) if f else o; return n_(o)
    def bow(note_, d, pitch=1., v=1, f=2600):
        """a held cello note as long as wanted, breathing as a bow does"""
        x = raw(CE+f'{note_} - Sustain {v}'); e = np.convolve(np.abs(x), np.ones(4410)/4410, 'same'); k = np.where(e > e.max()*.35)[0]; x = x[k[0]+int(.3*SR):k[-1]-int(.3*SR)]; x = np.interp(np.arange(0, len(x)-1, pitch), np.arange(len(x)), x); m = int(.45*len(x)); o = np.zeros(int((d+1)*SR)+len(x)); i = 0; w = np.ones(len(x)); w[:m] = np.linspace(0, 1, m)**.5; w[-m:] = np.linspace(1, 0, m)**.5
        while i < (d+1)*SR: o[i:i+len(x)] += x*w; i += len(x)-m
        o = lp(o[:int(d*SR)], f); return o/np.abs(o).max()
    st = lambda x, p=0.: np.stack([x*np.sqrt(.5-p/2), x*np.sqrt(.5+p/2)], 1)*1.4; D = 46; W = lambda k, lo=.2: (lambda q: q[:, None])(smooth(D+0, k, lo, 1))
    dread = pad_('2023-04-12 The Drowned Forest - Murky Waters', D, 0, 1800)[:D*SR]*.7+pad_('2022-10-29 Revered Waters - Creaky', D, 0, 3500)[:D*SR]*.35*W(.12, 0)+st(bow('C2', D, 1., 1, 900), -.3)*.6*W(.15)+st(bow('C2', D, 1.059, 2, 700), .3)*.35*W(.1, 0); stereo('Mus_Dread', round_(dread, 5), .55)
    ten = pad_('2023-05-10 Depleted - Spooky Pad', D, 0, 4000)[:D*SR]*.6+pad_('2022-10-01 Jade - Suspence Chord', D, 0, 5000)[:D*SR]*.45*W(.14, 0)+st(bow('A3', D, 1.0, 1), -.5)*.30*W(.2, 0)+st(bow('A3', D, 1.059, 2), .5)*.26*W(.17, 0); stereo('Mus_Tension', round_(ten, 5), .4)
    stereo('Mus_Menu', round_(pad_('2022-05-11 4am Doom Scrolling - Deep Pad', D, 0, 5000)[:D*SR]*.6+st(bow('D3', D, .75, 1, 1800), -.2)*.35*W(.12)+st(bow('A3', D, .75, 1, 2200), .25)*.22*W(.1, 0)+n_(calm('nri-Cricket', 28)[np.arange(D*SR) % (28*SR-4410)])*.03, 5), .5)
    S = pad_('2022-03-09 Sunflower - Chill Strings', D, 0, 4500)[:D*SR]*.55; pl = np.zeros(D*SR); note_ = [('D3 - Pluck 1', 1.), ('A3 - Pluck 1', 1.), ('A3 - Pluck 2', 1.335), ('G2 - Pluck 1', 1.), ('D3 - Pluck 2', 1.), ('A3 - Pluck 1', .891)]
    for i in range(18): n, p = note_[(i*5) % 6]; x = lp(cut(CE+n, pitch=p), 3200); s = int((1.+i*2.4)*SR); pl[s:s+len(x)] += x[:max(0, len(pl)-s)]*.5
    stereo('Mus_Safe', round_(S+st(room(pl, 2.4, .35, 2500)[:D*SR], .1)*.55, 5), .42)
    bpm = 132; bt = 60/bpm; bars = 16; L = bars*4*bt; o = np.zeros((int((L+3)*SR), 2)); B = lp(cut(TB+'Big Thump', pitch=.5), 420); hv = cut('25-CC0-bang-sfx/bang_07', pitch=.45); tk = hp(cut(WM+'wood_hit_02', 0, .12, 1.1), 400); sh = hp(cut('bb - Pill Bottles (Jun 2021)/Vitamin B - Shake 1', .1, .08), 2000)
    def hit(s, x, g_, p=0.): i = int(s*SR); q = min(len(x), len(o)-i); o[i:i+q] += st(x[:q], p)*g_
    cs = {q: [lp(cut(CE+f'C2 - Sforzando {v}', pitch=q), 1500)[:int(.42*SR)] for v in (1, 2)] for q in (1., 1.059, .944, 1.189)}
    for b in range(bars*4):
        t = b*bt; hit(t, B, 1. if b % 4 in (0, 3) else .55); b % 8 == 0 and hit(t, lp(hv, 700), .5); b % 2 and hit(t+bt/2, tk, .35, .4); q = [1., 1., 1.059, .944, 1., 1., 1.189, 1.059][(b//8) % 8]
        for k in range(4): hit(t+k*bt/4, sh, .10 if k else .2, -.4)
        for k in (0, 1.5, 2.5) if b % 2 == 0 else (0.5,): hit(t+k*bt/2, fade(cs[q][b % 2], .005, .1), .55, -.1)
    n = int(L*SR); y = o[:n]; y[:len(o)-n] += o[n:]; bed = pad_('2023-04-15 Sometimes, You Don', L, 0, 2500)[:n]; stereo('Mus_Chase', n_(y)+bed*.3, .66)
    sf = lambda n, v, p: lp(cut(CE+f'{n} - Sforzando {v}', pitch=p), 5000); save('Sting', room(put(3., (sf('A3', 1, 1.), 0, .7), (sf('A3', 2, 1.059), 0, .7), (sf('A3', 1, 1.414), .01, .5), (sf('C2', 1, 1.), 0, .9), (lp(hv, 500), 0, .9)), 2.8, .5, 4000), .78)
    save('Win', room(put(6., *[(lp(cut(CE+n+' - Sustain 1', .2, 2.6, p), 4000)*np.interp(np.arange(len(lp(cut(CE+n+' - Sustain 1', .2, 2.6, p), 4000))), [0, 9000, 60000, 130000], [0, 1, .8, 0]), s, .6) for n, p, s in (('D3', 1., 0), ('A3', 1., .5), ('D3', 1.26, 1.0), ('A3', 1.335, 1.6), ('A3', 1.682, 2.2))]), 3, .5, 3500), .55); save('Lose', room(put(6., *[(sf(n, 1, p), s, .7) for n, p, s in (('D3', 1., 0), ('D3', .944, .6), ('G2', 1., 1.2), ('C2', 1., 1.9))], (lp(hv, 400), 1.9, .6)), 3, .6, 2200), .55); save('Objective', room(put(1.8, (lp(cut(CE+'D3 - Pluck 1'), 3500), 0, .7), (lp(cut(CE+'A3 - Pluck 2'), 3500), .2, .7)), 1.4, .35), .36)
def ui():
    save('UI_Click', put(.12, (cut(BP+'Mech Pencil Click 1', 0, .08), 0, .9)), .34); save('UI_Hover', hp(cut(BP+'Pen Cap Clicks 1', 0, .03, 1.4), 900), .12); save('UI_Back', cut(BP+'Mech Pencil Click 2', 0, .09, .8), .32); save('UI_Good', put(.5, (cut(BP+'Pen Cap Clicks 2', 0, .08), 0, .5), (cut(BP+'Mech Pencil Lines 1', .1, .28), .06, .7)), .34)
ALL = (birds, ambience, storm, steps, gear, works, beasts, speech, tapes, guns, music, ui); ONLY = set()
if __name__ == '__main__':
    want = sys.argv[1:]; ONLY |= {w for w in want if w[0].isupper()}; want = [w for w in want if w[0].islower()]
    for f in ALL:
        if not want or f.__name__ in want: f(); print('done', f.__name__, flush=True)
