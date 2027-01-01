// node tools/look.mjs out.png '{"who":[0]}' ['{"who":[1]}' ...]   Pictures of models in game lighting.
import { build } from 'esbuild'; import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), [out, ...jobs] = process.argv.slice(2), js = (await build({ entryPoints: [path.join(root, process.env.PAGE || 'test/look.js')], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const css = [700, 800, 900].map((w) => `@font-face{font-family:"Barlow Condensed";font-weight:${w};font-style:italic;src:url(/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-${w}-italic.woff2)}`).join('');
const srv = http.createServer((q, s) => { const u = new URL(q.url, 'http://x').pathname; if (u === '/') return s.end(`<!DOCTYPE html><style>${css}body{margin:0}</style><body>`); const f = path.join(root, path.normalize(u)); fs.existsSync(f) ? s.end(fs.readFileSync(f)) : (s.statusCode = 404, s.end()); }).listen(0);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.text().slice(0, 900))); p.on('pageerror', (e) => console.log('ERR', e.stack.slice(0, 600)));
await p.goto(`http://localhost:${srv.address().port}/`); await p.addScriptTag({ content: js }); let i = 0;
for (const j of jobs) { const t = await p.evaluate((o) => (window.place || window.look)(o), JSON.parse(j)); const f = jobs.length > 1 ? out.replace('.png', `-${i++}.png`) : out; await p.screenshot({ path: f }); console.log(f, t, 'triangles'); }
await b.close(); srv.close();
