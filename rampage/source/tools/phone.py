# an imitated iPhone-size touch screen: pictures of each page + real finger tests of every control
import asyncio, sys
from playwright.async_api import async_playwright
O='/tmp/cap/phone'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':844,'height':390},device_scale_factor=1.5,is_mobile=True,has_touch=True)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:300])); pg.set_default_timeout(120000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;")
        await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000)
        async def shot(n): await pg.evaluate("__g.hud(.02);__g.frame()"); await pg.screenshot(path=f'{O}/{n}.png')
        await shot('1_menu'); await pg.tap('#settingsBtn'); await shot('2_options'); await pg.tap('#settingsBack')
        await pg.tap('#startBtn'); await pg.evaluate("for(let i=0;i<20;i++)__g.sim(1/30)"); await shot('3_play')
        small=await pg.evaluate("[...document.querySelectorAll('#touchPad button')].map(b=>{const r=b.getBoundingClientRect();return [b.id,Math.round(r.width),Math.round(r.height),Math.round(r.left),Math.round(r.top)]})"); print(small)
        over=await pg.evaluate("""()=>{const B=[...document.querySelectorAll('#touchPad button,#vitals,#weaponBox,#topStack #goal,#stats,#radar')].map(b=>[b.id,b.getBoundingClientRect()]);const o=[];for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i][1],c=B[j][1];if(a.left<c.right&&c.left<a.right&&a.top<c.bottom&&c.top<a.bottom)o.push(B[i][0]+'/'+B[j][0])}return o}"""); print('overlapping', over)
        cdp=await ctx.new_cdp_session(pg)
        async def T(t,pts): await cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in pts]})
        S="({x:+__g.player.x.toFixed(2),z:+__g.player.z.toFixed(2),yaw:+__g.player.yaw.toFixed(3),mag:__g.player.mag[2],w:__g.player.weapon,n:__g.player.nades,st:__g.state,rel:+(__g.player.reloading||0).toFixed(2),y:+__g.player.y.toFixed(2)})"; step="for(let i=0;i<%d;i++)__g.sim(1/30)"
        print('start',await pg.evaluate(S))
        await T('touchStart',[(1,150,250)]); await T('touchMove',[(1,150,185)]); await pg.evaluate(step%30); print('stick forward, run',await pg.evaluate(S), await pg.evaluate("__g.keys.shift"))
        await T('touchStart',[(1,150,185),(2,500,200)]); await T('touchMove',[(1,150,185),(2,440,200)]); await pg.evaluate(step%3); print('look while walking',await pg.evaluate(S)); await shot('4_two_thumbs'); await T('touchEnd',[])
        f=await pg.evaluate("(()=>{const r=document.getElementById('tFire').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
        await T('touchStart',[(1,*f)]); await pg.evaluate(step%20); await shot('5_fire'); await T('touchMove',[(1,f[0]-30,f[1])]); await pg.evaluate(step%5); print('fire + steer',await pg.evaluate(S)); await T('touchEnd',[]); m=await pg.evaluate(S); await pg.evaluate(step%15); print('stops firing', (await pg.evaluate(S))['mag']==m['mag'])
        for i in ['tReload','tSwap','tNade','tJump','tAim']: 
            r=await pg.evaluate(f"(()=>{{const r=document.getElementById('{i}').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}})()"); await T('touchStart',[(1,*r)]); await pg.evaluate(step%4); print(i,await pg.evaluate(S),await pg.evaluate("[__g.keys.mouseAim,__g.keys.c]")); await T('touchEnd',[]); await pg.evaluate(step%40)
        await pg.tap('#tPause'); await shot('6_pause'); await pg.tap('#quitBtn'); await shot('7_ask'); await pg.tap('#askNo'); await pg.tap('#resumeBtn')
        await pg.evaluate("__g.player.hp=1; __g.player.armor=0; const q=__g; for(let i=0;i<6000&&q.state==='playing';i++){q.player.hp=Math.min(q.player.hp,3);q.sim(1/20)}"); await shot('8_over'); print('end',await pg.evaluate("__g.state"))
        await pg.tap('#overMenuBtn'); await shot('9_back'); print(await pg.evaluate("__g.state"))
        c2=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True); p2=await c2.new_page(); await p2.add_init_script(""); await p2.goto('file:///home/claude/build3d/dist3/index.html',wait_until='commit'); await p2.wait_for_timeout(1500); await p2.screenshot(path=O+'/10_upright.png'); print('errors',errs); await b.close()
asyncio.run(main())
