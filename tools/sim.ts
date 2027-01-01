// Uji tanpa layar: bot melawan bot, dan uji kemudi tiap kendaraan.
import { DT, emptyCmd, EV, VEHICLES, BTN } from '../src/core/defs';
import { World } from '../src/core/world';

const quiet = process.argv.includes('--quiet');

console.log('== Kemudi (jalan lurus dari (0,80) ke tengah) ==');
for (let d = 0; d < VEHICLES.length; d++) {
  const w = new World(5);
  w.addPlayer(0, 'uji', d, false);
  w.phase = 1;
  w.phaseT = 1e9;
  const v = w.vehicles[0];
  v.spawn(-88.5, -40, 0, w.arena);
  const idle = [emptyCmd()];
  for (let i = 0; i < 120; i++) w.step(idle);
  const restY = v.p.y - w.arena.terrain(v.p.x, v.p.z);
  const go = { ...emptyCmd(), throttle: 1 };
  let t20 = 0;
  let maxUp = 1;
  for (let i = 0; i < 60 * 4; i++) {
    w.step([go]);
    if (!t20 && v.v.len() > 20) t20 = i * DT;
    maxUp = Math.min(maxUp, 1 - 2 * (v.q.x * v.q.x + v.q.z * v.q.z));
  }
  const top = v.v.len();
  const turnYaw = v.q.yaw();
  const right = { ...go, steer: 1 };
  for (let i = 0; i < 60; i++) w.step([right]);
  let dy = v.q.yaw() - turnYaw;
  if (dy > Math.PI) dy -= 2 * Math.PI;
  console.log(
    VEHICLES[d].name.padEnd(12),
    `diam y=${restY.toFixed(2)} (ride ${VEHICLES[d].ride})`,
    `0-20: ${t20.toFixed(2)}s top: ${top.toFixed(1)} m/s`,
    `tegak min ${maxUp.toFixed(2)}`,
    `belok kanan 1s: ${((dy * 180) / Math.PI).toFixed(0)} derajat`,
  );
}

console.log('\n== Pertandingan bot ==');
const total: Record<string, { k: number; d: number; n: number; win: number }> = {};
let ms = 0;
let ticks = 0;
const games = 8;
for (let g = 0; g < games; g++) {
  const w = new World(1000 + g * 7919);
  w.difficulty = g % 3;
  w.fillBots(6);
  w.startMatch();
  const inputs = w.vehicles.map(() => null);
  const stat = { shot: 0, hit: 0, explode: 0, smash: 0, pickup: 0, special: 0, kill: 0, land: 0, flip: 0, oob: 0, self: 0 };
  let stuck = 0;
  const last = w.vehicles.map((v) => ({ x: v.p.x, z: v.p.z }));
  const t0 = performance.now();
  let maxProj = 0;
  while (w.phase !== 2) {
    w.step(inputs);
    ticks++;
    maxProj = Math.max(maxProj, w.projectiles.length);
    for (const e of w.events) {
      if (e.t === EV.shot) stat.shot++;
      if (e.t === EV.hit) stat.hit++;
      if (e.t === EV.explode) stat.explode++;
      if (e.t === EV.smash) stat.smash++;
      if (e.t === EV.pickup) stat.pickup++;
      if (e.t === EV.special) stat.special++;
      if (e.t === EV.land) stat.land++;
      if (e.t === EV.kill) {
        stat.kill++;
        if (e.a === 255) stat.self++;
      }
    }
    w.events.length = 0;
    for (const v of w.vehicles) {
      if (1 - 2 * (v.q.x * v.q.x + v.q.z * v.q.z) < 0) stat.flip++;
      if (v.p.y < w.arena.terrain(v.p.x, v.p.z) - 0.5) stat.oob++;
    }
    if (w.tick % 300 === 0) {
      w.vehicles.forEach((v, i) => {
        if (v.alive && Math.hypot(v.p.x - last[i].x, v.p.z - last[i].z) < 2) {
          stuck++;
          if (!quiet) console.log(`   macet: ${v.def.name} di (${v.p.x.toFixed(0)}, ${v.p.z.toFixed(0)}) y=${v.p.y.toFixed(1)}`);
        }
        last[i] = { x: v.p.x, z: v.p.z };
      });
    }
  }
  ms += performance.now() - t0;
  const r = w.ranking();
  console.log(
    `#${g} sulit=${w.difficulty} ${(w.tick * DT).toFixed(0)}s`,
    r.map((v) => `${v.def.name}:${v.kills}/${v.deaths}`).join('  '),
    JSON.stringify(stat), `macet=${stuck} proj<=${maxProj}`,
  );
  r.forEach((v, i) => {
    const s = (total[v.def.name] ??= { k: 0, d: 0, n: 0, win: 0 });
    s.k += v.kills;
    s.d += v.deaths;
    s.n++;
    if (i === 0) s.win++;
  });
}
console.log('\nRata-rata per kendaraan:');
for (const [n, s] of Object.entries(total)) console.log('  ', n.padEnd(12), `bunuh ${(s.k / s.n).toFixed(1)} mati ${(s.d / s.n).toFixed(1)} menang ${s.win}/${s.n}`);
console.log(`Kecepatan simulasi: ${((ticks * DT * 1000) / ms).toFixed(0)}x waktu nyata (${(ms / ticks).toFixed(3)} ms/langkah)`);
void BTN;
