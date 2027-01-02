import { Arena } from './arena';
import { stepBot, BotBrain } from './bot';
import type { InputCmd, Kit, SimEvent } from './defs';
import { BOT_NAMES, BTN, CAUSE, COMMON, DIFFICULTY, DT, emptyCmd, EV, MAX_PLAYERS, PICKUP, PROJ, RULES, SCRAP, tune, VEHICLES, WEAPON, WEAPONS } from './defs';
import { clamp, clamp01, Rng, V3, wrapPi } from './math';
import { collideVehicles, stepVehicle, Vehicle } from './vehicle';
import type { Civ } from './traffic';
import { CIV_EV, CIVIL, KIND, Traffic } from './traffic';
import { Waves } from './waves';

export interface Projectile {
  id: number;
  type: number;
  owner: number;
  p: V3;
  v: V3;
  ttl: number;
  age: number;
  target: number;
  grounded: boolean;
}

export type Phase = 0 | 1 | 2; // hitung mundur, main, selesai

const SPLASH: Record<number, { dmg: number; radius: number; push: number }> = {
  [PROJ.rocket]: { dmg: 17, radius: 4.5, push: 8 },
  [PROJ.homing]: { dmg: 14, radius: 4, push: 7 },
  [PROJ.mine]: { dmg: 24, radius: 5.5, push: 12 },
  [PROJ.tire]: { dmg: 36, radius: 4.5, push: 14 },
  [PROJ.barrel]: { dmg: 22, radius: 6, push: 11 },
  [PROJ.durian]: { dmg: 22, radius: 5.4, push: 8 },
  [PROJ.rooster]: { dmg: 14, radius: 3.6, push: 8 },
};
const CAUSE_OF: Record<number, number> = { [PROJ.rocket]: CAUSE.rocket, [PROJ.homing]: CAUSE.homing, [PROJ.mine]: CAUSE.mine };

const a = new V3();
const b = new V3();
const dir = new V3();
const fwd = new V3();

export class World {
  readonly arena: Arena;
  readonly vehicles: Vehicle[] = [];
  projectiles: Projectile[] = [];
  readonly propAlive: Uint8Array;
  readonly propHp: Float32Array;
  /** Hitung mundur sampai barang yang hancur dibangun lagi */
  private readonly propT: Float32Array;
  readonly pickupType: Uint8Array;
  readonly pickupT: Float32Array; // 0 = tersedia
  readonly brains: BotBrain[] = [];
  events: SimEvent[] = [];
  tick = 0;
  phase: Phase = 0;
  phaseT: number = RULES.countdown;
  winner = -1;
  difficulty = 1;
  /** Mode Bertahan; null = duel biasa */
  waves: Waves | null = null;
  rng: Rng;
  readonly traffic = new Traffic(this);
  private nextId = 1;
  private readonly cmds: InputCmd[] = [];

  constructor(seed = 1, arena?: Arena) {
    this.arena = arena ?? new Arena();
    this.rng = new Rng(seed);
    const n = this.arena.props.length;
    this.propAlive = new Uint8Array(n);
    this.propHp = new Float32Array(n);
    this.propT = new Float32Array(n);
    this.pickupType = new Uint8Array(this.arena.pickups.length);
    this.pickupT = new Float32Array(this.arena.pickups.length);
    for (let i = 0; i < MAX_PLAYERS; i++) {
      this.vehicles.push(new Vehicle(i));
      this.brains.push(new BotBrain());
      this.cmds.push(emptyCmd());
    }
    this.resetProps();
  }

  // ---------- pertandingan ----------

  addPlayer(id: number, name: string, def: number, isBot: boolean, kit?: Kit): Vehicle {
    const v = this.vehicles[id];
    v.active = true;
    v.isBot = isBot;
    v.name = name;
    v.team = id;
    v.boss = false;
    if (kit) v.setDef(def, tune(VEHICLES[def], { kit }), kit);
    else v.setDef(def);
    v.kills = v.deaths = 0;
    v.special = 35;
    this.respawn(v, true);
    return v;
  }

  /** Isi kursi kosong dengan bot, kendaraan dibuat sebervariasi mungkin. */
  fillBots(total: number): void {
    const used = new Set(this.vehicles.filter((v) => v.active).map((v) => v.defIdx));
    const names = [...BOT_NAMES];
    for (const v of this.vehicles) {
      const k = names.indexOf(v.name);
      if (v.active && k >= 0) names.splice(k, 1);
    }
    let count = this.vehicles.filter((v) => v.active).length;
    for (const v of this.vehicles) {
      if (count >= total) break;
      if (v.active) continue;
      const free = VEHICLES.map((_, i) => i).filter((i) => i < COMMON && !used.has(i));
      const def = free.length ? this.rng.pick(free) : this.rng.int(COMMON);
      used.add(def);
      const name = names.splice(this.rng.int(names.length), 1)[0] ?? 'Bot';
      this.addPlayer(v.id, name, def, true);
      count++;
    }
  }

  removePlayer(id: number): void {
    this.vehicles[id].active = false;
  }

  startMatch(): void {
    this.resetProps();
    this.projectiles = [];
    this.phase = 0;
    this.phaseT = RULES.countdown;
    this.winner = -1;
    for (const v of this.vehicles) {
      if (!v.active) continue;
      v.kills = v.deaths = 0;
      v.special = 35;
      v.alive = false;
    }
    for (const v of this.vehicles) if (v.active) this.respawn(v, true);
    this.traffic.reset();
    this.waves?.reset();
  }

  /** Mode Bertahan: semua kursi selain pemain dipakai gelombang musuh. */
  startWaves(): void {
    this.waves = new Waves(this);
    for (const v of this.vehicles) if (v.id) v.active = false;
    this.startMatch();
  }

  private resetProps(): void {
    this.arena.props.forEach((p, i) => {
      this.propAlive[i] = 1;
      this.propHp[i] = p.hp;
    });
    const bag = [0, 1, 2, 3, 0, 3, 4, 1];
    for (let i = 0; i < this.pickupType.length; i++) {
      this.pickupType[i] = bag[i % bag.length];
      this.pickupT[i] = 0;
    }
  }

  ranking(): Vehicle[] {
    return this.vehicles.filter((v) => v.active).sort((x, y) => y.kills - x.kills || x.deaths - y.deaths || x.id - y.id);
  }

  respawn(v: Vehicle, silent = false): void {
    // pilih titik paling jauh dari musuh, dengan sedikit acak
    let best = -1;
    let score = -1;
    this.arena.spawns.forEach((s, i) => {
      let near = 200;
      for (const o of this.vehicles) {
        if (o === v || !o.active || !o.alive) continue;
        near = Math.min(near, Math.hypot(o.p.x - s.x, o.p.z - s.z));
      }
      const sc = near + this.rng.range(0, 25);
      if (sc > score) {
        score = sc;
        best = i;
      }
    });
    const s = this.arena.spawns[best];
    v.spawn(s.x, s.z, s.yaw, this.arena);
    if (!silent) this.emit(EV.respawn, v.id, 0, 0, v.p);
  }

  emit(t: number, aId: number, bId: number, v: number, p: V3, q?: V3): void {
    this.events.push({ t, a: aId, b: bId, v, x: p.x, y: p.y, z: p.z, x2: q?.x ?? 0, y2: q?.y ?? 0, z2: q?.z ?? 0 });
  }

  // ---------- langkah simulasi ----------

  step(inputs: readonly (InputCmd | null)[]): void {
    const dt = DT;
    this.tick++;
    this.phaseT -= dt;
    if (this.phase === 0 && this.phaseT <= 0) {
      this.phase = 1;
      this.phaseT = this.waves ? 1e6 : RULES.matchTime;
      this.emit(EV.start, 0, 0, 0, a.set(0, 0, 0));
    } else if (this.phase === 1 && this.phaseT <= 0) this.finish();

    const play = this.phase === 1;
    for (const v of this.vehicles) {
      if (!v.active) continue;
      let cmd = inputs[v.id] ?? null;
      if (v.isBot) {
        cmd = this.cmds[v.id];
        if (play && v.alive) stepBot(this, v, this.brains[v.id], cmd, dt);
      }
      if (!cmd || !play) {
        const idle = this.cmds[v.id];
        if (!v.isBot || !play) {
          idle.steer = play ? 0 : (cmd?.steer ?? 0);
          idle.throttle = 0;
          idle.btn = this.phase === 0 ? 0 : BTN.handbrake;
          idle.weapon = cmd?.weapon ?? 0;
          cmd = idle;
        }
      }
      if (!cmd) continue;
      this.tickTimers(v, dt);
      if (!v.alive) {
        v.respawnT -= dt;
        if (v.respawnT <= 0 && this.phase === 1) {
          if (!this.waves || this.waves.mayRespawn(v)) this.respawn(v);
          else if (v.team === 1) v.active = false;
        }
        continue;
      }
      stepVehicle(v, cmd, this.arena, this.propAlive, dt, this.hooks);
      if (play) this.stepWeapons(v, cmd, dt);
    }
    for (let i = 0; i < MAX_PLAYERS; i++) {
      const va = this.vehicles[i];
      if (!va.active || !va.alive) continue;
      for (let j = i + 1; j < MAX_PLAYERS; j++) {
        const vb = this.vehicles[j];
        if (vb.active && vb.alive) collideVehicles(va, vb, this.onRam);
      }
    }
    this.traffic.step(dt);
    this.stepProjectiles(dt);
    this.stepPickups(dt);
    if (this.tick % 30 === 0) this.rebuild(0.5);
    if (play) this.waves?.step(dt);
  }

  finish(): void {
    if (this.phase === 2) return;
    this.phase = 2;
    this.phaseT = RULES.endTime;
    this.winner = this.waves ? -1 : (this.ranking()[0]?.id ?? -1);
    this.emit(EV.end, Math.max(0, this.winner), 0, 0, a.set(0, 0, 0));
  }

  private tickTimers(v: Vehicle, dt: number): void {
    v.cdGun = Math.max(0, v.cdGun - dt);
    v.cdFire = Math.max(0, v.cdFire - dt);
    v.cdSpecial = Math.max(0, v.cdSpecial - dt);
    v.shieldT = Math.max(0, v.shieldT - dt);
    v.slowT = Math.max(0, v.slowT - dt);
    v.hornT = Math.max(0, v.hornT - dt);
    v.lastHitT = Math.max(0, v.lastHitT - dt);
    v.heat = clamp01(v.heat - RULES.gunCool * dt);
    if (v.overheated && v.heat < 0.25) v.overheated = false;
    if (this.phase === 1) v.special = Math.min(100, v.special + RULES.specialPerSec * v.def.charge * dt);
  }

  private readonly hooks = {
    smash: (i: number, v: Vehicle, speed: number): void => this.breakProp(i, v.id, speed),
    bump: (v: Vehicle, speed: number, x: number, y: number, z: number): void => {
      this.emit(EV.clang, v.id, 0, speed, a.set(x, y, z));
      if (speed > 17) this.damage(v, (speed - 17) * 0.35, -1, a, CAUSE.crash);
    },
    land: (v: Vehicle, speed: number): void => {
      if (speed > 5) this.emit(EV.land, v.id, 0, speed, v.p);
    },
  };

  private readonly onRam = (x: Vehicle, y: Vehicle, speed: number, px: number, py: number, pz: number): void => {
    this.emit(EV.clang, x.id, y.id, speed, a.set(px, py, pz));
    if (speed < 10 || x.team === y.team) return;
    const base = (speed - 8) * 0.75;
    // akar massa: yang berat tetap unggul, tapi yang ringan tidak langsung hancur
    const mx = Math.sqrt(x.def.mass);
    const my = Math.sqrt(y.def.mass);
    const tot = mx + my;
    // yang menabrak lebih cepat ke arah lawan kena lebih sedikit
    const n = b.copy(y.p).sub(x.p).norm();
    const ax = Math.max(0, x.v.dot(n));
    const ay = Math.max(0, -y.v.dot(n));
    const share = (ax + 1) / (ax + ay + 2);
    this.damage(y, base * 2 * (mx / tot) * (0.35 + share) * x.def.dmg, x.id, x.p, CAUSE.ram);
    this.damage(x, base * 2 * (my / tot) * (1.35 - share) * y.def.dmg, y.id, y.p, CAUSE.ram);
  };

  // ---------- senjata ----------

  /** Musuh terdekat dalam kerucut depan yang tidak terhalang. */
  findTarget(v: Vehicle, cone: number, range: number, needSight: boolean): number {
    v.q.fwd(fwd);
    const yaw = Math.atan2(fwd.x, fwd.z);
    let best = -1;
    let score = Infinity;
    for (const o of this.vehicles) {
      if (o.team === v.team || !o.active || !o.alive) continue;
      const dx = o.p.x - v.p.x;
      const dz = o.p.z - v.p.z;
      const dist = Math.hypot(dx, dz);
      if (dist > range) continue;
      const wide = cone + Math.atan2(o.def.hw + 0.6, Math.max(dist, 2));
      const off = Math.abs(wrapPi(Math.atan2(dx, dz) - yaw));
      if (off > wide) continue;
      if (Math.abs(o.p.y - v.p.y) > 4 + dist * 0.35) continue;
      const sc = dist * (1 + off * 2.5);
      if (sc >= score) continue;
      if (needSight && !this.sight(v.p, o.p)) continue;
      score = sc;
      best = o.id;
    }
    return best;
  }

  sight(from: V3, to: V3): boolean {
    a.copy(from);
    b.copy(to);
    a.y += 0.7;
    b.y += 0.5;
    return this.arena.raycast(a, b, this.propAlive, true) >= 1;
  }

  private stepWeapons(v: Vehicle, cmd: InputCmd, dt: number): void {
    if ((this.tick + v.id) % 4 === 0) v.lockId = this.findTarget(v, RULES.gunCone, RULES.gunRange, true);
    if (cmd.weapon !== v.weapon && cmd.weapon < WEAPONS.length) v.weapon = cmd.weapon;
    const firing = cmd.btn & (BTN.gun | BTN.fire | BTN.special);
    if (firing && v.shieldT > 0 && v.shieldT < RULES.spawnShield - 0.5) v.shieldT = 0;

    if (cmd.btn & BTN.horn && v.hornT <= 0) {
      v.hornT = 0.7;
      this.emit(EV.horn, v.id, v.defIdx, 0, v.p);
    }
    if (cmd.btn & BTN.gun && v.cdGun <= 0 && !v.overheated) this.fireGun(v);
    if (cmd.btn & BTN.fire && v.cdFire <= 0) {
      const w = v.weapon;
      if (v.ammo[w] > 0) {
        v.ammo[w]--;
        v.cdFire = WEAPONS[w].cooldown;
        this.launch(v, w === WEAPON.rocket ? PROJ.rocket : w === WEAPON.homing ? PROJ.homing : PROJ.mine);
      } else {
        v.cdFire = 0.4;
        this.emit(EV.empty, v.id, w, 0, v.p);
      }
    }
    if (cmd.btn & BTN.special && v.special >= 100 && v.cdSpecial <= 0) {
      v.special = 0;
      v.cdSpecial = 1;
      this.fireSpecial(v);
    }
    if (v.smokeT > 0) {
      v.smokeT -= dt;
      v.smokeTick -= dt;
      if (v.smokeTick <= 0) {
        v.smokeTick = 0.16;
        v.q.fwd(fwd);
        a.copy(v.p).addS(fwd, -v.def.hl - 0.8);
        this.spawnProj(PROJ.smoke, v.id, a, dir.set(0, 0.25, 0), 5);
      }
    }
    if (v.vortexT > 0) this.stepVortex(v, dt);
  }

  /** Komidi putar: sedot musuh sambil memutar mereka, lalu lempar di akhir. */
  private stepVortex(v: Vehicle, dt: number): void {
    v.vortexT -= dt;
    const last = v.vortexT <= 0;
    if (last) {
      this.emit(EV.fling, v.id, 0, 12, v.p);
      this.traffic.shove(v.p, 12, 17, 8);
    }
    for (const o of this.vehicles) {
      if (o.team === v.team || !o.active || !o.alive) continue;
      dir.copy(v.p).sub(o.p);
      dir.y = 0;
      const dist = dir.len();
      if (dist > 20) continue;
      dir.norm();
      const soft = 1 / Math.sqrt(o.def.mass);
      if (last) {
        if (dist > 12) continue;
        o.v.addS(dir, -19 * soft);
        o.v.y += 7.5 * soft;
        o.w.y += this.rng.range(-4, 4);
        this.damage(o, 15 * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
        continue;
      }
      // makin dekat makin berputar, makin jauh makin tersedot
      const pull = 62 * soft * clamp01((dist - 4) / 9);
      o.v.addS(dir, pull * dt);
      const k = clamp01(1 - dist / 14);
      o.v.x += dir.z * 46 * k * soft * dt;
      o.v.z -= dir.x * 46 * k * soft * dt;
      o.w.y += 9 * k * dt;
      o.slowT = Math.max(o.slowT, 0.25);
      if (dist < 11 && (this.tick + o.id) % 15 === 0) this.damage(o, 4.2 * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
    }
  }

  /** Pengali kerusakan dari bot sesuai tingkat kesulitan. */
  private botDamage(id: number): number {
    return id >= 0 && this.vehicles[id].isBot ? DIFFICULTY[this.difficulty].damage : 1;
  }

  private fireGun(v: Vehicle): void {
    v.cdGun = RULES.gunInterval;
    v.heat += RULES.gunHeat;
    if (v.heat >= 1) v.overheated = true;
    v.q.fwd(fwd);
    a.copy(v.p).addS(fwd, v.def.hl);
    a.y += v.def.hh * 0.55;
    const muzzle = a.clone();
    const diff = v.isBot ? DIFFICULTY[this.difficulty] : null;
    const spread = diff ? diff.aim : 0.012;
    const t = v.lockId >= 0 ? this.vehicles[v.lockId] : null;
    if (t && t.alive) {
      dir.copy(t.p).sub(muzzle);
      const dist = dir.len();
      dir.norm();
      dir.x += this.rng.range(-spread, spread);
      dir.y += this.rng.range(-spread, spread) * 0.5;
      dir.z += this.rng.range(-spread, spread);
      dir.norm();
      const end = muzzle.clone().addS(dir, dist);
      const miss = end.dist(t.p);
      const hit = miss < Math.max(t.def.hw, t.def.hh) + 0.35;
      if (!hit) end.addS(dir, 20);
      this.emit(EV.shot, v.id, hit ? t.id : 255, hit ? 1 : 0, muzzle, end);
      if (hit) {
        const fall = 1 - 0.45 * clamp01((dist - 25) / 50);
        this.damage(t, RULES.gunDamage * fall * (diff ? diff.damage : 1) * v.def.dmg, v.id, v.p, CAUSE.gun);
        t.v.addS(dir, 0.25 / t.def.mass);
      }
      return;
    }
    dir.copy(fwd);
    dir.x += this.rng.range(-0.015, 0.015);
    dir.z += this.rng.range(-0.015, 0.015);
    dir.norm();
    const end = muzzle.clone().addS(dir, RULES.gunRange);
    let k = this.arena.raycast(muzzle, end, this.propAlive);
    const prop = this.arena.hitProp;
    const civ = this.civHit(muzzle, end, 0.1, k);
    if (civ) k = this.civAt;
    end.copy(muzzle).addS(dir, RULES.gunRange * k);
    this.emit(EV.shot, v.id, 255, k < 1 ? 1 : 0, muzzle, end);
    if (civ) this.traffic.hurt(civ, RULES.gunDamage * v.def.dmg, v.id, muzzle);
    else if (prop >= 0) this.hitProp(prop, RULES.gunDamage * 1.6 * v.def.dmg, v.id);
  }

  private civAt = 1;
  /** Kendaraan warga pertama di garis p0-p1; letaknya (0-1) ditaruh di civAt. */
  private civHit(p0: V3, p1: V3, pad: number, max = 1): Civ | null {
    let best: Civ | null = null;
    this.civAt = max;
    for (const c of this.traffic.list) {
      if (!c.on) continue;
      const t = bodyHit(c.v, p0, p1, pad, p0.dist(p1));
      if (t >= 0 && t < this.civAt) { this.civAt = t; best = c; }
    }
    return best;
  }

  private spawnProj(type: number, owner: number, p: V3, v: V3, ttl: number, target = -1): Projectile {
    const pr: Projectile = { id: this.nextId, type, owner, p: p.clone(), v: v.clone(), ttl, age: 0, target, grounded: false };
    this.nextId = (this.nextId % 65000) + 1;
    this.projectiles.push(pr);
    return pr;
  }

  private launch(v: Vehicle, type: number): void {
    v.q.fwd(fwd);
    if (type === PROJ.mine) {
      a.copy(v.p).addS(fwd, -v.def.hl - 1);
      this.spawnProj(type, v.id, a, dir.copy(v.v).mul(0.25).addS(fwd, -2), 45);
      this.emit(EV.launch, v.id, type, 0, a);
      return;
    }
    a.copy(v.p).addS(fwd, v.def.hl + 0.4);
    a.y += v.def.hh * 0.5;
    dir.copy(fwd);
    const along = Math.max(0, v.v.dot(fwd));
    if (type === PROJ.rocket) {
      // bantuan bidik ringan: kalau musuh hampir lurus, arahkan ke perkiraan posisinya
      const id = this.findTarget(v, 0.11, 90, false);
      if (id >= 0) {
        const t = this.vehicles[id];
        const speed = 62 + along * 0.6;
        const time = a.dist(t.p) / speed;
        dir.copy(t.p).addS(t.v, time * 0.85).sub(a).norm();
        if (v.isBot) {
          const s = DIFFICULTY[this.difficulty].aim * 0.7;
          dir.x += this.rng.range(-s, s);
          dir.z += this.rng.range(-s, s);
          dir.norm();
        }
      } else dir.y = Math.max(dir.y, 0);
      this.spawnProj(type, v.id, a, dir.mul(62 + along * 0.6), 2.2);
    } else {
      const id = this.findTarget(v, 0.75, 95, false);
      dir.y += 0.12;
      this.spawnProj(type, v.id, a, dir.norm().mul(40 + along * 0.4), 4, id);
    }
    this.emit(EV.launch, v.id, type, 0, a);
  }

  private fireSpecial(v: Vehicle): void {
    v.q.fwd(fwd);
    const kind = v.def.special;
    this.emit(EV.special, v.id, v.defIdx, 0, v.p);
    if (kind === 'tire') {
      const id = this.findTarget(v, 1.3, 110, false);
      a.copy(v.p).addS(fwd, v.def.hl + 1);
      this.spawnProj(PROJ.tire, v.id, a, dir.copy(fwd).mul(20 + Math.max(0, v.v.dot(fwd))), 7, id);
    } else if (kind === 'smoke') {
      v.smokeT = 3.2;
      v.smokeTick = 0;
    } else if (kind === 'barrels') {
      for (let i = 0; i < 5; i++) {
        a.copy(v.p).addS(fwd, -v.def.hl - 0.9);
        a.y += 0.9;
        const s = (i - 2) * 2.6 + this.rng.range(-0.6, 0.6);
        dir.copy(v.v).mul(0.35).addS(fwd, -7 - (i % 2) * 3);
        dir.x += fwd.z * s;
        dir.z -= fwd.x * s;
        dir.y = 4 + this.rng.range(0, 2);
        this.spawnProj(PROJ.barrel, v.id, a, dir, 7 + i * 0.2);
      }
    } else if (kind === 'telolet') {
      this.emit(EV.telolet, v.id, 0, 22, v.p);
      for (const o of this.vehicles) {
        if (o.team === v.team || !o.active || !o.alive) continue;
        const dist = o.p.dist(v.p);
        if (dist > 22) continue;
        const k = 1 - (dist / 22) * 0.6;
        dir.copy(o.p).sub(v.p);
        dir.y = 0;
        dir.norm();
        o.v.addS(dir, (22 * k) / Math.sqrt(o.def.mass));
        o.v.y += 7 * k;
        o.w.y += this.rng.range(-3, 3);
        o.slowT = Math.max(o.slowT, 1.2);
        this.damage(o, 25 * k * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
      }
      this.traffic.shove(v.p, 20, 20, 8);
      for (let i = 0; i < this.arena.props.length; i++) {
        const p = this.arena.props[i];
        if (p.smash && this.propAlive[i] && Math.hypot(p.x - v.p.x, p.z - v.p.z) < 15) this.breakProp(i, v.id, 14);
      }
    } else if (kind === 'vortex') {
      v.vortexT = 2.6;
    } else if (kind === 'rooster') {
      // tiap ayam memilih musuh berbeda kalau ada
      const foes = this.vehicles.filter((o) => o.team !== v.team && o.active && o.alive).sort((x, y) => x.p.dist(v.p) - y.p.dist(v.p));
      for (let i = 0; i < 3; i++) {
        const s = (i - 1) * 0.55;
        dir.set(fwd.x * Math.cos(s) + fwd.z * Math.sin(s), 0, fwd.z * Math.cos(s) - fwd.x * Math.sin(s));
        a.copy(v.p).addS(dir, v.def.hl + 0.5);
        a.y += 0.5;
        dir.mul(17 + Math.max(0, v.v.dot(fwd)) * 0.7);
        dir.y = 6;
        this.spawnProj(PROJ.rooster, v.id, a, dir, 6.5 + i * 0.3, foes.length ? foes[i % foes.length].id : -1);
      }
    } else {
      const id = this.findTarget(v, 1.6, 75, false);
      const t = id >= 0 ? this.vehicles[id] : null;
      for (let i = 0; i < 5; i++) {
        const time = 1.05 + i * 0.13;
        a.copy(v.p);
        a.y += v.def.hh + 0.6;
        if (t) b.copy(t.p).addS(t.v, time * 0.75);
        else b.copy(v.p).addS(fwd, 34);
        const spread = i === 0 ? 0 : 4.5;
        b.x += this.rng.range(-spread, spread);
        b.z += this.rng.range(-spread, spread);
        b.y = this.arena.ground(b.x, b.z, 50);
        dir.set((b.x - a.x) / time, (b.y - a.y) / time + 0.5 * RULES.gravity * time, (b.z - a.z) / time);
        this.spawnProj(PROJ.durian, v.id, a, dir, 5);
      }
    }
  }

  private stepProjectiles(dt: number): void {
    const keep: Projectile[] = [];
    const list = this.projectiles;
    this.projectiles = [];
    for (const p of list) if (this.stepProj(p, dt)) keep.push(p);
    // ledakan bisa menambah proyektil baru; gabungkan, yang tertua dibuang kalau terlalu banyak
    this.projectiles = keep.concat(this.projectiles);
    if (this.projectiles.length > 90) this.projectiles.splice(0, this.projectiles.length - 90);
  }

  /** true = masih hidup */
  private stepProj(p: Projectile, dt: number): boolean {
    p.age += dt;
    p.ttl -= dt;
    if (p.type === PROJ.smoke) {
      p.p.addS(p.v, dt);
      if (p.age > 0.25) {
        for (const o of this.vehicles) {
          if (!o.active || !o.alive || this.sameTeam(p.owner, o)) continue;
          if (o.p.dist(p.p) < 3.2 + o.def.hw) {
            o.slowT = Math.max(o.slowT, 0.5);
            if ((this.tick + p.id) % 12 === 0) this.damage(o, 3.6 * this.vehicles[p.owner].def.dmg * this.botDamage(p.owner), p.owner, p.p, CAUSE.special);
          }
        }
      }
      return p.ttl > 0;
    }
    if (p.type === PROJ.scrap) return this.stepScrap(p, dt);
    const armed = p.age > (p.type === PROJ.mine ? 0.7 : p.type === PROJ.barrel ? 0.35 : 0);
    const ground = this.arena.ground(p.p.x, p.p.z, p.p.y + 1);
    const target = p.target >= 0 ? this.vehicles[p.target] : null;

    if (p.type === PROJ.homing && target?.alive && target.active) {
      const speed = p.v.len();
      a.copy(target.p).sub(p.p).norm();
      dir.copy(p.v).mul(1 / speed);
      const turn = 2.9 * dt;
      const ang = Math.acos(clamp(dir.dot(a), -1, 1));
      if (ang > 1e-3) {
        const k = Math.min(1, turn / ang);
        dir.mul(1 - k).addS(a, k).norm();
      }
      p.v.copy(dir).mul(speed);
    } else if (p.type === PROJ.tire || p.type === PROJ.rooster) {
      const hen = p.type === PROJ.rooster;
      if (target?.alive && target.active) {
        const want = Math.atan2(target.p.x - p.p.x, target.p.z - p.p.z);
        const cur = Math.atan2(p.v.x, p.v.z);
        const next = cur + clamp(wrapPi(want - cur), hen ? -5 * dt : -3.2 * dt, hen ? 5 * dt : 3.2 * dt);
        const sp = Math.min(hen ? 33 : 36, Math.hypot(p.v.x, p.v.z) + 16 * dt);
        p.v.x = Math.sin(next) * sp;
        p.v.z = Math.cos(next) * sp;
      }
      p.v.y -= RULES.gravity * dt;
      if (p.p.y < ground + 0.5) {
        p.p.y = ground + 0.5;
        p.v.y = hen ? 3.6 : Math.max(p.v.y * -0.35, 0); // ayam berlari sambil melompat
      }
    } else if (p.type === PROJ.mine || p.type === PROJ.barrel) {
      p.v.y -= RULES.gravity * dt;
      const rest = p.type === PROJ.mine ? 0.35 : 0.45;
      if (p.p.y <= ground + rest) {
        p.p.y = ground + rest;
        if (p.v.y < 0) p.v.y = p.type === PROJ.barrel && p.v.y < -2 ? -p.v.y * 0.4 : 0;
        const fr = Math.exp(-(p.type === PROJ.mine ? 6 : 0.9) * dt);
        p.v.x *= fr;
        p.v.z *= fr;
        p.grounded = true;
      }
    } else if (p.type === PROJ.durian) p.v.y -= RULES.gravity * dt;

    a.copy(p.p);
    b.copy(p.p).addS(p.v, dt);

    // kena kendaraan
    for (const o of this.vehicles) {
      if (!o.active || !o.alive) continue;
      if (o.id !== p.owner && this.sameTeam(p.owner, o)) continue;
      if (o.id === p.owner && (!armed || p.age < (p.type === PROJ.mine ? 1.6 : 0.8) || p.type === PROJ.homing || p.type === PROJ.tire || p.type === PROJ.rooster || p.type === PROJ.rocket)) continue;
      if (!armed) continue;
      const pad = p.type === PROJ.mine ? 0.9 : p.type === PROJ.tire || p.type === PROJ.barrel ? 0.55 : 0.3;
      if (bodyHit(o, a, b, pad, 3) >= 0) {
        this.explode(p, o.id);
        return false;
      }
    }
    // kena kendaraan warga; ranjau tetap menunggu musuh sungguhan
    if (armed && p.type !== PROJ.mine && this.civHit(a, b, 0.3)) {
      p.p.copy(a).addS(p.v, dt * this.civAt);
      this.explode(p, -1);
      return false;
    }
    // kena dunia
    if (p.type !== PROJ.mine || !p.grounded) {
      const k = this.arena.raycast(a, b, this.propAlive);
      if (k < 1) {
        const prop = this.arena.hitProp;
        if (p.type === PROJ.tire || p.type === PROJ.rooster || p.type === PROJ.barrel || p.type === PROJ.mine) {
          if (prop >= 0) {
            if (this.arena.props[prop].smash) this.breakProp(prop, p.owner, 10);
            else if (p.type === PROJ.rooster) {
              // ayam tidak menabrak tembok: melompat mundur lalu mencari jalan lain
              const s = this.rng.next() < 0.5 ? 1 : -1, vx = p.v.x;
              p.v.x = vx * -0.35 + p.v.z * 0.7 * s;
              p.v.z = p.v.z * -0.35 - vx * 0.7 * s;
              p.v.y = 9;
              b.copy(a);
            } else if (p.type === PROJ.tire) {
              p.p.copy(a).addS(p.v, dt * k);
              this.explode(p, -1);
              return false;
            } else {
              p.v.x *= -0.5;
              p.v.z *= -0.5;
              b.copy(a);
            }
          }
        } else {
          p.p.copy(a).addS(p.v, dt * k);
          if (prop >= 0) this.hitProp(prop, 30, p.owner);
          this.explode(p, -1);
          return false;
        }
      }
    }
    p.p.copy(b);
    if (p.type === PROJ.durian && p.p.y < ground + 0.3) {
      this.explode(p, -1);
      return false;
    }
    if (p.ttl <= 0) {
      if (p.type !== PROJ.mine) this.explode(p, -1);
      return false;
    }
    return true;
  }

  private explode(p: Projectile, direct: number): void {
    const s = SPLASH[p.type];
    this.emit(EV.explode, p.owner, p.type, s.radius, p.p);
    this.blast(p.p, s.radius, s.dmg, s.push, p.owner, direct, CAUSE_OF[p.type] ?? CAUSE.special);
  }

  private sameTeam(owner: number, o: Vehicle): boolean {
    return owner >= 0 && this.vehicles[owner].team === o.team;
  }

  /** Rongsokan: terpental, tergeletak, lalu tertarik ke kendaraan yang lewat dekat. */
  private stepScrap(p: Projectile, dt: number): boolean {
    const ground = this.arena.ground(p.p.x, p.p.z, p.p.y + 1);
    let near: Vehicle | null = null;
    let nd: number = SCRAP.pull;
    if (p.age > 0.7) {
      for (const o of this.vehicles) {
        if (!o.active || !o.alive || (this.waves && o.team === 1)) continue;
        const d = o.p.dist(p.p) - o.def.hl * 0.5;
        if (d < nd) { nd = d; near = o; }
      }
    }
    if (near) {
      if (nd < 1.5) {
        this.emit(EV.scrap, near.id, 0, SCRAP.value, p.p);
        return false;
      }
      a.copy(near.p).sub(p.p).norm();
      const k = 1 - Math.exp(-9 * dt);
      p.v.mul(1 - k).addS(a, k * (14 + Math.hypot(near.v.x, near.v.z)));
      p.p.addS(p.v, dt);
      p.p.y = Math.max(p.p.y, ground + 0.3);
      return true;
    }
    p.v.y -= RULES.gravity * dt;
    p.p.addS(p.v, dt);
    if (p.p.y <= ground + 0.3) {
      p.p.y = ground + 0.3;
      p.v.y = p.v.y < -2 ? -p.v.y * 0.42 : 0;
      const fr = Math.exp(-3.2 * dt);
      p.v.x *= fr;
      p.v.z *= fr;
    }
    return p.ttl > 0;
  }

  private dropScrap(v: Vehicle): void {
    this.scatter(v, v.boss ? SCRAP.bossDrop : this.waves ? SCRAP.drop - 1 : SCRAP.drop);
  }

  /** Kendaraan warga hancur: pengemudinya melompat keluar (di tampilan), muatannya berserakan, tangki meledak besar. */
  civDown(c: Civ, by: number): void {
    const v = c.v, at = v.p.clone(), tank = c.kind === KIND.tangki;
    this.emit(EV.civ, c.id, CIV_EV.dead, c.kind + (by + 1) * 8, at, v.v);
    if (by >= 0) this.vehicles[by].special = Math.min(100, this.vehicles[by].special + 8);
    this.scatter(v, CIVIL[c.kind].scrap);
    if (c.kind === KIND.motor) return;
    this.emit(EV.explode, Math.max(0, by), 100, tank ? 9.5 : 4.5, at);
    if (tank) this.blast(at, 9.5, 40, 17, by, -1, CAUSE.boom);
  }

  private scatter(v: Vehicle, n: number): void {
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2 + this.rng.range(0, 1), s = this.rng.range(3, 7);
      a.copy(v.p);
      a.y += 0.6;
      this.spawnProj(PROJ.scrap, -1, a, dir.set(Math.sin(t) * s + v.v.x * 0.25, this.rng.range(6, 11), Math.cos(t) * s + v.v.z * 0.25), SCRAP.ttl + i * 0.3);
    }
  }

  private blast(pos: V3, radius: number, dmg: number, push: number, owner: number, direct: number, cause: number): void {
    const c = pos.clone();
    const botScale = this.botDamage(owner) * (owner >= 0 ? this.vehicles[owner].def.dmg : 1);
    for (const o of this.vehicles) {
      if (!o.active || !o.alive || (o.id !== owner && this.sameTeam(owner, o))) continue;
      const dist = Math.max(0, o.p.dist(c) - o.def.hw);
      const reach = radius + o.def.hl * 0.4;
      if (o.id !== direct && dist > reach) continue;
      const k = o.id === direct ? 1 : 1 - (dist / reach) * 0.75;
      const self = o.id === owner ? 0.35 : 1;
      dir.copy(o.p).sub(c);
      dir.y = Math.max(dir.y, 0) + 1.2;
      dir.norm();
      const imp = (push * k) / Math.sqrt(o.def.mass);
      o.v.addS(dir, imp);
      o.w.x += this.rng.range(-1, 1) * imp * 0.18;
      o.w.z += this.rng.range(-1, 1) * imp * 0.18;
      this.damage(o, dmg * k * self * botScale, owner, c, cause);
    }
    this.traffic.blast(c, radius, dmg * botScale, push, owner);
    for (let i = 0; i < this.arena.props.length; i++) {
      const p = this.arena.props[i];
      if (p.hp <= 0 || !this.propAlive[i]) continue;
      if (Math.hypot(p.x - c.x, p.z - c.z) - Math.min(p.hx, p.hz) < radius && Math.abs(p.y - c.y) < 7) this.hitProp(i, dmg * 0.9, owner);
    }
  }

  private hitProp(i: number, dmg: number, owner: number): void {
    const p = this.arena.props[i];
    if (p.hp <= 0 || !this.propAlive[i]) return;
    this.propHp[i] -= dmg;
    if (this.propHp[i] <= 0) this.breakProp(i, owner, 8);
  }

  /** Warga membangun lagi yang sudah lama hancur, asal tidak ada yang parkir di situ. */
  private rebuild(dt: number): void {
    for (let i = 0; i < this.propAlive.length; i++) {
      if (this.propAlive[i] || (this.propT[i] -= dt) > 0) continue;
      const p = this.arena.props[i], r = Math.hypot(p.hx, p.hz) + 7;
      if (this.vehicles.some((v) => v.active && v.alive && Math.hypot(v.p.x - p.x, v.p.z - p.z) < r) || this.traffic.list.some((c) => c.on && Math.hypot(c.v.p.x - p.x, c.v.p.z - p.z) < r)) continue;
      this.propAlive[i] = 1;
      this.propHp[i] = p.hp;
    }
  }

  breakProp(i: number, owner: number, speed: number): void {
    if (!this.propAlive[i]) return;
    this.propAlive[i] = 0;
    const p = this.arena.props[i];
    this.propT[i] = (p.h > 5 ? 75 : p.explosive ? 50 : 40) + this.rng.range(0, 20);
    const at = new V3(p.x, p.y + 0.6, p.z);
    const by = owner >= 0 ? this.vehicles[owner].v : at;
    this.emit(EV.smash, i & 255, i >> 8, speed, at, by);
    if (p.explosive) {
      const big = p.kind === 'pump';
      this.emit(EV.explode, Math.max(0, owner), 100, big ? 9 : 6, at);
      this.blast(at, big ? 9 : 6, big ? 42 : 24, big ? 17 : 11, owner, -1, CAUSE.boom);
    }
  }

  damage(v: Vehicle, dmg: number, by: number, from: V3, cause: number = CAUSE.none): void {
    if (!v.alive || dmg <= 0 || this.phase !== 1) return;
    if (v.shieldT > 0) dmg *= 0.1;
    v.hp -= dmg;
    if (by >= 0 && by !== v.id) {
      v.lastHitBy = by;
      v.lastHitT = 6;
      const s = this.vehicles[by];
      s.special = Math.min(100, s.special + dmg * RULES.specialPerDamage * s.def.charge);
    }
    this.emit(EV.hit, v.id, by < 0 ? 255 : by, dmg, v.p, from);
    if (v.hp > 0) return;
    v.hp = 0;
    v.alive = false;
    v.respawnT = RULES.respawn;
    v.deaths++;
    const killer = by >= 0 && by !== v.id ? by : v.lastHitT > 0 ? v.lastHitBy : -1;
    if (killer >= 0) this.vehicles[killer].kills++;
    else v.kills = Math.max(0, v.kills - 1);
    this.emit(EV.kill, killer < 0 ? 255 : killer, v.id, cause, v.p, v.v);
    this.dropScrap(v);
    if (this.waves) this.waves.onDeath(v);
    else if (killer >= 0 && this.vehicles[killer].kills >= RULES.killGoal) this.finish();
  }

  private stepPickups(dt: number): void {
    for (let i = 0; i < this.pickupType.length; i++) {
      if (this.pickupT[i] > 0) {
        this.pickupT[i] -= dt;
        if (this.pickupT[i] <= 0) {
          this.pickupT[i] = 0;
          const r = this.rng.next();
          this.pickupType[i] = r < 0.28 ? 0 : r < 0.48 ? 1 : r < 0.66 ? 2 : r < 0.88 ? 3 : 4;
        }
        continue;
      }
      const k = this.arena.pickups[i];
      for (const v of this.vehicles) {
        if (!v.active || !v.alive || v.boss) continue;
        if (Math.hypot(v.p.x - k.x, v.p.z - k.z) > 1.6 + v.def.hl * 0.55 || Math.abs(v.p.y - v.def.ride - k.y) > 2.2) continue;
        const t = this.pickupType[i];
        if (t === PICKUP.repair) {
          if (v.hp >= v.def.hp) continue;
          v.hp = Math.min(v.def.hp, v.hp + RULES.repair);
        } else if (t === PICKUP.turbo) {
          v.turbo = 100;
          v.special = Math.min(100, v.special + 30);
        } else {
          if (v.ammo[t] >= WEAPONS[t].max) continue;
          v.ammo[t] = Math.min(WEAPONS[t].max + v.def.ammo, v.ammo[t] + WEAPONS[t].pickup);
        }
        this.pickupT[i] = RULES.pickupRespawn;
        this.emit(EV.pickup, v.id, t, 0, v.p);
        break;
      }
    }
  }
}

const la = new V3();
const lb = new V3();
/** Ruas garis a-b terhadap kotak bodi kendaraan (diperbesar pad): letak masuk 0-1, atau -1. len = panjang garis terjauh. */
function bodyHit(o: Vehicle, p0: V3, p1: V3, pad: number, len: number): number {
  const reach = o.def.hl + pad + 2 + len;
  if (Math.abs(o.p.x - p1.x) > reach || Math.abs(o.p.z - p1.z) > reach) return -1;
  o.q.invRot(la.copy(p0).sub(o.p), la);
  o.q.invRot(lb.copy(p1).sub(o.p), lb);
  const hx = o.def.hw + pad;
  const hy = o.def.hh + pad + 0.25;
  const hz = o.def.hl + pad;
  let t0 = 0;
  let t1 = 1;
  const ax: [number, number, number][] = [
    [la.x, lb.x - la.x, hx],
    [la.y, lb.y - la.y, hy],
    [la.z, lb.z - la.z, hz],
  ];
  for (const [s, d, h] of ax) {
    if (Math.abs(d) < 1e-7) {
      if (Math.abs(s) > h) return -1;
      continue;
    }
    const x = (-h - s) / d;
    const y = (h - s) / d;
    t0 = Math.max(t0, Math.min(x, y));
    t1 = Math.min(t1, Math.max(x, y));
    if (t0 > t1) return -1;
  }
  return t0;
}
