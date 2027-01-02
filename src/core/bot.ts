import type { InputCmd } from './defs';
import { BTN, DIFFICULTY, PICKUP, WEAPON } from './defs';
import { clamp, V3, wrapPi } from './math';
import type { Vehicle } from './vehicle';
import type { World } from './world';

/** Ingatan bot antar langkah. */
export class BotBrain {
  target = -1;
  goalX = 0;
  goalZ = 0;
  pickup = -1;
  thinkT = 0;
  steerT = 0;
  steerYaw = 0;
  stuckT = 0;
  reverseT = 0;
  reverseDir = 1;
  burstT = 0;
  reactT = 0;
  lastX = 0;
  lastZ = 0;
  moveT = 0;
  weapon = 0;
  offset = 0;
}

const from = new V3();
const to = new V3();
const OFFS = [0, 0.3, -0.3, 0.62, -0.62, 1, -1, 1.5, -1.5];

export function stepBot(w: World, v: Vehicle, b: BotBrain, cmd: InputCmd, dt: number): void {
  const diff = DIFFICULTY[w.difficulty];
  b.thinkT -= dt;
  b.steerT -= dt;
  b.burstT -= dt;
  if (b.thinkT <= 0) {
    b.thinkT = w.rng.range(0.5, 0.9);
    think(w, v, b);
  }
  const t = b.target >= 0 ? w.vehicles[b.target] : null;
  if (t && b.pickup < 0) {
    // dekati dari samping-belakang sambil memimpin arah gerak target
    const d = v.p.flatDist(t.p);
    const lead = clamp(d / 45, 0, 0.9);
    b.goalX = t.p.x + t.v.x * lead;
    b.goalZ = t.p.z + t.v.z * lead;
    if (d < 9) {
      const a = Math.atan2(v.p.x - t.p.x, v.p.z - t.p.z) + 1.1 * (b.offset > 0 ? 1 : -1);
      b.goalX = t.p.x + Math.sin(a) * 22;
      b.goalZ = t.p.z + Math.cos(a) * 22;
    }
  }

  const yaw = v.q.yaw();
  const speed = Math.hypot(v.v.x, v.v.z);
  const goalYaw = Math.atan2(b.goalX - v.p.x, b.goalZ - v.p.z);
  const goalDist = Math.hypot(b.goalX - v.p.x, b.goalZ - v.p.z);

  if (b.steerT <= 0) {
    b.steerT = 0.11;
    b.steerYaw = pickHeading(w, v, yaw, goalYaw, speed, goalDist);
  }

  cmd.btn = 0;
  const err = wrapPi(b.steerYaw - yaw); // positif = ke kiri
  cmd.steer = clamp(-err * 2.1, -1, 1);
  cmd.throttle = 1;
  if (Math.abs(err) > 1.3 && speed > 9) cmd.throttle = 0.35;
  if (Math.abs(err) > 1.9 && speed > 14) cmd.btn |= BTN.handbrake;
  if (Math.abs(err) < 0.18 && goalDist > 45 && v.turbo > 55) cmd.btn |= BTN.turbo;

  // macet: mundur sambil membanting setir
  b.moveT += dt;
  if (b.moveT > 0.9) {
    const moved = Math.hypot(v.p.x - b.lastX, v.p.z - b.lastZ);
    if (moved < 1.6 && b.reverseT <= 0) {
      b.reverseT = w.rng.range(0.8, 1.4);
      b.reverseDir = w.rng.next() < 0.5 ? 1 : -1;
      b.offset = -b.offset || 1;
    }
    b.moveT = 0;
    b.lastX = v.p.x;
    b.lastZ = v.p.z;
  }
  if (b.reverseT > 0) {
    b.reverseT -= dt;
    b.moveT = 0;
    cmd.throttle = -1;
    cmd.steer = b.reverseDir;
    cmd.btn &= ~(BTN.turbo | BTN.handbrake);
  }

  shoot(w, v, b, cmd, diff, dt, yaw);
  cmd.weapon = b.weapon;
}

function think(w: World, v: Vehicle, b: BotBrain): void {
  if (b.offset === 0) b.offset = w.rng.next() < 0.5 ? 1 : -1;
  const hurt = v.hp / v.def.hp;
  const ammo = v.ammo[0] + v.ammo[1] + v.ammo[2];

  // target: dekat, sekarat, pemimpin skor, atau yang barusan memukul kita
  let best = -1;
  let score = Infinity;
  const lead = w.ranking()[0];
  for (const o of w.vehicles) {
    if (o.team === v.team || !o.active || !o.alive) continue;
    let s = v.p.flatDist(o.p);
    s *= 0.65 + 0.35 * (o.hp / o.def.hp);
    if (o.id === v.lastHitBy && v.lastHitT > 2) s *= 0.7;
    if (o === lead && o.kills > 2) s *= 0.85;
    if (o.id === b.target) s *= 0.85;
    // jangan semua bot mengeroyok orang yang sama
    for (const q of w.vehicles) if (q !== v && q.isBot && q.active && w.brains[q.id].target === o.id) s += 14;
    if (o.shieldT > 0.5) s += 40;
    if (s < score) {
      score = s;
      best = o.id;
    }
  }
  b.target = best;

  // kotak: servis saat sekarat, senjata saat kosong, atau yang memang searah
  b.pickup = -1;
  if (v.boss) return; // bos tidak pernah berhenti memburu
  let ps = hurt < 0.45 ? 95 : ammo < 3 ? 60 : 16;
  for (let i = 0; i < w.pickupType.length; i++) {
    if (w.pickupT[i] > 0) continue;
    const k = w.arena.pickups[i];
    if (k.y > w.arena.terrain(k.x, k.z) + 1.2) continue; // yang di atap dilewatkan
    const type = w.pickupType[i];
    let d = Math.hypot(k.x - v.p.x, k.z - v.p.z);
    if (type === PICKUP.repair) {
      if (hurt > 0.85) continue;
      d *= 0.35 + hurt;
    } else if (type === PICKUP.turbo) d *= 1.6;
    else if (v.ammo[type] > 6) d *= 2;
    if (d < ps) {
      ps = d;
      b.pickup = i;
    }
  }
  if (b.pickup >= 0) {
    b.goalX = w.arena.pickups[b.pickup].x;
    b.goalZ = w.arena.pickups[b.pickup].z;
  } else if (b.target < 0) {
    b.goalX = w.rng.range(-60, 60);
    b.goalZ = w.rng.range(-40, 60);
  }
}

/** Coba beberapa arah, pilih yang paling lega dan paling dekat ke tujuan. */
function pickHeading(w: World, v: Vehicle, yaw: number, goalYaw: number, speed: number, goalDist: number): number {
  const look = clamp(speed * 0.95, 9, 26);
  const base = wrapPi(goalYaw - yaw);
  let best = goalYaw;
  let score = Infinity;
  const half = v.def.hw + 0.5;
  for (const o of OFFS) {
    const h = yaw + clamp(base, -1.7, 1.7) + o;
    const sx = Math.sin(h);
    const sz = Math.cos(h);
    let free = 1;
    const reach = Math.min(look, Math.max(6, goalDist));
    for (const side of [-half, half]) {
      from.set(v.p.x + sz * side, v.p.y + 0.1, v.p.z - sx * side);
      to.set(from.x + sx * reach, 0, from.z + sz * reach);
      to.y = Math.max(w.arena.terrain(to.x, to.z) + v.def.ride * 0.8, v.p.y - reach * 0.3);
      const k = w.arena.raycast(from, to, w.propAlive, true);
      // ramp dari depan boleh dilewati
      const hit = w.arena.hitProp;
      if (k < 1 && !(hit >= 0 && w.arena.props[hit].kind === 'ramp' && facesRamp(w, hit, h))) free = Math.min(free, k);
    }
    const ex = v.p.x + sx * reach;
    const ez = v.p.z + sz * reach;
    let s = (1 - free) * 4.5 + Math.abs(o) * 0.9 + Math.abs(wrapPi(h - yaw)) * 0.12;
    if (Math.abs(ex) > 99 || Math.abs(ez) > 99) s += 2;
    // ranjau di depan
    for (const p of w.projectiles) {
      if (p.type !== 2 && p.type !== 4) continue;
      const dx = p.p.x - v.p.x;
      const dz = p.p.z - v.p.z;
      const along = dx * sx + dz * sz;
      if (along > 0 && along < reach + 4 && Math.abs(dx * sz - dz * sx) < half + 1) s += 1.4;
    }
    // kendaraan warga di depan, diperkirakan posisinya sesaat lagi
    for (const c of w.traffic.list) {
      if (!c.on) continue;
      const t = Math.min(0.7, reach / Math.max(8, speed) * 0.5), dx = c.v.p.x + c.v.v.x * t - v.p.x, dz = c.v.p.z + c.v.v.z * t - v.p.z, along = dx * sx + dz * sz;
      if (along > 0 && along < reach + c.v.def.hl && Math.abs(dx * sz - dz * sx) < half + c.v.def.hw + 0.5) s += c.kind === 2 ? 0.5 : 1.5;
    }
    if (s < score) {
      score = s;
      best = h;
    }
  }
  return best;
}

function facesRamp(w: World, i: number, heading: number): boolean {
  const p = w.arena.props[i];
  return Math.cos(heading - p.yaw) > 0.8;
}

function shoot(w: World, v: Vehicle, b: BotBrain, cmd: InputCmd, diff: (typeof DIFFICULTY)[number], dt: number, yaw: number): void {
  const lock = v.lockId >= 0 ? w.vehicles[v.lockId] : null;
  if (lock && lock.alive) b.reactT += dt;
  else b.reactT = 0;
  if (b.reactT > diff.react && lock) {
    // tembak per rentetan, bukan terus-menerus
    if (b.burstT < -0.9 / diff.fireRate) b.burstT = w.rng.range(0.6, 1.3);
    if (b.burstT > 0 && v.heat < 0.85) cmd.btn |= BTN.gun;
  }
  // senjata dicek beberapa kali per detik
  if (v.cdFire <= 0 && w.rng.next() < dt * 2.6 * diff.fireRate) {
    const t = b.target >= 0 ? w.vehicles[b.target] : null;
    if (t && t.alive && t.shieldT <= 0) {
      const d = v.p.flatDist(t.p);
      const off = Math.abs(wrapPi(Math.atan2(t.p.x - v.p.x, t.p.z - v.p.z) - yaw));
      if (v.ammo[WEAPON.rocket] > 0 && off < 0.1 && d < 60 && d > 6 && b.reactT > diff.react) fire(WEAPON.rocket);
      else if (v.ammo[WEAPON.homing] > 0 && off < 0.5 && d < 70 && d > 12) fire(WEAPON.homing);
      else if (v.ammo[WEAPON.mine] > 0 && off > 2.3 && d < 24) fire(WEAPON.mine);
    }
  }
  function fire(k: number): void {
    b.weapon = k;
    cmd.btn |= BTN.fire;
  }
  if (v.special >= 100 && w.rng.next() < dt * 2) {
    let near = 999;
    let ahead = 999;
    let behind = 999;
    for (const o of w.vehicles) {
      if (o.team === v.team || !o.active || !o.alive) continue;
      const d = v.p.flatDist(o.p);
      const off = Math.abs(wrapPi(Math.atan2(o.p.x - v.p.x, o.p.z - v.p.z) - yaw));
      near = Math.min(near, d);
      if (off < 1) ahead = Math.min(ahead, d);
      if (off > 2) behind = Math.min(behind, d);
    }
    const k = v.def.special;
    const ok =
      k === 'telolet' ? near < 15 : k === 'tire' ? ahead < 60 : k === 'durian' ? ahead < 50 && ahead > 8 : k === 'barrels' ? behind < 25 : k === 'vortex' ? near < 13 : k === 'rooster' ? near < 55 : behind < 18 || near < 8;
    if (ok) cmd.btn |= BTN.special;
  }
}
