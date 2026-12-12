// node tools/carsheet.mjs id1,id2,... out.png   — run from game/
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [ids, out] = process.argv.slice(2);
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(process.cwd(), u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } const t = { '.js': 'text/javascript', '.html': 'text/html', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm' }; res.writeHead(200, { 'content-type': t[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); }).listen(8779);
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--headless=new', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const n = ids.split(',').length; const page = await browser.newPage({ viewport: { width: 1280, height: 200 * Math.ceil(n / 4) } });
page.on('console', (m) => console.log('console:', m.text().slice(0, 200))); page.on('pageerror', (e) => console.log('PAGEERR', e.message)); page.on('requestfailed', (r) => console.log('FAIL', r.url())); page.on('response', (r) => { if (r.status() >= 400) console.log('HTTP', r.status(), r.url()); });
await page.goto(`http://localhost:8779/tools/carsheet.html?ids=${ids}`); await page.waitForFunction(() => window.__done, null, { timeout: 300000 });
console.log(JSON.stringify(await page.evaluate(() => window.__info)));
await page.screenshot({ path: out }); await browser.close(); server.close();
