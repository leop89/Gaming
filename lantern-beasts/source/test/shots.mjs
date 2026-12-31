import { createRequire } from 'node:module'; const { chromium } = createRequire('/home/claude/.npm-global/lib/node_modules/')('playwright');
export async function open(w = 960, h = 540) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message + '\n' + (e.stack || '').slice(0, 300))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/ReadPixels|GPU stall/.test(m.text()) && errs.push(m.text().slice(0, 400)));
  await p.goto(new URL('../dist/lantern-beasts.html', import.meta.url).href); await p.waitForFunction(() => window.lanternBeasts?.ready || window.lanternBeasts?.dead, null, { timeout: 240000 }).catch((e) => errs.push('LOAD ' + e.message)); return { b, p, errs };
}
// Steps the game by hand so pictures do not depend on this machine's speed
export const run = (p, secs, dt = 1 / 30) => p.evaluate(([s, d]) => { const a = window.lanternBeasts; a.manual = true; a.noAuto = true; const real = a.stage.render; const n = Math.round(s / d); a.stage.render = () => {}; for (let i = 0; i < n - 1; i++) a.tick(d); a.stage.render = real; a.tick(d); }, [secs, dt]);
