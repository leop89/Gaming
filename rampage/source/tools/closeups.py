# posed close-ups of the running game: closeups.py OUTDIR
import asyncio, sys
from playwright.async_api import async_playwright
O=sys.argv[1]; PART=sys.argv[2] if len(sys.argv)>2 else '1'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':1280,'height':720}); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:200])); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD="+('true' if PART!='1' else 'false')); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn'); await pg.evaluate("__g.player.yaw=0;__g.player.pitch=0;__g.sim(.3);__g.frame()"); await pg.wait_for_timeout(6000)
        async def shot(n,js,hide=False): await pg.evaluate("()=>{const g=__g,P=g.player;P.hp=100;"+js+";g.hud(5);g.frame()}"); await pg.screenshot(path=f'{O}/{n}.png')
        if PART=='1':
          await shot('apes',"g.dbg.setWave(1);['c','m','n','b','g'].forEach((t,i)=>{const e=g.dbg.spawn(t,P.x-3.4+i*1.7,P.z-5-(i==4?1:0));e.yaw=0;e.obj.rotation.y=0;e.noChain=true});for(let i=0;i<4;i++)g.sim(.05)")
          await shot('ape_near',"for(let i=0;i<14;i++){P.hp=100;g.sim(.05)}")
          await shot('fire',"const e=g.enemies.filter(e=>e.state!=='dead').sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];P.yaw=Math.atan2(-(e.x-P.x),-(e.z-P.z));P.pitch=-.15;P.mag[2]=30;P.lastShot=-9;g.fire()")
          await shot('fire2',"g.keys.mouseFire=true;g.sim(.05);g.sim(.05);P.lastShot=-9;g.fire()")
          await shot('after',"for(let i=0;i<30;i++){P.hp=100;const e=g.enemies.filter(e=>e.state!=='dead').sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];if(e){P.yaw=Math.atan2(-(e.x-P.x),-(e.z-P.z));P.pitch=Math.atan2(e.T.height*.5-1.6,Math.hypot(e.x-P.x,e.z-P.z))}P.mag[2]=30;g.sim(.05)}g.keys.mouseFire=false;P.pitch=-.35;g.sim(.5)")
        if PART=='1': print(E); await b.close(); return
        await pg.evaluate("__g.enemies.forEach(e=>{if(e.state!=='dead'){e.x=300}});__g.player.mag[2]=3;__g.startReload()")
        for i in range(5): await shot(f'reload{i}',"P.pitch=0;g.sim(.3)")
        await shot('people',"const A=g.allies.filter(a=>!a.dead&&a.still).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));const a=A[0];P.x=a.x>0?a.x-3.2:a.x+3.2;P.z=a.z+1.2;P.yaw=Math.atan2(-(a.x-P.x),-(a.z-P.z));P.pitch=-.05;g.sim(.1)")
        await shot('walkers',"const a=g.allies.filter(a=>!a.dead&&a.walkDir).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];P.x=a.x*.55;P.z=a.z+a.walkDir*2.5;P.yaw=Math.atan2(-(a.x-P.x),-(a.z-P.z));g.sim(.1)")
        await shot('wall',"P.x=9;P.yaw=-1.2;P.pitch=.15;g.sim(.05)")
        await shot('corner',"P.x=0;P.z-=30;P.yaw=.7;P.pitch=.1;g.sim(.1)")
        for w in (1,3): await shot(f'gun{w}',f"P.has[3]=true;P.mag[3]=6;P.yaw=0;P.pitch=0;g.switchWeapon({w});g.sim(1)")
        await shot('boom',"g.dbg.spawn('c',P.x,P.z-9);P.nades=2;P.pitch=.05;g.throwGrenade();for(let i=0;i<58;i++){P.hp=100;g.sim(.05)}")
        print(E); await b.close()
asyncio.run(main())
