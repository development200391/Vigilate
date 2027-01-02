/// <reference path="./cloudflare.d.ts" />
import { DurableObject } from 'cloudflare:workers';
import { PROTOCOL } from '../src/net/protocol';
import type { Link } from './lobby';
import { Lobby } from './lobby';

// Pintu masuk untuk Cloudflare Workers. File gamenya dilayani langsung dari dist/,
// sedangkan semua room hidup di satu Durable Object bernama "pusat".

interface Env {
  ASSETS: { fetch(r: Request): Promise<Response> };
  PUSAT: { idFromName(n: string): unknown; get(id: unknown, o?: { locationHint?: string }): { fetch(r: Request): Promise<Response> } };
  MAX_ROOMS?: string;
}

const BEAT = 8; // milidetik antar detak

/** WebSocket bawaan Cloudflare dipakai lewat bentuk yang sama dengan server PC. */
class CfLink implements Link {
  readonly bufferedAmount = 0;
  constructor(private ws: WebSocket) {}
  get readyState(): number { return this.ws.readyState; }
  send(d: string | Uint8Array): void { try { this.ws.send(d as Uint8Array<ArrayBuffer>); } catch { /* keburu tertutup */ } }
  close(): void { try { this.ws.close(1000); } catch { /* sudah tertutup */ } }
  terminate(): void { this.close(); }
}

export class Pusat extends DurableObject<Env> {
  // jatah gratis dihitung per pesan masuk, jadi tiap pemain mengirim 3 langkah sekaligus (20 paket per detik)
  private readonly lobby = new Lobby({ maxRooms: Math.max(1, Number(this.env.MAX_ROOMS) || 5), batch: 3 });
  private timer: ReturnType<typeof setInterval> | null = null;
  private lonely = 0;
  private seen = 0;
  private guess = 0;
  private shown = 0;

  async fetch(req: Request): Promise<Response> {
    if (new URL(req.url).pathname === '/info') return Response.json({ game: 'vigilate', protocol: PROTOCOL, port: 443, lan: [], rooms: this.lobby.rooms.size }, { headers: { 'cache-control': 'no-store' } });
    if (req.headers.get('upgrade')?.toLowerCase() !== 'websocket') return new Response('Perlu WebSocket', { status: 426 });
    const pair = new WebSocketPair(), ws = pair[1];
    ws.accept();
    ws.binaryType = 'arraybuffer';
    const link = new CfLink(ws), h = this.lobby.connect(link, false);
    if (h) {
      let open = true;
      const end = (): void => { if (!open) return; open = false; h.closed(); link.close(); };
      ws.addEventListener('message', (e) => {
        if (!open) return;
        h.message(typeof e.data === 'string' ? e.data : new Uint8Array(e.data as ArrayBuffer));
        this.lobby.tick(this.clock());
      });
      ws.addEventListener('close', end);
      ws.addEventListener('error', end);
      // soket yang diputus server tidak selalu mengirim kabar "close", jadi bereskan sendiri
      link.terminate = end;
      this.wake();
    }
    return new Response(null, { status: 101, webSocket: pair[0] } as ResponseInit);
  }

  /** Jalan hanya selama ada pemain atau room; selebihnya tidur supaya jatahnya awet. */
  private wake(): void {
    this.timer ??= setInterval(() => {
      this.lobby.tick(this.clock(BEAT));
      // tanpa pemain, room dibuang setelah kira-kira 50 detik supaya server pasti tidur
      this.lonely = this.lobby.players ? 0 : this.lonely + 1;
      if (this.lonely > 6000) this.lobby.rooms.clear();
      if (!this.lobby.idle || !this.timer) return;
      clearInterval(this.timer);
      this.timer = null;
      this.lonely = 0;
      this.lobby.rest();
    }, BEAT);
  }

  /**
   * Jam Cloudflare hanya maju saat ada data masuk atau keluar. Selama diam, waktunya ditaksir dari detak timer
   * (beat); begitu jam asli maju lagi, jam asli yang dipakai. Hasilnya tidak pernah mundur.
   */
  private clock(beat = 0): number {
    const t = performance.now();
    if (t > this.seen) { this.seen = t; this.guess = 0; } else this.guess += beat;
    return (this.shown = Math.max(this.shown, t + this.guess));
  }
}

export default {
  fetch(req: Request, env: Env): Promise<Response> {
    const path = new URL(req.url).pathname;
    if (path !== '/ws' && path !== '/info') return env.ASSETS.fetch(req);
    return env.PUSAT.get(env.PUSAT.idFromName('pusat'), { locationHint: 'apac' }).fetch(req);
  },
};
