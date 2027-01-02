import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { WebSocketServer } from 'ws';
import { PROTOCOL } from '../src/net/protocol';
import { Lobby } from './lobby';
import type { Room } from './room';

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};
/** Server kecil di internet sebaiknya lebih sedikit; atur lewat MAX_ROOMS. */
const MAX_ROOMS = Math.max(1, Number(process.env.MAX_ROOMS) || 40);

/** Permintaan dari jaringan rumah sendiri, bukan lewat perantara internet. */
function nearby(req: IncomingMessage): boolean {
  if (req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || req.headers['cf-connecting-ip']) return false;
  const ip = (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
  return ip === '::1' || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|f[cde])/i.test(ip);
}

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

export interface GameServer {
  http: Server;
  rooms: Map<string, Room>;
  close(): void;
}

export function startServer(opts: { port: number; root: string; host?: string }): Promise<GameServer> {
  const lobby = new Lobby({ maxRooms: MAX_ROOMS, batch: 1 }), { rooms } = lobby;
  let port = opts.port;
  const packed = new Map<string, { at: number; data: Buffer }>();

  const http = createServer((req, res) => {
    const path = decodeURIComponentSafe((req.url ?? '/').split('?')[0]);
    if (path === '/info') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      res.end(JSON.stringify({ game: 'vigilate', protocol: PROTOCOL, port, lan: nearby(req) ? lanAddresses() : [], rooms: rooms.size }));
      return;
    }
    const rel = normalize(path === '/' ? '/index.html' : path);
    const file = join(opts.root, rel);
    if (!file.startsWith(normalize(opts.root) + sep) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Tidak ditemukan');
      return;
    }
    const type = MIME[extname(file)] ?? 'application/octet-stream';
    const head: Record<string, string> = { 'content-type': type, 'cache-control': rel.startsWith(`${sep}assets`) ? 'public, max-age=31536000, immutable' : 'no-cache' };
    // teks dikirim terkompres: unduhan pertama jauh lebih ringan di paket data
    if (/^(text|application)\//.test(type) && /\bgzip\b/.test(String(req.headers['accept-encoding'] ?? ''))) {
      const at = statSync(file).mtimeMs;
      let z = packed.get(file);
      if (z?.at !== at) packed.set(file, (z = { at, data: gzipSync(readFileSync(file)) }));
      res.writeHead(200, { ...head, 'content-encoding': 'gzip', vary: 'accept-encoding' });
      res.end(z.data);
      return;
    }
    res.writeHead(200, head);
    createReadStream(file).pipe(res);
  });

  const wss = new WebSocketServer({ server: http, path: '/ws', maxPayload: 2048 });
  wss.on('connection', (ws, req) => {
    const h = lobby.connect(ws, nearby(req));
    if (!h) return;
    ws.on('error', () => ws.terminate());
    ws.on('close', () => h.closed());
    ws.on('message', (raw, isBinary) => h.message(isBinary ? (raw as Buffer) : String(raw)));
  });
  const timer = setInterval(() => lobby.tick(performance.now()), 8);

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
