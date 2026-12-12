// Screenshots with full graphics: garage, then a drive (gas held, a little steering).
// usage: node test/look.mjs "car,world,time[,cam];..." [prefix]
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';

const root = path.resolve('www');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0]; const f = path.join(root, decodeURIComponent(u === '/' ? 'index.html' : u));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8766);

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--headless=new', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +(process.env.VW || 960), height: +(process.env.VH || 440) } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); if (/^LOOK/.test(m.text())) console.log(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
fs.mkdirSync('shots', { recursive: true });
const prefix = process.argv[3] || 'look';
const configs = (process.argv[2] || '0,country,day').split(';').map((c) => c.split(','));
for (const [car, world, time, cam] of configs) {
  await page.goto('http://localhost:8766/');
  await page.evaluate(({ car, world, time, cam }) => {
    localStorage.setItem('kidcars-v3', JSON.stringify({ car: +car, world, time, traffic: true, sound: false, voice: false, tilt: false, cam: +(cam || 0), eco: false, gfx2: 1 }));
  }, { car, world, time, cam });
  await page.reload();
  await page.waitForFunction(() => window.__kidcars && window.__kidcars.state() === 'menu' && document.getElementById('loading').classList.contains('hidden'), null, { timeout: 240000 });
  await page.waitForTimeout(2500);
  const tag = `${car}-${world}-${time}${cam ? '-cam' + cam : ''}`;
  await page.screenshot({ path: `shots/${prefix}-menu-${tag}.png` });
  await page.dispatchEvent('#btnPlay', 'pointerdown');
  await page.waitForTimeout(400);
  if (await page.evaluate(() => window.__kidcars.state() === 'dua')) await page.dispatchEvent('#btnBismillah', 'pointerdown');
  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(+(process.env.DRIVE_MS || 7000));
  await page.screenshot({ path: `shots/${prefix}-drive-${tag}.png` });
  await page.keyboard.down('ArrowLeft'); await page.waitForTimeout(1200);
  await page.screenshot({ path: `shots/${prefix}-turn-${tag}.png` });
  await page.keyboard.up('ArrowLeft'); await page.keyboard.up('ArrowUp');
  const g = await page.evaluate(() => ({ kmh: Math.round(Math.abs(window.__kidcars.body().vf) * 3.6), dist: Math.round(window.__kidcars.G.dist), state: window.__kidcars.state(), fps: window.__kidcars.fps ? window.__kidcars.fps() : null }));
  console.log('STATE', tag, JSON.stringify(g));
}
console.log('ERRORS', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close(); server.close();
