// Cek keseimbangan: banyak pertandingan, satu kendaraan per jenis + satu acak.
import { DT, VEHICLES } from '../src/core/defs';
import { World } from '../src/core/world';
const games = Number(process.argv[2] ?? 30);
const s = VEHICLES.map(() => ({ k: 0, d: 0, n: 0, win: 0 }));
let time = 0;
let kills = 0;
for (let g = 0; g < games; g++) {
  const w = new World(50 + g * 104729);
  w.difficulty = 1;
  // enam kursi, tujuh kendaraan: bergiliran supaya semua sering main
  for (let i = 0; i < 6; i++) w.addPlayer(i, 'b' + i, (g + i) % VEHICLES.length, true);
  w.startMatch();
  const inp = w.vehicles.map(() => null);
  while (w.phase !== 2) { w.step(inp); w.events.length = 0; }
  time += w.tick * DT;
  w.ranking().forEach((v, i) => { const t = s[v.defIdx]; t.k += v.kills; t.d += v.deaths; t.n++; kills += v.kills; if (i === 0) t.win++; });
}
s.forEach((t, i) => console.log(VEHICLES[i].name.padEnd(12), `bunuh ${(t.k / t.n).toFixed(2)}  mati ${(t.d / t.n).toFixed(2)}  rasio ${(t.k / t.d).toFixed(2)}  menang ${((100 * t.win) / t.n).toFixed(0)}%`));
console.log(`rata-rata ${(time / games).toFixed(0)}s, ${(kills / games).toFixed(1)} poin per match`);
