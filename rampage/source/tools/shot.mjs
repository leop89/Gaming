import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const [,, out, ...urls] = process.argv;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
let i = 0;
for (const u of urls) { await p.goto('http://localhost:8765/pv/index.html?' + u); await p.waitForFunction(() => window.done, null, { timeout: 120000 }); console.log(u, JSON.stringify(await p.evaluate(() => window.info))); await p.screenshot({ path: out + '_' + (i++) + '.jpg', type: 'jpeg', quality: 70 }); }
await b.close();
