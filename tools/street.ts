// Uji lalu lintas warga: tetap di jalan, tidak macet selamanya, dan kembali ke jalur setelah ditabrak.
import { DT, EV } from '../src/core/defs';
import { CIVIL } from '../src/core/traffic';
import { World } from '../src/core/world';

const fails: string[] = [];
const check = (ok: boolean, label: string): void => { console.log(ok ? '  OK   ' : '  GAGAL', label); if (!ok) fails.push(label); };

{
  // jalanan kosong 5 menit
  const w = new World(11);
  w.startMatch();
  let off = 0, n = 0, slow = 0, far = 0, jump = 0, onWrong = 0;
  const last = w.traffic.list.map((c) => c.v.p.clone()), life = w.traffic.list.map((c) => c.life), seen = new Set<string>();
  for (let i = 0; i < 60 * 300; i++) {
    w.step([]);
    w.phaseT = Math.max(w.phaseT, 50);
    for (const c of w.traffic.list) {
      if (!c.on) continue;
      n++;
      const p = c.v.p, z = w.arena.zone(p.x, p.z), bridge = z === 'river' && (Math.abs(p.x) < 6.5 || Math.abs(Math.abs(p.x) - 88.5) < 5);
      if (z !== 'road' && !bridge) { off++; if (seen.size < 12) seen.add(`${p.x.toFixed(0)},${p.z.toFixed(0)},${z}`); }
      if (c.speed < 1) slow++;
      if (c.life === life[c.id]) { const d = p.dist(last[c.id]); jump = Math.max(jump, d); far += d; }
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      if (Math.hypot(p.x, p.z) > 24 && Math.abs(p.x) < 6 && Math.abs(fz) > 0.97 && p.x * fz < 0.5) onWrong++;
      if (Math.hypot(p.x, p.z) > 24 && Math.abs(p.z) < 6 && Math.abs(fx) > 0.97 && p.z * fx > -0.5) onWrong++;
      last[c.id].copy(p); life[c.id] = c.life;
    }
    w.events.length = 0;
  }
  console.log('== Jalanan kosong', `rata-rata ${(far / n / DT).toFixed(1)} m/s, pelan ${(100 * slow / n).toFixed(1)}%, loncat terjauh ${jump.toFixed(2)} m`, [...seen].join(' '));
  check(off / n < 0.002, `selalu di aspal (${(100 * off / n).toFixed(2)}% di luar)`);
  check(onWrong / n < 0.02, `di lajur kiri (${(100 * onWrong / n).toFixed(2)}% salah lajur)`);
  check(slow / n < 0.12, 'tidak macet');
  check(jump < 0.6, 'geraknya halus');
}
{
  // ramai dengan bot
  let hit = 0, dead = 0, back = 0, ms = 0, t = 0, loose = 0, boomKill = 0, kills = 0, stuck = 0;
  const kinds = CIVIL.map(() => 0);
  for (let g = 0; g < 6; g++) {
    const w = new World(300 + g * 977);
    w.difficulty = 1; w.fillBots(6); w.startMatch();
    const inp = w.vehicles.map(() => null), mode = w.traffic.list.map(() => 1), still = w.traffic.list.map(() => 0);
    const t0 = performance.now();
    while (w.phase !== 2) {
      w.step(inp); t += DT;
      for (const e of w.events) { if (e.t === EV.civ && e.b === 1) hit++; if (e.t === EV.civ && e.b === 0) { dead++; kinds[e.v % 8]++; } if (e.t === EV.kill) { kills++; if (e.v === 7) boomKill++; } }
      w.events.length = 0;
      for (const c of w.traffic.list) {
        if (c.mode === 2) loose++;
        if (mode[c.id] === 2 && c.mode === 1) back++;
        mode[c.id] = c.mode;
        still[c.id] = c.on && c.mode === 1 && c.v.v.len() < 0.3 ? still[c.id] + DT : 0;
        if (still[c.id] > 12) { stuck++; still[c.id] = 0; }
        if (!Number.isFinite(c.v.p.x + c.v.p.y + c.v.p.z + c.v.q.w)) fails.push('angka rusak');
      }
    }
    ms += performance.now() - t0;
  }
  console.log('== Ramai', `${(t / 6).toFixed(0)}s per match, warga kena ${(hit / 6).toFixed(0)}x, hancur ${(dead / 6).toFixed(1)}x [${kinds.join(' ')}], kembali ke jalur ${(back / 6).toFixed(1)}x, oleng ${(loose / t * DT / 8 * 100).toFixed(1)}%, petarung kalah oleh ledakan ${(100 * boomKill / kills).toFixed(0)}%, ${(ms / (t / DT)).toFixed(3)} ms/langkah`);
  check(dead > 6, 'warga bisa hancur');
  check(back > 6, 'yang oleng kembali ke jalur');
  check(stuck === 0, `tidak ada yang mogok di jalur lebih dari 12 detik (${stuck})`);
}
{
  const w = new World(5);
  w.startMatch(); w.phase = 1; w.phaseT = 1e6;
  const i = w.arena.props.findIndex((p) => p.kind === 'warung');
  w.breakProp(i, -1, 8);
  let t = 0;
  while (!w.propAlive[i] && t < 90) { w.step([]); t += DT; w.events.length = 0; }
  check(t > 35 && t < 65, `warung dibangun lagi setelah ${t.toFixed(0)} detik`);
}
console.log(fails.length ? `\n${fails.length} GAGAL` : '\nSemua uji jalanan lolos.');
process.exit(fails.length ? 1 : 0);
