// Packs the whole game into one file: dist/lantern-beasts.html
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname, esbuild = process.env.ESBUILD || ['/opt/npm-tools/node_modules/@esbuild/linux-x64/bin/esbuild', root + 'node_modules/.bin/esbuild'].find(existsSync) || 'esbuild'; mkdirSync(root + 'dist', { recursive: true });
const js = execFileSync(esbuild, [root + 'src/main.js', '--bundle', '--minify', '--format=iife', '--target=es2020', '--loader:.txt=text'], { maxBuffer: 1e8 }).toString();
const font = readFileSync(root + 'licences/bitter.woff').toString('base64'), css = `@font-face{font-family:Bitter;font-weight:100 900;src:url(data:font/woff;base64,${font}) format("woff")}\n` + readFileSync(root + 'src/ui/style.css', 'utf8');
const html = readFileSync(root + 'src/index.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js.replace(/<\/script/gi, '<\\/script')); writeFileSync(root + 'dist/lantern-beasts.html', html); console.log('built', (html.length / 1024).toFixed(0) + ' KB');
