# a robot plays whole games and reports anything that jumps, snaps, slides, or ends up inside something: games.py HOW_MANY SECONDS
import asyncio, json, sys, random
from playwright.async_api import async_playwright
N = int(sys.argv[1]); SECS = float(sys.argv[2]); OUT = '/tmp/games.json'
H = open('/home/claude/build3d/tools/harness.js').read()
async def main():
    res = []
    async with async_playwright() as p:
        b = None
        for i in range(N):
            if i % 5 == 0:
                if b: await b.close()
                b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
                pg = await b.new_page(viewport={'width': 320, 'height': 180})
                errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
                await pg.add_init_script("window.__noLoop=true; window.__noAutoQuality=true; window.__noHD=true; "); await pg.goto("file:///home/claude/build3d/dist3/index.html")
                await pg.wait_for_function("!document.getElementById('startBtn').disabled", timeout=240000)
                await pg.evaluate(f"document.querySelectorAll('#setDiff button')[{i % 3}].click()")
                await pg.click("#startBtn"); await pg.wait_for_timeout(200); await pg.keyboard.press("m")
            else:
                await pg.evaluate("__g.newGame()")
            r = await pg.evaluate(H, [SECS, i]); r['errs'] = errs[:]; errs.clear(); res.append(r)
            r['missing']=(await pg.evaluate('__g.audioState'))['missing']; print(i, 'state', r.get('state'), 'missing', r['missing'], 'wave', r['wave'], 'kills', r['kills'], 'z', r['z'], 'jumps', sum(r['jumps'].values()), 'yaw', sum(r['yawSnap'].values()), 'slide', sum(r['slide'].values()), 'inside', sum(r['inside'].values()), 'pstuck', r['pStuck'], 'errs', len(r['errs']), flush=True)
            json.dump(res, open(OUT, 'w'))
        await b.close()
    S = lambda d: sum(d.values()); print(len(res), 'games:', ', '.join(f'{k} {sum(S(r[k]) for r in res)}' for k in ('jumps', 'yawSnap', 'yPop', 'slide', 'animThrash', 'inside')), ', errors', sum(len(r['errs']) for r in res), ', missing sounds', sum(len(r['missing']) for r in res))
asyncio.run(main())
