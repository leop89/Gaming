# film strips of apes going down, and numbers that say whether the bodies behave: falls.py OUT.jpg
import asyncio, sys, subprocess
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=await b.new_page(viewport={'width':760,'height':300}); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:300])); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true"); await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled"); await pg.click('#startBtn'); await pg.wait_for_timeout(3000); await pg.evaluate("document.getElementById('hud').style.display='none';__g.hideVM();__g.sim(.1)")
        k=0; rest=[]
        for shot in ['front','head','blast']:
            await pg.evaluate("""(shot)=>{const g=__g,P=g.player;g.dbg.setWave(1);for(const e of g.enemies)e.obj.visible=false;g.enemies.length=0;P.yaw=0;P.pitch=-.1;P.hp=100;window.A=['c','m','n','g','b'].map((t,i)=>{const e=g.dbg.spawn(t,P.x-3+i*1.5,P.z-5.2-(t=='g'?.8:0));e.yaw=i%2?.5:-.4;e.noChain=true;e.obj.rotation.y=e.yaw;return e});g.sim(.05);for(let i=0;i<12;i++)for(const e of A){e.mixer.update(.05)}
              if(shot==='blast'){g.dbg.blast(P.x,0.3,P.z-6)}else for(const e of A)g.dbg.hit(e,999,shot==='head');}""",shot)
            for n,t in enumerate([0,.15,.15,.25,.5,1.6]):
                await pg.evaluate("(t)=>{const g=__g;const P=g.player;P.hp=100;for(let s=0;s<t-1e-6;s+=.05)for(const e of A)g.dbg.brain(e,.05);g.frame()}",t); await pg.screenshot(path=f'/tmp/fall_{k}.png'); k+=1
            print(shot, await pg.evaluate("""()=>A.map(e=>{const R=e.rag;if(!R)return 'none';const ps=Object.values(R.J).map(j=>j.p);const stretch=Math.max(...R.sticks.map(([a,b,lo,hi])=>{const d=a.p.distanceTo(b.p);return d>hi?d/hi-1:d<lo?1-d/lo:0}));return {t:+R.t.toFixed(2),still:!!R.still,low:+Math.min(...ps.map(p=>p.y)).toFixed(2),high:+Math.max(...ps.map(p=>p.y)).toFixed(2),stretch:+stretch.toFixed(2)}})"""))
            # where they ended up, from close by
            for n in range(5):
                await pg.evaluate("(n)=>{const g=__g,P=g.player,e=A[n],x=P.x,z=P.z,y=P.yaw,p=P.pitch;const s=e.sizeK;P.x=e.x+.3;P.z=e.z+1.9*s+.5;P.yaw=Math.atan2(-(e.x-P.x),-(e.z-P.z));P.pitch=-.72;for(const q of g.enemies)q.obj.visible=true;g.frame();P.x=x;P.z=z;P.yaw=y;P.pitch=p}",n); await pg.screenshot(path=f'/tmp/rest_{len(rest)}.png'); rest.append(1)
        subprocess.run(['montage']+[f'/tmp/rest_{i}.png' for i in range(len(rest))]+['-tile','5x','-geometry','420x300+3+3',sys.argv[1].replace('.jpg','_rest.jpg')])
        print(E); await b.close(); subprocess.run(['montage']+[f'/tmp/fall_{i}.png' for i in range(k)]+['-tile','2x','-geometry','760x300+3+3',sys.argv[1]])
asyncio.run(main())
