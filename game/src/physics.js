// Arcade-but-honest car physics shared by the player and traffic.
// Heading θ: the car model faces -Z, so forward = (-sin θ, -cos θ) in the XZ plane, right = (cos θ, -sin θ).
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class CarBody {
  constructor(spec) {
    this.spec = spec;
    this.x = 0; this.z = 0; this.h = 0;      // position / heading
    this.vx = 0; this.vz = 0;                // world velocity
    this.yawRate = 0;
    this.throttle = 0; this.brake = 0; this.steer = 0;
    this.offRoad = false; this.surfaceGrip = 1;
    this.steerAngle = 0;                     // visual front wheel angle
    this.vf = 0; this.vl = 0;
    this.halfW = spec.w / 2; this.halfL = spec.len / 2;
    this.mass = spec.len > 5 ? 2.2 : 1.6;
  }
  fwd() { return [-Math.sin(this.h), -Math.cos(this.h)]; }
  right() { return [Math.cos(this.h), -Math.sin(this.h)]; }
  speed() { return Math.hypot(this.vx, this.vz); }
  // the two circles used for collisions (front and rear axle)
  circles() {
    const [fx, fz] = this.fwd(); const d = this.halfL * 0.55; const r = this.halfW + 0.08;
    return [[this.x + fx * d, this.z + fz * d, r], [this.x - fx * d, this.z - fz * d, r]];
  }

  update(dt, maxSpeed, accel, handling, boost) {
    const [fx, fz] = this.fwd(); const [rx, rz] = this.right();
    let vf = this.vx * fx + this.vz * fz;
    let vl = this.vx * rx + this.vz * rz;
    const top = maxSpeed * (boost ? 1.3 : 1) * (this.offRoad ? 0.55 : 1);

    // engine / brakes / reverse
    if (this.throttle > 0) vf += this.throttle * accel * (boost ? 2 : 1) * Math.max(0.12, 1 - 0.7 * clamp(vf / top, 0, 1)) * dt;
    if (this.brake > 0) {
      if (vf > 0.5) vf -= this.brake * 16 * dt;
      else vf = Math.max(vf - this.brake * 4 * dt, -4);      // holding STOP at a standstill reverses slowly
    }
    // rolling resistance + air drag
    vf -= vf * (this.offRoad ? 0.3 : 0.12) * dt;
    vf -= 0.0018 * vf * Math.abs(vf) * dt;
    if (vf > top) vf += (top - vf) * Math.min(1, 2 * dt);
    if (Math.abs(vf) < 0.05 && this.throttle === 0 && this.brake === 0) vf = 0;

    // steering: yaw rate grows with speed at low speed, tapers at high speed
    const sp = Math.abs(vf);
    const steerGain = handling * 0.09;
    const want = -this.steer * steerGain * clamp(sp / 6, 0, 1) * (1 / (1 + sp / 28)) * Math.sign(vf || 1);
    this.yawRate += (want - this.yawRate) * Math.min(1, 8 * dt);
    this.h += this.yawRate * dt;
    this.steerAngle += (this.steer * 0.42 - this.steerAngle) * Math.min(1, 10 * dt);

    // lateral grip: the car slides a little when turning hard at speed, more off-road
    const grip = (this.offRoad ? 4.5 : 7.5) * this.surfaceGrip;
    vl -= vl * Math.min(1, grip * dt);
    // the turn itself converts a bit of forward motion into slide at speed
    const slide = this.yawRate * sp * 0.08 * (this.offRoad ? 2.5 : 1);
    vl += slide * dt;
    vl = clamp(vl, -12, 12);

    // back to world (using the NEW heading so the car goes where it points)
    const [nfx, nfz] = this.fwd(); const [nrx, nrz] = this.right();
    this.vx = nfx * vf + nrx * vl; this.vz = nfz * vf + nrz * vl;
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.vf = vf; this.vl = vl;
  }
}

// --- collision helpers -------------------------------------------------------
// circle vs circle between two bodies; returns closing speed (0 if no hit)
export function collideCars(a, b, restitution = 0.35) {
  let worst = 0;
  const ca = a.circles(), cb = b.circles();
  for (const [ax, az, ar] of ca) for (const [bx, bz, br] of cb) {
    const dx = bx - ax, dz = bz - az; const dist = Math.hypot(dx, dz); const min = ar + br;
    if (dist >= min || dist < 1e-4) continue;
    const nx = dx / dist, nz = dz / dist; const pen = min - dist;
    const ma = a.mass, mb = b.mass, tot = ma + mb;
    a.x -= nx * pen * (mb / tot); a.z -= nz * pen * (mb / tot);
    b.x += nx * pen * (ma / tot); b.z += nz * pen * (ma / tot);
    const rvx = b.vx - a.vx, rvz = b.vz - a.vz; const vn = rvx * nx + rvz * nz;
    if (vn < 0) {
      const j = -(1 + restitution) * vn / (1 / ma + 1 / mb);
      a.vx -= j * nx / ma; a.vz -= j * nz / ma; b.vx += j * nx / mb; b.vz += j * nz / mb;
      // a knock also spins the cars a bit
      const [rx, rz] = a.right(); const side = (nx * rx + nz * rz);
      a.yawRate += side * Math.min(2, -vn * 0.08); b.yawRate -= side * Math.min(2, -vn * 0.08);
      worst = Math.max(worst, -vn);
    }
  }
  return worst;
}

// body vs static circle obstacle (tree, pole). returns closing speed
export function collideCircle(a, ox, oz, orad, restitution = 0.25) {
  let worst = 0;
  for (const [cx, cz, cr] of a.circles()) {
    const dx = cx - ox, dz = cz - oz; const dist = Math.hypot(dx, dz); const min = cr + orad;
    if (dist >= min || dist < 1e-4) continue;
    const nx = dx / dist, nz = dz / dist; const pen = min - dist;
    a.x += nx * pen; a.z += nz * pen;
    const vn = a.vx * nx + a.vz * nz;
    if (vn < 0) { a.vx -= (1 + restitution) * vn * nx; a.vz -= (1 + restitution) * vn * nz; worst = Math.max(worst, -vn); a.yawRate += (Math.random() - 0.5) * Math.min(3, -vn * 0.15); }
  }
  return worst;
}

// body vs oriented box (building): box centre (bx,bz), half sizes, heading bh
export function collideBox(a, bx, bz, hw, hl, bh, restitution = 0.2) {
  let worst = 0;
  const c = Math.cos(bh), s = Math.sin(bh);
  for (const [cx, cz, cr] of a.circles()) {
    // into box space (box right = (cos, -sin), box forward = (-sin, -cos))
    const dx = cx - bx, dz = cz - bz;
    const lx = dx * c - dz * s;          // along box right
    const lz = -dx * s - dz * c;         // along box forward
    const qx = clamp(lx, -hw, hw), qz = clamp(lz, -hl, hl);
    let ex = lx - qx, ez = lz - qz; let dist = Math.hypot(ex, ez);
    let nx, nz, pen;
    if (dist > 1e-4) { if (dist >= cr) continue; nx = ex / dist; nz = ez / dist; pen = cr - dist; }
    else { // centre inside the box: push out through the nearest face
      const px = hw - Math.abs(lx), pz = hl - Math.abs(lz);
      if (px < pz) { nx = Math.sign(lx) || 1; nz = 0; pen = px + cr; } else { nx = 0; nz = Math.sign(lz) || 1; pen = pz + cr; }
    }
    // normal back to world
    const wx = nx * c - nz * s, wz = -nx * s - nz * c;
    a.x += wx * pen; a.z += wz * pen;
    const vn = a.vx * wx + a.vz * wz;
    if (vn < 0) { a.vx -= (1 + restitution) * vn * wx; a.vz -= (1 + restitution) * vn * wz; worst = Math.max(worst, -vn); }
  }
  return worst;
}

// --- the player's car: a proper tyre model -----------------------------------------------------------------
// Bicycle model with slip-angle tyres (peak grip, then a gentle fall-off), weight moving front/back under braking
// and power, a six-speed gearbox with real revs (the engine sound follows them), and driving aids so a child
// can still drive it: speed-sensitive steering, automatic counter-steer and spin protection.
// Sign conventions as above: vl > 0 = sliding to the right, yawRate > 0 = turning LEFT, steer > 0 = wheel turned right.
const G9 = 9.81;
function tyre(alpha, peak) {            // normalised lateral force (-1..1) for a slip angle (rad)
  const x = alpha / peak;               // 1 at the peak
  const a = Math.abs(x); const f = a < 1 ? Math.sin(a * Math.PI / 2) : Math.max(0.82, 1 - (a - 1) * 0.06);
  return Math.sign(x) * f;
}
export class SimCar extends CarBody {
  constructor(spec) {
    super(spec);
    this.L = spec.len * 0.6; this.a = this.L * 0.48; this.b = this.L * 0.52;   // front / rear axle from the centre
    this.cgH = 0.48; this.gear = 1; this.rpm = 0.15; this.shiftT = 0; this.thr = 0; this.brk = 0; this.ax = 0;
    this.slipR = 0; this.slipF = 0; this.drift = 0; this.assist = 1.0;         // 0..1 counter-steer help
    this.powerSlide = 0.45; this.brakeSlide = 0.2;                            // how much power / braking loosens the tail
    this.wheelSpin = 0;
  }
  update(dt, maxSpeed, accel, handling, boost) {
    const n = Math.max(1, Math.ceil(dt / 0.008)); const h = dt / n;
    for (let i = 0; i < n; i++) this.step(h, maxSpeed, accel, handling, boost);
    this.vx = 0; this.vz = 0; const [fx, fz] = this.fwd(); const [rx, rz] = this.right();
    this.vx = fx * this.vf + rx * this.vl; this.vz = fz * this.vf + rz * this.vl;
  }
  step(dt, maxSpeed, accel, handling, boost) {
    const [fx, fz] = this.fwd(); const [rx, rz] = this.right();
    let vf = this.vx * fx + this.vz * fz, vl = this.vx * rx + this.vz * rz, r = this.yawRate;
    const sp = Math.abs(vf); const top = maxSpeed * (boost ? 1.3 : 1) * (this.offRoad ? 0.55 : 1);
    // pedals are on/off buttons: ease them in like a real foot
    this.thr += (this.throttle - this.thr) * Math.min(1, (this.throttle > this.thr ? 5 : 10) * dt);
    this.brk += (this.brake - this.brk) * Math.min(1, (this.brake > this.brk ? 7 : 12) * dt);
    const mu = (0.9 + handling * 0.022) * this.surfaceGrip;                    // grip (~1.1 for a supercar)
    // ---- gearbox: six gears spread over the top speed, shift up at the red line, down when the revs drop
    const gearTop = (g) => top * 1.04 * Math.pow(g / 6, 0.85);
    if (this.shiftT > 0) this.shiftT -= dt;
    else if (this.gear < 6 && sp > gearTop(this.gear) && this.thr > 0.1) { this.gear++; this.shiftT = 0.16; this.shifted = 1; }
    else if (this.gear > 1 && sp < gearTop(this.gear - 1) * 0.72) { this.gear--; this.shiftT = 0.08; this.shifted = -1; }
    const lo = this.gear === 1 ? 0 : gearTop(this.gear - 1) * 0.72; const hi = gearTop(this.gear);
    const rev = Math.max(0, Math.min(1.05, (sp - lo) / Math.max(1, hi - lo)));
    const rpmT = sp < 1 && this.thr > 0.1 ? 0.55 : 0.18 + rev * 0.82;
    this.rpm += (rpmT - this.rpm) * Math.min(1, 9 * dt);
    // ---- longitudinal force (per unit mass)
    let Fx = 0; const reversing = vf < 1.2 && this.brk > 0.3 && this.thr < 0.1 && !this.reverseGear;
    if (this.reverseGear && this.thr > 0) {                                     // R gear: GO drives backwards (brakes first if still rolling forwards)
      Fx += vf > 0.5 ? -this.thr * Math.min(11, mu * G9) : (vf > -7 ? -this.thr * 7 : 0);
    } else if (this.thr > 0 && vf > -0.5) {
      const torque = 0.75 + 0.45 * Math.sin(Math.min(1, this.rpm) * Math.PI * 0.9);   // fat in the mid-range
      const fall = Math.max(0.08, 1 - Math.pow(Math.max(0, vf) / top, 3));
      Fx += this.thr * accel * 0.72 * (boost ? 2.2 : 1) * torque * fall * (this.shiftT > 0 && this.shifted > 0 ? 0.25 : 1) * (this.gear === 1 ? 1.15 : 1);
    }
    if (this.brk > 0) {
      if (vf > 0.5) Fx -= this.brk * Math.min(11.5, mu * G9 * 1.05);           // ABS: never more than the tyres can do
      else if (this.reverseGear && vf < -0.3) Fx += this.brk * 10;               // STOP while reversing in R brakes
      else if (reversing) Fx -= vf > -7 ? 7 : 0;                               // hold STOP at a standstill to reverse (up to 25 km/h)
    }
    if (this.thr > 0 && vf < -0.3 && !this.reverseGear) Fx += 12;                                    // GO while rolling backwards brakes first
    Fx -= vf * (this.offRoad ? 0.22 : 0.015) + accel * 0.72 * 0.18 * vf * Math.abs(vf) / (top * top);   // rolling resistance + air drag
    if (vf > top) Fx -= (vf - top) * 2;
    // ---- weight transfer: braking loads the nose, power loads the tail
    this.ax += (Fx - this.ax) * Math.min(1, 8 * dt);
    const wF = Math.max(0.2, (this.b / this.L) - this.ax * this.cgH / (this.L * G9));
    const wR = Math.max(0.2, 1 - wF);
    // ---- steering: less lock at speed (like every racing game), wheel follows the input smoothly
    const lock = 0.62 / (1 + sp / 11) + 0.03;
    let delta = this.steer * lock;
    // ---- tyres
    let Fyf = 0, Fyr = 0;
    if (sp > 2.5) {
      const vlf = vl - this.a * r, vlr = vl + this.b * r; const svf = Math.max(sp, 1);
      // counter-steer help: point the front wheels where the car is going when the tail steps out
      const beta = Math.atan2(vl, svf);
      if (Math.abs(beta) > 0.06) delta += beta * this.assist * Math.min(1, (Math.abs(beta) - 0.06) * 6) * Math.sign(vf || 1);
      const af = Math.atan2(vlf, svf) - delta * Math.sign(vf || 1), ar = Math.atan2(vlr, svf);
      this.slipF = af; this.slipR = ar;
      // rear grip shared with drive / brake force (friction circle): power or the brakes at the limit let the tail slide
      const useR = Math.min(0.9, Math.abs(Fx > 0 ? Fx * this.powerSlide : Fx * this.brakeSlide) / (mu * G9 * wR));
      const capR = mu * G9 * wR * 1.06 * Math.sqrt(1 - useR * useR);
      const capF = mu * G9 * wF * 1.02;
      Fyf = -capF * tyre(af, 0.13);
      Fyr = -capR * tyre(ar, 0.14);
      const I = this.a * this.b * 1.05;                                         // yaw inertia (per unit mass)
      let rAcc = (-this.a * Fyf * Math.cos(delta) + this.b * Fyr) / I;
      // spin protection: past ~40° of slide a firm hand brings the car back
      if (Math.abs(beta) > 0.55) rAcc += -Math.sign(beta) * (Math.abs(beta) - 0.55) * 60 * Math.sign(vf || 1);
      r += rAcc * dt;
      vl += (Fyf * Math.cos(delta) + Fyr + vf * r) * dt;
      vf += (Fx - Fyf * Math.sin(delta) - vl * r) * dt;
      r *= 1 - Math.min(0.5, 0.35 * dt);                                       // a little damping keeps it calm
    } else {
      // parking speeds: simple and steady (no tyre maths near standstill)
      vf += Fx * dt;
      const want = -this.steer * (vf / this.L) * Math.tan(lock) ;
      r += (want - r) * Math.min(1, 12 * dt);
      vl -= vl * Math.min(1, 12 * dt);
      this.slipF = this.slipR = 0;
    }
    if (Math.abs(vf) < 0.05 && this.thr < 0.05 && this.brk < 0.05) vf = 0;
    vl = clamp(vl, -18, 18); r = clamp(r, -3.2, 3.2);
    this.h += r * dt; this.yawRate = r;
    this.steerAngle += (delta - this.steerAngle) * Math.min(1, 14 * dt);
    const [nfx, nfz] = this.fwd(); const [nrx, nrz] = this.right();
    this.vx = nfx * vf + nrx * vl; this.vz = nfz * vf + nrz * vl;
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.vf = vf; this.vl = vl;
    this.drift = sp > 6 ? Math.abs(Math.atan2(vl, sp)) : 0;                    // slide angle (rad), for score + smoke
    this.wheelSpin = this.gear === 1 && this.thr > 0.9 && accel >= 13 && sp < 7 && sp > 0.3 ? (1 - sp / 7) * 0.8 : 0;   // a short chirp off the line in the fast cars
  }
}
