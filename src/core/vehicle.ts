import type { Arena } from './arena';
import { PLAY_HALF } from './arena';
import type { InputCmd, Kit, VehicleDef } from './defs';
import { BTN, NO_KIT, RULES, VEHICLES, WEAPONS } from './defs';
import { approach, clamp, clamp01, Q4, V3 } from './math';

const SUSP = 0.15; // turun suspensi saat diam
const SPRING = RULES.gravity / SUSP / 4; // per roda
const DAMPER = 11 / 4;
const STEP_UP = 0.75; // tinggi undakan yang masih bisa dinaiki

export interface StepHooks {
  smash(prop: number, v: Vehicle, speed: number): void;
  bump(v: Vehicle, speed: number, x: number, y: number, z: number): void;
  land(v: Vehicle, speed: number): void;
}

export class Vehicle {
  def: VehicleDef = VEHICLES[0];
  defIdx = 0;
  name = '';
  isBot = true;
  active = false;
  /** Satu tim tidak saling melukai; di duel tiap kursi satu tim sendiri */
  team: number;
  boss = false;
  kit: Kit = NO_KIT;

  p = new V3();
  v = new V3();
  q = new Q4();
  w = new V3();

  hp = 100;
  turbo = 100;
  special = 35;
  heat = 0;
  overheated = false;
  ammo = [0, 0, 0];
  weapon = 0;

  alive = true;
  respawnT = 0;
  shieldT = 0;
  cdGun = 0;
  cdFire = 0;
  cdSpecial = 0;
  smokeT = 0;
  smokeTick = 0;
  vortexT = 0;
  slowT = 0;
  hornT = 0;
  flipT = 0;
  kills = 0;
  deaths = 0;
  lastHitBy = -1;
  lastHitT = 0;
  lockId = -1;

  // hanya untuk tampilan dan logika ringan
  grounded = 0;
  airT = 0;
  steer = 0;
  throttle = 0;
  turboOn = false;
  slip = 0;
  fwdSpeed = 0;
  comp = [0, 0, 0, 0];

  constructor(readonly id: number) { this.team = id; }

  /** tuned: hasil tune() untuk upgrade atau bos; tanpa itu kendaraan standar. */
  setDef(i: number, tuned?: VehicleDef, kit: Kit = NO_KIT): void {
    this.defIdx = clamp(i | 0, 0, VEHICLES.length - 1);
    this.def = tuned ?? VEHICLES[this.defIdx];
    this.kit = kit;
  }

  spawn(x: number, z: number, yaw: number, arena: Arena): void {
    this.p.set(x, arena.ground(x, z, 50) + this.def.ride + 0.4, z);
    this.v.set(0, 0, 0);
    this.w.set(0, 0, 0);
    this.q.setYaw(yaw);
    this.hp = this.def.hp;
    this.turbo = 100;
    this.heat = 0;
    this.overheated = false;
    this.ammo = WEAPONS.map((w) => w.start + this.def.ammo);
    this.weapon = 0;
    this.alive = true;
    this.respawnT = 0;
    this.shieldT = RULES.spawnShield;
    this.cdGun = this.cdFire = this.cdSpecial = this.smokeT = this.vortexT = this.slowT = this.flipT = this.airT = 0;
    this.lastHitBy = -1;
    this.lockId = -1;
  }

  radius(): number {
    return Math.max(1.3, (this.def.hw + this.def.hl) * 0.55);
  }
}

const up = new V3();
const fw = new V3();
const f = new V3();
const r = new V3();
const n = new V3();
const arm = new V3();
const tq = new V3();
const tmp = new V3();
const loc = new V3();
const wp = new V3();

/** Lingkaran tabrakan sepanjang bodi: jari-jari dan jarak tiap titik dari pusat. */
export function bodyCircles(d: VehicleDef): { r: number; off: number[] } {
  const rad = d.hw * 1.02;
  const span = d.hl - rad;
  const count = Math.max(2, Math.ceil((span * 2) / (rad * 1.5)) + 1);
  const off: number[] = [];
  for (let i = 0; i < count; i++) off.push(-span + (2 * span * i) / (count - 1));
  return { r: rad, off };
}
const circleCache = new WeakMap<VehicleDef, { r: number; off: number[] }>();
function circles(d: VehicleDef): { r: number; off: number[] } {
  let c = circleCache.get(d);
  if (!c) circleCache.set(d, (c = bodyCircles(d)));
  return c;
}

export function stepVehicle(v: Vehicle, cmd: InputCmd, arena: Arena, propAlive: Uint8Array, dt: number, hooks: StepHooks | null): void {
  const d = v.def;
  const throttle = clamp(cmd.throttle, -1, 1);
  const hand = (cmd.btn & BTN.handbrake) !== 0;
  v.steer = approach(v.steer, clamp(cmd.steer, -1, 1), dt * 7);
  v.throttle = throttle;
  v.turboOn = (cmd.btn & BTN.turbo) !== 0 && v.turbo > 0.5 && throttle >= 0;
  v.turbo = clamp(v.turbo + (v.turboOn ? -RULES.turboDrain : RULES.turboRegen) * dt, 0, 100);
  const slow = v.slowT > 0 ? 0.55 : 1;

  v.q.up(up);
  v.q.fwd(fw);
  v.v.y -= RULES.gravity * dt;
  tq.set(0, 0, 0);
  n.set(0, 0, 0);
  const wasAir = v.airT;
  const fallSpeed = v.v.y;
  let grounded = 0;
  const rest = d.ride + SUSP;

  // suspensi 4 roda
  for (let i = 0; i < 4; i++) {
    loc.set(i & 1 ? d.wheelX : -d.wheelX, 0, i < 2 ? d.wheelF : d.wheelB);
    v.q.rot(loc, arm);
    wp.copy(v.p).add(arm);
    const g = arena.ground(wp.x, wp.z, wp.y - rest + STEP_UP + Math.max(0, -v.v.y * dt * 2));
    const c = up.y > 0.25 ? rest - (wp.y - g) : 0;
    v.comp[i] = clamp(c, -0.25, 0.45);
    if (c <= 0) continue;
    grounded++;
    const gn = arena.gn;
    n.add(gn);
    // kecepatan titik roda searah normal
    tmp.cross(v.w, arm).add(v.v);
    const vn = tmp.dot(gn);
    let force = SPRING * c - DAMPER * vn;
    if (c > 0.4) force += SPRING * 5 * (c - 0.4);
    force = clamp(force, 0, 160);
    v.v.addS(gn, force * dt);
    tmp.cross(arm, gn);
    tq.addS(tmp, force);
    // roda jangan sampai tembus tanah
    if (c > 0.75) v.p.y += (c - 0.75) * 0.5;
  }
  v.grounded = grounded;
  if (grounded > 0) {
    if (wasAir > 0.35 && hooks) hooks.land(v, -fallSpeed);
    v.airT = 0;
  } else v.airT += dt;

  if (grounded >= 2) {
    n.norm();
    f.copy(fw).addS(n, -fw.dot(n)).norm();
    r.cross(f, n); // kanan
    let vf = v.v.dot(f);
    let vs = v.v.dot(r);
    const maxV = d.maxSpeed * (v.turboOn ? 1.42 : 1) * slow;
    let a = 0;
    if (v.turboOn) a = d.accel * 1.9;
    else if (throttle > 0) a = vf < -0.5 ? 32 : d.accel * throttle;
    else if (throttle < 0) a = vf > 0.8 ? -32 * -throttle : d.accel * 0.75 * throttle;
    const limit = a >= 0 ? maxV : maxV * 0.42;
    const ratio = Math.abs(vf) / limit;
    if (a * vf > 0) a *= ratio < 1 ? 1 - ratio * ratio * ratio : 0;
    const before = vf;
    vf += a * dt;
    if (Math.abs(throttle) < 0.05 && !v.turboOn) vf = approach(vf, 0, 5 * dt);
    if (ratio > 1) vf = approach(vf, Math.sign(vf) * limit, 14 * dt);
    if (hand) vf = approach(vf, 0, 15 * dt);

    // cengkeraman samping; sebagian tenaga geser dialihkan ke depan supaya belok tidak mematikan laju
    const grip = d.grip * (hand ? 0.28 : 1) * (v.turboOn ? 0.8 : 1);
    const vs2 = vs * Math.exp(-grip * dt);
    const lost = Math.abs(vs) - Math.abs(vs2);
    if (!hand && Math.abs(vf) > 4) vf += Math.sign(vf) * lost * 0.45;
    v.v.addS(f, vf - before).addS(r, vs2 - vs);
    vs = vs2;
    v.slip = Math.abs(vs);
    v.fwdSpeed = vf;

    // belok: kanan = putaran negatif terhadap sumbu atas
    const sf = clamp(vf / 7, -1, 1) * (1 - 0.34 * clamp01(Math.abs(vf) / d.maxSpeed));
    const target = -v.steer * d.turn * sf * (hand ? 1.4 : 1);
    const wn = v.w.dot(n);
    const nw = target + (wn - target) * Math.exp(-9 * dt);
    v.w.addS(n, nw - wn);
    // bodi miring keluar tikungan dan mengangguk saat gas/rem
    const lat = -nw * vf; // percepatan ke kanan
    tq.addS(f, clamp(-lat * 0.035, -1.6, 1.6) * 6);
    tq.addS(r, clamp((vf - before) / Math.max(dt, 1e-4), -30, 30) * 0.16);
  } else {
    v.slip *= 0.95;
    v.fwdSpeed = v.v.dot(fw);
    // di udara: sedikit kendali dan dorongan kembali tegak
    v.w.y += (-v.steer * 1.1 - v.w.y * 0.6) * dt;
    tmp.cross(up, tmp.set(0, 1, 0));
    const k = up.y < 0.3 ? 26 : 7;
    tq.addS(tmp, k * ((d.hh * d.hh + d.hl * d.hl) / 3));
  }

  // torsi -> kecepatan sudut (inersia kotak, per satuan massa)
  v.q.invRot(tq, loc);
  const ix = (d.hh * d.hh + d.hl * d.hl) / 3;
  const iy = (d.hw * d.hw + d.hl * d.hl) / 3;
  const iz = (d.hw * d.hw + d.hh * d.hh) / 3;
  loc.set(loc.x / ix, loc.y / iy, loc.z / Math.max(iz, 0.35));
  v.q.rot(loc, tmp);
  v.w.addS(tmp, dt);
  const ad = Math.exp(-(grounded >= 2 ? 1.6 : 1.1) * dt);
  const wu = v.w.dot(up);
  v.w.addS(up, -wu).mul(ad).addS(up, wu);
  const wl = v.w.len();
  if (wl > 9) v.w.mul(9 / wl);

  v.p.addS(v.v, dt);
  v.q.integrate(v.w, dt);

  collideHull(v, arena, dt);
  collideProps(v, arena, propAlive, hooks);

  // batas arena
  const lim = PLAY_HALF - d.hw;
  if (v.p.x > lim) { v.p.x = lim; if (v.v.x > 0) v.v.x *= -0.4; }
  if (v.p.x < -lim) { v.p.x = -lim; if (v.v.x < 0) v.v.x *= -0.4; }
  if (v.p.z > lim) { v.p.z = lim; if (v.v.z > 0) v.v.z *= -0.4; }
  if (v.p.z < -lim) { v.p.z = -lim; if (v.v.z < 0) v.v.z *= -0.4; }

  // terbalik terlalu lama: bangunkan
  v.q.up(up);
  if (up.y < 0.35 && v.v.len() < 6) v.flipT += dt;
  else v.flipT = Math.max(0, v.flipT - dt * 2);
  if (v.flipT > 1.1) {
    v.flipT = 0;
    v.q.setYaw(v.q.yaw());
    v.p.y = arena.ground(v.p.x, v.p.z, v.p.y + 1) + d.ride + 0.8;
    v.w.set(0, 0, 0);
    v.v.y = 2;
  }
  if (!Number.isFinite(v.p.x + v.p.y + v.p.z + v.v.x + v.v.y + v.v.z + v.q.w)) {
    v.spawn(0, 30, Math.PI, arena);
  }
}

/** Sudut-sudut bodi terhadap tanah, supaya mobil terbalik tetap tergeletak wajar. */
function collideHull(v: Vehicle, arena: Arena, dt: number): void {
  const d = v.def;
  const iAvg = (d.hh * d.hh + d.hl * d.hl) / 3;
  for (let i = 0; i < 8; i++) {
    loc.set(i & 1 ? d.hw : -d.hw, i & 2 ? d.hh : -d.hh * 0.62, i & 4 ? d.hl : -d.hl);
    v.q.rot(loc, arm);
    wp.copy(v.p).add(arm);
    const g = arena.ground(wp.x, wp.z, wp.y + 0.6 + Math.max(0, -v.v.y * dt));
    const pen = g - wp.y;
    if (pen <= 0) continue;
    const gn = arena.gn;
    v.p.addS(gn, Math.min(pen, 0.4) * 0.5);
    tmp.cross(v.w, arm).add(v.v);
    const vn = tmp.dot(gn);
    if (vn >= 0) continue;
    const rn = new V3().cross(arm, gn);
    const j = (-1.15 * vn) / (1 + rn.dot(rn) / iAvg);
    v.v.addS(gn, j);
    v.w.addS(rn, j / iAvg);
    v.v.mul(0.985);
    v.w.mul(0.97);
  }
}

function collideProps(v: Vehicle, arena: Arena, alive: Uint8Array, hooks: StepHooks | null): void {
  const d = v.def;
  const c = circles(v.def);
  v.q.fwd(fw);
  const foot = v.p.y - d.ride;
  const head = v.p.y + d.hh;
  const iy = (d.hw * d.hw + d.hl * d.hl) / 3;
  for (const off of c.off) {
    const cx = v.p.x + fw.x * off;
    const cz = v.p.z + fw.z * off;
    const cy = fw.y * off;
    for (const i of arena.near(cx, cz)) {
      if (!alive[i]) continue;
      const p = arena.props[i];
      const dx = cx - p.x;
      const dz = cz - p.z;
      let mx = 0;
      let mz = 0;
      let depth = 0;
      if (p.round) {
        const dist = Math.hypot(dx, dz);
        depth = p.hx + c.r - dist;
        if (depth <= 0) continue;
        mx = dist > 1e-4 ? dx / dist : 1;
        mz = dist > 1e-4 ? dz / dist : 0;
        if (foot + cy > p.y + p.h || head + cy < p.y) continue;
      } else {
        const lx = dx * p.cos - dz * p.sin;
        const lz = dx * p.sin + dz * p.cos;
        const qx = clamp(lx, -p.hx, p.hx);
        const qz = clamp(lz, -p.hz, p.hz);
        const surf = p.y + p.s0 + ((p.s1 - p.s0) * (qz + p.hz)) / (2 * p.hz);
        if (p.walk && surf <= foot + cy + STEP_UP) continue;
        if (foot + cy > surf || head + cy < p.y) continue;
        let ex = lx - qx;
        let ez = lz - qz;
        const dist = Math.hypot(ex, ez);
        if (dist > c.r) continue;
        if (dist > 1e-4) {
          ex /= dist;
          ez /= dist;
          depth = c.r - dist;
        } else {
          // pusat di dalam kotak: keluar lewat sisi terdekat
          const px = p.hx - Math.abs(lx);
          const pz = p.hz - Math.abs(lz);
          if (px < pz) { ex = Math.sign(lx) || 1; ez = 0; depth = px + c.r; }
          else { ex = 0; ez = Math.sign(lz) || 1; depth = pz + c.r; }
        }
        mx = ex * p.cos + ez * p.sin;
        mz = -ex * p.sin + ez * p.cos;
      }
      const ax = fw.x * off;
      const az = fw.z * off;
      const pvx = v.v.x + v.w.y * az;
      const pvz = v.v.z - v.w.y * ax;
      const vn = pvx * mx + pvz * mz;
      if (p.smash) {
        const sp = Math.hypot(v.v.x, v.v.z);
        if (sp * d.mass > 4.5 || sp > 6) {
          if (hooks) hooks.smash(i, v, sp);
          v.v.mul(0.985);
          continue;
        }
      }
      v.p.x += mx * Math.min(depth, 0.8);
      v.p.z += mz * Math.min(depth, 0.8);
      if (vn >= 0) continue;
      const rn = az * mx - ax * mz;
      const j = (-1.22 * vn) / (1 + (rn * rn) / iy);
      v.v.x += mx * j;
      v.v.z += mz * j;
      v.w.y += (rn * j) / iy * 0.7;
      if (hooks && vn < -7) hooks.bump(v, -vn, cx - mx * c.r, v.p.y, cz - mz * c.r);
    }
  }
}

/** Tabrakan antar kendaraan. onRam(a, b, speed) dipanggil kalau keras. */
export function collideVehicles(a: Vehicle, b: Vehicle, onRam: ((a: Vehicle, b: Vehicle, speed: number, x: number, y: number, z: number) => void) | null): void {
  if (Math.abs(a.p.y - b.p.y) > a.def.hh + b.def.hh + 0.2) return;
  const reach = a.def.hl + b.def.hl + 1;
  if (Math.abs(a.p.x - b.p.x) > reach || Math.abs(a.p.z - b.p.z) > reach) return;
  const ca = circles(a.def);
  const cb = circles(b.def);
  a.q.fwd(fw);
  b.q.fwd(f);
  let best = 0;
  let mx = 0;
  let mz = 0;
  let oa = 0;
  let ob = 0;
  for (const i of ca.off) {
    for (const j of cb.off) {
      const dx = a.p.x + fw.x * i - (b.p.x + f.x * j);
      const dz = a.p.z + fw.z * i - (b.p.z + f.z * j);
      const dist = Math.hypot(dx, dz);
      const depth = ca.r + cb.r - dist;
      if (depth > best) {
        best = depth;
        mx = dist > 1e-4 ? dx / dist : 1;
        mz = dist > 1e-4 ? dz / dist : 0;
        oa = i;
        ob = j;
      }
    }
  }
  if (best <= 0) return;
  const ma = a.def.mass;
  const mb = b.def.mass;
  const tot = ma + mb;
  a.p.x += mx * best * (mb / tot);
  a.p.z += mz * best * (mb / tot);
  b.p.x -= mx * best * (ma / tot);
  b.p.z -= mz * best * (ma / tot);
  const ax = fw.x * oa, az = fw.z * oa, bx = f.x * ob, bz = f.z * ob;
  const rvx = a.v.x + a.w.y * az - (b.v.x + b.w.y * bz);
  const rvz = a.v.z - a.w.y * ax - (b.v.z - b.w.y * bx);
  const vn = rvx * mx + rvz * mz;
  if (vn >= 0) return;
  const ia = ((a.def.hw ** 2 + a.def.hl ** 2) / 3) * ma;
  const ib = ((b.def.hw ** 2 + b.def.hl ** 2) / 3) * mb;
  const ra = az * mx - ax * mz;
  const rb = bz * mx - bx * mz;
  const j = (-1.35 * vn) / (1 / ma + 1 / mb + (ra * ra) / ia + (rb * rb) / ib);
  a.v.x += (mx * j) / ma;
  a.v.z += (mz * j) / ma;
  b.v.x -= (mx * j) / mb;
  b.v.z -= (mz * j) / mb;
  a.w.y += (ra * j) / ia * 0.8;
  b.w.y -= (rb * j) / ib * 0.8;
  if (onRam && vn < -7) onRam(a, b, -vn, a.p.x + ax - mx * ca.r, (a.p.y + b.p.y) / 2, a.p.z + az - mz * ca.r);
}
