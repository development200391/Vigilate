// Uji online sungguhan: server + 3 klien lewat WebSocket dengan lag buatan, plus paket rusak.
import WebSocket from 'ws';
import { startServer } from '../server/app';
import { Arena } from '../src/core/arena';
import { BTN, DT, emptyCmd } from '../src/core/defs';
import { PROTOCOL } from '../src/net/protocol';
import { NetSession, type JoinMode, type SocketLike } from '../src/net/session';

const arena = new Arena();
const srv = await startServer({ port: 0, root: '.', host: '127.0.0.1' });
const port = (srv.http.address() as { port: number }).port;
const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
let bytesIn = 0;

/** WebSocket dengan jeda acak dua arah. */
function lagged(ms: number, jitter: number): SocketLike {
  const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`);
  ws.binaryType = 'arraybuffer';
  let outAt = 0;
  let inAt = 0;
  const s: SocketLike = {
    binaryType: 'arraybuffer',
    get readyState() { return ws.readyState; },
    send(d) { outAt = Math.max(outAt, Date.now() + ms + Math.random() * jitter); setTimeout(() => ws.readyState === 1 && ws.send(d), outAt - Date.now()); },
    close() { ws.close(); },
    onopen: null, onmessage: null, onclose: null, onerror: null,
  };
  ws.on('open', () => s.onopen?.(undefined as never));
  ws.on('close', () => setTimeout(() => s.onclose?.(undefined as never), Math.max(0, inAt - Date.now()) + 5));
  ws.on('error', () => undefined);
  ws.onmessage = (e) => {
    const data = e.data;
    if (data instanceof ArrayBuffer) bytesIn += data.byteLength;
    inAt = Math.max(inAt, Date.now() + ms + Math.random() * jitter);
    setTimeout(() => s.onmessage?.({ data }), inAt - Date.now());
  };
  return s;
}

const fails: string[] = [];
const check = (ok: boolean, label: string): void => {
  console.log(ok ? '  OK   ' : '  GAGAL', label);
  if (!ok) fails.push(label);
};
const connect = async (name: string, def: number, join: JoinMode, ms = 40, jitter = 15): Promise<NetSession> => {
  const c = new NetSession(() => lagged(ms, jitter), arena, name, def, join);
  const t = Date.now();
  while (!c.closed && c.localId < 0 && Date.now() - t < 3000) await sleep(10);
  return c;
};

const a = await connect('Andi', 0, { mode: 'create', level: 1 });
check(a.localId >= 0 && /^[A-Z]{4}$/.test(a.code), `bikin room, kode ${a.code}`);
const b = await connect('Budi<script>', 1, { mode: 'join', code: a.code.toLowerCase() });
check(b.localId >= 0 && b.code === a.code && b.localId !== a.localId, 'gabung pakai kode (huruf kecil pun bisa)');
const c = await connect('Citra', 3, { mode: 'quick' }, 110, 40);
check(c.code === a.code, 'main cepat masuk ke room yang ada');
let msg = '';
const bad = new NetSession(() => lagged(5, 0), arena, 'X', 0, { mode: 'join', code: 'ZZZZ' });
bad.onClose = (m) => { msg = m; };
await sleep(200);
check(msg.includes('tidak ditemukan'), `kode salah ditolak: "${msg}"`);

// paket rusak tidak boleh menjatuhkan server
a.update(0.05, { ...emptyCmd() });
const evil = new WebSocket(`ws://127.0.0.1:${port}/ws`);
await new Promise((r) => evil.on('open', r));
for (const p of ['{', 'null', '[]', '{"t":"join"}', '{"t":"create","v":99}', new Uint8Array([1, 2, 3]), new Uint8Array(900).fill(255)]) evil.readyState === 1 && evil.send(p);
await sleep(100);
check(srv.rooms.size >= 1, 'server tahan paket rusak');

const all = [a, b, c];
const errs: number[][] = [[], [], []];
const gaps: number[] = [];
let last = performance.now();
let events = 0;
const start = Date.now();
const SEC = 14;
bytesIn = 0;
const lastPos = all.map((s) => s.poses[s.localId].p.clone());
const path = [0, 0, 0];
while (Date.now() - start < SEC * 1000) {
  await sleep(14);
  const now = performance.now();
  const dt = (now - last) / 1000;
  last = now;
  const t = (Date.now() - start) / 1000;
  all.forEach((s, i) => {
    const cmd = { ...emptyCmd(), throttle: 1, steer: Math.sin(t * (0.8 + i * 0.3)), btn: BTN.gun | (t % 3 > 2 ? BTN.turbo : 0) | (t % 2 > 1.9 ? BTN.fire : 0) };
    s.update(dt, cmd);
    events += s.takeEvents().length;
    if (s.world.phase === 1) errs[i].push(s.lastError);
    const p = s.poses[s.localId].p;
    const d = p.dist(lastPos[i]);
    if (d < 8) path[i] += d;
    lastPos[i].copy(p);
    if (i === 0) gaps.push(d);
  });
}
const room = srv.rooms.get(a.code)!;
const pct = (v: number[], q: number): number => [...v].sort((x, y) => x - y)[Math.floor(v.length * q)] ?? 0;
all.forEach((s, i) => {
  const sv = room.world.vehicles[s.localId];
  const d = sv.p.dist(s.world.vehicles[s.localId].p);
  console.log(`  ${['Andi 40ms', 'Budi 40ms', 'Citra 110ms'][i].padEnd(12)} ping ${s.ping}ms, koreksi p50 ${pct(errs[i], 0.5).toFixed(3)}m p95 ${pct(errs[i], 0.95).toFixed(3)}m, jarak ke server ${d.toFixed(1)}m, tempuh ${path[i].toFixed(0)}m`);
  check(pct(errs[i], 0.5) < 0.12, `prediksi halus untuk klien ${i + 1}`);
  check(path[i] > 60, `klien ${i + 1} benar-benar bergerak`);
});
{
  // kendaraan warga di klien sama dengan di server
  const civ = room.world.traffic.list.filter((q) => q.on), same = civ.filter((q) => { const k = a.world.traffic.list[q.id]; return k.on && k.kind === q.kind && k.v.p.dist(q.v.p) < 3; });
  check(civ.length > 5 && same.length >= civ.length - 1, `kendaraan warga tersinkron (${same.length}/${civ.length})`);
}
check(events > 20, `kejadian terkirim (${events})`);
check(a.world.vehicles[b.localId].name === 'Budiscript', `nama dibersihkan: ${a.world.vehicles[b.localId].name}`);
console.log(`  data masuk ${(bytesIn / SEC / 3 / 1024).toFixed(1)} KB/detik per pemain`);

// sinyal putus: mobil dijalankan bot, lalu pemain kembali ke kursi, nama, dan poin yang sama
{
  const seat = b.localId, v = room.world.vehicles[seat];
  let lost = 0, back = 0;
  b.onLost = (x) => { if (x) lost++; else back++; };
  v.kills = 7;
  for (const ws of [...room.clients.values()].filter((q) => q.id === seat).map((q) => q.ws)) ws.terminate();
  await sleep(300);
  check(v.active && v.isBot && v.name === 'Budiscript', 'putus: mobilnya dijalankan bot');
  for (let i = 0; i < 40 && !back; i++) { await sleep(60); b.update(0.06, emptyCmd()); }
  for (let i = 0; i < 20; i++) { await sleep(30); b.update(0.03, { ...emptyCmd(), throttle: 1 }); }
  check(lost === 1 && back === 1 && b.localId === seat && !v.isBot && v.kills === 7, `tersambung lagi ke kursi yang sama dengan poin utuh (${v.kills})`);
  check(b.poses[seat].p.dist(v.p) < 4, 'posisinya langsung cocok lagi');
}
// room pribadi tidak dimasuki orang asing dari internet
{
  const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, { headers: { 'x-forwarded-for': '203.0.113.9' } });
  await new Promise((r) => ws.on('open', r));
  const got = new Promise<string>((r) => ws.on('message', (d, bin) => { if (!bin) { const m = JSON.parse(String(d)); if (m.t === 'welcome') r(m.code); } }));
  ws.send(JSON.stringify({ t: 'quick', v: PROTOCOL, name: 'Asing', def: 0 }));
  check((await got) !== a.code, 'main cepat dari internet tidak nyasar ke room pribadi');
  const info = (await (await fetch(`http://127.0.0.1:${port}/info`, { headers: { 'x-forwarded-for': '203.0.113.9' } })).json()) as { lan: string[] };
  check(info.lan.length === 0, 'alamat jaringan rumah tidak dibocorkan ke internet');
  ws.close();
}
b.dispose();
await sleep(400);
check(room.clients.size === 2 && room.world.vehicles.filter((v) => v.active).length === 6, 'pemain keluar diganti bot');
a.dispose();
c.dispose();
await sleep(200);
srv.close();
console.log(fails.length ? `\n${fails.length} GAGAL` : '\nSemua uji online lolos.');
void DT;
process.exit(fails.length ? 1 : 0);
