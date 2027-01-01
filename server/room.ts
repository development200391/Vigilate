import type { WebSocket } from 'ws';
import type { Arena } from '../src/core/arena';
import type { InputCmd, SimEvent } from '../src/core/defs';
import { DT, emptyCmd, MAX_PLAYERS, VEHICLES } from '../src/core/defs';
import { World } from '../src/core/world';
import type { ServerMsg } from '../src/net/protocol';
import { encodeSnapshot, patchAck, SNAP_EVERY } from '../src/net/protocol';

interface Client {
  ws: WebSocket;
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
  private events: SimEvent[] = [];
  private inputs: (InputCmd | null)[] = [];

  constructor(readonly code: string, arena: Arena, level: number) {
    this.world = new World((Math.random() * 2 ** 31) | 0, arena);
    this.world.difficulty = level;
    this.world.fillBots(MAX_PLAYERS);
    this.world.startMatch();
    this.inputs = this.world.vehicles.map(() => null);
  }

  get full(): boolean {
    return this.clients.size >= MAX_PLAYERS;
  }

  join(ws: WebSocket, name: string, def: number): boolean {
    if (this.full) return false;
    const taken = new Set([...this.clients.values()].map((c) => c.id));
    // ambil alih kursi bot dengan skor terendah
    const seat = this.world.vehicles.filter((v) => !taken.has(v.id)).sort((a, b) => a.kills - b.kills)[0];
    const client: Client = { ws, id: seat.id, name, queue: [], lastSeq: 0, ack: 0, last: emptyCmd(), nextDef: def, starved: 0 };
    this.clients.set(ws, client);
    this.world.addPlayer(seat.id, name, def, false);
    if (this.clients.size === 1) this.world.startMatch();
    this.emptyFor = 0;
    this.sendTo(ws, { t: 'welcome', id: seat.id, code: this.code });
    this.roster();
    return true;
  }

  leave(ws: WebSocket): void {
    const c = this.clients.get(ws);
    if (!c) return;
    this.clients.delete(ws);
    this.inputs[c.id] = null;
    this.world.removePlayer(c.id);
    this.world.fillBots(MAX_PLAYERS);
    this.roster();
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
      const next = c.queue.shift();
      if (next) {
        c.last = next.cmd;
        c.ack = next.seq;
        c.starved = 0;
      } else if (++c.starved > 30) c.last = emptyCmd();
      this.inputs[c.id] = c.last;
      const v = w.vehicles[c.id];
      if (v.defIdx !== c.nextDef && (!v.alive || w.phase === 0)) {
        v.setDef(c.nextDef);
        if (v.alive) v.spawn(v.p.x, v.p.z, v.q.yaw(), w.arena);
        this.roster();
      }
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
