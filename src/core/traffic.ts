import type { VehicleDef } from './defs';
import { BTN, CAUSE, emptyCmd, EV } from './defs';
import { clamp, clamp01, V3, wrapPi } from './math';
import type { StepHooks } from './vehicle';
import { collideVehicles, stepVehicle, Vehicle } from './vehicle';
import type { World } from './world';

/** Jumlah kendaraan warga yang beredar. */
export const CIV_COUNT = 10;
/** Arti b di EV.civ. Saat hancur, v = jenis + 8 * (nomor pelaku + 1). */
export const CIV_EV = { dead: 0, hit: 1, horn: 2 } as const;
export const KIND = { mpv: 0, taksi: 1, motor: 2, box: 3, tangki: 4 } as const;

interface CivDef extends VehicleDef { cruise: number; scrap: number; weight: number; max: number }
const civ = (name: string, o: Pick<CivDef, 'mass' | 'hp' | 'hw' | 'hh' | 'hl' | 'ride' | 'wheelR' | 'wheelF' | 'wheelB' | 'cruise' | 'scrap' | 'weight' | 'max'>): CivDef => ({
  name, driver: '', blurb: '', special: 'tire', specialName: '', specialHint: '',
  accel: 14, maxSpeed: 20, turn: 2, grip: 6, pitch: 1, stats: { speed: 0, armor: 0, power: 0 }, dmg: 1, charge: 1, ammo: 0, scale: 1, wheelX: o.hw - 0.12, ...o,
});
/** Kendaraan warga: bukan petarung, tapi bisa ditabrak, dijarah, dan (untuk tangki) diledakkan di dekat musuh. */
export const CIVIL: readonly CivDef[] = [
  civ('Mobil keluarga', { mass: 1.4, hp: 42, hw: 0.88, hh: 0.84, hl: 2.15, ride: 0.94, wheelR: 0.34, wheelF: 1.36, wheelB: -1.34, cruise: 9.5, scrap: 1, weight: 0.3, max: 4 }),
  civ('Taksi', { mass: 1.3, hp: 38, hw: 0.87, hh: 0.74, hl: 2.25, ride: 0.84, wheelR: 0.33, wheelF: 1.38, wheelB: -1.36, cruise: 11, scrap: 1, weight: 0.2, max: 3 }),
  civ('Motor', { mass: 0.3, hp: 8, hw: 0.34, hh: 0.55, hl: 0.98, ride: 0.66, wheelR: 0.3, wheelF: 0.64, wheelB: -0.6, cruise: 12, scrap: 1, weight: 0.3, max: 3 }),
  civ('Mobil box', { mass: 2.3, hp: 70, hw: 1, hh: 1.22, hl: 2.75, ride: 1.28, wheelR: 0.42, wheelF: 1.85, wheelB: -1.6, cruise: 8.5, scrap: 5, weight: 0.12, max: 2 }),
  civ('Truk tangki', { mass: 3, hp: 62, hw: 1.1, hh: 1.3, hl: 3.35, ride: 1.38, wheelR: 0.48, wheelF: 2.3, wheelB: -1.9, cruise: 7.5, scrap: 2, weight: 0.08, max: 1 }),
];

// ---------- jaringan jalan ----------

const NODES: readonly (readonly [number, number])[] = [[0, 0], [0, 88.5], [88.5, 0], [0, -88.5], [-88.5, 0], [88.5, 88.5], [88.5, -88.5], [-88.5, -88.5], [-88.5, 88.5]];
const LINKS: readonly (readonly number[])[] = [[1, 2, 3, 4], [0, 5, 8], [0, 5, 6], [0, 6, 7], [0, 7, 8], [1, 2], [2, 3], [3, 4], [4, 1]];
const RING = 12; // jari-jari lintasan di bundaran
const TURN = 6; // jarak mulai belok dari simpul biasa
type Pt = { x: number; z: number };

const dirOf = (a: number, b: number): Pt => {
  const dx = NODES[b][0] - NODES[a][0], dz = NODES[b][1] - NODES[a][1], l = Math.hypot(dx, dz);
  return { x: dx / l, z: dz / l };
};
/** Lajur kiri: geser dari garis tengah. Jalan utama lebih lebar daripada jalan lingkar. */
const laneOf = (a: number, b: number): number => (a === 0 || b === 0 ? 2.7 : 2.2);
function lanePoint(a: number, b: number, end: boolean): Pt {
  const d = dirOf(a, b), o = laneOf(a, b), n = end ? b : a;
  const r = (n === 0 ? Math.sqrt(RING * RING - o * o) : TURN) * (end ? -1 : 1);
  return { x: NODES[n][0] + d.x * r + d.z * o, z: NODES[n][1] + d.z * r - d.x * o };
}
/** Titik-titik dari awal ruas a-b sampai tepat sebelum awal ruas b-c. */
function leg(a: number, b: number, c: number): Pt[] {
  const p0 = lanePoint(a, b, false), p1 = lanePoint(a, b, true), out = [p0, p1];
  if (b === 0) {
    const ea = Math.atan2(NODES[a][0], NODES[a][1]), ec = Math.atan2(NODES[c][0], NODES[c][1]), k = Math.asin(laneOf(a, 0) / RING);
    const from = ea - k;
    let turn = from - (ec + k);
    while (turn <= 0) turn += Math.PI * 2;
    const n = Math.max(2, Math.round(turn / 0.24));
    for (let i = 1; i < n; i++) { const t = from - (turn * i) / n; out.push({ x: Math.sin(t) * RING, z: Math.cos(t) * RING }); }
    return out;
  }
  const d1 = dirOf(a, b), d2 = dirOf(b, c), o1 = laneOf(a, b), o2 = laneOf(b, c), p2 = lanePoint(b, c, false);
  const straight = d1.x * d2.x + d1.z * d2.z > 0.5;
  const q: Pt = straight ? { x: (p1.x + p2.x) / 2, z: (p1.z + p2.z) / 2 } : { x: NODES[b][0] + d1.z * o1 + d2.z * o2, z: NODES[b][1] - d1.x * o1 - d2.x * o2 };
  for (let i = 1; i < 6; i++) {
    const t = i / 6, u = 1 - t;
    out.push({ x: u * u * p1.x + 2 * u * t * q.x + t * t * p2.x, z: u * u * p1.z + 2 * u * t * q.z + t * t * p2.z });
  }
  return out;
}

export type CivMode = 0 | 1 | 2; // tidak ada, di jalurnya, oleng setelah ditabrak

export class Civ {
  readonly v: Vehicle;
  kind = 0;
  mode: CivMode = 0;
  /** ganti tiap muncul, supaya tampilan tahu ini kendaraan baru */
  life = 0;
  goneT = 0;
  pts: Pt[] = [];
  /** jarak yang sudah ditempuh di ruas pertama pts */
  at = 0;
  a = 0; b = 0; c = 0;
  yaw = 0;
  speed = 0;
  /** geseran dari jalur: menyalip ke kanan, atau sisa jarak setelah oleng */
  side = 0;
  sideT = 0;
  off: Pt = { x: 0, z: 0 };
  blockT = 0;
  fearT = 0;
  looseT = 0;
  hornT = 0;
  hitBy = -1;
  constructor(readonly id: number) {
    this.v = new Vehicle(100 + id);
    this.v.team = -9;
  }
  get on(): boolean { return this.mode !== 0; }
}

const pos = { x: 0, z: 0, dx: 0, dz: 1 };
const fwd = new V3(), from = new V3(), tmp = new V3();
const BRAKE = { ...emptyCmd(), btn: BTN.handbrake };
const IDLE = emptyCmd();

/** Lalu lintas warga. Di jalurnya gerak ikut rel (murah); begitu ditabrak pindah ke fisika penuh, lalu kembali ke jalur. */
export class Traffic {
  readonly list: Civ[] = Array.from({ length: CIV_COUNT }, (_, i) => new Civ(i));
  /** Ruas yang ditutup, misalnya jalan tempat panggung menu berdiri */
  closed: readonly [number, number] | null = null;
  private life = 0;

  constructor(private w: World) {}

  reset(): void {
    for (const c of this.list) { c.mode = 0; c.goneT = 0; }
    for (const c of this.list) this.spawn(c, 20);
  }

  private links(n: number): number[] {
    const k = this.closed;
    return LINKS[n].filter((m) => !k || !((n === k[0] && m === k[1]) || (n === k[1] && m === k[0])));
  }
  private next(a: number, b: number): number {
    const o = this.links(b).filter((n) => n !== a);
    if (!o.length) return a;
    // bundaran lebih sering dipilih supaya pusat kota ramai
    return o.includes(0) && this.w.rng.next() < 0.6 ? 0 : this.w.rng.pick(o);
  }

  private pickKind(): number {
    const r = this.w.rng, room = CIVIL.map((d, i) => (this.list.filter((c) => c.on && c.kind === i).length < d.max ? d.weight : 0));
    let t = r.next() * room.reduce((a, b) => a + b, 0);
    for (let i = 0; i < room.length; i++) { t -= room[i]; if (t <= 0) return i; }
    return 0;
  }

  /** Munculkan di tengah ruas acak yang jauh dari para petarung, supaya tidak tiba-tiba ada di depan mata. */
  private spawn(c: Civ, clear: number): boolean {
    const r = this.w.rng;
    for (let k = 0; k < 8; k++) {
      const a = r.next() < 0.45 ? 0 : r.int(NODES.length), o = this.links(a);
      if (!o.length) continue;
      const b = r.pick(o), p0 = lanePoint(a, b, false), p1 = lanePoint(a, b, true), t = r.range(0.1, 0.85), x = p0.x + (p1.x - p0.x) * t, z = p0.z + (p1.z - p0.z) * t;
      if (this.w.vehicles.some((v) => v.active && v.alive && Math.hypot(v.p.x - x, v.p.z - z) < clear)) continue;
      if (this.list.some((q) => q !== c && q.on && Math.hypot(q.v.p.x - x, q.v.p.z - z) < 11)) continue;
      c.kind = this.pickKind();
      const d = CIVIL[c.kind], v = c.v;
      c.mode = 1; c.life = this.life = (this.life % 250) + 1;
      c.a = a; c.b = b; c.c = this.next(a, b);
      c.pts = leg(a, b, c.c);
      c.at = Math.hypot(x - p0.x, z - p0.z);
      c.yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      c.speed = d.cruise; c.side = c.sideT = c.blockT = c.fearT = c.looseT = c.hornT = 0; c.off = { x: 0, z: 0 }; c.hitBy = -1;
      v.def = d; v.defIdx = 0; v.hp = d.hp; v.active = v.alive = true; v.flipT = 0; v.slowT = 0; v.grounded = 4;
      this.place(c, 0);
      return true;
    }
    return false;
  }

  /** Titik di jalur sejauh d meter di depan posisi sekarang. */
  private ahead(c: Civ, d: number): typeof pos {
    let s = c.at + d;
    for (let i = 0; i < c.pts.length - 1; i++) {
      const p = c.pts[i], q = c.pts[i + 1], l = Math.hypot(q.x - p.x, q.z - p.z) || 1e-3;
      if (s <= l || i === c.pts.length - 2) {
        const t = s / l;
        pos.x = p.x + (q.x - p.x) * t; pos.z = p.z + (q.z - p.z) * t; pos.dx = (q.x - p.x) / l; pos.dz = (q.z - p.z) / l;
        return pos;
      }
      s -= l;
    }
    return pos;
  }

  /** Tempatkan di jalur, menempel ke permukaan jalan dan ikut miring di jembatan. */
  private place(c: Civ, dt: number): void {
    const v = c.v, d = v.def, arena = this.w.arena, p = this.ahead(c, 0);
    const x = p.x - p.dz * c.side + c.off.x, z = p.z + p.dx * c.side + c.off.z;
    const sx = Math.sin(c.yaw), sz = Math.cos(c.yaw), top = (v.p.y || 4) + 1.2, yf = arena.ground(x + sx * d.wheelF, z + sz * d.wheelF, top), yb = arena.ground(x + sx * d.wheelB, z + sz * d.wheelB, top);
    const pitch = -Math.atan2(yf - yb, d.wheelF - d.wheelB), y = (yf + yb) / 2 + d.ride;
    if (dt > 0) { v.v.set((x - v.p.x) / dt, clamp((y - v.p.y) / dt, -4, 4), (z - v.p.z) / dt); } else v.v.set(0, 0, 0);
    v.p.set(x, dt > 0 ? v.p.y + clamp(y - v.p.y, -6 * dt, 6 * dt) : y, z);
    const cy = Math.cos(c.yaw / 2), sy = Math.sin(c.yaw / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2);
    v.q.set(cy * sp, sy * cp, -sy * sp, cy * cp);
    v.w.set(0, 0, 0);
    v.fwdSpeed = Math.hypot(v.v.x, v.v.z);
  }

  step(dt: number): void {
    for (const c of this.list) {
      if (c.mode === 0) { c.goneT -= dt; if (c.goneT <= 0 && !this.spawn(c, 42)) c.goneT = 1; } else if (c.mode === 1) this.drive(c, dt); else this.slide(c, dt);
    }
    // tabrakan dengan petarung, lalu beruntun sesama warga
    for (const c of this.list) {
      if (!c.on) continue;
      for (const v of this.w.vehicles) if (v.active && v.alive) this.touch(v, c);
      if (c.mode === 2) for (const o of this.list) if (o !== c && o.on && (o.mode === 1 || o.id > c.id)) this.touch(c.v, o);
    }
  }

  private drive(c: Civ, dt: number): void {
    const v = c.v, d = CIVIL[c.kind], w = this.w;
    c.fearT = Math.max(0, c.fearT - dt);
    c.hornT = Math.max(0, c.hornT - dt);
    // pelan sebelum tikungan
    let p = this.ahead(c, 3.5 + c.speed * 0.25);
    const hx = p.x - (v.p.x - c.off.x) - 0, hz = p.z - (v.p.z - c.off.z), want0 = Math.atan2(hx, hz);
    p = this.ahead(c, 7 + c.speed * 0.5);
    const bend = Math.abs(wrapPi(Math.atan2(p.dx, p.dz) - c.yaw));
    let want = d.cruise * (c.fearT > 0 ? 1.55 : 1) * (1 - 0.45 * clamp01(bend / 1.1));
    // jaga jarak dengan siapa pun di depan
    const sx = Math.sin(c.yaw), sz = Math.cos(c.yaw);
    let blocked = false;
    const look = (o: Vehicle): void => {
      const dx = o.p.x - v.p.x, dz = o.p.z - v.p.z, al = dx * sx + dz * sz;
      if (al < 0.5 || al > 24 || Math.abs(o.p.y - v.p.y) > 3) return;
      const lat = Math.abs(dx * sz - dz * sx), yaw = o.q.yaw(), cs = Math.abs(Math.cos(yaw - c.yaw)), sn = Math.abs(Math.sin(yaw - c.yaw));
      if (lat > d.hw + o.def.hw * cs + o.def.hl * sn + 0.35) return;
      const gap = al - d.hl - (o.def.hl * cs + o.def.hw * sn), flow = Math.max(0, o.v.x * sx + o.v.z * sz);
      const lim = Math.max(0, (gap - 1.4) * 1.3) + flow * 0.8;
      if (lim < want) { want = lim; if (lim < 2.5) blocked = true; }
    };
    for (const o of w.vehicles) if (o.active && o.alive) look(o);
    for (const o of this.list) if (o !== c && o.on && !(c.blockT > 4 && o.mode === 1)) look(o.v);
    c.blockT = blocked ? c.blockT + dt : Math.max(0, c.blockT - dt * 2);
    if (blocked && c.blockT > 1 && c.hornT <= 0) { c.hornT = w.rng.range(2.2, 4.5); w.emit(EV.civ, c.id, CIV_EV.horn, c.kind, v.p); }
    // terhalang terlalu lama: menyalip lewat kanan
    if (c.blockT > 2.2 && c.sideT <= 0) c.sideT = 3.6;
    c.sideT = Math.max(0, c.sideT - dt);
    const side = c.sideT > 0 ? 3.1 : 0;
    c.side += clamp(side - c.side, -2.6 * dt, 2.6 * dt);
    if (c.sideT > 0 && want < 4) want = Math.max(want, c.blockT > 3 ? 3.2 : want);

    c.speed += clamp(want - c.speed, -17 * dt, 6 * dt);
    c.at += c.speed * dt;
    while (c.pts.length > 2) {
      const l = Math.hypot(c.pts[1].x - c.pts[0].x, c.pts[1].z - c.pts[0].z);
      if (c.at < l) break;
      c.at -= l;
      c.pts.shift();
      if (c.pts.length < 9) this.extend(c);
    }
    if (c.pts.length < 9) this.extend(c);
    // kembali ke jalur setelah oleng
    const ol = Math.hypot(c.off.x, c.off.z);
    if (ol > 1e-3) { const k = Math.max(0, ol - Math.max(1.2, c.speed * 0.45) * dt) / ol; c.off.x *= k; c.off.z *= k; }
    const turn = clamp(wrapPi(want0 - c.yaw), -1, 1) * Math.min(1, 7 * dt);
    c.yaw = wrapPi(c.yaw + clamp(turn, -2.8 * dt, 2.8 * dt));
    v.steer = clamp(-wrapPi(want0 - c.yaw) * 1.6, -1, 1);
    v.throttle = want < c.speed - 0.5 ? -1 : 0.5;
    this.place(c, dt);
  }

  private extend(c: Civ): void {
    const a = c.b, b = c.c;
    c.a = a; c.b = b; c.c = this.next(a, b);
    c.pts.push(...leg(a, b, c.c));
  }

  private readonly hooks: StepHooks = {
    smash: (i, _v, speed) => this.w.breakProp(i, -1, speed),
    bump: (v, speed, x, y, z) => {
      this.w.emit(EV.clang, 255, 255, speed, tmp.set(x, y, z));
      this.hurt(this.list[v.id - 100], speed * 0.5, -1, tmp);
    },
    land: () => undefined,
  };

  /** Oleng: fisika penuh tanpa pengemudi sampai berhenti, lalu kembali ke jalur kalau masih layak jalan. */
  private slide(c: Civ, dt: number): void {
    const v = c.v;
    c.looseT += dt;
    stepVehicle(v, c.looseT < 1.3 ? BRAKE : IDLE, this.w.arena, this.w.propAlive, dt, this.hooks);
    if (c.mode !== 2) return;
    v.v.x *= Math.exp(-0.9 * dt); v.v.z *= Math.exp(-0.9 * dt);
    if (c.looseT < 1.1 || Math.hypot(v.v.x, v.v.z) > 2.2) { if (c.looseT > 9) this.gone(c); return; }
    v.q.up(tmp);
    if (tmp.y < 0.8) { if (c.looseT > 9) this.gone(c); return; }
    // cari titik jalur terdekat di ruas yang sedang ditempuh
    let best = 1e9, bi = 0, bt = 0;
    for (let i = 0; i < c.pts.length - 1; i++) {
      const p = c.pts[i], q = c.pts[i + 1], dx = q.x - p.x, dz = q.z - p.z, l2 = dx * dx + dz * dz || 1, t = clamp01(((v.p.x - p.x) * dx + (v.p.z - p.z) * dz) / l2);
      const dd = Math.hypot(p.x + dx * t - v.p.x, p.z + dz * t - v.p.z);
      if (dd < best) { best = dd; bi = i; bt = t * Math.sqrt(l2); }
    }
    if (best > 15 || this.w.arena.zone(v.p.x, v.p.z) === 'river') { this.gone(c); return; }
    c.pts.splice(0, bi);
    c.at = bt;
    c.side = c.sideT = c.blockT = 0;
    c.off = { x: 0, z: 0 };
    const p = this.ahead(c, 0);
    c.off = { x: v.p.x - p.x, z: v.p.z - p.z };
    c.yaw = v.q.yaw();
    c.speed = 1;
    c.fearT = 6;
    c.mode = 1;
  }

  /** Mogok di tempat yang tidak bisa dilewati: dijemput derek saat tidak ada yang dekat, kalau ada tunggu dulu. */
  private gone(c: Civ): void {
    if (this.w.vehicles.some((v) => v.active && v.alive && !v.isBot && v.p.dist(c.v.p) < 40) && c.looseT < 25) return;
    c.mode = 0;
    c.goneT = this.w.rng.range(3, 7);
  }

  private loosen(c: Civ): void {
    if (c.mode !== 1) { c.looseT = Math.min(c.looseT, 0.4); return; }
    c.mode = 2;
    c.looseT = 0;
  }

  private touch(a: Vehicle, c: Civ): void {
    const b = c.v, r = a.def.hl + b.def.hl + 1;
    if (Math.abs(a.p.x - b.p.x) > r || Math.abs(a.p.z - b.p.z) > r) return;
    const x = b.v.x, z = b.v.z, ax = b.p.x, az = b.p.z, fighter = a.id < 100;
    let hit = 0;
    collideVehicles(a, b, (_a, _b, speed, px, py, pz) => { hit = speed; from.set(px, py, pz); });
    const dv = Math.hypot(b.v.x - x, b.v.z - z);
    if (dv < 0.4 && hit === 0) {
      // senggolan halus: kendaraan di rel tetap di rel
      if (c.mode === 1) { c.off.x += b.p.x - ax; c.off.z += b.p.z - az; }
      return;
    }
    if (c.kind === KIND.motor && dv > 1.2) { this.hurt(c, 99, fighter ? a.id : -1, a.p); return; }
    this.loosen(c);
    if (!hit) return;
    this.w.emit(EV.clang, fighter ? a.id : 255, 255, hit, from);
    const m = Math.sqrt(a.def.mass / b.def.mass);
    this.hurt(c, (hit - 5) * 2 * clamp(m, 0.6, 1.7), fighter ? a.id : c.hitBy, from);
    if (fighter && hit > 11) this.w.damage(a, (hit - 10) * 0.28 * Math.min(1.2, 1 / m), -1, from, CAUSE.crash);
  }

  /** Dorong semua warga di sekitar titik; dipakai ledakan dan jurus. */
  shove(at: V3, radius: number, push: number, lift: number): void {
    for (const c of this.list) {
      if (!c.on) continue;
      const v = c.v, dist = Math.max(0, v.p.dist(at) - v.def.hw);
      if (dist > radius) continue;
      fwd.copy(v.p).sub(at);
      fwd.y = 0;
      fwd.norm();
      const k = (1 - (dist / radius) * 0.7) / Math.sqrt(v.def.mass);
      this.loosen(c);
      v.v.addS(fwd, push * k);
      v.v.y += lift * k;
      v.w.x += fwd.z * lift * k * 0.3;
      v.w.z -= fwd.x * lift * k * 0.3;
      v.w.y += this.w.rng.range(-1, 1) * push * k * 0.12;
    }
  }

  blast(at: V3, radius: number, dmg: number, push: number, owner: number): void {
    const near = this.list.filter((c) => c.on && c.v.p.dist(at) - c.v.def.hl * 0.6 < radius + 0.6);
    this.shove(at, radius + 1, push * 0.9, push * 0.5);
    for (const c of near) {
      const k = 1 - clamp01((c.v.p.dist(at) - c.v.def.hl * 0.6) / (radius + 0.6)) * 0.7;
      this.hurt(c, dmg * k * 1.25, owner, at);
    }
  }

  hurt(c: Civ, dmg: number, by: number, at: V3): void {
    if (!c.on || dmg <= 0) return;
    const v = c.v;
    v.hp -= dmg;
    c.fearT = 5;
    if (by >= 0) c.hitBy = by;
    if (v.hp > 0) { this.w.emit(EV.civ, c.id, CIV_EV.hit, Math.min(60, dmg), v.p, at); return; }
    c.mode = 0;
    c.goneT = this.w.rng.range(8, 15);
    this.w.civDown(c, c.hitBy);
  }
}
