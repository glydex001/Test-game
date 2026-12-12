// Kid Cars — endless driving with real cars on a real winding road. No music, no people. Everything unlocked.
import * as THREE from 'three';
import { CARS, loadCar, hasCar, instantiate, disposeInstance, setNightLights, setEnvIntensity } from './cars.js';
import { createWorld } from './world.js';
import { LANES, ROAD_W, RAIL_OFF, DS } from './road.js';
import { CarBody, SimCar, collideCars, collideCircle, collideBox } from './physics.js';
import { Sound } from './sound.js';
import { Voice, COLOR_NAMES, missionLetter, NUM_WORDS } from './voice.js';
import { Rain, SkidMarks } from './fx.js';
import { P, saveP, STICKERS, newStickers, initStars, addStar, updateStars, clearStars, removeStars, makeTargetMarker, makeRecliner, Missions, initGuide, routeInfo, updateGuide } from './goals.js';
import { Skill, nearMissCheck, SpeedTraps, Race, ParkBay } from './play.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const SAVE_KEY = 'kidcars-v3';
let settings = { car: 0, color: 0, world: 'country', time: 'day', traffic: true, sound: true, tilt: false, cam: 0, controls: 'wheel', eco: true, voice: true };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { /* ignore */ }
if (!CARS[settings.car]) settings.car = 0;
if (!settings.gfx3) { settings.gfx2 = settings.gfx3 = 1; settings.eco = true; }   // v2.2: phone-saver on by default (cooler phone); ✨ in the garage for full graphics   // v2: full graphics by default (auto quality still steps down on a slow phone)
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }

// ------------------------------------------------------------------ renderer / scene
const canvas = $('c');
const TEST = /[?&]test/.test(location.search);   // automated test mode: lowest graphics so the simulation runs fast
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !TEST, powerPreference: 'high-performance' });
renderer.setPixelRatio(TEST ? 0.35 : Math.min(window.devicePixelRatio || 1, settings.eco ? 1.0 : 1.5));
renderer.shadowMap.enabled = !TEST; renderer.shadowMap.type = settings.eco ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.5;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 1400);
function resize() { const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); } }
window.addEventListener('resize', resize);
const W = createWorld(scene, renderer);
initStars(scene);
const marker = makeTargetMarker(scene); initGuide(scene);
const rain = new Rain(scene), skids = new SkidMarks(scene);
// garage turntable (shown under the car in the menu)
const turntable = new THREE.Group();
{ const disc = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.9, 0.14, 56), new THREE.MeshStandardMaterial({ color: 0x1b2430, roughness: 0.25, metalness: 0.6, envMapIntensity: 1.2 })); disc.position.y = 0.07; disc.receiveShadow = true; turntable.add(disc);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(4.75, 0.07, 8, 64), new THREE.MeshStandardMaterial({ color: 0xd0b46c, roughness: 0.3, metalness: 0.8 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.14; turntable.add(rim);
  turntable.visible = false; scene.add(turntable); }
const missions = new Missions();
// ---- skill combo HUD
const skillEl = document.getElementById('skill');
let skillHideT = 0;
function showSkill(st) {
  if (st.lost) { $('sklabel').textContent = 'OOPS! A BUMP'; $('skpts').textContent = '0'; $('skmult').textContent = ''; skillEl.classList.add('lost'); skillEl.classList.remove('hidden'); skillHideT = 1.6; return; }
  if (!st.active) { return; }
  skillEl.classList.remove('lost', 'hidden'); skillHideT = 0;
  $('sklabel').textContent = st.label; $('skpts').textContent = st.pts.toLocaleString(); $('skmult').textContent = '×' + st.mult; skillEl.querySelector('#skbar i').style.transform = `scaleX(${st.t.toFixed(3)})`;
  if (st.pop) { skillEl.classList.remove('pop'); void skillEl.offsetWidth; skillEl.classList.add('pop'); }
}
const skill = new Skill(showSkill);
const traps = new SpeedTraps(scene);
const bay = new ParkBay(scene);
let race = null;   // made once the car list is known (below)
let recliner = null;

// ---- post-processing: soft bloom + vignette/grade (dropped automatically on slow phones)
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uVig: { value: 0.32 }, uSat: { value: 1.1 }, uSpeed: { value: 0 }, uWarm: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  // film look: a gentle S-curve for contrast, warm highlights / cool shadows, vignette, and a radial speed blur
  // with a touch of colour fringing at the screen edges when going fast or boosting
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uVig; uniform float uSat; uniform float uSpeed; uniform float uWarm; varying vec2 vUv;
    void main(){
      vec2 d = vUv - vec2(0.5, 0.56); float r = length(d);
      float bl = uSpeed * smoothstep(0.18, 0.7, r) * 0.045;
      vec3 c = vec3(0.0);
      if (bl > 0.0005) { for (int i = 0; i < 6; i++) { float k = float(i) / 5.0; vec2 uv = vUv - d * bl * k; c.r += texture2D(tDiffuse, uv - d * bl * 0.25).r; c.g += texture2D(tDiffuse, uv).g; c.b += texture2D(tDiffuse, uv + d * bl * 0.25).b; } c /= 6.0; }
      else c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, uSat);
      c = clamp(c, 0.0, 1.0); c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
      c += uWarm * (vec3(0.035, 0.012, -0.03) * smoothstep(0.45, 1.0, l) + vec3(-0.012, 0.0, 0.025) * (1.0 - smoothstep(0.0, 0.35, l)));
      float v = 1.0 - uVig * smoothstep(0.25, 0.85, dot(vUv - 0.5, vUv - 0.5) * 2.4); c *= v;
      gl_FragColor = vec4(c, 1.0); }`,
};
let composer = null, bloomPass = null, gradePass = null, usePost = !TEST && !settings.eco;
function buildComposer() {
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 128), 0.22, 0.45, 1.25); composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  gradePass = new ShaderPass(GradeShader); composer.addPass(gradePass);   // graded after tone mapping (display colours)
}
buildComposer(); resize();
// Eco mode (default on phones): cooler and longer battery — 30 fps, 1× resolution, lighter shadows, no bloom.
let frameCap = 0;
function applyQuality() {
  const eco = !!settings.eco;
  if (!TEST) { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, eco ? 1.0 : 1.5)); usePost = !eco && quality > 1; }
  frameCap = eco && !TEST ? 1000 / 30 : 0;
  const sz = eco ? 1024 : 2048; if (W.sun.shadow.mapSize.x !== sz) { W.sun.shadow.mapSize.set(sz, sz); if (W.sun.shadow.map) { W.sun.shadow.map.dispose(); W.sun.shadow.map = null; } }
  renderer.shadowMap.type = eco ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; renderer.shadowMap.needsUpdate = true;
  $('optEco').textContent = eco ? '🔋' : '✨'; $('optEco').classList.toggle('off', !eco);
  resize();
}
const COLORS = [0xd3121f, 0x1746c9, 0xf5c518, 0x159447, 0xf2f2f2, 0x15161a, 0xff6a13, 0x6d28d9, 0x1fb8c8];
race = new Race(scene, { instantiate, disposeInstance, rivalColor: 0x17283C,
  // a rival of about the same speed as your car (never the same model)
  pickRival: (spec) => { const c = CARS.filter((x) => x.id !== spec.id).sort((a, b) => Math.abs(a.maxKmh - spec.maxKmh) - Math.abs(b.maxKmh - spec.maxKmh)); return c[Math.floor(Math.random() * Math.min(3, c.length))]; } });

// ------------------------------------------------------------------ loading
const loadEl = $('loading'), loadBar = $('loadfill'), loadTxt = $('loadtxt');
let loaded = 0, toLoad = 0;
function bump(label) { loaded++; loadBar.style.width = Math.round((loaded / toLoad) * 100) + '%'; if (label) loadTxt.textContent = label; }
async function preload() {
  const first = CARS[settings.car].id; toLoad = CARS.length + 1;
  await loadCar(first, false); bump('Polishing the ' + CARS[settings.car].name + '…');
  for (const c of CARS) { await loadCar(c.id, true); bump('Loading traffic…'); }
  loadTxt.textContent = 'Ready!';
  setTimeout(() => loadEl.classList.add('hidden'), 350);
  (async () => { for (const c of CARS) if (!hasCar(c.id, false)) { try { await loadCar(c.id, false); } catch (e) { console.warn(e); } if (state === 'menu' && CARS[settings.car].id === c.id) setPlayerCar(); } })();
}

// ------------------------------------------------------------------ smoke (damage)
const SMOKE_N = 160;
const smokeGeo = new THREE.BufferGeometry();
const smokePos = new Float32Array(SMOKE_N * 3), smokeSize = new Float32Array(SMOKE_N), smokeAlpha = new Float32Array(SMOKE_N), smokeCol = new Float32Array(SMOKE_N * 3);
smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3)); smokeGeo.setAttribute('aSize', new THREE.BufferAttribute(smokeSize, 1)); smokeGeo.setAttribute('aAlpha', new THREE.BufferAttribute(smokeAlpha, 1)); smokeGeo.setAttribute('aCol', new THREE.BufferAttribute(smokeCol, 3));
const smokeMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { uColor: { value: new THREE.Color(0x777777) } },
  vertexShader: `attribute float aSize; attribute float aAlpha; attribute vec3 aCol; varying float vA; varying vec3 vC; void main(){ vA = aAlpha; vC = aCol; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * 300.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `varying float vA; varying vec3 vC; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.1, d) * vA; gl_FragColor = vec4(vC, a); }`,
});
const smoke = new THREE.Points(smokeGeo, smokeMat); smoke.frustumCulled = false; scene.add(smoke);
const smokeP = []; for (let i = 0; i < SMOKE_N; i++) smokeP.push({ x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 1, r: 0.5, g: 0.5, b: 0.5 });
let smokeNext = 0;
function emitSmoke(x, y, z, strength, col) {
  const p = smokeP[smokeNext]; smokeNext = (smokeNext + 1) % SMOKE_N;
  if (col) { p.r = col[0]; p.g = col[1]; p.b = col[2]; } else { p.r = p.g = p.b = 0.45; }
  p.x = x + rand(-0.3, 0.3); p.y = y; p.z = z + rand(-0.3, 0.3);
  p.vx = rand(-0.4, 0.4); p.vy = rand(0.8, 1.6) * strength; p.vz = rand(-0.4, 0.4);
  p.life = 0; p.max = rand(0.9, 1.8); p.size = rand(0.5, 1.0) * strength;
}
function updateSmoke(dt) {
  for (let i = 0; i < SMOKE_N; i++) {
    const p = smokeP[i];
    if (p.life < p.max) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy *= 0.98; }
    const t = p.life / p.max; const alive = p.life < p.max;
    smokePos[i * 3] = p.x; smokePos[i * 3 + 1] = p.y; smokePos[i * 3 + 2] = p.z;
    smokeSize[i] = alive ? p.size * (0.6 + t * 2.2) : 0; smokeAlpha[i] = alive ? (1 - t) * 0.55 : 0; smokeCol[i * 3] = p.r; smokeCol[i * 3 + 1] = p.g; smokeCol[i * 3 + 2] = p.b;
  }
  smokeGeo.attributes.position.needsUpdate = true; smokeGeo.attributes.aSize.needsUpdate = true; smokeGeo.attributes.aAlpha.needsUpdate = true; smokeGeo.attributes.aCol.needsUpdate = true;
}

// ------------------------------------------------------------------ player & traffic
let player = null, playerSpec = CARS[0], body = null, headlights = null;
const G = { s: 0, idx: 0, damage: 0, totaled: false, boostFuel: 1, boosting: false, shake: 0, dist: 0, menuAngle: 0.7, lastHitT: 0, spin: 0, combo: 0, lastStarT: -9, saveT: 0, missionT: 0 };
function setPlayerCar() {
  if (player) { scene.remove(player); disposeInstance(player); }
  playerSpec = CARS[settings.car];
  player = instantiate(playerSpec.id, !hasCar(playerSpec.id, false), COLORS[settings.color]);
  scene.add(player);
  headlights = new THREE.Group();
  for (const sx of [-1, 1]) {
    const s = new THREE.SpotLight(0xfff4d6, 0, 90, 0.55, 0.5, 1.0);
    s.position.set(sx * 0.65, 0.7, -playerSpec.len / 2 + 0.1); s.target.position.set(sx * 1.8, 0, -45); headlights.add(s, s.target);
  }
  player.add(headlights);
  body = new SimCar(playerSpec);
  { const bb = new THREE.Box3().setFromObject(player); player.userData.h = bb.max.y - bb.min.y; }
  makeBrakeGlow();
  applyTime(); applyDamageLook();
}

// brake lights: two soft red glows at the tail that light up when braking (and dimly at night)
let brakeGlow = null; let glowTex = null;
function makeBrakeGlow() {
  if (!glowTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,230,1)'); g.addColorStop(0.25, 'rgba(255,40,20,0.9)'); g.addColorStop(1, 'rgba(255,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c); }
  const box = new THREE.Box3().setFromObject(player); const hgt = box.max.y - box.min.y;
  const mat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  brakeGlow = { mat, meshes: [] };
  for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), mat); m.position.set(sx * (playerSpec.w / 2 - 0.42), box.min.y + hgt * 0.62, playerSpec.len / 2 + 0.06); m.userData.own = true; player.add(m); brakeGlow.meshes.push(m); }
}
const traffic = [];
for (let i = 0; i < 10; i++) traffic.push({ mesh: null, spec: CARS[0], body: null, lane: 0, s: 0, target: 20, active: false, idx: 0 });
function spawnTraffic(t, ahead) {
  const lane = randi(0, 2);
  let s = ahead ? G.s + rand(120, 420) : G.s - rand(60, 90);
  for (let tries = 0; tries < 10; tries++) {
    let ok = true;
    for (const o of traffic) if (o !== t && o.active && o.lane === lane && Math.abs(o.s - s) < 50) ok = false;
    if (ok) break; s += 40;
  }
  if (t.mesh) { scene.remove(t.mesh); disposeInstance(t.mesh); }
  t.spec = pick(CARS); t.mesh = instantiate(t.spec.id, true, pick(COLORS)); scene.add(t.mesh);
  t.body = new CarBody(t.spec); t.lane = lane; t.s = s; t.target = ahead ? rand(14, 27) : rand(30, 40);
  const p = W.road.pointAt(s); t.body.x = p.x + p.rx * LANES[lane]; t.body.z = p.z + p.rz * LANES[lane]; t.body.h = p.h;
  t.body.vx = p.fx * t.target; t.body.vz = p.fz * t.target; t.idx = Math.floor(s / DS);
  t.active = true; t.mesh.visible = true; t.ahead = s > G.s;
}
function placeTraffic(t) { t.mesh.position.set(t.body.x, 0, t.body.z); t.mesh.rotation.y = t.body.h; }

// ------------------------------------------------------------------ time of day
function applyTime() {
  W.setTime(settings.time);
  setNightLights(W.night || W.rain); setEnvIntensity(W.night ? 0.5 : 1.0); rain.set(!!W.rain); Sound.rain = !!W.rain;
  if (player) { player.userData.paint.forEach((m) => (m.envMapIntensity = W.night ? 0.6 : 1.25)); headlights.children.forEach((c) => { if (c.isSpotLight) c.intensity = W.night ? 400 : 0; }); }
}

// ------------------------------------------------------------------ input
// Touch handling reads the raw touch list on every event and works out which finger is on which control.
// (Pointer events alone are unreliable with two thumbs down: the browser can treat the pair as a pinch and
// quietly drop the release of one finger, which leaves a button or the wheel stuck.)
const input = { left: false, right: false, gas: false, brake: false, boost: false, tilt: 0, wheel: 0 };
const ctlIds = ['btnLeft', 'btnRight', 'btnGas', 'btnBrake', 'btnBoost'];
const ctlKey = { btnLeft: 'left', btnRight: 'right', btnGas: 'gas', btnBrake: 'brake', btnBoost: 'boost' };
const wheelEl = $('wheel'), wheelImg = $('wheelimg');
let wheelAngle = 0, wheelDrag = null; const WHEEL_MAX = 120;
const touches = new Map();     // identifier -> { x, y, wheel: bool }
const mouseHeld = new Map();   // pointerId -> key (desktop mouse only)
function angleAt(x, y) { const r = wheelEl.getBoundingClientRect(); return Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180 / Math.PI; }
// The wheel follows the finger by ADDING each small movement (like a real wheel). Measuring from where the finger first
// touched would wrap after half a turn and suddenly steer the other way.
function turnWheel(x, y) {
  const a = angleAt(x, y); let da = a - wheelDrag.last; while (da > 180) da -= 360; while (da < -180) da += 360; wheelDrag.last = a;
  if (Math.abs(da) > 120) return;   // a jump across the hub: ignore
  wheelAngle = clamp(wheelAngle + da, -WHEEL_MAX, WHEEL_MAX); wheelImg.style.transform = `rotate(${wheelAngle}deg)`;
}
function inside(el, x, y) { const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }
function recomputeTouchInput() {
  const held = {};
  for (const id of ctlIds) held[ctlKey[id]] = false;
  for (const t of touches.values()) {
    if (t.wheel) continue;
    for (const id of ctlIds) if (inside($(id), t.x, t.y)) held[ctlKey[id]] = true;
  }
  for (const id of ctlIds) { const k = ctlKey[id]; const on = held[k] || mouseHeld.has(k); input[k] = on; $(id).classList.toggle('pressed', on); }
}
function onTouch(e) {
  if (e.cancelable) e.preventDefault();
  if (e.type === 'touchstart') { Sound.init(); Sound.resume(); }
  // reconcile with the browser's list of active touches: a finger that vanished without a touchend is released
  const live = new Set(Array.from(e.touches).map((t) => t.identifier));
  for (const id of Array.from(touches.keys())) if (!live.has(id) && !Array.from(e.changedTouches).some((t) => t.identifier === id)) { const rec = touches.get(id); touches.delete(id); if (rec && rec.wheel && wheelDrag && wheelDrag.id === id) wheelDrag = null; if (rec && rec.lock) lockEnd('reconcile ' + e.type); }
  for (const t of Array.from(e.changedTouches)) {
    const id = t.identifier;
    if (e.type === 'touchstart') {
      const onWheel = settings.controls === 'wheel' && state === 'drive' && inside(wheelEl, t.clientX, t.clientY) && !wheelDrag;
      touches.set(id, { x: t.clientX, y: t.clientY, wheel: onWheel, lock: state === 'menu' && inside($('btnLock'), t.clientX, t.clientY) });
      if (touches.get(id).lock) lockStart('touch');
      if (onWheel) wheelDrag = { id, last: angleAt(t.clientX, t.clientY) };
      if (state === 'drive' && inside($('btnRev'), t.clientX, t.clientY)) toggleReverse();
      if (state === 'drive' && inside($('btnHorn'), t.clientX, t.clientY)) { honk(); $('btnHorn').classList.add('pressed'); setTimeout(() => $('btnHorn').classList.remove('pressed'), 200); }
    } else if (e.type === 'touchmove') {
      const rec = touches.get(id); if (!rec) continue; rec.x = t.clientX; rec.y = t.clientY;
      if (rec.wheel && wheelDrag && wheelDrag.id === id) turnWheel(t.clientX, t.clientY);
    } else { // touchend / touchcancel
      const rec = touches.get(id); touches.delete(id);
      if (rec && rec.wheel && wheelDrag && wheelDrag.id === id) wheelDrag = null;
      if (rec && rec.lock) lockEnd('touchend ' + e.type);
    }
  }
  recomputeTouchInput();
}
for (const ev of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) document.addEventListener(ev, onTouch, { passive: false });
// desktop mouse support (pointer events, ignored for touch which is handled above)
function bindMouse(id, key) {
  const el = $(id);
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; e.preventDefault(); mouseHeld.set(key, true); recomputeTouchInput(); Sound.init(); Sound.resume(); });
  const up = (e) => { if (e && e.pointerType === 'touch') return; mouseHeld.delete(key); recomputeTouchInput(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
}
ctlIds.forEach((id) => bindMouse(id, ctlKey[id]));
window.addEventListener('blur', () => { touches.clear(); mouseHeld.clear(); wheelDrag = null; lockEnd('blur'); recomputeTouchInput(); });
wheelEl.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; e.preventDefault(); wheelEl.setPointerCapture(e.pointerId); wheelDrag = { id: 'mouse', last: angleAt(e.clientX, e.clientY) }; });
wheelEl.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch' || !wheelDrag || wheelDrag.id !== 'mouse') return; turnWheel(e.clientX, e.clientY); });
const mouseWheelUp = (e) => { if (e.pointerType === 'touch') return; if (wheelDrag && wheelDrag.id === 'mouse') wheelDrag = null; };
wheelEl.addEventListener('pointerup', mouseWheelUp); wheelEl.addEventListener('pointercancel', mouseWheelUp);
function toggleReverse() { G.rev = !G.rev; $('btnRev').classList.toggle('on', G.rev); Sound.click(); vib(15); Voice.say(G.rev ? 'Reverse! Press GO to go backwards. Look behind you!' : 'Drive! Press GO to go forwards.', { min: 400 }); }
$('btnRev').addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; e.preventDefault(); if (state === 'drive') toggleReverse(); });
function honk() {
  Sound.horn(); P.horns++; missionEvent('horn');
  // a car just ahead beeps back and hurries along
  if (body) { const [fx, fz] = body.fwd(); for (const t of traffic) { if (!t.active || !t.body) continue; const dx = t.body.x - body.x, dz = t.body.z - body.z; const ah = dx * fx + dz * fz; if (ah > 0 && ah < 40 && Math.abs(dx * fz - dz * fx) < 7) { t.beepT = 0.45 + Math.random() * 0.3; t.hurry = 3.5; } } }
}
$('btnHorn').addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; e.preventDefault(); Sound.init(); Sound.resume(); honk(); });
$('btnCam').addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; settings.cam = (settings.cam + 1) % 3; save(); });
$('btnFix').addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; repairCar(); });
// taps on the simple buttons (camera / fix / pause) via touch
document.addEventListener('touchend', (e) => {
  if (state !== 'drive') return;
  for (const t of Array.from(e.changedTouches)) {
    if (inside($('btnCam'), t.clientX, t.clientY)) { settings.cam = (settings.cam + 1) % 3; save(); }
    if (inside($('btnPhoto'), t.clientX, t.clientY)) takePhoto();
    if (!$('totaled').classList.contains('hidden') && inside($('btnFix'), t.clientX, t.clientY)) repairCar();
  }
}, { passive: false });
function updateWheel(dt) {
  if (!wheelDrag) { wheelAngle += (0 - wheelAngle) * Math.min(1, 9 * dt); if (Math.abs(wheelAngle) < 0.3) wheelAngle = 0; wheelImg.style.transform = `rotate(${wheelAngle}deg)`; }
  input.wheel = wheelAngle / WHEEL_MAX;
}
function applyControlsMode() {
  const wheel = settings.controls === 'wheel';
  $('leftpad').classList.toggle('hidden', wheel); $('wheel').classList.toggle('hidden', !wheel);
  $('rightpad').classList.toggle('pedals', wheel);
  $('optCtl').textContent = wheel ? '🎡' : '🕹️';
  $('leftextras').classList.toggle('btns', !wheel);
}
window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
  if (e.code === 'ArrowUp' || e.code === 'KeyW') input.gas = true;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') input.brake = true;
  if (e.code === 'ShiftLeft' || e.code === 'Space') input.boost = true;
  if (e.code === 'KeyH') honk();
  if (e.code === 'KeyR' && state === 'drive') toggleReverse();
  if (e.code === 'KeyC') { settings.cam = (settings.cam + 1) % 3; save(); }
  if (e.code === 'KeyF') repairCar();
  if (e.code === 'KeyP') takePhoto();
  if (e.code === 'Escape') { if (state === 'drive') pauseGame(); else if (state === 'pause') resumeGame(); }
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
  if (e.code === 'ArrowUp' || e.code === 'KeyW') input.gas = false;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') input.brake = false;
  if (e.code === 'ShiftLeft' || e.code === 'Space') input.boost = false;
});
window.addEventListener('deviceorientation', (e) => {
  if (e.beta == null) return;
  let v = e.beta / 22; const o = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
  if (o === 270 || o === -90) v = -v; input.tilt = clamp(v, -1, 1);
});

// ------------------------------------------------------------------ menu UI
const menu = $('menu'), hud = $('hud');
let state = 'menu';
function refreshMenu() {
  const spec = CARS[settings.car]; $('carname').textContent = spec.name + '  ' + (spec.maxKmh < 160 ? '🐢' : spec.maxKmh < 260 ? '🚗' : spec.maxKmh < 360 ? '🚀' : '⚡');
  if (player) $('colorcard').classList.toggle('nopaint', !(player.userData.paint || []).length);
  $('stSpeed').style.width = Math.round(100 * spec.maxKmh / 500) + '%';
  $('stPower').style.width = Math.round(100 * spec.accel / 18) + '%';
  $('stGrip').style.width = Math.round(100 * spec.handling / 10.5) + '%';
  document.querySelectorAll('#worldRow .opt').forEach((b) => b.classList.toggle('on', b.dataset.world === settings.world));
  document.querySelectorAll('#timeRow .opt').forEach((b) => b.classList.toggle('on', b.dataset.time === settings.time));
  $('optTraffic').classList.toggle('off', !settings.traffic);
  $('optSound').classList.toggle('off', !settings.sound); $('optSound').textContent = settings.sound ? '🔊' : '🔇';
  $('optTilt').classList.toggle('off', !settings.tilt); $('optVoice').classList.toggle('off', !settings.voice); Voice.on = settings.voice;
  document.querySelectorAll('.swatch').forEach((s, i) => s.classList.toggle('on', i === settings.color));
}
const colorsEl = $('colors');
COLORS.forEach((c, i) => {
  const s = document.createElement('button'); s.className = 'swatch'; s.style.background = '#' + c.toString(16).padStart(6, '0');
  s.addEventListener('pointerdown', () => { settings.color = i; save(); setPlayerCar(); refreshMenu(); Voice.say(COLOR_NAMES[i], { min: 300 }); });
  colorsEl.appendChild(s);
});
function changeCar(dir) {
  settings.car = (settings.car + dir + CARS.length) % CARS.length; save(); setPlayerCar(); refreshMenu(); G.menuAngle = 0.7; Voice.say(CARS[settings.car].name, { min: 500 });
  if (!hasCar(CARS[settings.car].id, false)) loadCar(CARS[settings.car].id, false).then(() => { if (state === 'menu' && CARS[settings.car].id === playerSpec.id) setPlayerCar(); });
}
$('prevCar').addEventListener('pointerdown', (e) => { e.preventDefault(); changeCar(-1); });
$('nextCar').addEventListener('pointerdown', (e) => { e.preventDefault(); changeCar(1); });
document.querySelectorAll('#worldRow .opt').forEach((b) => b.addEventListener('pointerdown', () => { settings.world = b.dataset.world; save(); W.setWorld(settings.world); clearStars(); applyTime(); refreshMenu(); }));
// ---- sticker book
function refreshBook() {
  $('bookstars').textContent = '⭐ ' + P.stars; $('starnum').textContent = P.stars;
  const got = Object.keys(P.stickers).length;
  $('bookstats').textContent = `${got} / ${STICKERS.length} stickers · ${P.km.toFixed(1)} km driven · ${P.missions} missions · ${P.deliveries} recliners delivered`;
  const grid = $('bookgrid'); grid.innerHTML = '';
  for (const s of STICKERS) { const d = document.createElement('div'); d.className = 'sticker' + (P.stickers[s.id] ? '' : ' locked'); d.innerHTML = `<span class="e">${s.e}</span><span class="n">${s.n}</span>`; grid.appendChild(d); }
}
$('btnBook').addEventListener('pointerdown', (e) => { e.preventDefault(); refreshBook(); $('book').classList.remove('hidden'); });
$('btnBookClose').addEventListener('pointerdown', (e) => { e.preventDefault(); $('book').classList.add('hidden'); });
// ---- toasts (big centred messages) + confetti
const toastQ = []; let toastBusy = false;
function toast(big, txt, confetti) {
  toastQ.push({ big, txt, confetti }); if (toastBusy) return;
  const show = () => {
    const t = toastQ.shift(); if (!t) { toastBusy = false; return; } toastBusy = true;
    const el = $('toast'); el.classList.remove('hidden'); $('toastbig').textContent = t.big; $('toasttxt').textContent = t.txt;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    if (t.confetti) { const c = $('confetti'); const cols = ['#D0B46C', '#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#ffffff']; for (let i = 0; i < 36; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = pick(cols); s.style.animationDelay = Math.random() * 0.6 + 's'; s.style.animationDuration = 1.8 + Math.random() * 1.2 + 's'; c.appendChild(s); setTimeout(() => s.remove(), 3200); } }
    setTimeout(() => { el.classList.add('hidden'); setTimeout(show, 150); }, 2300);
  };
  show();
}
// ---- missions
function missionEvent(type, v) {
  if (state !== 'drive') return;
  const r = missions.event(type, v);
  if (r === 'pickup') { attachRecliner(); hideVan(); G.route = null; placeBay(); toast('GOT IT! 🛋️', missions.label().text); Sound.fanfare(); refreshMissionLabel(); Voice.say('Got the recliner! ' + missions.label().text); }
  else if (r === 'done') missionDone();
}
// the Glyde-X delivery van that waits at a pickup point
let van = null;
function makeVan() {
  const M = W.current.mats; const g = new THREE.Group();
  const navy = new THREE.MeshStandardMaterial({ color: 0x17283C, roughness: 0.5, metalness: 0.2 }), white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.5 }), dark = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.9 });
  const side = (M && M.billboards && M.billboards[0]) || navy;
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.3, 4.2), [side, side, navy, navy, navy, navy]); box.position.set(0, 1.55, 0.5); box.castShadow = true; g.add(box);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 1.7), white); cab.position.set(0, 1.25, -2.4); cab.castShadow = true; g.add(cab);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.7, 0.1), new THREE.MeshStandardMaterial({ color: 0x8fb3d9, roughness: 0.2, metalness: 0.4 })); glass.position.set(0, 1.5, -3.26); g.add(glass);
  for (const [x, z] of [[-1, -2.2], [1, -2.2], [-1, 1.6], [1, 1.6]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14), dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.5), M && M.sign ? M.sign : white); sign.position.set(0, 2.45, 0.5); sign.rotation.y = Math.PI; g.add(sign);
  return g;
}
function placeVan(x, z) {
  if (!van) { van = makeVan(); scene.add(van); }
  const n = W.road.nearest(x, z); const h = n.px != null ? n.h : 0; const lx = Math.cos(h), lz = -Math.sin(h);   // right of the road direction
  van.position.set(x - lx * (n.w / 2 + 1.6), 0, z - lz * (n.w / 2 + 1.6)); van.rotation.y = h; van.visible = true;
}
function hideVan() { if (van) van.visible = false; }
// the drop-off: a parking bay at the side of the customer's street (left side — we drive on the left)
function placeBay() {
  const m = missions.cur; if (!m || !m.target2 || !W.road.isMap) return;
  const n = W.road.nearest(m.target2[0], m.target2[1], { skipMinor: true }); if (!n || n.px == null || n.d > 40) return;
  const rx = Math.cos(n.h), rz = -Math.sin(n.h); const off = Math.max(1.2, n.w / 2 - 1.6);
  const x = n.px - rx * off, z = n.pz - rz * off; bay.place(x, z, n.h); m.target2 = [x, z]; m.bay = true;
}
function missionDone() {
  const m = missions.cur; bay.hide(); if (m.kind === 'race') { $('racebox').classList.add('hidden'); setTimeout(() => { if (missions.cur === m) race.clear(); }, 2500); } P.stars += m.reward; P.missions++; if (m.kind === 'deliver') { P.deliveries++; detachRecliner(); } if (m.timer != null) P.dashes = (P.dashes || 0) + 1;
  hideVan(); removeStars('mission'); G.route = null;
  if (m.kind === 'race' && !m.won) { toast('SO CLOSE! 🥈', `Next time! · +${m.reward} ⭐`); Sound.fanfare(); Voice.say('So close! You came second. Next time!'); }
  else { toast(m.kind === 'race' ? 'YOU WIN! 🏆' : 'GREAT JOB!', `Alhamdulillah · +${m.reward} ⭐`, true); Sound.fanfare(true); Voice.say(m.kind === 'race' ? 'You win! Alhamdulillah!' : 'Alhamdulillah! Great job!'); }
  if (m.kind === 'race' && m.won) P.raceWins = (P.raceWins || 0) + 1;
  if (m.kind === 'deliver') setTimeout(() => goodDeed('YOU HELPED! 🤝', 'A family got their new recliner', 'You helped a family. That is so kind!'), 2500);
  $('starnum').textContent = P.stars; saveP();
  for (const s of newStickers()) toast('NEW STICKER!', `${s.e} ${s.n}`);
  G.missionT = 3.5;   // next mission after the celebration
}
function startMission(force) {
  removeStars('mission'); hideVan(); G.route = null; race.clear(); bay.hide(); $('racebox').classList.add('hidden');
  missions.next({ force, isMap: !!W.road.isMap, road: W.road, x: body.x, z: body.z, maxKmh: playerSpec.maxKmh, traffic: settings.traffic, showroomAt: W.current.showroomAt });
  const mc = missions.cur; if (mc.van) placeVan(mc.target[0], mc.target[1]);
  if (mc.kind === 'race') { if (W.road.isMap) W.road.ensure(body.x, body.z, true); race.start({ road: W.road, isMap: !!W.road.isMap, body, idx: G.idx, spec: playerSpec, route: mc.route, target: mc.target }); $('racebox').classList.remove('hidden'); $('racepos').textContent = 'GO!'; $('racedist').textContent = W.road.isMap ? '' : '1.4 km'; skill.reset(); skillEl.classList.add('hidden'); CAM.init = false; G.route = mc.route || null; }
  refreshMissionLabel(); toast(mc.icon + ' ' + mc.text, mc.timer != null ? `Get there in ${mc.timer} seconds!` : mc.kind === 'race' ? 'Beat the navy car! Get ready…' : mc.hint || 'New mission!');
  const L = missionLetter(missions.cur); if (L) { toast(`${L.L} is for ${L.word}`, missions.cur.icon + ' ' + L.word); Voice.say(`New mission! ${L.L} is for ${L.word}. ${missions.cur.text}`); } else Voice.say('New mission! ' + missions.cur.text);
}
let lastLabel = '';
function refreshMissionLabel() { const l = missions.label(); const key = l.icon + l.text + l.prog; if (key === lastLabel) return; lastLabel = key; $('micon').textContent = l.icon; $('mtext').textContent = l.text; if (!missions.target()) $('mprog').textContent = l.prog; }
function attachRecliner() { if (!recliner) recliner = makeRecliner(); const box = new THREE.Box3().setFromObject(player); recliner.position.set(0, box.max.y - 0.05, -0.1); player.add(recliner); }
function detachRecliner() { if (recliner && recliner.parent) recliner.parent.remove(recliner); }
document.querySelectorAll('#timeRow .opt').forEach((b) => b.addEventListener('pointerdown', () => { settings.time = b.dataset.time; save(); applyTime(); refreshMenu(); }));
$('optTraffic').addEventListener('pointerdown', () => { settings.traffic = !settings.traffic; save(); refreshMenu(); });
$('optVoice').addEventListener('pointerdown', () => { settings.voice = !settings.voice; save(); refreshMenu(); if (settings.voice) Voice.say('Voice on!'); else Voice.stop(); });
$('optSound').addEventListener('pointerdown', () => { settings.sound = !settings.sound; save(); Sound.init(); Sound.setOn(settings.sound); refreshMenu(); });
$('optCtl').addEventListener('pointerdown', () => { settings.controls = settings.controls === 'wheel' ? 'buttons' : 'wheel'; save(); applyControlsMode(); });
$('optEco').addEventListener('pointerdown', () => { settings.eco = !settings.eco; save(); applyQuality(); });
$('optTilt').addEventListener('pointerdown', () => {
  settings.tilt = !settings.tilt; save(); refreshMenu();
  if (settings.tilt && typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().catch(() => {});
});
$('btnPlay').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!W.road) return; Sound.init(); Sound.resume(); Sound.setOn(settings.sound); if (TEST) startDrive(); else showDua(); });
// the travel dua before every drive (Bismillah to go)
// the travelling dua (Surah Az-Zukhruf 43:13-14), read out in full: in Arabic when the phone has an Arabic voice,
// otherwise slowly in the English voice from the transliteration
const DUA_AR = 'بِسْمِ اللَّهِ. سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ';
const DUA_TR = 'Bismillah. Subhaanal-lazee sakh-khara lanaa haaza, wa maa kunnaa lahoo muqrineen. Wa innaa ilaa Rabbinaa lamun-qaliboon.';
function showDua() { state = 'dua'; menu.classList.add('hidden'); $('dua').classList.remove('hidden'); G.duaT = physTime; if (!(Voice.can('ar') && Voice.say(DUA_AR, { lang: 'ar' }))) Voice.say(DUA_TR); }
function hideDua() { $('dua').classList.add('hidden'); }
$('btnBismillah').addEventListener('pointerdown', (e) => { e.preventDefault(); if (state !== 'dua') return; hideDua(); P.duas = (P.duas || 0) + 1; Voice.say('Ameen! Let\'s drive safely.'); startDrive(); });
$('btnPause').addEventListener('pointerdown', (e) => { e.preventDefault(); pauseGame(); });
$('btnResume').addEventListener('pointerdown', (e) => { e.preventDefault(); resumeGame(); });
$('btnGarage').addEventListener('pointerdown', (e) => { e.preventDefault(); toMenu(); });
function pauseGame() {
  if (state !== 'drive') return;
  state = 'pause'; $('pauseov').classList.remove('hidden');
  for (const k in input) if (k !== 'tilt') input[k] = false; touches.clear(); mouseHeld.clear(); wheelDrag = null; recomputeTouchInput();
  if (Sound.engine) Sound.update(0, 1, false, false); Sound.pause(); Voice.stop();
}
function resumeGame() { if (state !== 'pause') return; state = 'drive'; $('pauseov').classList.add('hidden'); clock.getDelta(); Sound.unpause(); }
// ---- photo mode: grab the next rendered frame, show it as a polaroid, save it to the phone's gallery
let photoReq = false;
function takePhoto() { if (state !== 'drive' || photoReq) return; photoReq = true; }
function finishPhoto() {
  photoReq = false;
  try {
    const url = canvas.toDataURL('image/jpeg', 0.9);
    $('polaimg').src = url; $('polaroid').classList.remove('hidden'); setTimeout(() => $('polaroid').classList.add('hidden'), 2600);
    const fl = $('flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    Sound.click(); vib(20); P.photos++; saveP(); 
    if (window.Android && window.Android.savePhoto) window.Android.savePhoto(url.split(',')[1]);
    for (const s of newStickers()) toast('NEW STICKER!', `${s.e} ${s.n}`);
  } catch (e) { console.warn('photo failed', e); }
}
$('btnPhoto').addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; takePhoto(); });
// ---- parent lock: hold the padlock for two seconds to lock or unlock the garage settings
let lockHeld = false, lockT0 = 0;
function applyLock() { settings.lock = false;   // parent lock parked for now (button hidden)
  $('options').classList.toggle('locked', !!settings.lock); $('btnLock').querySelector('span').textContent = settings.lock ? '🔒' : '🔓'; }
let lockCool = 0; const lockLog = [];
const llog = (m) => { lockLog.push(Math.round(performance.now()) + ' ' + m); if (lockLog.length > 40) lockLog.shift(); };
function lockStart(src) { llog('start ' + src + (lockHeld ? ' (ignored: held)' : performance.now() < lockCool ? ' (ignored: cool)' : '')); if (lockHeld || performance.now() < lockCool) return; lockHeld = true; lockT0 = performance.now(); $('btnLock').classList.add('holding'); }
function lockEnd(src) { if (lockHeld) llog('end ' + src); lockHeld = false; $('btnLock').classList.remove('holding'); }
function lockTick() { if (lockHeld && performance.now() - lockT0 >= 2000) { lockEnd('tick'); llog('toggle -> ' + !settings.lock); lockCool = performance.now() + 1500; settings.lock = !settings.lock; save(); applyLock(); vib(40); Sound.ping(4); } }
// belt and braces: both the raw touch list and pointer events start/stop the hold, so a lost touchend or a lost pointerup can't leave it held
$('btnLock').addEventListener('pointerdown', (e) => { e.preventDefault(); try { $('btnLock').setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } lockStart('pointer ' + e.pointerType); });
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) $('btnLock').addEventListener(ev, () => lockEnd('pointer ' + ev));
document.addEventListener('contextmenu', (e) => e.preventDefault());
$('options').addEventListener('pointerdown', () => { if (settings.lock) { $('lockhint').classList.remove('hidden'); setTimeout(() => $('lockhint').classList.add('hidden'), 1800); } });

// ------------------------------------------------------------------ game state
function startDrive() {
  state = 'drive'; menu.classList.add('hidden'); hud.classList.remove('hidden'); turntable.visible = false; G.driveT0 = physTime;
  $('mapbox').classList.toggle('hidden', !W.road.isMap); streetEl.textContent = '';
  G.s = 40; G.idx = 10; G.dist = 0; G.boostFuel = 1; G.damage = 0; G.totaled = false; G.spin = 0;
  const p = W.road.isMap ? W.road.startPose() : W.road.pointAt(G.s);
  body = new SimCar(playerSpec); body.x = p.x; body.z = p.z; body.h = p.h; CAM.init = false; CAM.off = null;
  applyDamageLook(); $('totaled').classList.add('hidden');
  traffic.forEach((t, i) => { if (settings.traffic && (W.road.isMap || i < 6)) (W.road.isMap ? spawnMapTraffic(t) : spawnTraffic(t, true)); else { t.active = false; if (t.mesh) t.mesh.visible = false; } });
  P.cars[playerSpec.id] = 1; $('starnum').textContent = P.stars; G.combo = 0; G.missionT = 0; G.starsRun = 0; G.saidStreet = ''; G.lastMasjid = null; G.redStop = G.greenSaid = G.redRun = null; G.lastPad = null; G.padT = 0; detachRecliner(); skids.clear();
  for (const k of ['roll', 'pitch', 'heave']) { S[k].x = 0; S[k].v = 0; } S.prevVf = 0; S.wasOff = false;
  if (W.road.isMap) W.road.ensure(body.x, body.z, true); else W.road.ensure(G.idx);   // the start area all at once, then one step per frame
  G.rev = false; $('btnRev').classList.remove('on'); hearts = 0; refreshHearts(); G.cleanM = 0; G.stopDone = G.xingSeen = null;
  { const today = new Date().toDateString(); if (P.lastDay !== today) { P.lastDay = today; P.days = (P.days || 0) + 1; P.stars += 10; setTimeout(() => { toast('DAILY GIFT 🎁', `Welcome back! +10 ⭐`); Sound.fanfare(); }, 2500); } }
  skill.reset(); skillEl.classList.add('hidden'); traps.reset(); race.clear(); bay.hide(); $('racebox').classList.add('hidden'); $('count').classList.add('hidden');
  startMission();
}
function spawnMapTraffic(t) {
  if (t.mesh) { scene.remove(t.mesh); disposeInstance(t.mesh); }
  t.spec = pick(CARS); t.mesh = instantiate(t.spec.id, true, pick(COLORS)); scene.add(t.mesh);
  t.body = new CarBody(t.spec); t.body.mass = 60; t.agent = {};
  if (!W.road.spawnAgent(t.agent, body.x, body.z)) { t.active = false; t.mesh.visible = false; return; }
  W.road.advanceAgent(t.agent, 0); t.body.x = t.agent.x; t.body.z = t.agent.z; t.body.h = t.agent.h;
  t.active = true; t.mesh.visible = true; t.spd = null;
}
function toMenu() {
  state = 'menu'; Sound.unpause(); hud.classList.add('hidden'); menu.classList.remove('hidden'); $('totaled').classList.add('hidden'); $('pauseov').classList.add('hidden'); $('polaroid').classList.add('hidden');
  for (const k in input) if (k !== 'tilt') input[k] = false; touches.clear(); mouseHeld.clear(); wheelDrag = null; lockEnd('menu'); recomputeTouchInput();
  traffic.forEach((t) => { t.active = false; if (t.mesh) t.mesh.visible = false; });
  player.position.set(0, 0, 0); player.rotation.set(0, 0, 0); G.menuAngle = 0.7; G.damage = 0; G.totaled = false; applyDamageLook();
  if (Sound.engine) { Sound.update(0, 1, false, false); Sound.quiet(); }
  detachRecliner(); marker.visible = false; hideVan(); removeStars('mission'); race.clear(); bay.hide(); traps.reset(); skillEl.classList.add('hidden'); $('racebox').classList.add('hidden'); $('count').classList.add('hidden'); G.route = null; updateGuide(null); $('toast').classList.add('hidden'); toastQ.length = 0; toastBusy = false;
  saveP(); refreshBook();
}
// put the car back on the road if it gets stuck somewhere (F key / test helper)
function repairCar() {
  if (state !== 'drive') return;
  G.damage = 0; G.totaled = false; G.spin = 0;
  const near = W.road.nearest(body.x, body.z, G.idx);
  if (W.road.isMap) { body.x = near.px; body.z = near.pz; body.h = near.h; }
  else { const p = W.road.pointAt(near.s + 2); body.x = p.x + p.rx * LANES[1]; body.z = p.z + p.rz * LANES[1]; body.h = p.h; }
  body.vx = body.vz = 0; body.yawRate = 0; CAM.init = false;
  Sound.whoosh();
}
function applyDamageLook() { /* no damage in this game: the car always looks perfect */ }
// ---- good-driver hearts: kind and careful driving fills a heart; five hearts make a Kind Driver star
let hearts = 0;
function refreshHearts(pop) { const hs = document.querySelectorAll('#hearts i'); hs.forEach((h, i) => { h.classList.toggle('on', i < hearts); if (pop && i === hearts - 1) { h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); } }); $('kindbar').classList.toggle('full', hearts >= 5); }
function goodDeed(big, txt, say) {
  if (hearts >= 5) return;
  hearts++; P.hearts = (P.hearts || 0) + 1; refreshHearts(true); Sound.heart(); vib(20);
  toast(big, txt + ' · 💛'); if (say) Voice.say(say, { min: 1200 });
  if (hearts >= 5) setTimeout(() => { if (state !== 'drive') return; hearts = 0; P.kindStars = (P.kindStars || 0) + 1; P.stars += 20; $('starnum').textContent = P.stars; refreshHearts(); toast('KIND DRIVER! 💖', 'Five hearts · +20 ⭐', true); Sound.fanfare(true); Voice.say('MashaAllah! You are a kind and careful driver!'); for (const st of newStickers()) toast('NEW STICKER!', `${st.e} ${st.n}`); saveP(); }, 2600);
}
function nearMiss() { skill.add('CLOSE ONE!', 120); Sound.swish(); vib(15); P.nears = (P.nears || 0) + 1; missionEvent('near'); }
function hit(closing) {
  if (closing < 1.5) return;
  body.lastHitT = physTime; G.cleanM = 0;
  if (closing > 3.5) skill.crash();
  G.shake = Math.max(G.shake, Math.min(0.5, closing * 0.04));
  Sound.boop(Math.min(1, closing / 12)); vib(Math.min(60, 15 + closing * 3)); S.heave.v -= Math.min(0.8, closing * 0.05);
  missionEvent('hit');
  if (closing > 5 && physTime - (G.gentleT || -99) > 14) { G.gentleT = physTime; Voice.say(pick(["Oops! Let's drive gently.", 'Gently does it!', 'Careful, slow and gentle!']), { min: 3000 }); }
}

// ------------------------------------------------------------------ main loop
const clock = new THREE.Clock();
const CAM = { yaw: 0, init: false, pull: 0 };
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
const speedEl = $('speedval'), gaugeArc = $('gaugearc'), distEl = $('dist'), boostFill = $('boostfill'), boostBtn = $('btnBoost'), streetEl = $('street');
// mini-map (map mode): roads within ~200 m, heading-up
const mmCanvas = $('minimap'), mmCtx = mmCanvas.getContext('2d');
let mmTick = 0;
function drawMiniMap() {
  if (++mmTick % 3) return;
  const R = mmCanvas.width / 2, SC = R / 210; const ctx = mmCtx; const rd = W.road; const N = rd.nodes;
  ctx.clearRect(0, 0, R * 2, R * 2);
  ctx.save(); ctx.beginPath(); ctx.arc(R, R, R - 2, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(20,28,40,0.78)'; ctx.fillRect(0, 0, R * 2, R * 2);
  ctx.translate(R, R); ctx.rotate(body.h); ctx.scale(SC, SC); ctx.translate(-body.x, -body.z);
  const cx = Math.floor(body.x / rd.cell), cz = Math.floor(body.z / rd.cell); const seen = new Set();
  ctx.lineCap = 'round';
  for (let dx = -4; dx <= 4; dx++) for (let dz = -4; dz <= 4; dz++) { const l = rd.hash.get(rd.key(cx + dx, cz + dz)); if (!l) continue; for (const code of l) { if (seen.has(code)) continue; seen.add(code); const ri = Math.floor(code / 4096), i = code % 4096; const r = rd.roads[ri]; const a = N[r.n[i]], b = N[r.n[i + 1]]; ctx.strokeStyle = r.w > 9 ? '#ffd58a' : r.t === 'service' || r.t === 'track' ? '#8a93a3' : '#e8edf5'; ctx.lineWidth = r.w * 0.9; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  // landmarks
  const tx = Math.floor(body.x / 400), tz = Math.floor(body.z / 400);
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) for (const p of (rd.tilePois.get(rd.key(tx + dx, tz + dz)) || [])) { ctx.fillStyle = /school/i.test(p.k) ? '#60a5fa' : /worship|mosque/i.test(p.k) ? '#34d399' : /fuel/i.test(p.k) ? '#f97316' : '#f472b6'; ctx.beginPath(); ctx.arc(p.c[0], p.c[1], 7, 0, Math.PI * 2); ctx.fill(); }
  if (W.current.showroomAt) { ctx.fillStyle = '#D0B46C'; ctx.beginPath(); ctx.arc(W.current.showroomAt[0], W.current.showroomAt[1], 9, 0, Math.PI * 2); ctx.fill(); }
  if (G.route && G.route.length > 1) { ctx.strokeStyle = 'rgba(255,213,74,0.95)'; ctx.lineWidth = 4 / SC; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(G.route[0][0], G.route[0][1]); for (let k = 1; k < G.route.length; k++) ctx.lineTo(G.route[k][0], G.route[k][1]); ctx.stroke(); }
  const tg = missions.target();
  if (tg) { const pr = (9 + Math.sin(physTime * 5) * 3) / SC; ctx.strokeStyle = '#ffd54a'; ctx.lineWidth = 3 / SC; ctx.beginPath(); ctx.arc(tg[0], tg[1], pr, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#ffd54a'; ctx.beginPath(); ctx.arc(tg[0], tg[1], 4 / SC, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  // player arrow
  ctx.save(); ctx.translate(R, R); ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(6, 7); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.restore();
}
let smokeAcc = 0, dustAcc = 0, tyreAcc = 0;
// suspension state: each axis is a spring-damper {x, v}
const S = { roll: { x: 0, v: 0 }, pitch: { x: 0, v: 0 }, heave: { x: 0, v: 0 }, prevVf: 0, wasOff: false };
function spring(s, target, dt, k = 90, c = 11) { s.v += ((target - s.x) * k - s.v * c) * dt; s.x += s.v * dt; }
// haptics (Android vibrates through the WebView)
function vib(ms) { if (settings.haptics === false || !navigator.vibrate) return; try { navigator.vibrate(ms); } catch (e) { /* ignore */ } }

function update(dt) {
  const spec = playerSpec; const maxSpeed = spec.maxKmh / 3.6;
  if (state === 'drive') {
    // ---- inputs
    const wantBoost = input.boost && G.boostFuel > 0.05 && !G.totaled;
    if (wantBoost && !G.boosting) { Sound.whoosh(); P.boosts++; missionEvent('boost'); }
    G.boosting = wantBoost || (G.padT || 0) > 0;
    G.boostFuel = G.boosting ? Math.max(0, G.boostFuel - dt / 3) : Math.min(1, G.boostFuel + dt / 9);
    boostFill.style.width = (G.boostFuel * 100).toFixed(0) + '%'; boostBtn.classList.toggle('cooling', G.boostFuel < 0.05);
    const btn = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    G.btnSteer = (G.btnSteer || 0) + (btn - (G.btnSteer || 0)) * Math.min(1, (btn === 0 ? 10 : 5) * dt); if (Math.abs(G.btnSteer) < 0.01) G.btnSteer = 0;
    let steer = btn !== 0 || G.btnSteer !== 0 ? G.btnSteer : 0;
    if (settings.controls === 'wheel') { updateWheel(dt); if (steer === 0) steer = Math.sign(input.wheel) * Math.pow(Math.abs(input.wheel), 1.25); }
    if (settings.tilt && steer === 0) steer = input.tilt;
    if (G.totaled) { body.throttle = 0; body.brake = 0.4; body.steer = 0; body.yawRate = G.spin; G.spin *= Math.pow(0.4, dt); }
    else { body.throttle = input.gas ? 1 : 0; body.brake = input.brake ? 1 : 0; body.steer = G.air > 0 ? 0 : steer; }
    body.reverseGear = !!G.rev;
    if (race.on && race.countdown > 0.6) { body.throttle = 0; body.brake = 0; }   // hold on the line during 3-2-1
    if (G.air > 0) { body.surfaceGrip = 0.03; body.brake = 0; }

    // ---- road context
    const isMap = !!W.road.isMap;
    const near = W.road.nearest(body.x, body.z, G.idx);
    if (!isMap) { G.idx = near.i; G.s = near.s; }
    const absd = Math.abs(near.d);
    body.offRoad = isMap ? !near.onRoad : absd > ROAD_W / 2 + 0.6; body.surfaceGrip = (body.offRoad ? W.current.offroadGrip : 1) * (W.rain ? 0.7 : 1);
    if (isMap) { if ((G.frameN = (G.frameN || 0) + 1) % 20 === 0) G.suburb = W.road.suburbAt(body.x, body.z); const nm = near.onRoad && near.name ? near.name : ''; const txt = nm + (G.suburb ? (nm ? ' · ' : '') + G.suburb : ''); if (txt !== streetEl.textContent) streetEl.textContent = txt; if (nm && nm !== G.saidStreet && Math.abs(body.vf) > 3) { G.saidStreet = nm; Voice.say(nm, { min: 7000 }); }
      // Durood (sallallahu alaihi wasallam) when passing a masjid
      if (G.frameN % 15 === 0 && physTime - (G.driveT0 || 0) > 20) { const mj = W.road.masjidNear(body.x, body.z, 75); if (mj && mj !== G.lastMasjid) { G.lastMasjid = mj; P.masjids = (P.masjids || 0) + 1; toast('🕌 ﷺ Sallallahu alaihi wasallam', mj.name); if (!(Voice.can('ar') && Voice.say('صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', { lang: 'ar' }))) Voice.say('Sallallahu alaihi wasallam'); Sound.ping(0); } }
      // stop signs: stop properly for a heart; zebra crossings: slow down for people walking
      if (G.frameN % 6 === 0) { const v = Math.abs(body.vf); for (const sg of W.road.signs) { const dx = sg[0] - body.x, dz = sg[1] - body.z; if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue; const d = Math.hypot(dx, dz); const key = sg[0] + ',' + sg[1];
        if (sg[2] === 'stop' && d < 14 && v < 1.0 && G.stopDone !== key && physTime - (G.driveT0 || 0) > 5) { G.stopDone = key; goodDeed('STOP SIGN! ✋', 'You stopped properly', 'Well done! You stopped at the stop sign.'); }
        if (sg[2] === 'xing' && d < 8 && G.xingSeen !== key) { G.xingSeen = key; if (v * 3.6 < 32 && v > 0.5) goodDeed('CROSSING 🚸', 'Slow for people walking', 'Good! Slow down at the crossing.'); else if (v * 3.6 > 45) Voice.say('Slow down at the crossing!', { min: 8000 }); } } }
      // traffic lights: learn red = stop, green = go (a star bonus for a proper stop)
      { const [pfx, pfz] = body.fwd(); const tl = W.road.lightAhead(body.x, body.z, pfx, pfz); const v = Math.abs(body.vf);
        if (tl && tl.state === 'r' && tl.dist > 2 && tl.dist < 26 && v < 0.6 && G.redStop !== tl.key) { G.redStop = tl.key; P.goodStops = (P.goodStops || 0) + 1; P.stars += 5; $('starnum').textContent = P.stars; goodDeed('GOOD STOP! 🛑', 'Red means STOP · +5 ⭐', 'Good stop! Red means stop.'); }
        if (tl && tl.state === 'g' && G.redStop === tl.key && G.greenSaid !== tl.key) { G.greenSaid = tl.key; toast('GREEN! 🟢', 'Green means GO'); Voice.say('Green means go!'); }
        if (tl && tl.state === 'r' && tl.dist < 1.5 && v > 5 && G.redRun !== tl.key) { G.redRun = tl.key; toast('OOPS! 🚦', 'Red means STOP'); Voice.say('Oops! Red means stop. Green means go.'); } }
    }
    // boost pads: drive over the glowing arrows for a zoom
    { const pd = W.road.padAt ? W.road.padAt(body.x, body.z) : null;
      if (pd && pd !== G.lastPad) { G.lastPad = pd; const [pfx, pfz] = body.fwd(); body.vx += pfx * 7; body.vz += pfz * 7; G.boostFuel = 1; G.padT = 1.4; P.pads = (P.pads || 0) + 1; skill.add('ZOOM!', 60); Sound.whoosh(); vib(40); Voice.say('Zoom!', { min: 4000 }); }
      else if (!pd) G.lastPad = null; G.padT = Math.max(0, (G.padT || 0) - dt); }
    // jump ramps (open roads): up the yellow wedge and into the air
    { const rp = !isMap && W.road.rampAt ? W.road.rampAt(body.x, body.z) : null;
      if (rp) { G.rampY = rp.t * 1.1; if (rp.t > 0.9 && !(G.air > 0) && Math.abs(body.vf) > 7) { const v = Math.abs(body.vf); G.air = 1; G.airT = 0; G.jumpV = Math.min(8, 2.5 + v * 0.17); G.jumpY = 1.1; P.jumps = (P.jumps || 0) + 1; Sound.whoosh(); vib(30); Voice.say('Wheee!', { min: 3000 }); } }
      else G.rampY = 0;
      if (G.air > 0) { G.airT += dt; G.jumpY += G.jumpV * dt; G.jumpV -= 16 * dt; if (G.jumpY <= 0) { G.jumpY = 0; G.air = 0; skill.add(G.airT > 0.9 ? 'BIG AIR!' : 'AIR TIME!', 80 + G.airT * 220); S.heave.v -= 2.5; S.pitch.v += 0.6; Sound.bump(0.5); vib(50); G.shake = Math.max(G.shake, 0.5); } } }
    // speed humps: a thump and a bounce when you cross one too fast
    if (isMap) { const hp = W.road.humpAt(body.x, body.z); if (hp && hp !== G.lastHump) { G.lastHump = hp; const v = Math.abs(body.vf); if (v > 4) { S.heave.v += Math.min(1.6, v * 0.09); S.pitch.v -= Math.min(0.5, v * 0.02); Sound.bump(Math.min(0.6, v / 30)); vib(Math.min(60, v * 2)); if (v > 12) { body.vx *= 0.93; body.vz *= 0.93; } } } else if (!hp) G.lastHump = null; }
    const dmgF = 0;
    body.update(dt, maxSpeed * (1 - dmgF * 0.45), spec.accel * (1 - dmgF * 0.5), spec.handling, G.boosting);
    G.dist += Math.max(0, body.vf) * dt;
    { const dm = skill.drift(dt, body.drift, Math.abs(body.vf), !(G.air > 0) && !G.totaled)   /* grass slides count too */; if (dm) { P.driftM = (P.driftM || 0) + dm; missionEvent('driftm', dm); } }

    // ---- guardrail walls (country / desert / snow); the city uses buildings instead
    if (!isMap && (W.current.guardrail || W.current.poles)) {
      const lim = (W.current.guardrail ? RAIL_OFF : ROAD_W / 2 + 0.75) - 0.15;
      const n2 = W.road.nearest(body.x, body.z, G.idx);
      if (Math.abs(n2.d) + body.halfW > lim) {
        const side = Math.sign(n2.d); const pen = Math.abs(n2.d) + body.halfW - lim;
        body.x -= n2.rx * side * pen; body.z -= n2.rz * side * pen;
        const vn = body.vx * n2.rx * side + body.vz * n2.rz * side;   // speed into the wall
        if (vn > 0) { body.vx -= vn * n2.rx * side * 1.3; body.vz -= vn * n2.rz * side * 1.3; hit(vn); body.yawRate *= 0.5; }   // a rail glances the car back in line rather than spinning it
        // scraping along the rail slows you
        body.vx *= 1 - 0.6 * dt; body.vz *= 1 - 0.6 * dt;
      }
    }
    // ---- static obstacles
    for (const o of (isMap ? W.road.obstaclesNear(body.x, body.z) : W.road.obstaclesNear(G.idx))) {
      if (Math.abs(o.x - body.x) > 40 || Math.abs(o.z - body.z) > 40) continue;
      const c = o.type === 'circle' ? collideCircle(body, o.x, o.z, o.r) : collideBox(body, o.x, o.z, o.hw, o.hl, o.h);
      if (c > 0) hit(c);
    }

    // ---- traffic
    for (const t of traffic) {
      if (!t.active) continue;
      if (t.beepT != null) { t.beepT -= dt; if (t.beepT <= 0) { t.beepT = null; Sound.horn(1.3); } }
      if (t.hurry > 0) t.hurry -= dt;
      if (isMap) {
        const ag = t.agent; const b = t.body;
        // slow down behind the player
        const dxp = body.x - b.x, dzp = body.z - b.z; const [tfx, tfz] = b.fwd(); const aheadD = dxp * tfx + dzp * tfz; const sideD = Math.abs(dxp * tfz - dzp * tfx);
        const blocked = aheadD > 0 && aheadD < 16 && sideD < 3;
        // queue behind other traffic and hold at red lights (so the kid sees cars stop and go too)
        let queued = false; for (const o of traffic) { if (o === t || !o.active || !o.body) continue; const ddx = o.body.x - b.x, ddz = o.body.z - b.z; const ah = ddx * tfx + ddz * tfz; if (ah > 0 && ah < 12 && Math.abs(ddx * tfz - ddz * tfx) < 2.6) { queued = true; break; } }
        { const pa = -aheadD; const pcos = Math.cos(angDiff(b.h, body.h)); const pv = Math.abs(body.vf);
          if (pa > 3 && pa < 18 && sideD < 2.6 && pcos > 0.8 && pv > 0.8 && pv < (t.spd || 0) + 1.5) { t.patT = (t.patT || 0) + dt; if (t.patT > 4.5 && !t.patDone) { t.patDone = true; goodDeed('PATIENT DRIVER 🙂', 'You waited nicely behind the car', 'Patient driving! Well done.'); } } else t.patT = 0; }
        const red = W.road.agentRed(ag);
        const want = blocked ? Math.max(0, Math.abs(body.vf) - 1) : (queued || red) ? 0 : ag.speed * (t.hurry > 0 ? 1.35 : 1);
        t.spd = (t.spd == null ? ag.speed : t.spd) + (want - (t.spd == null ? ag.speed : t.spd)) * Math.min(1, (want < (t.spd || 0) ? 5 : 1.6) * dt); const target = t.spd;
        const stepSpeed = ag.speed; ag.speed = target; W.road.advanceAgent(ag, dt); ag.speed = stepSpeed;
        b.x += (ag.x - b.x) * Math.min(1, 10 * dt); b.z += (ag.z - b.z) * Math.min(1, 10 * dt);
        let dh = ag.h - b.h; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2; b.h += dh * Math.min(1, 10 * dt);
        b.vx = tfx * target; b.vz = tfz * target; b.vf = target;
        if (Math.hypot(dxp, dzp) > 420) { spawnMapTraffic(t); continue; }
        placeTraffic(t);
        for (const w of t.mesh.userData.wheels) { w.userData.spin.rotation.x -= (target * dt) / w.userData.radius; }
        t.mesh.traverse((o) => { if (o.isMesh) o.castShadow = Math.hypot(dxp, dzp) < 70; });
        const c = collideCars(body, b); if (c > 0) { t.lastHitT = physTime; hit(c); }
        if (nearMissCheck(t, body, physTime)) nearMiss();
        continue;
      }
      const b = t.body; const tn = W.road.nearest(b.x, b.z, t.idx); t.idx = tn.i; t.s = tn.s;
      if (t.s < G.s - 120 || t.s > G.s + 520) { spawnTraffic(t, t.s < G.s); continue; }
      const nowAhead = t.s > G.s; if (t.ahead && !nowAhead && body.vf > 2) { missionEvent('pass'); if (physTime - (t.lastHitT || -9) > 2) skill.add('OVERTAKE', 40); } t.ahead = nowAhead;
      // steer toward a point ahead in its lane
      const ahead = W.road.pointAt(t.s + 14 + b.vf * 0.6);
      const tx = ahead.x + ahead.rx * LANES[t.lane], tz = ahead.z + ahead.rz * LANES[t.lane];
      const dx = tx - b.x, dz = tz - b.z;
      const wantH = Math.atan2(-dx, -dz);
      let dh = wantH - b.h; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2;
      b.steer = clamp(-dh * 2.2, -1, 1);
      // keep distance from whoever is ahead in the lane (player or traffic)
      let gap = 1e9;
      const pn = Math.abs(near.d - LANES[t.lane]) < 2.4 ? G.s - t.s : 1e9; if (pn > 0 && pn < gap) gap = pn;
      for (const o of traffic) if (o !== t && o.active && o.lane === t.lane) { const g = o.s - t.s; if (g > 0 && g < gap) gap = g; }
      const tgt = t.target * (t.hurry > 0 ? 1.4 : 1); const want = gap < 12 ? 0 : gap < 30 ? Math.min(tgt, gap * 0.6) : tgt;
      b.throttle = b.vf < want ? 0.7 : 0; b.brake = b.vf > want + 2 ? 0.6 : 0;
      b.offRoad = Math.abs(tn.d) > ROAD_W / 2 + 0.6; b.surfaceGrip = b.offRoad ? 0.6 : 1;
      b.update(dt, 45, 7, 6, false);
      placeTraffic(t);
      for (const w of t.mesh.userData.wheels) { w.userData.spin.rotation.x -= (b.vf * dt) / w.userData.radius; if (w.userData.front) w.rotation.y = -b.steerAngle; }
      t.mesh.traverse((o) => { if (o.isMesh) o.castShadow = Math.abs(t.s - G.s) < 70; });
      const c = collideCars(body, b); if (c > 0) { t.lastHitT = physTime; hit(c); }
      if (nearMissCheck(t, body, physTime)) nearMiss();
    }
    if (!isMap) for (let i = 0; i < traffic.length; i++) for (let j = i + 1; j < traffic.length; j++) if (traffic[i].active && traffic[j].active) collideCars(traffic[i].body, traffic[j].body);

    // ---- player visuals: suspension (roll in corners, dive/squat, bounce over bumps) on spring-dampers
    const aF = (body.vf - S.prevVf) / Math.max(dt, 1e-3); S.prevVf = body.vf;
    const aL = body.yawRate * body.vf;
    spring(S.roll, clamp(-aL * 0.011, -0.11, 0.11) - body.vl * 0.006, dt);
    spring(S.pitch, clamp(aF * 0.0055, -0.05, 0.05), dt);
    spring(S.heave, 0, dt);
    if (body.offRoad !== S.wasOff) { S.wasOff = body.offRoad; if (Math.abs(body.vf) > 3) { S.heave.v += 0.5; G.shake = Math.max(G.shake, 0.2); Sound.bump(0.25); vib(25); } }
    player.position.set(body.x, Math.max(-0.02, S.heave.x) + (G.rampY || 0) + (G.jumpY || 0), body.z); player.rotation.y = body.h;
    player.rotation.z = S.roll.x; player.rotation.x = S.pitch.x;
    if (body.offRoad) {
      player.position.y += Math.abs(body.vf) > 2 ? Math.sin(clock.elapsedTime * 31) * 0.03 : 0; G.shake = Math.max(G.shake, clamp(Math.abs(body.vf) / 40, 0, 0.18));
      dustAcc += dt * clamp(Math.abs(body.vf) / 3, 0, 10);
      const dc = W.currentName === 'snow' ? [0.95, 0.97, 1.0] : W.currentName === 'desert' ? [0.78, 0.66, 0.45] : [0.55, 0.47, 0.32];
      while (dustAcc >= 1) { dustAcc -= 1; const [bx, bz] = body.fwd(); emitSmoke(body.x - bx * (spec.len / 2 - 0.5), 0.3, body.z - bz * (spec.len / 2 - 0.5), 0.9, dc); }
    }
    for (const w of player.userData.wheels) { w.userData.spin.rotation.x -= (body.vf * dt) / w.userData.radius; if (w.userData.front) w.rotation.y = -body.steerAngle; }
    player.userData.glow.material.opacity = G.boosting ? 0.8 : 0;
    smokeAcc = 0;
    const [fx, fz] = body.fwd();
    while (smokeAcc >= 1) { smokeAcc -= 1; emitSmoke(body.x + fx * (spec.len / 2 - 0.6), 0.9, body.z + fz * (spec.len / 2 - 0.6), G.totaled ? 1.4 : 0.8); }

    // ---- skid marks + rain
    { const sp2 = Math.abs(body.vf); const slideS = body.offRoad || G.air > 0 ? 0 : Math.max(clamp((body.drift - 0.1) / 0.3, 0, 1), body.brk > 0.8 && sp2 > 16 && !W.rain ? 0.35 : 0, (body.wheelSpin || 0) * 0.9, G.totaled && sp2 > 3 ? 0.6 : 0);
      const [rx2, rz2] = body.right(); const bk = body.halfL * 0.62, side = body.halfW - 0.28;
      const wl = [body.x - fx * bk - rx2 * side, body.z - fz * bk - rz2 * side], wr = [body.x - fx * bk + rx2 * side, body.z - fz * bk + rz2 * side];
      skids.update(slideS, [wl, wr], rx2, rz2);
      // tyre smoke: billows from the rear wheels in a slide or a wheel-spin start
      tyreAcc += dt * (slideS > 0.3 && !W.rain ? slideS * (8 + sp2 * 0.6) : 0);
      while (tyreAcc >= 1) { tyreAcc -= 1; const w = Math.random() < 0.5 ? wl : wr; emitSmoke(w[0], 0.35, w[1], 0.9 + slideS * 0.8, [0.86, 0.86, 0.88]); } }
    rain.update(dt, camera.position.x, camera.position.z, body.vx, body.vz);
    // ---- goals: stars, mission progress, target marker
    const got = updateStars(dt, [[body.x, body.z], [body.x + fx * 1.7, body.z + fz * 1.7]], (sx, sz) => { for (let i = 0; i < 5; i++) emitSmoke(sx, 1.0, sz, 0.5, [1.0, 0.85, 0.3]); });
    if (got) {
      G.combo = physTime - G.lastStarT < 1.6 ? G.combo + got : 0; G.lastStarT = physTime;
      P.stars += got; Sound.ping(G.combo); vib(12); $('starnum').textContent = P.stars; const sc = $('starcount'); sc.classList.remove('pop'); void sc.offsetWidth; sc.classList.add('pop');
      for (let i = 0; i < got; i++) missionEvent('star');
      G.starsRun = (G.starsRun || 0) + got; if (G.starsRun % 5 === 0 || (G.starsRun < 5 && got === 1)) Voice.say(`${NUM_WORDS[G.starsRun] || G.starsRun} ${G.starsRun === 1 ? 'star' : 'stars'}!`, { min: 1500 });
      for (const s of newStickers()) { toast('NEW STICKER!', `${s.e} ${s.n}`); Sound.fanfare(); }
    }
    const stepM = Math.max(0, body.vf) * dt; const kmh = Math.abs(body.vf) * 3.6;
    P.km += stepM / 1000; P.worlds[W.currentName] = (P.worlds[W.currentName] || 0) + stepM / 1000; if (W.night) P.nightKm += stepM / 1000;
    if (kmh > P.bestKmh) P.bestKmh = kmh;
    G.cleanM = (G.cleanM || 0) + stepM; if (G.cleanM > 900) { G.cleanM = 0; P.gentleKm = (P.gentleKm || 0) + 1; goodDeed('GENTLE DRIVER 🐢', '900 m with no bumps', pick(['Lovely gentle driving!', 'Careful driver, well done!'])); }
    missionEvent('dist', stepM); missionEvent('speed', kmh); missionEvent('pos', [body.x, body.z]);
    { const bk = skill.update(dt); if (bk) { P.stars += bk.stars; P.bestChain = Math.max(P.bestChain || 0, bk.pts); $('starnum').textContent = P.stars; $('sklabel').textContent = `+${bk.stars} ⭐ BANKED`; $('skpts').textContent = bk.pts.toLocaleString(); skillHideT = 1.4; Sound.ping(6); missionEvent('bank', bk.pts); if (bk.pts >= 600) Voice.say(pick(['Awesome combo!', 'Amazing!', 'Super driving!']), { min: 4000 }); } }
    if (skillHideT > 0) { skillHideT -= dt; if (skillHideT <= 0) skillEl.classList.add('hidden'); } else if (!skill.live() && !skill.drifting && !skillEl.classList.contains('hidden') && skill.t <= 0) skillEl.classList.add('hidden');
    if (!isMap) { const tr = traps.update(W.road, G.s, kmh, spec.maxKmh); if (tr) {
      const st = '⭐'.repeat(tr.rating) || '—'; const bonus = [0, 3, 6, 12][tr.rating]; P.stars += bonus; $('starnum').textContent = P.stars;
      if (tr.rating) { skill.add('ZOOM GATE', tr.rating * 70); if (tr.rating === 3) P.trap3 = (P.trap3 || 0) + 1; }
      toast(`⚡ ${tr.kmh} km/h  ${st}`, tr.rating ? `Zoom gate! +${bonus} ⭐` : `Go faster! ⭐ at ${tr.need[0]} km/h`); Sound.ping(tr.rating * 3); Voice.say(tr.rating === 3 ? 'Three stars! Super fast!' : tr.rating ? `${NUM_WORDS[tr.rating]} ${tr.rating === 1 ? 'star' : 'stars'}!` : 'Go faster!', { min: 2000 }); missionEvent('trap', tr.rating); } }
    if (race.on) { const ev = race.update(dt, body, G.s, traffic, hit); const ce = $('count');
      if (ev && ev.type === 'beep') { ce.textContent = ev.n; ce.classList.remove('hidden', 'go', 'tick'); void ce.offsetWidth; ce.classList.add('tick'); Sound.beep(false); Voice.say(NUM_WORDS[ev.n] || String(ev.n), { min: 300 }); }
      if (ev && ev.type === 'go') { ce.textContent = 'GO!'; ce.classList.remove('hidden', 'tick'); ce.classList.add('go'); void ce.offsetWidth; ce.classList.add('tick'); Sound.beep(true); vib(60); setTimeout(() => ce.classList.add('hidden'), 900); }
      if (ev && (ev.type === 'win' || ev.type === 'lose')) missionEvent('race', ev.type === 'win');
      if (race.countdown > 0.6) skillEl.classList.add('hidden');
      if (!race.result && race.left != null && isFinite(race.left)) { const rp = $('racepos'); rp.textContent = race.pos === 1 ? '1st' : '2nd'; rp.classList.toggle('second', race.pos !== 1); $('racedist').textContent = race.isMap ? '' : (race.left >= 1000 ? (race.left / 1000).toFixed(1) + ' km' : Math.round(race.left / 10) * 10 + ' m') + ' to go'; } }
    { const pk = bay.update(dt, body, physTime); if (pk) { bay.hide(); const perfect = pk.perfect; const bonus = perfect ? 15 : pk.score > 0.3 ? 8 : 0; P.stars += bonus; if (perfect) P.perfectParks = (P.perfectParks || 0) + 1;
      toast(perfect ? 'PERFECT PARKING! 🅿️' : pk.score > 0.3 ? 'NICE PARKING! 🅿️' : 'DELIVERED! 🛋️', bonus ? `+${bonus} ⭐ bonus` : 'Recliner delivered'); Voice.say(perfect ? 'Perfect parking!' : 'Nice parking!', { min: 1500 }); missionEvent('parked'); } }
    if (G.missionT > 0) { G.missionT -= dt; if (G.missionT <= 0) startMission(); }
    if (missions.cur && !missions.cur.done) {
      refreshMissionLabel();
      const tg = missions.target();
      const to = missions.tick(dt); if (to === 'timeout') { toast("TIME'S UP ⏱️", 'No worries — just drive there'); Voice.say("Time's up! No worries, just drive there."); refreshMissionLabel(); }
      if (tg) {
        marker.visible = true; marker.position.set(tg[0], 0, tg[1]); marker.userData.tick(dt, physTime);
        const dxT = tg[0] - body.x, dzT = tg[1] - body.z; const distT = Math.hypot(dxT, dzT);
        // road route to the target (map mode): floating arrows along the streets, re-planned when the car strays
        let aimX = tg[0], aimZ = tg[1];
        if (isMap) {
          G.routeT = (G.routeT || 0) - dt; const key = tg[0] + ',' + tg[1]; const ri = G.route ? routeInfo(G.route, body.x, body.z, 28) : null;
          if (G.routeKey !== key || !G.route || G.routeT <= 0 || (ri && ri.d > 30)) { G.route = distT > 25 ? W.road.route(body.x, body.z, tg[0], tg[1]) : null; G.routeKey = key; G.routeT = 2.5; }
          const ri2 = G.route ? routeInfo(G.route, body.x, body.z, 28) : null; if (ri2 && distT > 30) { aimX = ri2.x; aimZ = ri2.z; }
          updateGuide(distT > 25 ? G.route : null, body.x, body.z, physTime);
        }
        let rel = Math.atan2(-(aimX - body.x), -(aimZ - body.z)) - body.h; while (rel > Math.PI) rel -= Math.PI * 2; while (rel < -Math.PI) rel += Math.PI * 2;
        const dtxt = distT < 1000 ? Math.round(distT / 10) * 10 + ' m' : (distT / 1000).toFixed(1) + ' km'; const mm = missions.cur;
        $('marrow').classList.remove('off'); $('marrow').style.transform = `rotate(${-90 - rel * 180 / Math.PI}deg)`; $('mprog').textContent = mm.timer != null ? `${Math.floor(mm.timer / 60)}:${String(Math.ceil(mm.timer % 60)).padStart(2, '0')} · ${dtxt}` : dtxt;
      } else { marker.visible = false; $('marrow').classList.add('off'); updateGuide(null); }
    } else { marker.visible = false; $('marrow').classList.add('off'); updateGuide(null); }
    G.saveT += dt; if (G.saveT > 10) { G.saveT = 0; saveP(); for (const s of newStickers()) { toast('NEW STICKER!', `${s.e} ${s.n}`); Sound.fanfare(); } }

    // ---- world upkeep
    if (isMap) { W.road.ensure(body.x, body.z); drawMiniMap(); if (W.road.tickLights && (G.frameN % 10 === 0)) W.road.tickLights(physTime, body.x, body.z); } else W.road.ensure(G.idx);
    W.follow(body.x, body.z, fx, fz);
    const kmhI = Math.round(kmh); speedEl.textContent = kmhI;
    gaugeArc.style.strokeDashoffset = (258 * (1 - Math.min(1, kmhI / (playerSpec.maxKmh || 300)))).toFixed(1);
    distEl.textContent = (G.dist / 1000).toFixed(1) + ' km';

    // ---- camera: 0 chase, 1 close chase, 2 bonnet
    const sp = clamp(Math.abs(body.vf) / maxSpeed, 0, 1);
    const [rx, rz] = body.right();
    if (settings.cam === 0 || settings.cam === 1) {
      // chase camera on a spring: it swings out to show the car sliding, pulls back under power, sinks under braking
      const spd = Math.hypot(body.vx, body.vz);
      const velYaw = spd > 4 && body.vf > 0 ? Math.atan2(-body.vx, -body.vz) : body.h;
      const target = body.h + angDiff(velYaw, body.h) * 0.6;
      if (!CAM.init) { CAM.yaw = target; CAM.init = true; }
      CAM.yaw += angDiff(target, CAM.yaw) * Math.min(1, 4.5 * dt);
      CAM.pull += (clamp((body.ax || 0) * 0.045, -0.5, 0.7) - CAM.pull) * Math.min(1, 3 * dt);
      const cfx = -Math.sin(CAM.yaw), cfz = -Math.cos(CAM.yaw);
      const far = settings.cam === 0;
      const tall = Math.max(0, (player.userData.h || 1.3) - 1.2);   // taller cars (Kombi, Ranger, Cullinan): lift the camera
      const back = (far ? 6.4 : 4.8) + spec.len * (far ? 0.3 : 0.2) + sp * (far ? 1.6 : 0.8) + CAM.pull;
      const up = (far ? 2.55 : 2.0) + tall * 1.1 + sp * 0.35 - CAM.pull * 0.15;
      // smoothed in the car's own frame (so the camera never falls further behind just because the car is fast)
      const ox = -cfx * back, oy = up + (G.jumpY || 0) * 0.6 + (G.rampY || 0), oz = -cfz * back;
      if (!CAM.off) CAM.off = new THREE.Vector3(ox, oy, oz);
      const k = Math.min(1, (far ? 8 : 10) * dt); CAM.off.x += (ox - CAM.off.x) * k; CAM.off.y += (oy - CAM.off.y) * k; CAM.off.z += (oz - CAM.off.z) * k;
      camera.position.set(body.x + CAM.off.x, Math.max(0.5, CAM.off.y), body.z + CAM.off.z);
      camLook.set(body.x + cfx * 5, (far ? 0.75 : 0.7) + tall * 0.5 + (G.jumpY || 0) * 0.5 + (G.rampY || 0), body.z + cfz * 5);
    } else {
      camPos.set(body.x + fx * (spec.len / 2 - 0.9), 1.15, body.z + fz * (spec.len / 2 - 0.9));
      camLook.set(body.x + fx * 40, 0.9, body.z + fz * 40);
      camera.position.copy(camPos);
    }
    if (gradePass) { const u = gradePass.uniforms; u.uSpeed.value = lerp(u.uSpeed.value, settings.cam === 2 ? 0 : clamp((Math.abs(body.vf) - 22) / 45, 0, 1) * 0.8 + (G.boosting ? 0.45 : 0), Math.min(1, 4 * dt)); }
    camera.fov = lerp(camera.fov, 56 + sp * 16 + (G.boosting ? 9 : 0), Math.min(1, 3 * dt)); camera.updateProjectionMatrix();
    G.shake = Math.max(0, G.shake - dt * 1.8);
    const sh = G.shake * 0.12 + sp * sp * 0.01 + (G.boosting ? 0.02 : 0);
    camera.position.x += (Math.random() - 0.5) * sh; camera.position.y += (Math.random() - 0.5) * sh;
    if (G.lookAt) { camera.position.set(G.lookAt[2], G.lookAt[3], G.lookAt[4]); camLook.set(G.lookAt[0], 4, G.lookAt[1]); }   // screenshot helper (tests)
    camera.lookAt(camLook); camera.rotation.z += -body.yawRate * 0.025 * clamp(Math.abs(body.vf) / 20, 0, 1);
    Sound.ext = { rpm: body.rpm, gear: body.gear, shift: body.shiftT > 0, up: body.shifted > 0 }; if (body.shifted) { if (body.shifted > 0 && body.rpm > 0.8 && body.thr > 0.8) { Sound.pop(); G.popT = 0.12; } body.shifted = 0; }
    Sound.update(Math.abs(body.vf), maxSpeed, !!body.throttle, G.boosting, body.vl, body.offRoad, dt);
    if (brakeGlow) brakeGlow.mat.opacity = (body.brk > 0.1 && body.vf > 0.5) || (body.brk > 0.1 && body.vf < 0) ? 1 : W.night ? 0.4 : 0;
    $('gearval').textContent = body.vf < -0.3 || G.rev ? 'R' : body.gear; $('gearval').classList.toggle('rev', body.vf < -0.3 || !!G.rev);
    if (body.vf < -0.3) { G.revBeep = (G.revBeep || 0) - dt; if (G.revBeep <= 0) { G.revBeep = 0.9; Sound.beep(false); } if (!G.revSaid) { G.revSaid = true; Voice.say('Reversing. Look behind you!', { min: 3000 }); } } else if (body.vf > 1) G.revSaid = false;
  } else {
    // garage turntable on the road
    G.menuAngle += dt * 0.3; if (gradePass) gradePass.uniforms.uSpeed.value = 0;
    if (!W.road) return;   // map still loading
    const p0 = W.road.isMap ? W.road.startPose() : W.road.pointAt(40);
    if (W.road.isMap) { p0.fx = -Math.sin(p0.h); p0.fz = -Math.cos(p0.h); }
    player.position.set(p0.x, 0.14, p0.z); player.rotation.y = p0.h + G.menuAngle; player.rotation.x = player.rotation.z = 0;
    turntable.visible = true; turntable.position.set(p0.x, 0, p0.z); turntable.rotation.y = p0.h + G.menuAngle;
    const r = 4.2 + playerSpec.len * 0.5;
    camera.position.set(p0.x + Math.sin(0.8) * r, 1.7 + playerSpec.len * 0.08, p0.z + Math.cos(0.8) * r);
    camera.lookAt(p0.x, 0.7, p0.z);
    camera.fov = lerp(camera.fov, 42, Math.min(1, 4 * dt)); camera.updateProjectionMatrix();
    for (const w of player.userData.wheels) if (w.userData.front) w.rotation.y = lerp(w.rotation.y, 0, dt * 3);
    player.userData.glow.material.opacity = 0;
    if (W.road.isMap) W.road.ensure(p0.x, p0.z); else W.road.ensure(10);
    W.follow(p0.x, p0.z, p0.fx, p0.fz);
    Sound.ext = null; if (Sound.engine) Sound.update(0, maxSpeed, false, false);
    rain.update(dt, camera.position.x, camera.position.z, 0, 0);
  }
  updateSmoke(dt);
}

// Auto quality: if the phone can't keep up, drop resolution and shadow detail once.
let fpsAcc = 0, fpsN = 0, quality = 3;
function autoQuality(dt) {
  if (state !== 'drive') return;
  fpsAcc += dt; fpsN++; if (fpsAcc < 4) return;
  const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
  if (fps < 26 && quality > 0) {
    quality--;
    if (quality === 2) { usePost = false; }
    else if (quality === 1) { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.0)); W.sun.shadow.mapSize.set(1024, 1024); if (W.sun.shadow.map) { W.sun.shadow.map.dispose(); W.sun.shadow.map = null; } }
    else { renderer.setPixelRatio(0.8); renderer.shadowMap.enabled = false; }
    resize();
  }
}
let physTime = 0, lastFrameT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (frameCap && now - lastFrameT < frameCap - 1) return;   // eco: 30 fps
  lastFrameT = now;
  const dt = Math.min(0.05, clock.getDelta()); if (state !== 'pause') physTime += dt;
  lockTick();
  if (player && (W.road || state === 'menu')) {
    if (state !== 'pause') { update(dt); autoQuality(dt); }
    if (usePost && composer) composer.render(); else renderer.render(scene, camera);
    if (photoReq) finishPhoto();
  }
}

// ------------------------------------------------------------------ boot
W.setWorld(settings.world);
applyControlsMode(); applyQuality();
preload().then(() => { setPlayerCar(); refreshMenu(); toMenu(); refreshBook(); }).catch((e) => { loadTxt.textContent = 'Something went wrong: ' + e; console.error(e); });
camera.position.set(6, 3, 7);
frame(0);
document.addEventListener('visibilitychange', () => { if (document.hidden) { input.gas = input.brake = input.boost = false; pauseGame(); Sound.pause(); Voice.stop(); saveP(); } else { if (state !== 'pause') Sound.unpause(); clock.getDelta(); } });
applyLock();
window.__kidcars = { G, P, settings, missions, race, skill, traps, bay, startMission: (k) => startMission(k), state: () => state, hasCar, body: () => body, simTime: () => physTime, roadReady: () => !!W.road, inputs: () => ({ ...input }), world: () => W, toast,
  // test hooks
  addStarAhead: (n) => { const [fx, fz] = body.fwd(); for (let k = 0; k < n; k++) addStar(body.x + fx * (8 + k * 4), body.z + fz * (8 + k * 4), 'test'); },
  teleport: (x, z) => { body.x = x; body.z = z; body.vx = body.vz = 0; camera.position.set(x + Math.sin(body.h) * 8, 2.7, z + Math.cos(body.h) * 8); },
  sleep: () => { if (state === 'drive') pauseGame(); Sound.pause(); Voice.stop(); saveP(); },
  lookAt: (tx, tz, cx, cy, cz) => { G.lookAt = tx == null ? null : [tx, tz, cx, cy, cz]; },
  lockDbg: () => ({ held: lockHeld, heldFor: lockHeld ? Math.round(performance.now() - lockT0) : 0, state, lock: settings.lock, touches: Array.from(touches.values()), log: lockLog.slice() }),
  // Android back button: pause while driving, garage while paused, exit from the garage
  back: () => { if (state === 'dua') { hideDua(); state = 'menu'; menu.classList.remove('hidden'); return 'handled'; } if (state === 'drive') { pauseGame(); return 'handled'; } if (state === 'pause') { toMenu(); return 'handled'; } if (!$('book').classList.contains('hidden')) { $('book').classList.add('hidden'); return 'handled'; } return 'exit'; } };
