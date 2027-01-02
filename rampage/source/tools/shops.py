# the painted shop pictures, and every shop seen from the pavement: shops.py OUT
import asyncio, sys, subprocess, base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':900,'height':420}); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:300])); pg.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' else None); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn'); await pg.wait_for_timeout(2500); await pg.evaluate("document.getElementById('hud').style.display='none';__g.hideVM();__g.sim(.1)")
        u=await pg.evaluate("__r.shopSheet().image.toDataURL('image/jpeg',.85)"); open(sys.argv[1]+'_sheet.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        seen=await pg.evaluate("""()=>{const out=[];for(let n=-1;n>-30;n--)for(const s of [1,-1])out.push([n,s]);return out}"""); k=0; await pg.evaluate("window.__near="+(sys.argv[3] if len(sys.argv)>3 else '7.2'))
        near=len(sys.argv)>2
        if near:
            spots=await pg.evaluate("()=>{const o=[];for(const w of __r.shops||[])o.push(w);return o}")
            spots=[x for want in map(int,sys.argv[2].split(',')) for x in [w for w in spots if w[2]==want][:2]]; print(spots)
        for n,s in [(x[0],x[1]) for x in spots] if near else [(-1,1),(-2,1),(-3,-1),(-1,-1),(-2,-1),(-5,1),(-6,1),(-6,-1),(-7,1),(-7,-1),(-10,1),(-10,-1)]:
            await pg.evaluate("([n,s])=>{const NEAR=window.__near||7.2;const g=__g,P=g.player;P.hp=100;P.x=s*(NEAR);P.z=(n+.5)*9.6+1.2;P.yaw=s>0?-Math.PI/2+.12:Math.PI/2-.12;P.pitch=.06;g.sim(.05);for(const a of g.allies)a.obj.visible=false;g.frame()}",[n,s]); await pg.screenshot(path=f'/tmp/shop_{k}.png'); k+=1
        print(E); await b.close(); subprocess.run(['montage']+[f'/tmp/shop_{i}.png' for i in range(k)]+['-tile','3x','-geometry','700x+3+3',sys.argv[1]+'.jpg'])
asyncio.run(main())
