// Render lagu ke WAV untuk didengar atau diperiksa: npx tsx tools/music.ts <folder> [level]
import { writeFileSync } from 'node:fs';
import { build, INSTRUMENTS, MIX, RATE, type Inst, type Sample } from '../src/audio/band';
import { arrange, bars, SONGS, type SongName } from '../src/audio/songs';
const dir = process.argv[2] ?? '.', only = process.argv[3];
const t0 = performance.now();
const kit = new Map<Inst, Sample[]>(INSTRUMENTS.map((i) => [i, build(i)]));
console.log(`membuat instrumen ${(performance.now() - t0).toFixed(0)} ms, ${([...kit.values()].flat().reduce((n, s) => n + s.data.length, 0) * 4 / 1e6).toFixed(1)} MB`);
for (const name of Object.keys(SONGS) as SongName[]) {
  const s = SONGS[name], n = bars(s), step = 60 / s.bpm / 4, L = new Float32Array(Math.ceil((n * 16 * step + 2.5) * RATE)), R = new Float32Array(L.length);
  const loud = new Map<Inst, number>();
  let notes = 0;
  for (let b = 0; b < n; b++) for (const q of arrange(s, b, only ? Number(only) : Math.min(3, 1 + Math.floor((b / n) * 3)))) {
    notes++;
    const set = kit.get(q.inst)!, sm = q.midi ? set.reduce((a, x) => (Math.abs(x.root - q.midi) < Math.abs(a.root - q.midi) ? x : a)) : set[0];
    const rate = q.midi ? 2 ** ((q.midi - sm.root) / 12) : 1, at = Math.round((b * 16 + q.at) * step * RATE), { g, pan } = MIX[q.inst], dur = q.len ? q.len * step : 9;
    const gl = g * q.vel * Math.cos(((pan + 1) * Math.PI) / 4) * 1.41, gr = g * q.vel * Math.sin(((pan + 1) * Math.PI) / 4) * 1.41;
    let p = 0, e = 0;
    for (let i = 0; p < sm.data.length - 1; i++) {
      const t = i / RATE, env = t < dur ? 1 : Math.exp(-(t - dur) * 28);
      if (env < 0.003) break;
      const k = p | 0, v = (sm.data[k] + (sm.data[k + 1] - sm.data[k]) * (p - k)) * env;
      if (at + i < L.length) { L[at + i] += v * gl; R[at + i] += v * gr; }
      e += v * v * g * g * q.vel * q.vel;
      p += rate * (q.slide ? 2 ** ((q.slide * Math.max(0, 1 - t / 0.075)) / 12) : 1);
    }
    loud.set(q.inst, (loud.get(q.inst) ?? 0) + e);
  }
  let peak = 0, sum = 0;
  for (let i = 0; i < L.length; i++) { peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); sum += L[i] ** 2 + R[i] ** 2; }
  const sec = n * 16 * step;
  console.log(`\n${name}: ${n} birama ${sec.toFixed(1)}s, ${(notes / sec).toFixed(0)} nada/detik, puncak ${peak.toFixed(2)}, RMS ${Math.sqrt(sum / L.length / 2).toFixed(3)}`);
  console.log([...loud].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(10 * Math.log10(v / sec / RATE)).toFixed(1)}dB`).join('  '));
  const o = Buffer.alloc(44 + L.length * 4);
  o.write('RIFF', 0); o.writeUInt32LE(36 + L.length * 4, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(2, 22); o.writeUInt32LE(RATE, 24); o.writeUInt32LE(RATE * 4, 28); o.writeUInt16LE(4, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(L.length * 4, 40);
  for (let i = 0; i < L.length; i++) { o.writeInt16LE(Math.round(Math.tanh(L[i] * 0.8) * 32000), 44 + i * 4); o.writeInt16LE(Math.round(Math.tanh(R[i] * 0.8) * 32000), 46 + i * 4); }
  writeFileSync(`${dir}/${name}.wav`, o);
}
