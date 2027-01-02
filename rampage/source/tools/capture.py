# real captures of the built game: capture.py OUTDIR [phone]
import asyncio, sys
from playwright.async_api import async_playwright
O=sys.argv[1]; PH=len(sys.argv)>2
sys.path.insert(0,'/home/claude/build3d/tools')
H=open('/home/claude/build3d/tools/harness.js').read(); a=H.index('let best = null, bs = 1e9;'); b_=H.index('if ((P.mag[2]'); BOT=H[a:b_]; c=H.index('const lineHitsCitizen'); LH=H[c:H.index('\n',c)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(**(dict(viewport={'width':844,'height':390},device_scale_factor=2,is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1') if PH else dict(viewport={'width':1280,'height':720})))
        pg=await ctx.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:300])); pg.set_default_timeout(240000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true;")
        await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000)
        async def shot(n): await pg.evaluate("window.__g.hud&&__g.hud(.5)"); await pg.evaluate("__g.frame&&__g.frame()"); await pg.screenshot(path=f'{O}/{n}.png')
        await shot('1_menu')
        await pg.click('#startBtn'); await pg.evaluate('__g.player.yaw=0;__g.player.pitch=0'); await pg.evaluate("for(let i=0;i<20;i++)__g.sim(1/30)"); await shot('2_start')
        await pg.evaluate("for(let i=0;i<150;i++)__g.sim(1/30)"); await shot('3_street'); await pg.evaluate('__g.player.yaw=1.1;__g.player.pitch=0'); await shot('3_shops'); await pg.evaluate('__g.player.yaw=0')
        for n in range(5):
            await pg.evaluate("()=>{const g=__g,P=g.player;let t=0;%s;for(let i=0;i<300;i++){t+=1/30;P.hp=Math.max(P.hp,60);if((P.ammo[2]||0)<60)P.ammo[2]=180;%s g.sim(1/30);} for(let i=0;i<1;i++)g.hud&&g.hud(4);}"%(LH,BOT)); await shot(f'4_fight{n}')
        for n in range(3): await pg.evaluate("__g.sim(1/15)"); await shot(f'5_frames{n}')
        await b.close()
asyncio.run(main())
