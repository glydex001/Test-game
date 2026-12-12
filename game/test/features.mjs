// Screenshots of the new things to do (full graphics): combo HUD, race start, speed trap, finish arch, parking bay.
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('www');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm', '.webp': 'image/webp', '.json': 'application/json' };
const server = http.createServer((req, res) => { const u = req.url.split('?')[0]; const f = path.join(root, decodeURIComponent(u === '/' ? 'index.html' : u)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); }).listen(8768);
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--headless=new', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 960, height: 440 } });
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
const k = (fn, a) => page.evaluate(fn, a);
const sim = (sec) => k((sec) => new Promise((res) => { const t0 = window.__kidcars.simTime(); const iv = setInterval(() => { if (window.__kidcars.simTime() - t0 >= sec) { clearInterval(iv); res(); } }, 50); }), sec);
async function boot(world, time = 'day', car = 0) {
  await page.goto('http://localhost:8768/');
  await k(({ world, time, car }) => localStorage.setItem('kidcars-v3', JSON.stringify({ car, world, time, traffic: true, sound: false, voice: false, cam: 0, eco: false, gfx2: 1 })), { world, time, car });
  await page.reload();
  await page.waitForFunction(() => window.__kidcars && window.__kidcars.state() === 'menu' && document.getElementById('loading').classList.contains('hidden') && window.__kidcars.roadReady(), null, { timeout: 240000 });
  await page.dispatchEvent('#btnPlay', 'pointerdown'); await page.waitForTimeout(300); await page.dispatchEvent('#btnBismillah', 'pointerdown');
  await page.keyboard.down('ArrowUp'); await sim(2.5);
}
const shot = (n) => page.screenshot({ path: `shots/feat-${n}.png` });
await boot('country', 'day', 0);
await k(() => { const s = window.__kidcars.skill; s.add('CLOSE ONE!', 120); s.add('DRIFT!', 180); s.add('AIR TIME!', 150); });
await sim(0.4); await shot('combo');
await k(() => { window.__kidcars.G.missionT = 0; window.__kidcars.startMission('race'); }); await page.keyboard.up('ArrowUp');
await sim(1.2); await shot('race-count');
await page.waitForFunction(() => window.__kidcars.race.countdown <= 0.6, null, { timeout: 60000 });
await page.keyboard.down('ArrowUp'); await sim(2.5); await shot('race-go');
// finish arch ahead
await k(() => { const g = window.__kidcars; const r = g.race; const p = g.world().road.pointAt(r.finishS - 45); const b = g.body(); b.x = p.x + p.rx * 4.3; b.z = p.z + p.rz * 4.3; b.h = p.h; b.vx = p.fx * 25; b.vz = p.fz * 25; const rb = r.rival.body; const q = g.world().road.pointAt(r.finishS - 52); rb.x = q.x; rb.z = q.z; rb.h = q.h; rb.vx = q.fx * 25; rb.vz = q.fz * 25; });
await sim(0.5); await shot('finish');
// speed trap gantry
await k(() => { const g = window.__kidcars; g.race.clear(); g.traps.reset(); g.traps.next = g.G.s + 220; });
await sim(0.3);
await k(() => { const g = window.__kidcars; const t = g.traps.list[0]; const p = g.world().road.pointAt(t.s - 60); const b = g.body(); b.x = p.x; b.z = p.z; b.h = p.h; b.vx = p.fx * 33; b.vz = p.fz * 33; });
await sim(0.7); await shot('trap');
await page.waitForFunction(() => /km\/h/.test(document.getElementById('toastbig').textContent), null, { timeout: 60000 }).catch(() => {});
await shot('trap-result');
// Lenasia: parking bay a little ahead
await boot('lenasia', 'day', 0); await page.keyboard.up('ArrowUp'); await page.keyboard.down('ArrowDown'); await sim(1.5); await page.keyboard.up('ArrowDown');
await k(() => { const g = window.__kidcars; const b = g.body(); const W = g.world(); const fx = -Math.sin(b.h), fz = -Math.cos(b.h); const n = W.road.nearest(b.x + fx * 14, b.z + fz * 14, { skipMinor: true }); const rx = Math.cos(n.h), rz = -Math.sin(n.h); g.bay.place(n.px - rx * Math.max(1.2, n.w / 2 - 1.6), n.pz - rz * Math.max(1.2, n.w / 2 - 1.6), n.h); });
await sim(0.6); await shot('bay');
console.log('ERRORS', errors.length ? errors.join('\n') : 'none');
await browser.close(); server.close();
