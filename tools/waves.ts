// Cek mode Bertahan: bot memainkan kursi pemain, lihat sampai gelombang berapa.
import { DIFFICULTY, DT, EV, NO_KIT, VEHICLES } from '../src/core/defs';
import { World } from '../src/core/world';
const games = Number(process.argv[2] ?? 20);
const full = { engine: 3, body: 3, gun: 3, jurus: 3 };
for (const [label, kit] of [['tanpa upgrade', NO_KIT], ['upgrade penuh', full]] as const)
  DIFFICULTY.forEach((d, level) => {
    const reach: number[] = [];
    let time = 0, scrap = 0, kills = 0;
    for (let g = 0; g < games; g++) {
      const w = new World(900 + g * 7919);
      w.difficulty = level;
      w.addPlayer(0, 'aku', g % VEHICLES.length, true, kit);
      w.startWaves();
      const inp = w.vehicles.map(() => null);
      while (w.phase !== 2 && w.tick < 60 * 60 * 20) {
        w.step(inp);
        for (const e of w.events) if (e.t === EV.scrap) scrap += e.v;
        w.events.length = 0;
      }
      reach.push(w.waves!.n);
      time += w.tick * DT;
      kills += w.vehicles[0].kills;
    }
    reach.sort((a, b) => a - b);
    console.log(`${label.padEnd(14)} ${d.name.padEnd(7)} gelombang tengah ${reach[games >> 1]}  terendah ${reach[0]}  tertinggi ${reach[games - 1]}  ${(time / games).toFixed(0)}s  bunuh ${(kills / games).toFixed(1)}  rongsokan ${(scrap / games).toFixed(0)}`);
  });
