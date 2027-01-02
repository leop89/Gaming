# apes alive and dead in real play, close up: apes_live.py OUT.jpg
import asyncio, sys, subprocess
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':800,'height':450}); E=[]; pg.on('crash',lambda _:print('CRASH')); pg.on('pageerror',lambda e:E.append(str(e)[:300])); pg.on('console',lambda m:E.append(m.text[:500]) if m.type=='error' else None); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn'); await pg.wait_for_timeout(3000)
        await pg.evaluate("document.getElementById('hud').style.display='none';__g.hideVM()"); f=[]
        for _ in range(3): await pg.evaluate("__g.sim(.05);__g.frame()"); await pg.wait_for_timeout(1500)
        for i,t in enumerate('cmngb'): await pg.evaluate("([t,i])=>{__g.dbg.spawn(t,__g.player.x-3.6+i*1.9,__g.player.z-9);__g.frame()}",[t,i]); await pg.wait_for_timeout(800)
        async def shot(n): await pg.evaluate("__g.player.hp=100;__g.player.yaw=0;__g.player.pitch=-.12;__g.frame()"); await pg.screenshot(path=f'/tmp/al_{n}.png'); f.append(f'/tmp/al_{n}.png')
        await pg.evaluate("__g.sim(.05)"); await shot(0); await pg.evaluate("__g.sim(.35)"); await shot(1)
        await pg.evaluate("for(const e of __g.enemies)__g.dbg.hit(e,2000,false)")
        for n in range(2,6): await pg.evaluate("__g.sim(%s)"%[.15,.2,.35,1.4][n-2]); await shot(n)
        await pg.evaluate("__g.allies.slice(0,4).forEach((a,i)=>{a.x!==undefined&&(a.x=__g.player.x-2+i*1.3,a.z=__g.player.z-4);a.obj.position.set(__g.player.x-2+i*1.3,a.obj.position.y,__g.player.z-4)});__g.sim(.05)"); await shot(6)
        print(E); await b.close(); subprocess.run(['montage']+f+['-tile','2x','-geometry','800x+3+3',sys.argv[1]])
asyncio.run(main())
