// Uji server online yang sedang jalan di mana pun: npx tsx tools/onlinetest.ts https://vigilate.xxx.workers.dev [detik]
import WebSocket from 'ws';
import { Arena } from '../src/core/arena';
import { BTN, emptyCmd } from '../src/core/defs';
import { NetSession, type JoinMode, type SocketLike } from '../src/net/session';

const base = (process.argv[2] ?? 'http://127.0.0.1:8787').replace(/\/+$/, ''), SEC = Number(process.argv[3]) || 20;
const fails: string[] = [];
const check = (ok: boolean, label: string): void => { console.log(ok ? '  OK   ' : '  GAGAL', label); if (!ok) fails.push(label); };
const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const arena = new Arena();
let bytes = 0, sent = 0;
const open = (): SocketLike => {
  const ws = new WebSocket(`${base.replace(/^http/, 'ws')}/ws`), send = ws.send.bind(ws);
  ws.on('message', (d: Buffer | ArrayBuffer) => { bytes += d.byteLength; });
  ws.send = ((d: string | Uint8Array) => { sent++; send(d); }) as typeof ws.send;
  return ws as unknown as SocketLike;
};
const ready = async (name: string, join: JoinMode): Promise<{ s: NetSession; msg: string }> => {
  const s = new NetSession(open, arena, name, 0, join);
  let msg = '';
  s.onClose = (m) => { msg = m; };
  for (let i = 0; i < 200 && !msg && (s.localId < 0 || !s.code); i++) await sleep(50);
  return { s, msg };
};

const info = (await (await fetch(`${base}/info`)).json()) as { game: string; protocol: number; lan: string[] };
check(info.game === 'vigilate' && info.lan.length === 0, `server menjawab, protokol ${info.protocol}`);
const page = await fetch(`${base}/`);
check(page.ok && (await page.text()).includes('assets/index'), `halaman game terbuka (${page.status})`);

const { s: a, msg } = await ready('Andi', { mode: 'create', level: 1 });
check(a.localId >= 0, `bikin room ${a.code} ${msg}`);
if (a.localId < 0) process.exit(1);
const { s: b } = await ready('Budi', { mode: 'join', code: a.code });
check(b.code === a.code, 'gabung pakai kode');
const { s: q } = await ready('Asing', { mode: 'quick' });
check(q.code !== a.code && q.localId >= 0, 'main cepat tidak nyasar ke room pribadi');
check((await ready('X', { mode: 'join', code: 'ZZZZ' })).msg.includes('tidak ditemukan'), 'kode salah ditolak');

const all = [a, b, q], errs: number[] = [], delay: number[] = [], path = [0, 0, 0], pos = all.map((s) => s.poses[s.localId].p.clone());
bytes = sent = 0;
let last = performance.now();
const t0 = last;
let clock: { real: number; game: number } | null = null, rate = NaN;
while (performance.now() - t0 < SEC * 1000) {
  await sleep(14);
  const now = performance.now(), dt = (now - last) / 1000, t = (now - t0) / 1000;
  last = now;
  // laju jam server dibanding jam sungguhan, dihitung selama ronde berjalan
  if (a.world.phase === 1) { clock ??= { real: now, game: a.world.phaseT }; if (now - clock.real > 5000) rate = ((clock.game - a.world.phaseT) * 1000) / (now - clock.real); } else clock = null;
  all.forEach((s, i) => {
    s.update(dt, { ...emptyCmd(), throttle: 1, steer: Math.sin(t * (0.8 + i * 0.3)), btn: BTN.gun | (t % 2 > 1.9 ? BTN.fire : 0) });
    s.takeEvents();
    if (s.world.phase === 1 && i < 2) { errs.push(s.lastError); delay.push(s.delay); }
    const d = s.poses[s.localId].p.dist(pos[i]);
    if (d < 8) path[i] += d;
    pos[i].copy(s.poses[s.localId].p);
  });
}
const pct = (v: number[], k: number): number => [...v].sort((x, y) => x - y)[Math.floor(v.length * k)] ?? 0;
console.log(`  ping ${a.ping} ms, koreksi p50 ${pct(errs, 0.5).toFixed(3)} m, p95 ${pct(errs, 0.95).toFixed(3)} m, jeda tampilan ${(pct(delay, 0.5) * 1000).toFixed(0)} ms, tempuh ${path.map((p) => p.toFixed(0)).join('/')} m`);
console.log(`  masuk ${(bytes / SEC / 3 / 1024).toFixed(1)} KB/detik, kirim ${(sent / SEC / 3).toFixed(1)} paket/detik per pemain (${((sent / SEC / 3) * 3600 / 20).toFixed(0)} permintaan per jam per pemain)`);
check(pct(errs, 0.5) < 0.12 && pct(errs, 0.95) < 1.2, 'prediksi halus');
check(path.every((p) => p > 50), 'semua pemain bergerak');
check(a.world.vehicles[b.localId].name === 'Budi', 'saling melihat nama');
const near = a.world.traffic.list.filter((c) => c.on && b.world.traffic.list[c.id].on && b.world.traffic.list[c.id].v.p.dist(c.v.p) < 3).length;
check(near >= 7, `lalu lintas sama di kedua pemain (${near})`);
check(Math.abs(rate - 1) < 0.04, `jam server jalan pas (${(rate * 100).toFixed(1)}%)`);

let back = 0;
const seat = b.localId;
b.onLost = (x) => { if (!x) back++; };
(b as unknown as { ws: WebSocket }).ws.terminate();
for (let i = 0; i < 120 && !back; i++) { await sleep(50); b.update(0.05, emptyCmd()); }
check(back === 1 && b.localId === seat, 'putus lalu kembali ke kursi yang sama');
for (const s of all) s.dispose();
await sleep(400);
console.log(fails.length ? `\n${fails.length} GAGAL` : '\nServer online siap dipakai.');
process.exit(fails.length ? 1 : 0);
