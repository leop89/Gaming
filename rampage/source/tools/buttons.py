# presses every button on every page with mouse and keyboard, and checks what it did
import asyncio
from playwright.async_api import async_playwright
ok=bad=0
def check(n,v):
    global ok,bad
    if v: ok+=1
    else: bad+=1; print('FAILED',n)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.set_default_timeout(60000)
        await pg.add_init_script("window.__noLoop=true;window.__noAutoQuality=true")
        await pg.goto('file:///home/claude/build3d/dist3/index.html'); await pg.wait_for_function("!document.getElementById('startBtn').disabled",timeout=240000)
        V=lambda i: pg.evaluate(f"!document.getElementById('{i}').classList.contains('hidden')"); G=lambda e: pg.evaluate(e); S=lambda k: pg.evaluate(f"JSON.parse(localStorage.getItem('rambo3d_settings')||'{{}}')['{k}']")
        check('no password', await G("!document.getElementById('pwGate')&&!document.querySelector('input[type=password]')"))
        await pg.click('#creditsBtn'); check('credits open',await V('creditsScreen')); await pg.keyboard.press('Escape'); check('Esc leaves credits',await V('startScreen')); await pg.click('#creditsBtn'); await pg.click('#creditsBack'); check('credits back',await V('startScreen'))
        await pg.click('#settingsBtn'); check('options open',await V('settingsScreen'))
        for k,i,n in [('difficulty','setDiff',3),('quality','setQual',3),('fps','setFps',3)]:
            for j in range(n): await pg.click(f'#{i} button:nth-child({j+1})'); check(f'{k} {j}', await S(k)==j)
        for k,i,v in [('sens','setSens',2),('fov','setFov',90),('master','setMaster',.3),('music','setMusic',.1),('sfx','setSfx',.4)]:
            await pg.fill('#'+i,str(v)); check(k, abs(await S(k)-v)<.01); check(k+' label', await G(f"document.getElementById('{i}V').textContent.length>0"))
        for k,i in [('invertY','setInvert'),('showFps','setShowFps')]: await pg.click(f'label:has(#{i})'); check(k, await S(k)==True)
        await pg.click('#resetBtn'); check('asks first',await V('askBox')); await pg.click('#askNo'); check('cancel keeps settings',await S('fov')==90); await pg.click('#resetBtn'); await pg.click('#askYes'); check('reset',await S('fov')==75 and await S('master')==.8 and await S('invertY')==False); await pg.click('#settingsBack'); check('options back',await V('startScreen'))
        await pg.keyboard.press('ArrowDown'); check('arrow keys move', await G("document.activeElement.id")=='startBtn'); await pg.keyboard.press('ArrowDown'); check('arrow keys move 2', await G("document.activeElement.id")=='settingsBtn'); await pg.keyboard.press('ArrowUp'); await pg.keyboard.press('Enter'); check('Enter starts', await G("__g.state")=='playing')
        for k,e in [('1','__g.player.weapon===1'),('2','__g.player.weapon===2')]: await pg.keyboard.press(k); await G("for(let i=0;i<20;i++)__g.sim(.05)"); check('weapon '+k, await G(e))
        await pg.keyboard.press('p'); check('P pauses',await V('pauseScreen')); await pg.click('#pauseSettingsBtn'); check('pause options',await V('settingsScreen')); await pg.click('#settingsBack'); check('back to pause',await V('pauseScreen')); await pg.click('#resumeBtn'); check('resume',await G("__g.state")=='playing')
        await pg.keyboard.press('p'); await pg.click('#restartBtn'); check('restart asks',await V('askBox')); await pg.keyboard.press('Escape'); check('Esc cancels',not await V('askBox')); await pg.click('#restartBtn'); await pg.click('#askYes'); check('restart',await G("__g.state")=='playing')
        await pg.keyboard.press('p'); await pg.click('#quitBtn'); await pg.click('#askYes'); check('main menu',await G("__g.state")=='title' and await V('startScreen'))
        await pg.click('#startBtn'); await G("__g.player.armor=0;for(let i=0;i<8000&&__g.state==='playing';i++){__g.player.hp=Math.min(__g.player.hp,2);__g.sim(.05)}"); check('lose page',await V('gameOverScreen')); await pg.click('#retryBtn'); check('play again',await G("__g.state")=='playing')
        await G("__g.endGame&&__g.endGame(true)"); w=await V('winScreen'); check('win page',w)
        if w: await pg.screenshot(path='/tmp/cap/win.png'); await pg.click('#winMenuBtn'); check('win to menu',await V('startScreen'))
        print(ok,'passed',bad,'failed','errors',errs); await b.close()
asyncio.run(main())
