import { BOSS_NAMES, BOT_NAMES, COMMON, EV, tune, VEHICLES, WAVE } from './defs';
import { V3 } from './math';
import type { Vehicle } from './vehicle';
import type { World } from './world';

export interface Foe { def: number; hp: number; dmg: number; scale: number; boss: boolean; name: string }

/** Jumlah musuh yang boleh ada di arena sekaligus. */
export const crowd = (n: number): number => Math.min(WAVE.maxFoes, 2 + Math.floor((n - 1) / 3));
export const isBoss = (n: number): boolean => n % WAVE.boss === 0;

const zero = new V3();

/** Mode Bertahan: satu pemain lawan gelombang musuh yang makin banyak dan makin keras. */
export class Waves {
  n = 0;
  /** Sisa waktu jeda sebelum gelombang berikutnya; 0 = sedang bertempur */
  restT: number = WAVE.first;
  lives: number = WAVE.lives;
  /** Musuh yang belum masuk arena */
  queue: Foe[] = [];
  total = 0;
  private spawnT = 0;
  private endT = 0;

  constructor(private w: World) {}

  reset(): void {
    this.n = 0;
    this.restT = WAVE.first;
    this.lives = WAVE.lives;
    this.queue = [];
    this.endT = 0;
    for (const v of this.w.vehicles) if (v.isBot && v.id) v.active = false;
  }

  /** Musuh yang masih hidup di arena. */
  get alive(): number {
    let k = 0;
    for (const v of this.w.vehicles) if (v.team === 1 && v.active && v.alive) k++;
    return k;
  }
  get left(): number { return this.alive + this.queue.length; }
  get boss(): Vehicle | null { return this.w.vehicles.find((v) => v.boss && v.active && v.alive) ?? null; }

  mayRespawn(v: Vehicle): boolean { return !v.isBot || v.team === 0 ? this.lives > 0 : false; }

  plan(n: number): Foe[] {
    const r = this.w.rng, out: Foe[] = [];
    const hp = Math.min(1.25, 0.32 + n * 0.05), dmg = Math.min(1.25, 0.34 + n * 0.05);
    const pool = n < 4 ? COMMON : VEHICLES.length;
    const names = [...BOT_NAMES];
    const add = (boss: boolean): void => {
      if (boss) {
        const k = (n / WAVE.boss - 1) % BOSS_NAMES.length;
        out.push({ def: [2, 3, 6, 0, 4][k], hp: 1.7 + n * 0.1, dmg: dmg * 1.25, scale: 1.3, boss, name: BOSS_NAMES[k] });
        return;
      }
      if (!names.length) names.push(...BOT_NAMES);
      out.push({ def: r.int(pool), hp, dmg, scale: 1, boss, name: names.splice(r.int(names.length), 1)[0] });
    };
    if (isBoss(n)) add(true);
    const count = isBoss(n) ? Math.min(8, Math.floor(n * 0.5)) : Math.min(14, 3 + Math.floor((n - 1) * 0.75));
    for (let i = 0; i < count; i++) add(false);
    return out;
  }

  private begin(): void {
    this.n++;
    this.queue = this.plan(this.n);
    this.total = this.queue.length;
    this.restT = 0;
    this.spawnT = 0;
    this.w.emit(EV.wave, this.n, isBoss(this.n) ? 2 : 0, Math.min(60, this.total), zero);
  }

  private enter(f: Foe): void {
    const v = this.w.vehicles.find((x) => x.id > 0 && !x.active);
    if (!v) return;
    this.queue.shift();
    this.w.addPlayer(v.id, f.name, f.def, true);
    v.team = 1;
    v.boss = f.boss;
    v.setDef(f.def, tune(VEHICLES[f.def], { hp: f.hp, dmg: f.dmg, scale: f.scale }));
    v.special = f.boss ? 60 : 10;
    v.hp = v.def.hp;
    this.w.respawn(v);
    v.shieldT = 1;
  }

  onDeath(v: Vehicle): void {
    if (v.team === 1) { v.respawnT = 1; return; }
    v.respawnT = WAVE.respawn;
    this.lives--;
    if (this.lives <= 0) this.endT = 2.2;
  }

  step(dt: number): void {
    if (this.endT > 0) {
      this.endT -= dt;
      if (this.endT <= 0) this.w.finish();
      return;
    }
    if (this.restT > 0) {
      this.restT -= dt;
      if (this.restT <= 0) this.begin();
      return;
    }
    this.spawnT -= dt;
    if (this.queue.length && this.spawnT <= 0 && this.alive < crowd(this.n)) {
      this.spawnT = 1.1;
      this.enter(this.queue[0]);
    }
    if (this.left === 0) this.clear();
  }

  /** Gelombang beres: bodi diperbaiki sebagian, amunisi ditambah, bos memberi nyawa. */
  private clear(): void {
    const w = this.w;
    this.restT = WAVE.rest;
    for (const v of w.vehicles) {
      if (!v.active || v.team === 1 || !v.alive) continue;
      v.hp = Math.min(v.def.hp, v.hp + v.def.hp * 0.45);
      v.turbo = 100;
      v.ammo[0] += 2;
      v.ammo[1] += 1;
    }
    if (isBoss(this.n)) this.lives = Math.min(WAVE.lives, this.lives + 1);
    w.emit(EV.wave, this.n, 1, 0, zero);
  }
}
