import type { InputCmd, SimEvent } from '../core/defs';
import { MAX_PLAYERS, packAxis, WEAPONS } from '../core/defs';
import { clamp, Q4, V3 } from '../core/math';
import type { Vehicle } from '../core/vehicle';
import { CIV_COUNT } from '../core/traffic';
import type { World } from '../core/world';

// Kontrol memakai JSON (jarang), gerakan memakai biner (30-60x per detik).
export const PROTOCOL = 3;
export const SNAP_EVERY = 2; // tiap 2 langkah simulasi = 30 Hz
export const MAX_CMDS = 24;

export type ClientMsg =
  | { t: 'create'; v: number; name: string; def: number; level: number }
  | { t: 'join'; v: number; name: string; def: number; code: string; token?: string }
  | { t: 'quick'; v: number; name: string; def: number }
  | { t: 'def'; def: number }
  | { t: 'bye' }
  | { t: 'ping'; n: number };

export interface RosterEntry {
  id: number;
  name: string;
  def: number;
  bot: boolean;
}
export type ServerMsg =
  | { t: 'welcome'; id: number; code: string; token: string; batch?: number }
  | { t: 'roster'; players: RosterEntry[] }
  | { t: 'err'; msg: string }
  | { t: 'pong'; n: number };

class Writer {
  private b = new DataView(new ArrayBuffer(8192));
  o = 0;
  u8(v: number): void { this.b.setUint8(this.o++, v); }
  i8(v: number): void { this.b.setInt8(this.o++, v); }
  u16(v: number): void { this.b.setUint16(this.o, v, true); this.o += 2; }
  i16(v: number): void { this.b.setInt16(this.o, clamp(Math.round(v), -32767, 32767), true); this.o += 2; }
  u32(v: number): void { this.b.setUint32(this.o, v >>> 0, true); this.o += 4; }
  f32(v: number): void { this.b.setFloat32(this.o, v, true); this.o += 4; }
  bytes(): Uint8Array { return new Uint8Array(this.b.buffer, 0, this.o).slice(); }
}
class Reader {
  o = 0;
  constructor(private b: DataView) {}
  u8(): number { return this.b.getUint8(this.o++); }
  i8(): number { return this.b.getInt8(this.o++); }
  u16(): number { const v = this.b.getUint16(this.o, true); this.o += 2; return v; }
  i16(): number { const v = this.b.getInt16(this.o, true); this.o += 2; return v; }
  u32(): number { const v = this.b.getUint32(this.o, true); this.o += 4; return v; }
  f32(): number { const v = this.b.getFloat32(this.o, true); this.o += 4; return v; }
  get left(): number { return this.b.byteLength - this.o; }
}

// ---------- input ----------

export function encodeInputs(firstSeq: number, cmds: readonly InputCmd[]): Uint8Array {
  const w = new Writer();
  w.u8(1);
  w.u32(firstSeq);
  w.u8(cmds.length);
  for (const c of cmds) {
    w.i8(packAxis(c.steer));
    w.i8(packAxis(c.throttle));
    w.u8(c.btn & 255);
    w.u8(c.weapon & 255);
  }
  return w.bytes();
}

export function decodeInputs(data: Uint8Array): { seq: number; cmds: InputCmd[] } | null {
  if (data.byteLength < 6) return null;
  const r = new Reader(new DataView(data.buffer, data.byteOffset, data.byteLength));
  if (r.u8() !== 1) return null;
  const seq = r.u32();
  const n = r.u8();
  if (n > MAX_CMDS || r.left < n * 4) return null;
  const cmds: InputCmd[] = [];
  for (let i = 0; i < n; i++) {
    const steer = Math.max(-127, r.i8()) / 127;
    const throttle = Math.max(-127, r.i8()) / 127;
    const btn = r.u8();
    const weapon = r.u8();
    cmds.push({ steer, throttle, btn, weapon: weapon < WEAPONS.length ? weapon : 0 });
  }
  return { seq, cmds };
}

// ---------- snapshot ----------

export interface VehicleSnap {
  id: number;
  flags: number;
  def: number;
  p: V3;
  v: V3;
  q: Q4;
  w: V3;
  steer: number;
  throttle: number;
  hp: number;
  turbo: number;
  special: number;
  heat: number;
  ammo: number[];
  weapon: number;
  respawnT: number;
  shieldT: number;
  slowT: number;
  flipT: number;
  kills: number;
  deaths: number;
  lockId: number;
  fwdSpeed: number;
  slip: number;
}
export interface CivSnap { id: number; kind: number; life: number; p: V3; q: Q4; vx: number; vz: number; steer: number }
export interface Snapshot {
  tick: number;
  ack: number;
  phase: number;
  phaseT: number;
  winner: number;
  vehicles: VehicleSnap[];
  projectiles: { id: number; type: number; owner: number; p: V3; v: V3 }[];
  civs: CivSnap[];
  props: Uint8Array;
  pickups: Uint8Array;
  events: SimEvent[];
}

const F = { alive: 1, bot: 2, over: 4, turbo: 8, smoke: 16, ground: 32, vortex: 64 } as const;
const byId = (n: number): number => (n < 0 ? 255 : n);

/** Bagian yang sama untuk semua klien; ack ditulis belakangan lewat patchAck. */
export function encodeSnapshot(w: World, events: readonly SimEvent[]): Uint8Array {
  const b = new Writer();
  b.u8(2);
  b.u32(0); // ack
  b.u32(w.tick);
  b.u8(w.phase);
  b.f32(w.phaseT);
  b.u8(byId(w.winner));
  const act = w.vehicles.filter((v) => v.active);
  b.u8(act.length);
  for (const v of act) {
    b.u8(v.id);
    b.u8((v.alive ? F.alive : 0) | (v.isBot ? F.bot : 0) | (v.overheated ? F.over : 0) | (v.turboOn ? F.turbo : 0) | (v.smokeT > 0 ? F.smoke : 0) | (v.grounded > 1 ? F.ground : 0) | (v.vortexT > 0 ? F.vortex : 0));
    b.u8(v.defIdx);
    b.f32(v.p.x); b.f32(v.p.y); b.f32(v.p.z);
    b.i16(v.v.x * 200); b.i16(v.v.y * 200); b.i16(v.v.z * 200);
    b.i16(v.q.x * 32767); b.i16(v.q.y * 32767); b.i16(v.q.z * 32767); b.i16(v.q.w * 32767);
    b.i16(v.w.x * 2000); b.i16(v.w.y * 2000); b.i16(v.w.z * 2000);
    b.i8(packAxis(v.steer)); b.i8(packAxis(v.throttle));
    b.u16(Math.max(0, Math.round(v.hp * 20)));
    b.u16(Math.round(v.turbo * 200)); b.u8(Math.round(v.special * 2)); b.u8(Math.round(v.heat * 255));
    b.u8(v.ammo[0]); b.u8(v.ammo[1]); b.u8(v.ammo[2]); b.u8(v.weapon);
    b.u8(clamp(Math.round(v.respawnT * 40), 0, 255)); b.u8(clamp(Math.round(v.shieldT * 40), 0, 255));
    b.u8(clamp(Math.round(v.slowT * 60), 0, 255)); b.u8(clamp(Math.round(v.flipT * 100), 0, 255));
    b.u8(Math.min(255, v.kills)); b.u8(Math.min(255, v.deaths)); b.u8(byId(v.lockId));
    b.i16(v.fwdSpeed * 200); b.i16(v.slip * 200);
  }
  const pr = w.projectiles.slice(-80);
  b.u8(pr.length);
  for (const p of pr) {
    b.u16(p.id); b.u8(p.type); b.u8(byId(p.owner));
    b.i16(p.p.x * 100); b.i16(p.p.y * 100); b.i16(p.p.z * 100);
    b.i16(p.v.x * 200); b.i16(p.v.y * 200); b.i16(p.v.z * 200);
  }
  const civ = w.traffic.list.filter((c) => c.on);
  b.u8(civ.length);
  for (const c of civ) {
    const v = c.v;
    b.u8(c.id | (c.kind << 4)); b.u8(c.life);
    b.i16(v.p.x * 100); b.i16(v.p.y * 100); b.i16(v.p.z * 100);
    b.i16(v.q.x * 32767); b.i16(v.q.y * 32767); b.i16(v.q.z * 32767); b.i16(v.q.w * 32767);
    b.i8(clamp(Math.round(v.v.x * 3), -127, 127)); b.i8(clamp(Math.round(v.v.z * 3), -127, 127)); b.i8(packAxis(v.steer));
  }
  b.u16(w.propAlive.length);
  for (let i = 0; i < w.propAlive.length; i += 8) {
    let m = 0;
    for (let k = 0; k < 8; k++) if (w.propAlive[i + k]) m |= 1 << k;
    b.u8(m);
  }
  b.u8(w.pickupType.length);
  for (let i = 0; i < w.pickupType.length; i++) b.u8(w.pickupType[i] | (w.pickupT[i] > 0 ? 0 : 128));
  const ev = events.slice(0, 120);
  b.u8(ev.length);
  for (const e of ev) {
    b.u8(e.t); b.u8(e.a); b.u8(e.b); b.u8(clamp(Math.round(e.v * 4), 0, 255));
    b.i16(e.x * 100); b.i16(e.y * 100); b.i16(e.z * 100);
    b.i16(e.x2 * 100); b.i16(e.y2 * 100); b.i16(e.z2 * 100);
  }
  return b.bytes();
}

export function patchAck(snap: Uint8Array, ack: number): Uint8Array {
  const c = snap.slice();
  new DataView(c.buffer).setUint32(1, ack >>> 0, true);
  return c;
}

export function decodeSnapshot(buf: ArrayBuffer, offset = 0, length = buf.byteLength): Snapshot | null {
  const r = new Reader(new DataView(buf, offset, length));
  if (r.u8() !== 2) return null;
  const ack = r.u32();
  const tick = r.u32();
  const phase = r.u8();
  const phaseT = r.f32();
  const win = r.u8();
  const vehicles: VehicleSnap[] = [];
  const n = Math.min(r.u8(), MAX_PLAYERS);
  for (let i = 0; i < n; i++) {
    vehicles.push({
      id: r.u8(), flags: r.u8(), def: r.u8(),
      p: new V3(r.f32(), r.f32(), r.f32()),
      v: new V3(r.i16() / 200, r.i16() / 200, r.i16() / 200),
      q: new Q4().set(r.i16() / 32767, r.i16() / 32767, r.i16() / 32767, r.i16() / 32767).norm(),
      w: new V3(r.i16() / 2000, r.i16() / 2000, r.i16() / 2000),
      steer: r.i8() / 127, throttle: r.i8() / 127,
      hp: r.u16() / 20, turbo: r.u16() / 200, special: r.u8() / 2, heat: r.u8() / 255,
      ammo: [r.u8(), r.u8(), r.u8()], weapon: r.u8(),
      respawnT: r.u8() / 40, shieldT: r.u8() / 40, slowT: r.u8() / 60, flipT: r.u8() / 100,
      kills: r.u8(), deaths: r.u8(), lockId: r.u8(),
      fwdSpeed: r.i16() / 200, slip: r.i16() / 200,
    });
  }
  const projectiles: Snapshot['projectiles'] = [];
  const np = r.u8();
  for (let i = 0; i < np; i++) {
    projectiles.push({
      id: r.u16(), type: r.u8(), owner: r.u8(),
      p: new V3(r.i16() / 100, r.i16() / 100, r.i16() / 100),
      v: new V3(r.i16() / 200, r.i16() / 200, r.i16() / 200),
    });
  }
  const civs: CivSnap[] = [];
  const nc = Math.min(r.u8(), CIV_COUNT);
  for (let i = 0; i < nc; i++) {
    const k = r.u8();
    civs.push({
      id: k & 15, kind: k >> 4, life: r.u8(),
      p: new V3(r.i16() / 100, r.i16() / 100, r.i16() / 100),
      q: new Q4().set(r.i16() / 32767, r.i16() / 32767, r.i16() / 32767, r.i16() / 32767).norm(),
      vx: r.i8() / 3, vz: r.i8() / 3, steer: r.i8() / 127,
    });
  }
  const nProps = r.u16();
  const props = new Uint8Array(nProps);
  for (let i = 0; i < nProps; i += 8) {
    const m = r.u8();
    for (let k = 0; k < 8 && i + k < nProps; k++) props[i + k] = (m >> k) & 1;
  }
  const pickups = new Uint8Array(r.u8());
  for (let i = 0; i < pickups.length; i++) pickups[i] = r.u8();
  const events: SimEvent[] = [];
  const ne = r.u8();
  for (let i = 0; i < ne; i++) {
    events.push({
      t: r.u8(), a: r.u8(), b: r.u8(), v: r.u8() / 4,
      x: r.i16() / 100, y: r.i16() / 100, z: r.i16() / 100,
      x2: r.i16() / 100, y2: r.i16() / 100, z2: r.i16() / 100,
    });
  }
  return { tick, ack, phase, phaseT, winner: win === 255 ? -1 : win, vehicles, projectiles, civs, props, pickups, events };
}

/** Salin keadaan non-gerak dari snapshot ke kendaraan lokal. */
export function applyStats(v: Vehicle, s: VehicleSnap): void {
  v.active = true;
  if (v.defIdx !== s.def || v.def === undefined) v.setDef(s.def);
  v.alive = (s.flags & F.alive) !== 0;
  v.isBot = (s.flags & F.bot) !== 0;
  v.overheated = (s.flags & F.over) !== 0;
  v.smokeT = s.flags & F.smoke ? 1 : 0;
  v.vortexT = s.flags & F.vortex ? 1 : 0;
  v.hp = s.hp;
  v.special = s.special;
  v.heat = s.heat;
  v.ammo = s.ammo;
  v.respawnT = s.respawnT;
  v.shieldT = s.shieldT;
  v.kills = s.kills;
  v.deaths = s.deaths;
  v.lockId = s.lockId === 255 ? -1 : s.lockId;
}
export function applyMotion(v: Vehicle, s: VehicleSnap): void {
  v.p.copy(s.p);
  v.v.copy(s.v);
  v.q.copy(s.q);
  v.w.copy(s.w);
  v.steer = s.steer;
  v.throttle = s.throttle;
  v.turbo = s.turbo;
  v.slowT = s.slowT;
  v.flipT = s.flipT;
  v.fwdSpeed = s.fwdSpeed;
  v.slip = s.slip;
  v.turboOn = (s.flags & F.turbo) !== 0;
  v.grounded = s.flags & F.ground ? 4 : 0;
  v.airT = s.flags & F.ground ? 0 : v.airT;
}
