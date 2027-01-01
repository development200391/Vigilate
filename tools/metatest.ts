// Cek progres, mode Bertahan, kerja sama tim, dan lagu: npx tsx tools/metatest.ts
import { CAUSE, EV, NO_KIT, PROJ, tune, VEHICLES } from '../src/core/defs';
import { V3 } from '../src/core/math';
import { World } from '../src/core/world';
import { arrange, bars, SONGS } from '../src/audio/songs';
import { CHALLENGES, parseSave, Progress } from '../src/meta/progress';
let bad = 0;
const ok = (name: string, pass: boolean, note = ''): void => { console.log(`  ${pass ? 'OK   ' : 'GAGAL'} ${name}${note ? ` (${note})` : ''}`); if (!pass) bad++; };

console.log('simpanan');
ok('kosong', parseSave(null).scrap === 0);
ok('rusak diabaikan', parseSave('{bukan json').scrap === 0 && parseSave('{"scrap":"banyak","kits":{"0":{"engine":99}},"done":["palsu","setoran"]}').kits[0].engine === 3);
ok('tantangan palsu dibuang', parseSave('{"done":["palsu","setoran"]}').done.join() === 'setoran');
const p = new Progress();
ok('kendaraan rahasia terkunci', !p.locked(4) && p.locked(5) && p.locked(6));
ok('tidak bisa beli tanpa rongsokan', !p.buy(0, 'body'));
p.save.scrap = 420;
ok('beli dua tingkat', p.buy(0, 'body') && p.buy(0, 'body') && p.save.scrap === 0 && p.kit(0).body === 2);
ok('kendaraan lain tidak ikut naik', p.kit(1).body === 0);
p.begin(); p.wave(5);
ok('gelombang 5 membuka Bentor', !p.locked(5) && p.locked(6));
for (let i = 0; i < 3; i++) p.endDuel({ rank: 1, kills: 10, level: 1, online: false });
ok('tiga kemenangan membuka Odong-odong', !p.locked(6));
p.kill(CAUSE.ram, false); p.kill(CAUSE.boom, true);
ok('penyebab tercatat', p.save.stats.ram === 1 && p.save.stats.boom === 1 && p.save.stats.bosses === 1);
ok('semua id tantangan unik', new Set(CHALLENGES.map((c) => c.id)).size === CHALLENGES.length);

console.log('upgrade dan tim');
const full = tune(VEHICLES[0], { kit: { engine: 3, body: 3, gun: 3, jurus: 3 } });
ok('upgrade penuh', full.hp > VEHICLES[0].hp * 1.25 && full.maxSpeed > VEHICLES[0].maxSpeed && full.dmg > 1.2, `darah ${full.hp}, laju ${full.maxSpeed.toFixed(1)}`);
const w = new World(5);
w.addPlayer(0, 'aku', 0, false, NO_KIT);
w.startWaves();
const inp = w.vehicles.map(() => null);
let started = 0, hurtFriend = 0, scrap = 0;
for (let i = 0; i < 60 * 40 && w.phase !== 2; i++) {
  w.step(inp);
  for (const e of w.events) { if (e.t === EV.wave && e.b === 0) started = e.a; if (e.t === EV.hit && e.b !== 255 && e.b !== e.a && e.a !== 0 && e.b !== 0) hurtFriend++; if (e.t === EV.scrap) scrap++; }
  w.events.length = 0;
}
ok('gelombang 1 mulai', started >= 1);
ok('musuh tidak saling melukai', hurtFriend === 0);
const foe = w.vehicles.find((v) => v.team === 1 && v.active && v.alive);
if (foe) { const n = w.projectiles.length; w.damage(foe, 9999, 0, new V3(0, 0, 0)); ok('musuh hancur menjatuhkan rongsokan', w.projectiles.filter((q) => q.type === PROJ.scrap).length > 0 && w.projectiles.length > n); }
const lives = w.waves!.lives;
w.vehicles[0].alive = true; w.vehicles[0].shieldT = 0; w.damage(w.vehicles[0], 9999, 1, new V3(0, 0, 0));
ok('nyawa berkurang', w.waves!.lives === lives - 1);
for (let k = 0; k < 9; k++) { w.waves!.lives = 1; w.vehicles[0].alive = true; w.vehicles[0].hp = 1; w.vehicles[0].shieldT = 0; if (w.phase === 1) w.damage(w.vehicles[0], 999, 1, new V3(0, 0, 0)); }
for (let i = 0; i < 300 && w.phase !== 2; i++) w.step(inp);
ok('nyawa habis mengakhiri permainan', w.phase === 2);
const boss = w.waves!.plan(5), late = w.waves!.plan(30);
ok('gelombang 5 berbos', boss[0].boss && boss[0].scale > 1 && late.length <= 14);

console.log('lagu');
for (const [name, s] of Object.entries(SONGS)) for (const level of [0, 1, 2, 3]) {
  let n = 0, wrong = 0;
  for (let b = 0; b < bars(s) * 2; b++) for (const q of arrange(s, b, level, 2)) { n++; if (q.at < 0 || q.at >= 16 || !(q.vel > 0 && q.vel <= 1) || (q.midi && (q.midi < 24 || q.midi > 100))) wrong++; }
  if (level === 3 || wrong) ok(`${name} level ${level}`, wrong === 0 && n > 0, `${n} nada`);
}
console.log(bad ? `\n${bad} cek GAGAL` : '\nSemua cek lolos.');
process.exit(bad ? 1 : 0);
