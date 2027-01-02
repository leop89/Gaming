# how far a planted foot drifts while people walk and run (metres a second; real feet: 0)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':320,'height':180}); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:200]))
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000); await pg.click('#startBtn')
        print(await pg.evaluate("""()=>{const g=__g,out={walk:[],run:[]},V=g.player.position; const st=new Map(); for(let i=0;i<900;i++){ g.player.hp=100; g.sim(.05); for(const a of g.allies){ if(a.dead||a.pain>0)continue; const role=a.cur===a.actions.walk?'walk':a.cur===a.actions.run?'run':null; a.obj.updateMatrixWorld(true); const f=['mixamorigLeftToeBase','mixamorigRightToeBase'].map(n=>{const o=a.obj.getObjectByName(n).matrixWorld.elements;return [o[12],o[13],o[14]]}); const p=st.get(a); if(p&&role&&p.role===role&&a.spd>.5){const k=f[0][1]<f[1][1]?0:1; if(f[k][1]<.1&&p.f[k][1]<.1) out[role].push([Math.hypot(f[k][0]-p.f[k][0],f[k][2]-p.f[k][2])/.05,a.spd]);} st.set(a,{role,f}); } }
          const med=a=>{a.sort((x,y)=>x-y);return a.length?+a[a.length>>1].toFixed(2):null}; return Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{samples:v.length,drift:med(v.map(x=>x[0])),speed:med(v.map(x=>x[1]))}]))}"""),E); await b.close()
asyncio.run(main())
