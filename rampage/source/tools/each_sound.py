# plays every sound the game can ask for, one at a time at 4 m, and measures how loud and how long it really is
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width':320,'height':180}); pg.on('pageerror', lambda e: print('ERR',str(e)[:200]))
        await pg.add_init_script("""window.__noLoop=true;window.__noAutoQuality=true;
         const oc=AudioNode.prototype.connect; AudioNode.prototype.connect=function(d,...r){ if(d instanceof AudioDestinationNode&&this.context instanceof AudioContext){ if(!window.__an){window.__an=this.context.createScriptProcessor(1024,2,1);window.__blk=[];__an.onaudioprocess=e=>{const a=e.inputBuffer.getChannelData(0),b=e.inputBuffer.getChannelData(1);let s=0,m=0;for(let i=0;i<a.length;i++){s+=(a[i]*a[i]+b[i]*b[i])/2;m=Math.max(m,Math.abs(a[i]),Math.abs(b[i]))}__blk.push([Math.sqrt(s/a.length),m])};oc.call(__an,d);} oc.call(this,__an);} return oc.call(this,d,...r)}""")
        await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000)
        await pg.evaluate("document.body.click()")
        r = await pg.evaluate("""async()=>{const g=__g,S=g.sounds,out=[],at={x:g.player.x,z:g.player.z-4,voice:1,woman:1};const w=t=>new Promise(r=>setTimeout(r,t));
          const go=async(n,f)=>{const q=Date.now();while(__blk.length>3&&__blk.slice(-3).some(x=>x[0]>1e-4)&&Date.now()-q<9000)await w(60);__blk.length=0;f();await w(1500);const B=__blk.slice(),rate=44100/1024;const k=Math.max(1,Math.round(.2*rate));let best=0;for(let i=0;i+k<=B.length;i++){let s=0;for(let j=0;j<k;j++)s+=B[i+j][0]**2;best=Math.max(best,Math.sqrt(s/k))}out.push([n,best?(20*Math.log10(best)).toFixed(1):'SILENT',(20*Math.log10(Math.max(1e-5,...B.map(x=>x[1])))).toFixed(1)])};
          const H=S.sfx;const L={};for(const k of Object.keys(H))L[k]=()=>H[k](4,at);for(const m of ['stone','metal','glass','flesh'])L['impact '+m]=()=>H.impact(m,at);delete L.impact;for(const i of [1,2,3])L['reload '+i]=()=>H.reload(i);delete L.reload;L.thud=()=>H.thud(4,true,at);for(const k of Object.keys(S.apeSfx))L['ape '+k]=()=>k==='roar'?S.apeSfx.roar(4,at):S.apeSfx[k](4,1,at);for(const k of Object.keys(S.people))L['person '+k]=()=>S.people[k](at);
          for(const k in L)await go(k,L[k]);return [out,g.audioState.missing]}""")
        for x in sorted(r[0], key=lambda x: -99 if x[1]=='SILENT' else -float(x[1])): print('%-18s 0.2s level %7s  peak %s'%tuple(x))
        print('missing', r[1]); await b.close()
asyncio.run(main())
