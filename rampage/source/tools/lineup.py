import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1500,'height':560}); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("window.__noLoop=true; window.__noAutoQuality=true; ")
        await pg.goto("file:///home/claude/build3d/dist3/index.html"); await pg.wait_for_function("!document.getElementById('startBtn').disabled", timeout=240000)
        await pg.click("#startBtn"); await pg.wait_for_timeout(300); await pg.keyboard.press("m")
        for k,(role,t,ry) in enumerate([('idle',3,0),('walk',.35,1.1),('run',.2,1.1),('fear',1.4,0),('cower',1,0),('talk',3,.5)]):
            await pg.evaluate("""([role,t,ry])=>{const g=__g,P=g.player; if(!window.L){for(let i=0;i<6;i++)g.sim(0.05); const S={}; for(const a of g.allies) if(!S[a.who]) S[a.who]=a; window.L=Object.values(S).sort((a,b)=>a.who<b.who?-1:1); window.X=P.x; window.Z=P.z; g.hideVM&&g.hideVM(true);}
              P.yaw=0;P.pitch=-0.06; const n=L.length; L.forEach((a,i)=>{a.obj.position.set(X+(i-(n-1)/2)*0.78,0,Z-6.2); a.obj.rotation.y=ry; for(const r in a.actions) a.actions[r].stop(); const c=a.actions[role]; c.reset(); c.play(); c.setEffectiveWeight(1); a.mixer.setTime(0); a.mixer.update(t+i*0.03);}); document.querySelectorAll('#hud,.hud').forEach(e=>e.style.display='none'); window.N=n; (g.frame||(()=>{}))();}""",[role,t,ry])
            await pg.wait_for_timeout(300); await pg.screenshot(path=f'/tmp/line{k}.png')
        print(await pg.evaluate("[N,L.map(a=>a.who+':'+a.voice.toFixed(2))]"), errs); await b.close()
asyncio.run(main())
