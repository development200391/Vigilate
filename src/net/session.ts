import { Arena } from '../core/arena';
import type { InputCmd, Kit, SimEvent } from '../core/defs';
import { DT, quantize } from '../core/defs';
import { Q4, V3 } from '../core/math';
import { stepVehicle } from '../core/vehicle';
import type { Projectile } from '../core/world';
import { World } from '../core/world';
import type { ClientMsg, ServerMsg, Snapshot } from './protocol';
import { applyMotion, applyStats, decodeSnapshot, encodeInputs, PROTOCOL } from './protocol';

export interface Pose {
  p: V3;
  q: Q4;
}

/** Satu pertandingan dari sudut pandang tampilan. Offline dan online memakai antarmuka yang sama. */
export interface Session {
  readonly world: World;
  readonly localId: number;
  readonly online: boolean;
  readonly poses: Pose[];
  update(dt: number, input: InputCmd): void;
  takeEvents(): SimEvent[];
  dispose(): void;
}

const makePoses = (w: World): Pose[] => w.vehicles.map((v) => ({ p: v.p.clone(), q: new Q4().copy(v.q) }));

export class LocalSession implements Session {
  readonly online = false;
  readonly world: World;
  readonly localId: number;
  readonly poses: Pose[];
  private prev: Pose[];
  private acc = 0;
  private inputs: (InputCmd | null)[];

  constructor(opts: { seed: number; arena: Arena; def: number; name: string; difficulty: number; bots: number; spectate?: boolean; kit?: Kit; waves?: boolean }) {
    this.world = new World(opts.seed, opts.arena);
    this.world.difficulty = opts.difficulty;
    this.localId = 0;
    this.world.addPlayer(0, opts.name, opts.def, opts.spectate === true, opts.kit);
    if (opts.waves) this.world.startWaves();
    else {
      this.world.fillBots(opts.bots + 1);
      this.world.startMatch();
    }
    this.poses = makePoses(this.world);
    this.prev = makePoses(this.world);
    this.inputs = this.world.vehicles.map(() => null);
  }

  update(dt: number, input: InputCmd): void {
    this.acc += Math.min(dt, 0.1);
    this.inputs[this.localId] = input;
    while (this.acc >= DT) {
      this.acc -= DT;
      this.world.vehicles.forEach((v, i) => {
        this.prev[i].p.copy(v.p);
        this.prev[i].q.copy(v.q);
      });
      this.world.step(this.inputs);
    }
    const k = this.acc / DT;
    this.world.vehicles.forEach((v, i) => blend(this.poses[i], this.prev[i], v, k));
  }

  takeEvents(): SimEvent[] {
    const e = this.world.events;
    this.world.events = [];
    return e;
  }
  dispose(): void {}
}

function blend(out: Pose, a: Pose, b: Pose, k: number): void {
  if (a.p.dist(b.p) > 6) {
    out.p.copy(b.p);
    out.q.copy(b.q);
    return;
  }
  out.p.set(a.p.x + (b.p.x - a.p.x) * k, a.p.y + (b.p.y - a.p.y) * k, a.p.z + (b.p.z - a.p.z) * k);
  out.q.copy(a.q).nlerp(b.q, k);
}

export interface SocketLike {
  binaryType: string;
  readyState: number;
  send(data: string | Uint8Array<ArrayBuffer>): void;
  close(): void;
  onopen: ((e: never) => void) | null;
  onmessage: ((e: { data: unknown }) => void) | null;
  onclose: ((e: never) => void) | null;
  onerror: ((e: never) => void) | null;
}

export type JoinMode = { mode: 'create'; level: number } | { mode: 'join'; code: string } | { mode: 'quick' };

const DELAY = 0.1; // kendaraan lain ditampilkan sedikit di masa lalu supaya mulus

export class NetSession implements Session {
  readonly online = true;
  readonly world: World;
  localId = -1;
  code = '';
  ping = 0;
  closed = false;
  readonly poses: Pose[];
  onReady: (() => void) | null = null;
  onClose: ((msg: string) => void) | null = null;
  /** Koreksi prediksi terakhir dalam meter, untuk diagnosa. */
  lastError = 0;

  private snaps: Snapshot[] = [];
  private events: SimEvent[] = [];
  private pending: { seq: number; cmd: InputCmd }[] = [];
  private outbox: InputCmd[] = [];
  private seq = 0;
  private acc = 0;
  private clock = 0;
  private offset = NaN; // waktu server - jam lokal
  private prev: Pose = { p: new V3(), q: new Q4() };
  private readonly err = new V3();
  private errMsg = '';
  private pingT = 0;
  private lastSnapAt = 0;
  private wasAlive = false;
  private names = new Map<number, string>();

  constructor(private ws: SocketLike, arena: Arena, name: string, def: number, join: JoinMode) {
    this.world = new World(1, arena);
    this.poses = makePoses(this.world);
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => {
      const base = { v: PROTOCOL, name, def };
      if (join.mode === 'create') this.send({ t: 'create', ...base, level: join.level });
      else if (join.mode === 'join') this.send({ t: 'join', ...base, code: join.code });
      else this.send({ t: 'quick', ...base });
    };
    ws.onmessage = (e) => this.receive(e.data);
    ws.onclose = () => this.end(this.errMsg || (this.localId < 0 ? 'Server tidak bisa dihubungi.' : 'Sambungan ke server terputus.'));
    ws.onerror = () => undefined;
  }

  private send(m: ClientMsg): void {
    if (this.ws.readyState === 1) this.ws.send(JSON.stringify(m));
  }
  private end(msg: string): void {
    if (this.closed) return;
    this.closed = true;
    this.onClose?.(msg);
  }
  dispose(): void {
    this.onClose = null;
    this.closed = true;
    this.ws.close();
  }

  private receive(data: unknown): void {
    if (typeof data === 'string') {
      const m = JSON.parse(data) as ServerMsg;
      if (m.t === 'welcome') {
        this.localId = m.id;
        this.code = m.code;
      } else if (m.t === 'roster') {
        this.names = new Map(m.players.map((p) => [p.id, p.name]));
        for (const v of this.world.vehicles) v.name = this.names.get(v.id) ?? v.name;
      } else if (m.t === 'err') this.errMsg = m.msg;
      else if (m.t === 'pong') this.ping = Math.round((this.clock - m.n) * 1000);
      return;
    }
    if (!(data instanceof ArrayBuffer)) return;
    const s = decodeSnapshot(data);
    if (!s || this.localId < 0) return;
    const first = this.snaps.length === 0;
    this.lastSnapAt = this.clock;
    const off = s.tick * DT - this.clock;
    // ikuti jam server pelan-pelan; loncat hanya kalau meleset jauh
    this.offset = Number.isNaN(this.offset) || Math.abs(off - this.offset) > 0.5 ? off : this.offset + (off - this.offset) * 0.06;
    this.snaps.push(s);
    if (this.snaps.length > 20) this.snaps.shift();
    for (const e of s.events) this.events.push(e);
    this.applyWorld(s);
    this.reconcile(s);
    if (first) this.onReady?.();
  }

  private applyWorld(s: Snapshot): void {
    const w = this.world;
    w.tick = s.tick;
    w.phase = s.phase as 0 | 1 | 2;
    w.phaseT = s.phaseT;
    w.winner = s.winner;
    const seen = new Set<number>();
    for (const vs of s.vehicles) {
      const v = w.vehicles[vs.id];
      if (!v) continue;
      seen.add(vs.id);
      applyStats(v, vs);
      v.name = this.names.get(v.id) ?? v.name;
      if (vs.id !== this.localId) {
        applyMotion(v, vs);
        v.weapon = vs.weapon;
      }
    }
    for (const v of w.vehicles) if (!seen.has(v.id)) v.active = false;
    w.projectiles = s.projectiles.map(
      (p): Projectile => ({ id: p.id, type: p.type, owner: p.owner === 255 ? -1 : p.owner, p: p.p, v: p.v, ttl: 1, age: 1, target: -1, grounded: false }),
    );
    w.propAlive.set(s.props.subarray(0, w.propAlive.length));
    for (let i = 0; i < w.pickupType.length && i < s.pickups.length; i++) {
      w.pickupType[i] = s.pickups[i] & 127;
      w.pickupT[i] = s.pickups[i] & 128 ? 0 : 1;
    }
  }

  /** Setel kendaraan sendiri ke keadaan server lalu putar ulang input yang belum diproses server. */
  private reconcile(s: Snapshot): void {
    const vs = s.vehicles.find((x) => x.id === this.localId);
    const v = this.world.vehicles[this.localId];
    if (!vs || !v) return;
    const before = v.p.clone();
    applyMotion(v, vs);
    while (this.pending.length && this.pending[0].seq <= s.ack) this.pending.shift();
    if (v.alive && s.phase === 1) for (const c of this.pending) stepVehicle(v, c.cmd, this.world.arena, this.world.propAlive, DT, null);
    const jump = before.dist(v.p);
    this.lastError = jump;
    if (jump > 8 || !this.wasAlive) {
      this.err.set(0, 0, 0);
      this.prev.p.copy(v.p);
      this.prev.q.copy(v.q);
    } else {
      // sebar selisih ke beberapa frame supaya tidak terasa tersentak
      this.err.add(before).sub(v.p);
      this.prev.p.add(v.p).sub(before);
    }
    this.wasAlive = v.alive;
  }

  update(dt: number, input: InputCmd): void {
    this.clock += dt;
    if (this.localId < 0 || !this.snaps.length) return;
    const v = this.world.vehicles[this.localId];
    this.acc += Math.min(dt, 0.1);
    while (this.acc >= DT) {
      this.acc -= DT;
      const cmd = quantize(input);
      this.seq++;
      this.outbox.push(cmd);
      this.pending.push({ seq: this.seq, cmd });
      if (this.pending.length > 180) this.pending.shift();
      v.weapon = cmd.weapon;
      this.prev.p.copy(v.p);
      this.prev.q.copy(v.q);
      if (v.alive && this.world.phase === 1) stepVehicle(v, cmd, this.world.arena, this.world.propAlive, DT, null);
    }
    if (this.outbox.length && this.ws.readyState === 1) {
      this.ws.send(encodeInputs(this.seq - this.outbox.length + 1, this.outbox) as Uint8Array<ArrayBuffer>);
      this.outbox.length = 0;
    }
    this.err.mul(Math.exp(-11 * dt));
    const me = this.poses[this.localId];
    blend(me, this.prev, v, this.acc / DT);
    me.p.add(this.err);

    // kendaraan lain: interpolasi dua snapshot
    const now = this.clock + this.offset - DELAY;
    let a = this.snaps[0];
    let b = this.snaps[this.snaps.length - 1];
    for (let i = this.snaps.length - 1; i > 0; i--) {
      if (this.snaps[i - 1].tick * DT <= now) {
        a = this.snaps[i - 1];
        b = this.snaps[i];
        break;
      }
    }
    const span = Math.max(DT, (b.tick - a.tick) * DT);
    const k = Math.max(0, Math.min(1.5, (now - a.tick * DT) / span));
    for (const vb of b.vehicles) {
      if (vb.id === this.localId) continue;
      const va = a.vehicles.find((x) => x.id === vb.id) ?? vb;
      blend(this.poses[vb.id], va, vb, k);
    }
    for (const p of this.world.projectiles) p.p.addS(p.v, dt);
    this.world.phaseT -= dt;

    this.pingT -= dt;
    if (this.pingT <= 0) {
      this.pingT = 1;
      this.send({ t: 'ping', n: this.clock });
    }
    if (this.clock - this.lastSnapAt > 8) {
      this.end('Server tidak merespons. Cek sambungan internet atau WiFi.');
      this.ws.close();
    }
  }

  changeVehicle(def: number): void {
    this.send({ t: 'def', def });
  }
  takeEvents(): SimEvent[] {
    const e = this.events;
    this.events = [];
    return e;
  }
}
