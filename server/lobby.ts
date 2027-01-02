import { Arena } from '../src/core/arena';
import { DIFFICULTY, DT, VEHICLES } from '../src/core/defs';
import type { ClientMsg } from '../src/net/protocol';
import { decodeInputs, PROTOCOL } from '../src/net/protocol';
import { Room } from './room';

/** Sambungan satu pemain. Di PC ini soket `ws`, di Cloudflare pembungkus WebSocket bawaannya. */
export interface Link {
  readonly readyState: number;
  readonly bufferedAmount: number;
  send(data: string | Uint8Array): void;
  close(): void;
  terminate(): void;
}
/** Yang dipanggil server saat ada kabar dari sambungan itu. */
export interface Handler { message(data: string | Uint8Array): void; closed(): void }

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // tanpa I dan O supaya tidak tertukar angka
const SILENT = 25_000; // sambungan tanpa kabar selama ini dianggap putus
const MAX_BYTES = 2048;

const cleanName = (s: unknown): string => {
  const t = typeof s === 'string' ? s.replace(/[\p{C}<>]/gu, '').trim().slice(0, 14) : '';
  return t || 'Pemain';
};
const cleanInt = (n: unknown, max: number): number => (Number.isInteger(n) && (n as number) >= 0 && (n as number) < max ? (n as number) : 0);

/** Semua room di satu server. Tidak tahu soal Node atau Cloudflare, jadi aturannya sama di keduanya. */
export class Lobby {
  readonly rooms = new Map<string, Room>();
  private readonly links = new Map<Link, number>();
  private readonly arena = new Arena();
  private acc = 0;
  private last = NaN;
  private sweepAt = 0;

  /** batch: pemain mengumpulkan sekian langkah input per paket; makin besar makin hemat jatah pesan. */
  constructor(private readonly opts: { maxRooms: number; batch: number }) {}

  get players(): number { return this.links.size; }
  get idle(): boolean { return this.rooms.size === 0 && this.links.size === 0; }

  private newCode(): string {
    for (;;) {
      let c = '';
      for (let i = 0; i < 4; i++) c += LETTERS[(Math.random() * LETTERS.length) | 0];
      if (!this.rooms.has(c)) return c;
    }
  }

  /** near: dari jaringan rumah sendiri, jadi "main cepat" boleh masuk ke room yang dibuat keluarga. */
  connect(ws: Link, near: boolean): Handler | null {
    const { rooms, links, opts } = this;
    if (links.size >= opts.maxRooms * 6 + 40) { ws.close(); return null; }
    let room: Room | null = null;
    let budget = 400; // batas pesan per detik, dipulihkan pelan-pelan
    let stamp = Date.now();
    links.set(ws, stamp);
    const idle = setTimeout(() => { if (!room) ws.close(); }, 10_000);
    const fail = (msg: string): void => {
      ws.send(JSON.stringify({ t: 'err', msg }));
      ws.close();
    };
    return {
      closed: () => {
        clearTimeout(idle);
        links.delete(ws);
        room?.leave(ws);
      },
      message: (raw) => {
        if (raw.length > MAX_BYTES) return ws.terminate();
        const now = Date.now();
        budget = Math.min(400, budget + (now - stamp) * 0.2);
        stamp = now;
        links.set(ws, now);
        if (--budget < 0) return ws.terminate();
        if (typeof raw !== 'string') {
          const d = decodeInputs(raw);
          if (d && room) room.input(ws, d.seq, d.cmds);
          return;
        }
        let m: ClientMsg;
        try {
          m = JSON.parse(raw) as ClientMsg;
        } catch {
          return;
        }
        if (!m || typeof m !== 'object') return;
        if (m.t === 'ping') return ws.send(JSON.stringify({ t: 'pong', n: Number(m.n) || 0 }));
        if (m.t === 'def') return room?.setDef(ws, m.def);
        if (m.t === 'bye') { room?.leave(ws, true); return ws.close(); }
        if (room) return;
        if (m.v !== PROTOCOL) return fail('Versi game berbeda dengan server. Muat ulang halaman.');
        const name = cleanName(m.name), def = cleanInt(m.def, VEHICLES.length);
        if (m.t === 'join') {
          const r = rooms.get(String(m.code ?? '').toUpperCase().trim());
          if (!r) return fail('Kode room tidak ditemukan. Cek lagi kodenya.');
          const token = typeof m.token === 'string' ? m.token.slice(0, 64) : '';
          if (!r.join(ws, name, def, token)) return fail('Room sudah penuh (6 pemain).');
          room = r;
          return;
        }
        if (m.t === 'quick') room = [...rooms.values()].filter((r) => !r.full && (near || !r.secret)).sort((a, b) => b.clients.size - a.clients.size)[0] ?? null;
        if (!room) {
          if (m.t !== 'create' && m.t !== 'quick') return;
          if (rooms.size >= opts.maxRooms) return fail('Server sedang penuh. Coba lagi sebentar.');
          const code = this.newCode();
          room = new Room(code, this.arena, m.t === 'create' ? cleanInt(m.level, DIFFICULTY.length) : 1, m.t === 'create', opts.batch);
          rooms.set(code, room);
        }
        room.join(ws, name, def);
      },
    };
  }

  /** Dipanggil sesering mungkin; menjalankan langkah simulasi sesuai waktu yang benar-benar lewat. */
  tick(now: number): void {
    this.acc += Number.isNaN(this.last) ? 0 : Math.min(0.25, Math.max(0, now - this.last) / 1000);
    this.last = now;
    while (this.acc >= DT) {
      this.acc -= DT;
      for (const [code, r] of this.rooms) {
        r.step();
        if (r.emptyFor > 50) this.rooms.delete(code);
      }
    }
    if (now < this.sweepAt) return;
    this.sweepAt = now + 5000;
    const t = Date.now();
    for (const [ws, heard] of [...this.links]) if (t - heard > SILENT) ws.terminate();
  }
  /** Lupakan jam terakhir, supaya waktu tidur tidak dikejar saat bangun. */
  rest(): void { this.last = NaN; this.acc = 0; }
}
