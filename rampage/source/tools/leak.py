# plays on for minutes and watches whether memory keeps growing
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--expose-gc']); pg=await b.new_page(viewport={'width':320,'height':180}); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:200])); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn')
        for m in range(7):
            r=await pg.evaluate("""async()=>{const g=__g,P=g.player,R=__r.renderer; for(let i=0;i<600;i++){P.hp=100;P.yaw=0;P.x=Math.max(-5,Math.min(5,P.x));g.keys.w=true;g.keys.shift=true;if(i%40==0)P.x=-P.x;const e=g.enemies.find(e=>e.state!=='dead');if(e&&i%8==0){P.yaw=Math.atan2(-(e.x-P.x),-(e.z-P.z));P.mag[2]=30;g.fire()}P.yaw=0;g.sim(.05);if(i%30==0){g.frame();await new Promise(r=>setTimeout(r,30))}} if(window.gc)gc(); let n=0;__r.scene.traverse(()=>n++); return {z:Math.round(P.z),geo:R.info.memory.geometries,tex:R.info.memory.textures,prog:R.info.programs.length,objects:n,js:Math.round(performance.memory.usedJSHeapSize/1e6),state:g.state,allies:g.allies.length,enemies:g.enemies.length,items:g.items.length}}"""); import subprocess; rss=subprocess.run("ps -eo rss,args | grep -- --type= | grep -v grep | sort -rn | head -2 | awk '{print int($1/1000)}'",shell=True,capture_output=True,text=True).stdout.split(); print(m,r,'MB used by page/graphics',rss,flush=True)
        print(E); await b.close()
asyncio.run(main())
