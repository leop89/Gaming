# records what a player hears while an automatic player fights: listen.py <index.html> <out.webm> <seconds>
import asyncio, sys, base64
from playwright.async_api import async_playwright
H = open('/home/claude/build3d/tools/harness.js').read(); a = H.index('let best = null, bs = 1e9;'); b = H.index('if ((P.mag[2]'); BOT = H[a:b]; c = H.index('const lineHitsCitizen'); LH = H[c:H.index('\n', c)]
async def main(src, out, secs):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width':320,'height':180}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('console', lambda m: errs.append(m.text[:160]) if m.type=='error' else None)
        await pg.add_init_script("""window.__noLoop=true; window.__noAutoQuality=true; 
          const oc=AudioNode.prototype.connect; AudioNode.prototype.connect=function(d,...r){ if(d instanceof AudioDestinationNode && this.context instanceof AudioContext){ if(!window.__tap){ window.__tap=this.context.createMediaStreamDestination(); } oc.call(this,window.__tap);} return oc.call(this,d,...r); };""")
        await pg.goto('file://'+src); await pg.wait_for_function("!document.getElementById('startBtn').disabled", timeout=240000)
        await pg.click('#startBtn'); await pg.wait_for_timeout(300)
        r = await pg.evaluate("""async ([secs])=>{ const g=__g,P=g.player; %s
          const rec=new MediaRecorder(__tap.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:160000}), ch=[]; rec.ondataavailable=e=>ch.push(e.data); rec.start(500); let t=0,last=performance.now(); const t0=last; let steps=0;
          await new Promise(done=>{ const iv=setInterval(()=>{ const now=performance.now(); let n=Math.min(6,Math.round((now-last)/50)); last+=n*50; for(;n-->0;){ t+=.05; steps++; if(g.state!=='playing') break; P.hp=Math.max(P.hp,40); %s if((P.ammo[2]||0)<60)P.ammo[2]=180; g.sim(.05);} if(now-t0>secs*1000||g.state!=='playing'){clearInterval(iv);done();} },25); });
          rec.stop(); await new Promise(r=>rec.onstop=r); const buf=new Uint8Array(await new Blob(ch).arrayBuffer()); let s=''; for(let i=0;i<buf.length;i+=32768) s+=String.fromCharCode(...buf.subarray(i,i+32768)); return {b:btoa(s),kills:g.kills,steps,state:g.state,a:JSON.stringify(g.audioState)}; }""" % (LH, BOT), [secs])
        open(out,'wb').write(base64.b64decode(r['b'])); print(out, {k:v for k,v in r.items() if k!='b'}, errs[:4]); await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2], float(sys.argv[3])))
