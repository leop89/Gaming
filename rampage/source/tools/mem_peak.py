# how much memory a page takes through a minute of fighting: mem_peak.py INDEX.html
import asyncio, sys, subprocess
from playwright.async_api import async_playwright
def rss(): return sum(int(x) for x in subprocess.run("ps -eo rss,comm | grep -i chrom | awk '{print $1}'",shell=True,capture_output=True,text=True).stdout.split())//1024
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']); pg=await b.new_page(viewport={'width':640,'height':360}); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;"); await pg.goto('file://'+sys.argv[1]); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000); print('menu',rss(),flush=True); await pg.click('#startBtn')
        for n in range(7):
            r=await pg.evaluate("()=>{const g=__g,P=g.player;for(let i=0;i<300;i++){P.hp=100;P.z-=.05;if(i%15==0)for(const e of [...g.enemies])if(!e.dead&&Math.hypot(e.obj.position.x-P.x,e.obj.position.z-P.z)<14){g.dbg.hit?g.dbg.hit(e,400,false):0}g.sim(1/30);}g.frame();const m=__r.renderer.info.memory;return [Math.round(performance.memory.usedJSHeapSize/1e6),m.geometries,m.textures,g.enemies.length]}"); print(n,rss(),r,flush=True)
        await b.close()
asyncio.run(main())
