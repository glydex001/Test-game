// New things to do: a skill combo (drifts, close passes, jumps, boosts), speed traps on the open roads,
// races against a rival car, and parking in a bay when delivering a recliner.
import * as THREE from 'three';
import { LANES, ROAD_W } from './road.js';
import { CarBody, collideCars } from './physics.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ------------------------------------------------------------------ skill combo
// Every trick adds points; each trick in a row raises the multiplier (up to ×5). Keep going or the combo is banked
// after a few seconds and turns into stars. A crash loses the combo.
export class Skill {
  constructor(onShow) { this.onShow = onShow; this.reset(); }
  reset() { this.chain = 0; this.mult = 1; this.n = 0; this.t = 0; this.label = ''; this.drifting = 0; this.driftM = 0; this.driftPts = 0; this.endT = 0; this.show(); }
  add(label, pts) {
    this.n++; this.mult = Math.min(5, 1 + Math.floor(this.n / 2)); this.chain += Math.round(pts * this.mult); this.t = 3.2; this.label = label; this.show(true);
  }
  // call every frame with the slide angle (rad) and speed (m/s); returns metres drifted this frame
  drift(dt, angle, speed, onRoad) {
    const on = onRoad && angle > 0.15 && speed > 9;
    if (on) {
      const m = speed * dt; this.driftM += m; this.driftPts += m * (2 + angle * 6); this.drifting = 1; this.endT = 0.35;
      this.label = 'DRIFT'; this.t = Math.max(this.t, 2.2); this.show(); return m;
    }
    if (this.drifting) { this.endT -= dt; if (this.endT <= 0) { this.drifting = 0; if (this.driftM > 6) { const pts = this.driftPts; this.driftM = 0; this.driftPts = 0; this.add(pts > 200 ? 'BIG DRIFT!' : 'DRIFT!', pts); return 0; } this.driftM = 0; this.driftPts = 0; } }
    return 0;
  }
  crash() { if (this.chain > 0 || this.drifting) { this.chain = 0; this.n = 0; this.mult = 1; this.t = 0; this.drifting = 0; this.driftM = 0; this.driftPts = 0; this.label = ''; this.show(false, true); return true; } return false; }
  // returns { pts, stars } when a combo is banked
  update(dt) {
    if (this.t > 0 && !this.drifting) { this.t -= dt; if (this.t <= 0 && this.chain > 0) { const pts = this.chain; this.chain = 0; this.n = 0; this.mult = 1; this.label = ''; this.show(); return { pts, stars: Math.max(1, Math.round(pts / 40)) }; } }
    if (this.t > 0) this.show();
    return null;
  }
  live() { return Math.round(this.chain + (this.drifting ? this.driftPts * this.mult : 0)); }
  show(pop, lost) { if (this.onShow) this.onShow({ label: this.label, pts: this.live(), mult: this.mult, t: clamp(this.t / 3.2, 0, 1), active: this.chain > 0 || this.drifting > 0, pop, lost }); }
}

// ------------------------------------------------------------------ near misses
// a car flashing past within a hand's width (but no touch) is a "close one"
export function nearMissCheck(t, body, now) {
  const b = t.body; if (!b) return false;
  const [fx, fz] = body.fwd(); const dx = b.x - body.x, dz = b.z - body.z;
  const along = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx);
  const prev = t.nmAlong; t.nmAlong = along;
  if (prev == null || !(prev > 0 && along <= 0)) return false;
  const gap = side - (body.halfW + (b.halfW || 1));
  const rel = Math.hypot(body.vx - b.vx, body.vz - b.vz);
  if (gap > 0.05 && gap < 1.5 && rel > 7 && now - (t.lastHitT || -9) > 1 && now - (body.lastHitT || -9) > 0.6) return true;
  return false;
}

// ------------------------------------------------------------------ zoom gates (open roads only): drive through fast for stars
export class SpeedTraps {
  constructor(scene) {
    this.scene = scene; this.list = []; this.next = 350;
    const sign = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#17283C'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D0B46C'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#ffd54a'; x.font = 'bold italic 64px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('⚡ ZOOM GATE ⚡', w / 2, h / 2 + 4); });
    this.mats = { post: new THREE.MeshStandardMaterial({ color: 0x2b3442, roughness: 0.4, metalness: 0.7 }), sign: new THREE.MeshStandardMaterial({ map: sign, emissiveMap: sign, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.5 }),
      line: new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), lamp: new THREE.MeshBasicMaterial({ color: 0xff3b3b }) };
    this.geo = { post: new THREE.BoxGeometry(0.45, 7.2, 0.45), beam: new THREE.BoxGeometry(ROAD_W + 3.4, 0.55, 0.55), sign: new THREE.BoxGeometry(7, 1.75, 0.3), line: new THREE.PlaneGeometry(ROAD_W, 0.6), lamp: new THREE.SphereGeometry(0.28, 10, 8) };
  }
  reset() { for (const t of this.list) this.scene.remove(t.g); this.list.length = 0; this.next = 350; }
  make(road, s) {
    const p = road.pointAt(s); const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = p.h;
    for (const sx of [-1, 1]) { const post = new THREE.Mesh(this.geo.post, this.mats.post); post.position.set(sx * (ROAD_W / 2 + 1.5), 3.6, 0); post.castShadow = true; g.add(post); }
    const beam = new THREE.Mesh(this.geo.beam, this.mats.post); beam.position.y = 7; beam.castShadow = true; g.add(beam);
    const sg = new THREE.Mesh(this.geo.sign, this.mats.sign); sg.position.set(0, 7.2, 0.45); sg.rotation.y = Math.PI; g.add(sg);   // faces oncoming (the car drives along -Z)
    const sg2 = sg.clone(); sg2.position.z = -0.45; sg2.rotation.y = 0; g.add(sg2);
    for (const lx of [-2.6, 2.6]) { const l = new THREE.Mesh(this.geo.lamp, this.mats.lamp); l.position.set(lx, 6.55, 0.35); g.add(l); }
    const line = new THREE.Mesh(this.geo.line, this.mats.line); line.rotation.x = -Math.PI / 2; line.position.y = 0.07; g.add(line);
    this.scene.add(g); return { s, g, done: false };
  }
  // returns { kmh, rating } when the car crosses a trap
  update(road, sPlayer, kmh, maxKmh) {
    while (this.next < sPlayer + 650) { if (this.next > sPlayer + 120) { road.extend(this.next + 40); this.list.push(this.make(road, this.next)); } this.next += 850 + Math.random() * 300; }
    let res = null;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const t = this.list[i];
      if (!t.done && sPlayer >= t.s) { t.done = true; const ref = Math.min(maxKmh, 300); const rating = kmh >= ref * 0.75 ? 3 : kmh >= ref * 0.6 ? 2 : kmh >= ref * 0.42 ? 1 : 0; res = { kmh: Math.round(kmh), rating, need: [0.42, 0.6, 0.75].map((k) => Math.round(ref * k / 5) * 5) }; }
      if (t.s < sPlayer - 150) { this.scene.remove(t.g); this.list.splice(i, 1); }
    }
    return res;
  }
  // distance to the next trap ahead (for the HUD hint)
  ahead(sPlayer) { let best = null; for (const t of this.list) if (!t.done && t.s > sPlayer && (!best || t.s < best.s)) best = t; return best ? best.s - sPlayer : null; }
}

// ------------------------------------------------------------------ chequered finish arch
function makeArch(width) {
  const g = new THREE.Group();
  const chk = canvasTex(256, 64, (x, w, h) => { const n = 16, m = 4; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * w / n, j * h / m, w / n, h / m); } });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd0b46c, roughness: 0.35, metalness: 0.8 });
  const ban = new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6, side: THREE.DoubleSide });
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 7.5, 12), gold); p.position.set(sx * (width / 2 + 1), 3.75, 0); p.castShadow = true; g.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(width + 2.6, 1.6, 0.3), [gold, gold, gold, gold, ban, ban]); b.position.y = 7; g.add(b);
  const ground = canvasTex(256, 32, (x, w, h) => { for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#f4f4f4'; x.fillRect(i * w / 32, j * h / 4, w / 32, h / 4); } });
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.4), new THREE.MeshStandardMaterial({ map: ground, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })); strip.rotation.x = -Math.PI / 2; strip.position.y = 0.06; g.add(strip);
  return g;
}

// ------------------------------------------------------------------ race against a rival
// Open roads: race to a chequered arch 1.4 km ahead. Lenasia: race to a place along the streets.
export class Race {
  constructor(scene, api) { this.scene = scene; this.api = api; this.on = false; this.arch = null; this.rival = null; }
  clear() { if (this.rival) { this.scene.remove(this.rival.mesh); this.api.disposeInstance(this.rival.mesh); } if (this.arch) this.scene.remove(this.arch); this.rival = null; this.arch = null; this.on = false; this.countdown = 0; }
  // ctx: { road, isMap, body, sPlayer, spec, route, target }
  start(ctx) {
    this.clear(); const { api } = this; const spec = api.pickRival(ctx.spec);
    const mesh = api.instantiate(spec.id, true, api.rivalColor); this.scene.add(mesh);
    const b = new CarBody(spec); b.mass = 2.4;
    this.rival = { mesh, body: b, spec, lane: 0, s: 0, idx: 0 };
    this.isMap = ctx.isMap; this.road = ctx.road; this.playerMax = ctx.spec.maxKmh / 3.6; this.result = null; this.t = 0; this.left = null; this.pos = 1;
    if (!ctx.isMap) {
      // line up side by side: the player in their lane, the rival one lane over
      const n = ctx.road.nearest(ctx.body.x, ctx.body.z, ctx.idx); const lanePl = LANES.reduce((a, l, k) => (Math.abs(n.d - l) < Math.abs(n.d - LANES[a]) ? k : a), 0);
      const rl = lanePl === 0 ? 1 : lanePl - 1; this.rival.lane = rl;
      const p = ctx.road.pointAt(n.s); b.x = p.x + p.rx * LANES[rl]; b.z = p.z + p.rz * LANES[rl]; b.h = p.h; this.rival.idx = n.i;
      ctx.body.x = p.x + p.rx * LANES[lanePl]; ctx.body.z = p.z + p.rz * LANES[lanePl]; ctx.body.h = p.h;
      this.finishS = n.s + 1400; ctx.road.extend(this.finishS + 60);
      const fp = ctx.road.pointAt(this.finishS); this.arch = makeArch(ROAD_W); this.arch.position.set(fp.x, 0, fp.z); this.arch.rotation.y = fp.h; this.scene.add(this.arch);
      this.base = Math.min(this.playerMax, 300 / 3.6) * 0.84;
    } else {
      this.route = ctx.route; this.target = ctx.target;
      this.routeLen = 0; for (let k = 1; k < this.route.length; k++) this.routeLen += Math.hypot(this.route[k][0] - this.route[k - 1][0], this.route[k][1] - this.route[k - 1][1]);
      // line up side by side on the street, both facing the way the race goes
      const p0 = this.pointOnRoute(3), p1 = this.pointOnRoute(12); const hR = Math.atan2(-(p1[0] - p0[0]), -(p1[1] - p0[1]));
      const rx = Math.cos(hR), rz = -Math.sin(hR); const n = ctx.road.nearest(p0[0], p0[1]); const off = clamp((n.w || 7) / 4, 1.3, 1.9);
      ctx.body.x = p0[0] - rx * off; ctx.body.z = p0[1] - rz * off; ctx.body.h = hR;
      b.x = p0[0] + rx * off; b.z = p0[1] + rz * off; b.h = hR;
      this.stuck = { acc: 0, t: 0 };
      this.base = 17;   // ~60 km/h in town
    }
    b.vx = b.vz = 0; ctx.body.vx = ctx.body.vz = 0; ctx.body.yawRate = 0;
    this.countdown = 3.6; this.on = true; this.lastBeep = 4; this.started = false;
    this.place();
  }
  place() { const r = this.rival; r.mesh.position.set(r.body.x, 0, r.body.z); r.mesh.rotation.y = r.body.h; }
  // progress along the route for map races (metres from the start)
  routeProgress(x, z) {
    const R = this.route; let best = { d: Infinity, acc: 0 }; let acc = 0;
    for (let i = 0; i < R.length - 1; i++) { const a = R[i], b = R[i + 1]; const ex = b[0] - a[0], ez = b[1] - a[1]; const L = Math.hypot(ex, ez) || 1; let t = ((x - a[0]) * ex + (z - a[1]) * ez) / (L * L); t = clamp(t, 0, 1); const d = Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t); if (d < best.d) best = { d, acc: acc + L * t, i }; acc += L; }
    return best;
  }
  pointOnRoute(dist) {
    const R = this.route; let acc = 0;
    for (let i = 0; i < R.length - 1; i++) { const a = R[i], b = R[i + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc + L >= dist) { const t = (dist - acc) / (L || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } acc += L; }
    return R[R.length - 1];
  }
  // dt, player body, player s (open road), traffic list. Returns events: 'beep', 'go', 'win', 'lose'
  update(dt, body, sPlayer, traffic, hitFn) {
    if (!this.on) return null; const r = this.rival, b = r.body; let ev = null; this.t += dt;
    if (this.countdown > 0) {
      this.countdown -= dt; const n = Math.ceil(this.countdown - 0.6);
      if (n !== this.lastBeep && n >= 0) { this.lastBeep = n; ev = n > 0 ? { type: 'beep', n } : { type: 'go' }; }
      body.vx *= 0.5; body.vz *= 0.5; b.vx = b.vz = 0; this.place();
      if (this.countdown <= 0.6 && !this.started) { this.started = true; }
      if (this.countdown > 0.6) return ev;
    }
    let rivalProg, playerProg, total;
    if (!this.isMap) {
      const tn = this.road.nearest(b.x, b.z, r.idx); r.idx = tn.i; r.s = tn.s;
      // dodge slower traffic in its lane
      let blocked = false; for (const t of traffic) { if (!t.active || !t.body || t.lane !== r.lane) continue; const g = t.s - r.s; if (g > 0 && g < 45) blocked = true; }
      if (blocked) { for (const cand of [r.lane - 1, r.lane + 1]) { if (cand < 0 || cand > 2) continue; let free = true; for (const t of traffic) if (t.active && t.lane === cand && Math.abs(t.s - r.s) < 25) free = false; if (free) { r.lane = cand; break; } } }
      const ahead = this.road.pointAt(r.s + 12 + b.vf * 0.5);
      const tx = ahead.x + ahead.rx * LANES[r.lane], tz = ahead.z + ahead.rz * LANES[r.lane];
      const dh = angDiff(Math.atan2(-(tx - b.x), -(tz - b.z)), b.h); b.steer = clamp(-dh * 2.4, -1, 1);
      // corner speed: look at the bend ahead
      const k = Math.abs(this.road.nearest(ahead.x, ahead.z, r.idx + 10).k || 0) + 1e-4; const vCurve = Math.sqrt(10 / k);
      const gap = r.s - sPlayer;   // + = rival ahead
      const rubber = gap > 80 ? 0.78 : gap > 30 ? 0.9 : gap < -80 ? 1.12 : gap < -30 ? 1.04 : 1;
      const want = Math.min(vCurve, Math.min(this.playerMax * 1.02, this.base * rubber) * (this.t < 3 ? 0.9 : 1));
      b.throttle = b.vf < want ? 1 : 0; b.brake = b.vf > want + 3 ? 0.7 : 0; b.offRoad = Math.abs(tn.d) > ROAD_W / 2 + 0.6; b.surfaceGrip = 1;
      b.update(dt, Math.max(want, 10) + 2, 11, 9, false);
      rivalProg = r.s; playerProg = sPlayer; total = this.finishS;
    } else {
      const rp = this.routeProgress(b.x, b.z); const pp = this.routeProgress(body.x, body.z);
      const look = this.pointOnRoute(rp.acc + 7 + b.vf * 0.45);
      const dh = angDiff(Math.atan2(-(look[0] - b.x), -(look[1] - b.z)), b.h); b.steer = clamp(-dh * 2.6, -1, 1);
      // slow down for corners: compare the street direction now and 25 m on
      const p1 = this.pointOnRoute(rp.acc + 6), p2 = this.pointOnRoute(rp.acc + 26);
      const turn = Math.abs(angDiff(Math.atan2(-(p2[0] - p1[0]), -(p2[1] - p1[1])), Math.atan2(-(p1[0] - b.x), -(p1[1] - b.z))));
      const vCurve = clamp(24 - turn * 22, 6.5, 24);
      const gap = rp.acc - pp.acc; const rubber = gap > 60 ? 0.75 : gap > 25 ? 0.9 : gap < -60 ? 1.2 : gap < -25 ? 1.08 : 1;
      const want = Math.min(vCurve, this.base * rubber);
      b.throttle = b.vf < want ? 1 : 0; b.brake = b.vf > want + 2 ? 0.8 : 0; b.offRoad = false; b.surfaceGrip = 1;
      b.update(dt, want + 2, 9, 9.5, false);
      // never let it wander off: pull it back onto the route if it strays
      if (rp.d > 6) { const q = this.pointOnRoute(rp.acc + 2); b.x += (q[0] - b.x) * Math.min(1, 2 * dt); b.z += (q[1] - b.z) * Math.min(1, 2 * dt); }
      // unstick: if it has hardly moved along the route for 3 s, hop it a few metres on, facing the right way
      this.stuck.t += dt; if (this.stuck.t > 3) { if (rp.acc - this.stuck.acc < 4) { const q = this.pointOnRoute(rp.acc + 8), q2 = this.pointOnRoute(rp.acc + 16); b.x = q[0]; b.z = q[1]; b.h = Math.atan2(-(q2[0] - q[0]), -(q2[1] - q[1])); b.vx = b.vz = 0; b.yawRate = 0; } this.stuck = { acc: rp.acc, t: 0 }; }
      rivalProg = rp.acc; playerProg = pp.acc; total = this.routeLen;
      this.playerNear = Math.hypot(body.x - this.target[0], body.z - this.target[1]);
      this.rivalNear = Math.hypot(b.x - this.target[0], b.z - this.target[1]);
    }
    for (const w of r.mesh.userData.wheels) { w.userData.spin.rotation.x -= (b.vf * dt) / w.userData.radius; if (w.userData.front) w.rotation.y = -b.steerAngle; }
    // bumping: player ↔ rival (and the rival shoves traffic out of the way)
    const c = collideCars(body, b, 0.3); if (c > 0 && hitFn) hitFn(c * 0.6);
    for (const t of traffic) if (t.active && t.body) collideCars(b, t.body, 0.3);
    this.place();
    this.pos = playerProg >= rivalProg ? 1 : 2; this.left = Math.max(0, total - playerProg);
    if (!ev && !this.result) {
      const pDone = this.isMap ? this.playerNear < 18 : playerProg >= total;
      const rDone = this.isMap ? this.rivalNear < 14 : rivalProg >= total;
      if (pDone || rDone) { this.result = pDone && (!rDone || playerProg >= rivalProg) ? 'win' : 'lose'; ev = { type: this.result }; }
    }
    return ev;
  }
}

// ------------------------------------------------------------------ parking bay (end of a delivery)
export class ParkBay {
  constructor(scene) {
    const tex = canvasTex(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,213,74,0.32)'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffe27a'; x.lineWidth = 14; x.setLineDash([22, 12]); x.strokeRect(6, 6, w - 12, h - 12); x.setLineDash([]); x.fillStyle = '#ffffff'; x.font = 'bold 90px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('P', w / 2, h / 2); });
    this.mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
    this.W = 3.4; this.L = 6.6;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(this.W, this.L), this.mat); this.mesh.rotation.x = -Math.PI / 2; this.mesh.renderOrder = 2;
    this.g = new THREE.Group(); this.g.add(this.mesh); this.mesh.position.y = 0.08;
    const cone = new THREE.MeshStandardMaterial({ color: 0xff6a13, roughness: 0.5 }); const coneG = new THREE.ConeGeometry(0.22, 0.6, 12); coneG.translate(0, 0.3, 0);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const c = new THREE.Mesh(coneG, cone); c.position.set(sx * (this.W / 2 + 0.25), 0, sz * (this.L / 2 + 0.2)); c.castShadow = true; this.g.add(c); }
    this.g.visible = false; scene.add(this.g); this.held = 0; this.near = 0;
  }
  place(x, z, h) { this.x = x; this.z = z; this.h = h; this.g.position.set(x, 0, z); this.g.rotation.y = h; this.g.visible = true; this.held = 0; this.near = 0; }
  hide() { this.g.visible = false; }
  // returns { score (0..1), perfect } once the car has stopped in the bay (or close enough for a while)
  update(dt, body, t) {
    if (!this.g.visible) return null;
    this.mat.opacity = 0.85 + Math.sin(t * 5) * 0.15;
    const fx = -Math.sin(this.h), fz = -Math.cos(this.h), rx = Math.cos(this.h), rz = -Math.sin(this.h);
    const dx = body.x - this.x, dz = body.z - this.z; const along = Math.abs(dx * fx + dz * fz), lat = Math.abs(dx * rx + dz * rz);
    const ang = Math.abs(angDiff(body.h, this.h)); const aligned = Math.min(ang, Math.PI - ang) < 0.55;
    const stopped = Math.hypot(body.vx, body.vz) < 0.9;
    const inside = lat < this.W / 2 && along < this.L / 2 - 0.6 && aligned;
    if (inside && stopped) { this.held += dt; if (this.held > 0.7) { const score = clamp(1 - (lat / (this.W / 2) + along / (this.L / 2)) / 2, 0, 1); return { score, perfect: score > 0.6 && Math.min(ang, Math.PI - ang) < 0.25 }; } }
    else this.held = 0;
    // a 5-year-old won't always fit it perfectly: stopped close by for 5 seconds still counts
    if (stopped && Math.hypot(dx, dz) < 11) { this.near += dt; if (this.near > 5) return { score: 0.2, perfect: false }; } else this.near = 0;
    return null;
  }
}
