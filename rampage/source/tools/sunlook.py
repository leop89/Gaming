# the same four street views under different suns: sunlook.py OUT.jpg
import asyncio, sys, subprocess
from playwright.async_api import async_playwright
V=[(-.14,.9,.14,4.6,1.55,42),(-.15,.86,.45,3.5,1.3,30),(-.28,.86,.3,5,1.3,30),(-.28,.86,.3,5.5,1.6,44),(-.2,.9,.15,5.5,1.5,44)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':720,'height':400}); pg.on('pageerror',lambda e:print(str(e)[:300])); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn'); await pg.wait_for_timeout(1500); await pg.evaluate("document.getElementById('hud').style.display='none';__g.hideVM();__g.sim(.1)"); f=[]
        for i,(x,y,z,a,e,bx) in enumerate(V[:1]):
            for j,(px,pz,yaw) in enumerate([(0,None,0),(0,-60,0),(3,-60,-1.2),(-3,-95,1.1)]):
                await pg.evaluate("([x,y,z,a,e,bx,px,pz,yaw])=>{const g=__g,P=g.player;__r.SUN_DIR.set(x,y,z).normalize();__r.sun.intensity=a;__r.scene.environmentIntensity=e;const c=__r.sun.shadow.camera;c.left=c.bottom=-bx;c.right=c.top=bx;c.updateProjectionMatrix();P.x=px;if(pz!==null)P.z=pz;P.hp=100;P.yaw=yaw;P.pitch=.03;g.sim(.05);g.frame()}",[x,y,z,a,e,bx,px,pz,yaw]); fn=f'/tmp/sun_{i}{j}.png'; await pg.screenshot(path=fn); f.append(fn)
        await b.close(); subprocess.run(['montage']+f+['-tile','4x','-geometry','520x+3+3',sys.argv[1]])
asyncio.run(main())
