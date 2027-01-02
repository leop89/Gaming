# Builds every recorded sound in the game from CC0 / public-domain recordings. Output: packed3/snd_mp3
import subprocess, numpy as np, os, glob
from scipy.signal import butter, sosfilt
SR = 44100; K = '/tmp/gse/package/public/sounds/'; S = '/home/claude/snd/'; O = '/home/claude/build3d/packed3/snd_mp3/'; rng = np.random.default_rng(7)
def L(p, ss=None, t=None):
    a = ['ffmpeg', '-v', '0'] + (['-ss', str(ss)] if ss else []) + (['-t', str(t)] if t else []) + ['-i', p if p[0] == '/' else K + p + '.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    a = np.frombuffer(subprocess.run(a, capture_output=True).stdout, np.float32).astype(np.float64); assert len(a) > 50, p
    return a / np.abs(a).max()
def F(a, hz, t, o=2): return sosfilt(butter(o, hz, t, fs=SR, output='sos'), a)
def sp(a, r): n = int(len(a) / r); return np.interp(np.arange(n) * r, np.arange(len(a)), a)
def mix(*p):
    n = max(len(a) + int(d * SR) for a, _, d in p); o = np.zeros(n)
    for a, g, d in p: i = int(d * SR); o[i:i + len(a)] += a * g
    return o
def cut(a, s, fo=.05): a = a[:int(s * SR)].copy(); k = min(len(a), int(fo * SR)); a[-k:] *= np.linspace(1, 0, k) ** 2; return a
def onset(a, th=.25): i = np.argmax(np.abs(a) > th * np.abs(a).max()); return a[max(0, i - int(.002 * SR)):]
def shots(p, gap=.25):       # a recording of several shots -> each one on its own
    a = L(p); e = np.abs(a); out = []; i = 0
    while i < len(a):
        if e[i] > .5: out.append(i); i += int(gap * SR)
        else: i += 1
    return [a[max(0, s - 60):(out[k + 1] - 400 if k + 1 < len(out) else len(a))] for k, s in enumerate(out)]
def street(a, d=1.5, g=.3, lp=2400, seed=1):   # echo off the buildings, with two clear slaps
    r = np.random.default_rng(seed); n = int(d * SR); ir = r.normal(0, 1, n) * np.exp(-np.arange(n) / SR * (5.5 / d)); ir[:int(.03 * SR)] = 0; ir = F(ir, lp, 'low')
    for t, v in ((.17, 5), (.36, 2.6)): i = int(t * SR); ir[i:i + 300] += r.normal(0, 1, 300) * v * np.abs(ir).max() / 5
    m = len(a) + n; w = np.fft.irfft(np.fft.rfft(a, m) * np.fft.rfft(ir, m), m); return mix((a, 1, 0), (w / np.abs(w).max() * np.abs(a).max(), g, 0))
def thump(f0, f1, d, k=18): t = np.arange(int(d * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t * k); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5 / d)
def rms(a, w=.15): w = min(len(a), int(w * SR)); return np.sqrt(np.convolve(a * a, np.ones(w) / w, 'valid').max())
def save(n, a, db=-16, w=.15, peak=.89, br='96k', clip=True):
    a = a - a.mean(); a = a * (10 ** (db / 20) / rms(a, w))
    if clip: a = np.where(np.abs(a) > .6, np.sign(a) * (.6 + .29 * np.tanh((np.abs(a) - .6) / .29)), a)     # soft ceiling
    m = np.abs(a).max(); a = a * min(1, peak / m); k = min(40, len(a)); a[:k] *= np.linspace(0, 1, k)
    subprocess.run(['ffmpeg', '-v', '0', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', br, O + n + '.mp3'], input=a.astype(np.float32).tobytes()); SET.append((n, len(a) / SR, 20 * np.log10(rms(a, w)), np.abs(a).max()))
SET = []
if __name__ == '__main__':
    for f in glob.glob(O + '*.mp3'):
        if not os.path.basename(f).startswith(('ape_',)): os.remove(f)
    # ---- guns: real shots, weight under them, the street answering
    P2, P3, P4 = shots('opengameart/gunshot-2'), shots('opengameart/gunshot-3'), shots('opengameart/gunshot-4'); print('shots', len(P2), len(P3), len(P4))
    for i in range(3):
        save(f'gun_pistol{i+1}', cut(street(mix((cut(P2[i % len(P2)], .5, .3), 1, 0), (thump(150, 55, .14), .45, 0)), 1.1, .22, 2600, i), 1.3, .6), -14, .05)
        save(f'gun_rifle{i+1}', cut(street(mix((cut(sp(P4[i % len(P4)], 1.06), .33, .2), 1, 0), (F(cut(P2[(i + 2) % len(P2)], .12, .08), 1600, 'high'), .5, 0), (thump(125, 48, .12), .5, 0)), .9, .2, 2400, 10 + i), 1.0, .5), -14, .05)
        save(f'gun_shotgun{i+1}', cut(street(mix((cut(sp(P3[i % len(P3)], .8), .6, .35), 1, 0), (cut(sp(P4[(i + 1) % len(P4)], .7), .5, .3), .6, .004), (thump(95, 38, .3), .8, 0)), 1.6, .3, 2000, 20 + i), 1.9, .9), -12, .07)
        ex = L(f'sci-fi-sounds/explosionCrunch_00{i}'); lo = L(f'sci-fi-sounds/lowFrequency_explosion_00{i % 2}')
        save(f'boom{i+1}', cut(street(mix((sp(ex, .8), .8, 0), (sp(lo, .9), .9, 0), (cut(sp(P3[i % len(P3)], .55), .7, .4), .7, 0), (thump(70, 28, .8, 9), .9, 0)), 2.2, .3, 1500, 30 + i), 3.0, 1.4), -12, .2)
    r1, r2, r3, r4 = [L(f'opengameart/reload-{i}') for i in (1, 2, 3, 4)]; clk, lat, belt = L('rpg-audio/metalClick'), L('rpg-audio/metalLatch'), L('rpg-audio/clothBelt')
    save('reload_rifle', mix((cut(belt, .5), .25, 0), (onset(lat), .6, .02), (onset(r3), .9, .34), (F(onset(r2), 200, 'high'), .0, 0), (sp(r4, 1.05), .9, .66)), -19)
    save('reload_pistol', mix((onset(sp(lat, 1.15)), .6, 0), (onset(sp(r3, 1.15)), .9, .3), (sp(r4, 1.25), .8, .6)), -19)
    save('reload_shotgun', mix((onset(sp(r3, .85)), .8, 0), (onset(sp(r3, .9)), .8, .24), (onset(sp(r3, .87)), .8, .48)), -19)
    save('pump', mix((sp(r4, .85), 1, 0),), -18); save('dry', mix((onset(sp(lat, 1.3)), 1, 0),), -24)
    save('swap', mix((cut(belt, .45, .2), .6, 0), (onset(clk), .5, .16)), -22); save('pin', mix((onset(sp(lat, 1.5)), .8, 0), (onset(clk), .5, .12)), -24)
    cas = L('freesound/casing-1'); cs = [onset(cas[int(a * SR):int(b * SR)], .3) for a, b in ((.55, .78), (.8, 1.05), (1.68, 2.0))]
    for i, c in enumerate(cs): save(f'casing{i+1}', F(cut(c, .25, .12), 9000, 'low'), -27)
    # ---- what bullets and fists do
    for i in range(3):
        save(f'hit_metal{i+1}', cut(L(f'impact-sounds/impactMetal_medium_00{i}'), .5, .3), -21); save(f'hit_stone{i+1}', mix((cut(L(f'impact-sounds/impactMining_00{i}'), .35, .25), .8, 0), (F(cut(L(f'impact-sounds/impactPlate_light_00{i}'), .2, .1), 900, 'high'), .25, 0)), -21)
        save(f'hit_flesh{i+1}', mix((cut(sp(L(f'impact-sounds/impactPunch_medium_00{i}'), 1.1), .25, .15), 1, 0), (F(cut(L(f'opengameart/squish-{i+1}'), .25, .15), 400, 'high'), .35, .01)), -20)
        save(f'punch{i+1}', mix((L(f'impact-sounds/impactPunch_heavy_00{i}'), 1, 0), (thump(95, 45, .16), .5, 0)), -15); save(f'slam{i+1}', cut(mix((sp(L(f'impact-sounds/impactSoft_heavy_00{i}'), .7), 1, 0), (thump(70, 30, .5, 10), 1, 0), (sp(L(f'impact-sounds/impactMining_00{i}'), .6), .4, .01)), 1.0, .5), -14)
        save(f'glass{i+1}', cut(L(f'impact-sounds/impactGlass_heavy_00{i}'), .7, .3), -21)
    # ---- feet on a pavement: sole plus a little grit
    for i in range(5): save(f'step{i+1}', mix((L(f'impact-sounds/footstep_concrete_00{i}'), .9, 0), (F(L(f'rpg-audio/footstep0{i}'), 500, 'high'), .55, .005)), -25, .05)
    for i, n in enumerate(('whoosh-5', 'whoosh-2')): save(f'whoosh{i+1}', mix((F(cut(sp(L('opengameart/whoosh-4'), 1.9 + i * .3), .3, .2), 5000, 'low'), .8, 0), (L('opengameart/' + n), .3, .05)), -24)
    save('pickup', mix((L('rpg-audio/handleSmallLeather2'), .8, 0), (onset(clk), .5, .1)), -20); save('bounce', onset(cut(L('impact-sounds/impactTin_medium_000'), .2, .1)), -24)
    save('tick', F(cut(L('interface-sounds/click_002'), .06, .04), 5200, 'low'), -23, .03); save('tick_head', mix((F(cut(L('interface-sounds/click_002'), .06, .04), 5200, 'low'), 1, 0), (cut(L('interface-sounds/glass_001'), .22, .15), .5, .01)), -21, .05)
    save('ui_over', F(cut(L('ui-audio/rollover2'), .1, .05), 6000, 'low'), -30, .05); save('ui_click', F(cut(L('ui-audio/click3'), .2, .1), 6000, 'low'), -24, .05)
    save('heart', F(L('opengameart/heartbeat-2'), 220, 'low'), -17, .3)
    for i, f in enumerate(('jingles_HIT03', 'jingles_HIT14')): save(('wave_clear', 'win')[i], cut(L('music-jingles/' + f), 3, 1), -19, .4)
    # ---- the city: traffic you can hear, not just feel
    t3, t2 = L('freesound/traffic-3'), L('freesound/traffic-2'); amb = L(S + 'Sunday_in_the_city_street_noise1.ogg', 5, 40)
    n = int(24 * SR); bed = np.zeros(n + 2 * SR)
    def loop(a, n): x = 2 * SR; out = np.zeros(n); i = 0; w = np.ones(len(a)); w[:x] = np.sin(np.linspace(0, np.pi / 2, x)); w[-x:] = np.cos(np.linspace(0, np.pi / 2, x));
    def tile(a, n):
        x = 2 * SR; w = np.ones(len(a)); w[:x] = np.sin(np.linspace(0, np.pi / 2, x)); w[-x:] = np.cos(np.linspace(0, np.pi / 2, x)); o = np.zeros(n); i = 0
        while i < n:
            for j, v in ((i, a * w),): k = np.arange(j, j + len(a)) % n; np.add.at(o, k, v)
            i += len(a) - x
            if n - i < len(a) * .5: break
        return o
    bed = tile(F(t3, 110, 'high') / rms(t3, 2), n) * .8 + tile(F(t2, 150, 'high') / rms(t2, 2), n) * .6 + tile(F(amb[:24 * SR], 180, 'high') / rms(F(amb, 180, 'high'), 2), n) * .7
    bed = F(bed, 7000, 'low'); pad = int(.25 * SR); save('city_amb', np.concatenate([bed[-pad:], bed, bed[:pad]]), -24, 3, br='80k', clip=False)
    sir = L(S + 'American_police_siren_i.ogg', 0, 26); save('city_siren', F(F(sir, 300, 'high'), 3000, 'low'), -18, 1, br='64k')
    for i, a in enumerate((L('opengameart/car_horn-1'), onset(L(S + 'Car_Horn.wav'), .1)[:int(1.1 * SR)])): save(f'car_horn{i+1}', cut(street(a, 1.0, .25, 1800, 50 + i), 1.6, .6), -18)
    # ---- people: one level for all of them
    for f in sorted(glob.glob(S + 'out/cit_*.ogg')): save(os.path.basename(f)[:-4], F(F(L(f), 140, 'high'), 7500, 'low'), -17, .3, br='64k')
    for n in ('gasp-1', 'gasp-2'): save('cit_' + n.replace('-', ''), L('freesound/' + n), -22, .2, br='64k')
    for n, d, r, p in SET: print(f'{n:16s}{d:6.2f}s {r:6.1f} dB peak {p:.2f}')
