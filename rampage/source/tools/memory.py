# how much picture memory the game holds: memory.py [phone]
import asyncio, sys
from playwright.async_api import async_playwright
PH=len(sys.argv)>1
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(**(dict(viewport={'width':844,'height':390},device_scale_factor=3,is_mobile=True,has_touch=True) if PH else dict(viewport={'width':1280,'height':720})))
        pg=await ctx.new_page(); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;")
        await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled")
        await pg.click('#startBtn'); await pg.evaluate("for(let i=0;i<60;i++)__g.sim(1/30);__g.frame()"); await pg.wait_for_timeout(4000)
        print(await pg.evaluate("""()=>{const R=__r,seen=new Map();const add=t=>{if(!t||!t.isTexture)return;const i=t.image;if(!i)return;const w=i.width||0,h=i.height||0;const s=t.source.uuid;if(!seen.has(s))seen.set(s,[w*h*4*1.33/1e6,w,h,t.name])};
          R.scene.traverse(o=>{for(const m of [].concat(o.material||[])){for(const k in m)add(m[k])}});const mats=new Set();R.scene.traverse(o=>{for(const m of [].concat(o.material||[]))mats.add(m)});
          for(const a of Object.values(R.PBR_BASE||{}))for(const k in a)add(a[k]);
          const L=[...seen.values()].sort((a,b)=>b[0]-a[0]);return {textures:L.length,MB:Math.round(L.reduce((s,x)=>s+x[0],0)),top:L.slice(0,8).map(x=>x[1]+'x'+x[2]+' '+x[3]),info:R.renderer.info.memory,pr:R.renderer.getPixelRatio(),heap:Math.round(performance.memory.usedJSHeapSize/1e6)}}""")); await b.close()
asyncio.run(main())
