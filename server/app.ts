import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { WebSocketServer, type WebSocket } from 'ws';
import { Arena } from '../src/core/arena';
import { DIFFICULTY, DT, VEHICLES } from '../src/core/defs';
import type { ClientMsg } from '../src/net/protocol';
import { decodeInputs, PROTOCOL } from '../src/net/protocol';
import { Room } from './room';

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // tanpa I dan O supaya tidak tertukar angka
const MAX_ROOMS = 40;

/** Alamat LAN PC ini, yang paling mungkin dipakai HP ditaruh di depan. */
export function lanAddresses(): string[] {
  const out: { ip: string; score: number }[] = [];
  for (const [name, list] of Object.entries(networkInterfaces())) {
    for (const i of list ?? []) {
      if (i.family !== 'IPv4' || i.internal || i.address.startsWith('169.254.')) continue;
      let score = i.address.startsWith('192.168.') ? 0 : i.address.startsWith('10.') ? 1 : 2;
      if (/vethernet|wsl|docker|virtual|vmware|hyper-v|forti|vpn|tailscale|zerotier|br-|veth/i.test(name)) score += 10;
      if (/wi-?fi|wlan|wireless/i.test(name)) score -= 0.5;
      out.push({ ip: i.address, score });
    }
  }
  return out.sort((a, b) => a.score - b.score).map((x) => x.ip);
}

const cleanName = (s: unknown): string => {
  const t = typeof s === 'string' ? s.replace(/[\p{C}<>]/gu, '').trim().slice(0, 14) : '';
  return t || 'Pemain';
};
const cleanInt = (n: unknown, max: number): number => (Number.isInteger(n) && (n as number) >= 0 && (n as number) < max ? (n as number) : 0);

export interface GameServer {
  http: Server;
  rooms: Map<string, Room>;
  close(): void;
}

export function startServer(opts: { port: number; root: string; host?: string }): Promise<GameServer> {
  const arena = new Arena();
  const rooms = new Map<string, Room>();
  let port = opts.port;

  const http = createServer((req, res) => {
    const path = decodeURIComponentSafe((req.url ?? '/').split('?')[0]);
    if (path === '/info') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      res.end(JSON.stringify({ game: 'vigilate', protocol: PROTOCOL, port, lan: lanAddresses(), rooms: rooms.size }));
      return;
    }
    const rel = normalize(path === '/' ? '/index.html' : path);
    const file = join(opts.root, rel);
    if (!file.startsWith(normalize(opts.root) + sep) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Tidak ditemukan');
      return;
    }
    res.writeHead(200, {
      'content-type': MIME[extname(file)] ?? 'application/octet-stream',
      'cache-control': rel.startsWith(`${sep}assets`) ? 'public, max-age=31536000, immutable' : 'no-cache',
    });
    createReadStream(file).pipe(res);
  });

  const wss = new WebSocketServer({ server: http, path: '/ws', maxPayload: 2048 });

  const newCode = (): string => {
    for (;;) {
      let c = '';
      for (let i = 0; i < 4; i++) c += LETTERS[(Math.random() * LETTERS.length) | 0];
      if (!rooms.has(c)) return c;
    }
  };
  const fail = (ws: WebSocket, msg: string): void => {
    ws.send(JSON.stringify({ t: 'err', msg }));
    ws.close();
  };

  wss.on('connection', (ws) => {
    let room: Room | null = null;
    let budget = 400; // batas pesan per detik, dipulihkan pelan-pelan
    let stamp = Date.now();
    const idle = setTimeout(() => { if (!room) ws.close(); }, 10_000);
    ws.on('error', () => ws.terminate());
    ws.on('close', () => {
      clearTimeout(idle);
      room?.leave(ws);
    });
    ws.on('message', (raw, isBinary) => {
      const now = Date.now();
      budget = Math.min(400, budget + (now - stamp) * 0.2);
      stamp = now;
      if (--budget < 0) return ws.terminate();
      if (isBinary) {
        const d = decodeInputs(raw as Buffer);
        if (d && room) room.input(ws, d.seq, d.cmds);
        return;
      }
      let m: ClientMsg;
      try {
        m = JSON.parse(String(raw)) as ClientMsg;
      } catch {
        return;
      }
      if (!m || typeof m !== 'object') return;
      if (m.t === 'ping') return ws.send(JSON.stringify({ t: 'pong', n: Number(m.n) || 0 }));
      if (m.t === 'def') return room?.setDef(ws, m.def);
      if (room) return;
      if (m.v !== PROTOCOL) return fail(ws, 'Versi game berbeda dengan server. Muat ulang halaman.');
      const name = cleanName(m.name);
      const def = cleanInt(m.def, VEHICLES.length);
      if (m.t === 'join') {
        const r = rooms.get(String(m.code ?? '').toUpperCase().trim());
        if (!r) return fail(ws, 'Kode room tidak ditemukan. Cek lagi kodenya.');
        if (r.full) return fail(ws, 'Room sudah penuh (6 pemain).');
        room = r;
      } else if (m.t === 'quick') {
        room = [...rooms.values()].filter((r) => !r.full).sort((a, b) => b.clients.size - a.clients.size)[0] ?? null;
      }
      if (!room) {
        if (m.t !== 'create' && m.t !== 'quick') return;
        if (rooms.size >= MAX_ROOMS) return fail(ws, 'Server sedang penuh. Coba lagi sebentar.');
        const code = newCode();
        room = new Room(code, arena, m.t === 'create' ? cleanInt(m.level, DIFFICULTY.length) : 1);
        rooms.set(code, room);
      }
      room.join(ws, name, def);
    });
  });

  let last = performance.now();
  let acc = 0;
  const timer = setInterval(() => {
    const now = performance.now();
    acc += Math.min(0.25, (now - last) / 1000);
    last = now;
    while (acc >= DT) {
      acc -= DT;
      for (const [code, r] of rooms) {
        r.step();
        if (r.emptyFor > 15) rooms.delete(code);
      }
    }
  }, 8);

  return new Promise((resolve, reject) => {
    http.on('error', reject);
    http.listen(opts.port, opts.host ?? '0.0.0.0', () => {
      const a = http.address();
      if (a && typeof a === 'object') port = a.port;
      resolve({
        http,
        rooms,
        close: () => {
          clearInterval(timer);
          wss.clients.forEach((c) => c.terminate());
          wss.close();
          http.close();
        },
      });
    });
  });
}

function decodeURIComponentSafe(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return '/';
  }
}
