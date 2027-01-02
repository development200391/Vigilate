import { randomUUID } from 'node:crypto';
import type { WebSocket } from 'ws';
import type { Arena } from '../src/core/arena';
import type { InputCmd, SimEvent } from '../src/core/defs';
import { DT, emptyCmd, MAX_PLAYERS, VEHICLES } from '../src/core/defs';
import { World } from '../src/core/world';
import type { ServerMsg } from '../src/net/protocol';
import { encodeSnapshot, patchAck, SNAP_EVERY } from '../src/net/protocol';

/** Kursi pemain yang sinyalnya putus: mobilnya dijalankan bot sampai dia kembali atau waktunya habis. */
interface Seat { id: number; token: string; left: number }
const HOLD = 45;

interface Client {
  ws: WebSocket;
  token: string;
  id: number;
  name: string;
  queue: { seq: number; cmd: InputCmd }[];
  lastSeq: number; // urutan input terakhir yang diterima
  ack: number; // urutan input terakhir yang dijalankan
  last: InputCmd;
  nextDef: number;
  starved: number;
}

/** Satu room: dunia berjalan di server, pemain hanya mengirim input. */
export class Room {
  readonly world: World;
  readonly clients = new Map<WebSocket, Client>();
  emptyFor = 0;
  private seats: Seat[] = [];
  private events: SimEvent[] = [];
  private inputs: (InputCmd | null)[] = [];

  constructor(readonly code: string, arena: Arena, level: number, /** room pribadi hanya bisa dimasuki lewat kode */ readonly secret = false) {
    this.world = new World((Math.random() * 2 ** 31) | 0, arena);
    this.world.difficulty = level;
    this.world.fillBots(MAX_PLAYERS);
    this.world.startMatch();
    this.inputs = this.world.vehicles.map(() => null);
  }

  get full(): boolean {
    return this.clients.size >= MAX_PLAYERS;
  }

  join(ws: WebSocket, name: string, def: number, token = ''): boolean {
    // sambungan lama yang belum ketahuan putus digantikan oleh yang baru
    for (const c of [...this.clients.values()]) if (token && c.token === token) { this.leave(c.ws); c.ws.terminate(); }
    const back = this.seats.find((s) => s.token === token);
    if (this.full && !back) return false;
    const taken = new Set([...this.clients.values()].map((c) => c.id)), held = new Set(this.seats.map((s) => s.id));
    // ambil alih kursi bot dengan skor terendah; kursi yang sedang ditahan dipakai paling akhir
    const id = back?.id ?? this.world.vehicles.filter((v) => !taken.has(v.id)).sort((a, b) => Number(held.has(a.id)) - Number(held.has(b.id)) || a.kills - b.kills)[0].id;
    this.seats = this.seats.filter((s) => s.id !== id);
    const client: Client = { ws, token: randomUUID(), id, name, queue: [], lastSeq: 0, ack: 0, last: emptyCmd(), nextDef: def, starved: 0 };
    this.clients.set(ws, client);
    if (back) this.world.vehicles[id].isBot = false; // mobil, poin, dan darahnya dilanjutkan
    else {
      this.world.addPlayer(id, name, def, false);
      if (this.clients.size === 1 && !this.seats.length) this.world.startMatch();
    }
    this.emptyFor = 0;
    this.sendTo(ws, { t: 'welcome', id, code: this.code, token: client.token });
    this.roster();
    return true;
  }

  /** gone: pemain memang keluar. Kalau cuma putus, kursinya ditahan dulu. */
  leave(ws: WebSocket, gone = false): void {
    const c = this.clients.get(ws);
    if (!c) return;
    this.clients.delete(ws);
    this.inputs[c.id] = null;
    if (gone) this.vacate(c.id);
    else {
      this.world.vehicles[c.id].isBot = true;
      this.seats.push({ id: c.id, token: c.token, left: HOLD });
    }
    this.roster();
  }
  private vacate(id: number): void {
    this.world.removePlayer(id);
    this.world.fillBots(MAX_PLAYERS);
  }

  setDef(ws: WebSocket, def: number): void {
    const c = this.clients.get(ws);
    if (c && Number.isInteger(def) && def >= 0 && def < VEHICLES.length) c.nextDef = def;
  }

  input(ws: WebSocket, seq: number, cmds: InputCmd[]): void {
    const c = this.clients.get(ws);
    if (!c) return;
    cmds.forEach((cmd, i) => {
      const s = seq + i;
      if (s <= c.lastSeq) return; // paket lama atau ganda
      c.lastSeq = s;
      c.queue.push({ seq: s, cmd });
    });
    // jangan biarkan antrean menumpuk jadi lag
    while (c.queue.length > 10) c.queue.shift();
  }

  step(): void {
    const w = this.world;
    for (const c of this.clients.values()) {
      const v = w.vehicles[c.id];
      const next = c.queue.shift();
      if (next) {
        c.last = next.cmd;
        c.ack = next.seq;
        c.starved = 0;
        v.isBot = false;
      } else if (++c.starved > 30) {
        c.last = emptyCmd();
        if (c.starved > 120) v.isBot = true; // tidak ada kabar 2 detik: bot menggantikan sementara
      }
      this.inputs[c.id] = c.last;
      if (v.defIdx !== c.nextDef && (!v.alive || w.phase === 0)) {
        v.setDef(c.nextDef);
        if (v.alive) v.spawn(v.p.x, v.p.z, v.q.yaw(), w.arena);
        this.roster();
      }
    }
    for (const s of this.seats) s.left -= DT;
    for (const s of this.seats.filter((x) => x.left <= 0)) {
      this.seats = this.seats.filter((x) => x !== s);
      this.vacate(s.id);
      this.roster();
    }
    w.step(this.inputs);
    if (w.phase === 2 && w.phaseT <= 0) w.startMatch();
    if (w.events.length) {
      this.events.push(...w.events);
      w.events = [];
    }
    if (w.tick % SNAP_EVERY === 0) {
      const snap = encodeSnapshot(w, this.events);
      this.events = [];
      for (const c of this.clients.values()) {
        if (c.ws.readyState === 1 && c.ws.bufferedAmount < 60_000) c.ws.send(patchAck(snap, c.ack));
      }
    }
    if (this.clients.size === 0) this.emptyFor += DT;
  }

  private roster(): void {
    const players = this.world.vehicles.filter((v) => v.active).map((v) => ({ id: v.id, name: v.name, def: v.defIdx, bot: v.isBot }));
    for (const c of this.clients.values()) this.sendTo(c.ws, { t: 'roster', players });
  }
  private sendTo(ws: WebSocket, m: ServerMsg): void {
    if (ws.readyState === 1) ws.send(JSON.stringify(m));
  }
}
