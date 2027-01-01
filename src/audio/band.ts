// Instrumen orkes koplo, dihitung sebagai contoh suara (sample) tanpa file audio. Murni matematika: dipakai game dan tools/music.ts.

export const RATE = 32000;
export type Inst =
  | 'dut' | 'tung' | 'tak' | 'ket' | 'kick' | 'clap' | 'kecrek' | 'hat' | 'bass' | 'organ' | 'suling' | 'mandolin' | 'tiup' | 'orgen' | 'hok' | 'ya' | 'gong';

export interface Sample {
  data: Float32Array;
  /** nada dasar (MIDI) untuk instrumen bernada; 0 = perkusi */
  root: number;
}

const TAU = Math.PI * 2;
const hz = (m: number): number => 440 * 2 ** ((m - 69) / 12);
const clamp = (v: number): number => Math.max(-1, Math.min(1, v));

/** Acak tetap, supaya suaranya sama di semua perangkat. */
function noise(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2147483648 - 1; };
}
function make(sec: number, fn: (t: number, i: number) => number): Float32Array {
  const d = new Float32Array(Math.round(sec * RATE));
  for (let i = 0; i < d.length; i++) d[i] = fn(i / RATE, i);
  const fade = Math.min(d.length, 256);
  for (let i = 0; i < fade; i++) d[d.length - 1 - i] *= i / fade;
  return d;
}
/** Saring lolos-rendah/tinggi satu kutub dengan frekuensi yang boleh berubah. */
function lp(): (x: number, f: number) => number {
  let y = 0;
  return (x, f) => { y += (1 - Math.exp((-TAU * f) / RATE)) * (x - y); return y; };
}
/** Saring resonan dua kutub (lolos-pita) untuk formant suara manusia. */
function bp(f: number, q: number): (x: number, f2?: number) => number {
  let low = 0, band = 0;
  return (x, f2) => { const k = 2 * Math.sin((Math.PI * (f2 ?? f)) / RATE); low += k * band; const high = x - low - band / q; band += k * high; return band; };
}
function norm(d: Float32Array, peak: number): Float32Array {
  let m = 0;
  for (const v of d) m = Math.max(m, Math.abs(v));
  if (m > 0) for (let i = 0; i < d.length; i++) d[i] *= peak / m;
  return d;
}
/** Gelombang gergaji yang dihaluskan supaya tidak berdesis. */
function saw(ph: number, dt: number): number {
  let v = 2 * ph - 1;
  if (ph < dt) { const t = ph / dt; v -= t + t - t * t - 1; } else if (ph > 1 - dt) { const t = (ph - 1) / dt; v -= t * t + t + t + 1; }
  return v;
}

function kendangLow(): Float32Array {
  const n = noise(7), f = lp();
  let ph = 0;
  // "dut": kulit ditekan telapak, nadanya naik sesudah dipukul
  return norm(make(0.46, (t) => {
    ph += (66 + 62 * (1 - Math.exp(-t * 17))) / RATE;
    return Math.tanh(1.7 * (Math.sin(TAU * ph) + 0.22 * Math.sin(TAU * ph * 2)) * Math.exp(-t * 7.5)) + f(n(), 900) * Math.exp(-t * 90) * 1.4;
  }), 0.95);
}
function kendangMid(): Float32Array {
  const n = noise(9);
  return norm(make(0.3, (t) => {
    const b = 236 * (1 + 0.05 * Math.exp(-t * 45));
    return (Math.sin(TAU * b * t) + 0.5 * Math.sin(TAU * b * 1.59 * t) * Math.exp(-t * 10) + 0.28 * Math.sin(TAU * b * 2.14 * t) * Math.exp(-t * 18)) * Math.exp(-t * 15) + n() * Math.exp(-t * 260) * 0.5;
  }), 0.8);
}
function slap(sec: number, seed: number, tone: number, dark: number): Float32Array {
  const n = noise(seed), a = bp(2300, 1.1), b = bp(4300, 1.4);
  return norm(make(sec, (t) => { const x = n(); return (a(x) + b(x) * 0.7) * Math.exp(-t * dark) + Math.sin(TAU * tone * t) * Math.exp(-t * dark * 0.8) * 0.6; }), 0.8);
}
function clap(): Float32Array {
  const n = noise(21), f = bp(1500, 1.3);
  return norm(make(0.24, (t) => { const r = t < 0.03 ? Math.exp(-((t * 100) % 1) * 5) : Math.exp(-(t - 0.03) * 21); return f(n()) * r; }), 0.8);
}
function kecrek(sec: number, seed: number, decay: number): Float32Array {
  const n = noise(seed), h = lp(), P = [5230, 6890, 8170, 9640];
  return norm(make(sec, (t) => { const x = n(), hi = x - h(x, 5200); return (hi * 0.8 + P.reduce((s, f, i) => s + Math.sin(TAU * f * t + i) * 0.16, 0)) * Math.exp(-t * decay); }), 0.6);
}
function bass(root: number): Float32Array {
  const f = hz(root), a = lp(), b = lp();
  let ph = 0;
  return norm(make(0.9, (t) => {
    ph = (ph + f / RATE) % 1;
    const x = saw(ph, f / RATE) * 0.7 + Math.sin(TAU * ph) * 0.9, c = 190 + 1700 * Math.exp(-t * 15);
    return Math.tanh(1.5 * b(a(x, c), c * 1.6)) * (Math.exp(-t * 2.6)) * Math.min(1, t * 400);
  }), 0.9);
}
function organ(root: number): Float32Array {
  const f = hz(root), D = [[1, 1], [2, 0.75], [3, 0.5], [4, 0.34], [6, 0.2], [8, 0.13]];
  return norm(make(0.5, (t) => D.reduce((s, [k, g]) => s + g * (Math.sin(TAU * f * k * t) + 0.6 * Math.sin(TAU * f * k * 1.0035 * t + k)), 0) * Math.min(1, t * 300) * Math.exp(-t * 5)), 0.8);
}
/** Suling: hampir sinus, ada napas di awal, bergetar setelah ditahan. */
function suling(root: number): Float32Array {
  const f = hz(root), n = noise(root), a = bp(f * 2, 3), b = bp(f * 3.1, 2);
  let ph = 0;
  return norm(make(2, (t) => {
    const vib = Math.min(1, Math.max(0, t - 0.16) * 5);
    ph += (f * (1 + 0.011 * vib * Math.sin(TAU * 5.9 * t) - 0.02 * Math.exp(-t * 60))) / RATE;
    const x = n(), breath = (a(x) * 0.5 + b(x) * 0.35) * (0.05 + 0.5 * Math.exp(-t * 26));
    return (Math.sin(TAU * ph) + 0.26 * Math.sin(TAU * ph * 2 + 0.4) + 0.12 * Math.sin(TAU * ph * 3) + breath) * Math.min(1, t * 55) * (1 - 0.1 * vib * Math.sin(TAU * 5.9 * t + 1));
  }), 0.8);
}
/** Orgen tunggal: sengau dan bergetar, suara utama panggung koplo. */
function orgen(root: number): Float32Array {
  const f = hz(root), a = lp(), q = bp(1500, 1.2);
  let p1 = 0, p2 = 0.3;
  return norm(make(2, (t) => {
    const v = 1 + 0.009 * Math.min(1, Math.max(0, t - 0.1) * 6) * Math.sin(TAU * 6.3 * t);
    p1 = (p1 + (f * v) / RATE) % 1; p2 = (p2 + (f * 1.006 * v) / RATE) % 1;
    const dt = f / RATE, x = saw(p1, dt) - saw((p1 + 0.3) % 1, dt) + 0.7 * saw(p2, dt);
    return (a(x, 3400) * 0.7 + q(x) * 0.5) * Math.min(1, t * 120);
  }), 0.7);
}
/** Mandolin: senar dipetik (Karplus-Strong), dua senar sedikit sumbang. */
function mandolin(root: number): Float32Array {
  const one = (f: number, seed: number): Float32Array => {
    const len = RATE / f - 0.48, N = Math.floor(len), fr = len - N, n = noise(seed), buf = new Float32Array(N + 2), pre = lp();
    for (let i = 0; i < buf.length; i++) buf[i] = pre(n(), 5200);
    let p = 0, last = 0;
    return make(0.9, (t) => {
      const i1 = (p + 1) % buf.length, i2 = (p + 2) % buf.length, x = buf[i1] * fr + buf[i2] * (1 - fr);
      buf[p % buf.length] = (x * 0.52 + last * 0.48) * 0.9965; last = x; p++;
      return x * Math.exp(-t * 3.4);
    });
  };
  const f = hz(root), a = one(f, 31), b = one(f * 1.004, 77);
  return norm(make(0.9, (_t, i) => a[i] + b[i] * 0.8), 0.8);
}
function brass(root: number): Float32Array {
  const f = hz(root), a = lp(), b = lp(), ph = [0, 0.3, 0.6], det = [1, 1.005, 0.9955];
  return norm(make(0.55, (t) => {
    let x = 0;
    for (let k = 0; k < 3; k++) { ph[k] = (ph[k] + (f * det[k] * (1 - 0.03 * Math.exp(-t * 40))) / RATE) % 1; x += saw(ph[k], f / RATE); }
    const c = 500 + 3600 * Math.min(1, t * 24) * Math.exp(-t * 4);
    return Math.tanh(b(a(x, c), c)) * Math.min(1, t * 120) * Math.exp(-t * 4.2);
  }), 0.8);
}
/** Sorakan penonton: lima suara serempak lewat formant vokal. */
function shout(sec: number, from: readonly [number, number], to: readonly [number, number], pitch: number, h: number): Float32Array {
  const n = noise(pitch), fa = bp(from[0], 7), fb = bp(from[1], 9), fc = bp(2700, 6), ph = [0, 0.2, 0.5, 0.7, 0.9], det = [1, 1.05, 0.93, 1.13, 0.86];
  return norm(make(sec, (t) => {
    const k = Math.min(1, t / (sec * 0.5)), p = pitch * (1 + 0.16 * Math.sin(Math.min(1, t / sec) * Math.PI));
    let x = 0;
    for (let i = 0; i < 5; i++) { ph[i] = (ph[i] + (p * det[i]) / RATE) % 1; x += saw(ph[i], (p * det[i]) / RATE); }
    x = x * 0.3 + n() * (0.12 + h * Math.exp(-t * 45));
    return (fa(x, from[0] + (to[0] - from[0]) * k) + fb(x, from[1] + (to[1] - from[1]) * k) * 0.7 + fc(x) * 0.25) * Math.min(1, t * 60) * Math.min(1, (sec - t) * 14);
  }), 0.75);
}
function gong(): Float32Array {
  const P = [[1, 1], [1.52, 0.5], [2.03, 0.4], [2.71, 0.25], [3.9, 0.12]];
  return norm(make(2.2, (t) => P.reduce((s, [k, g], i) => s + g * Math.sin(TAU * 82 * k * t * (1 + 0.003 * Math.sin(TAU * 3 * t))) * Math.exp(-t * (1.5 + i * 1.3)), 0) * Math.min(1, t * 200)), 0.8);
}

const RECIPE: Record<Inst, () => Sample[]> = {
  dut: () => [{ data: kendangLow(), root: 0 }],
  tung: () => [{ data: kendangMid(), root: 0 }],
  tak: () => [{ data: slap(0.13, 11, 640, 42), root: 0 }],
  ket: () => [{ data: slap(0.07, 13, 900, 85), root: 0 }],
  kick: () => { let ph = 0; return [{ data: norm(make(0.3, (t) => { ph += (47 + 130 * Math.exp(-t * 32)) / RATE; return Math.tanh(1.8 * Math.sin(TAU * ph) * Math.exp(-t * 9)) + Math.exp(-t * 500) * 0.4; }), 0.95), root: 0 }]; },
  clap: () => [{ data: clap(), root: 0 }],
  kecrek: () => [{ data: kecrek(0.14, 17, 30), root: 0 }],
  hat: () => [{ data: kecrek(0.26, 19, 12), root: 0 }],
  bass: () => [33, 40].map((root) => ({ data: bass(root), root })),
  organ: () => [60, 69].map((root) => ({ data: organ(root), root })),
  suling: () => [69, 76, 83].map((root) => ({ data: suling(root), root })),
  orgen: () => [64, 73].map((root) => ({ data: orgen(root), root })),
  mandolin: () => [64, 71, 78].map((root) => ({ data: mandolin(root), root })),
  tiup: () => [57, 65].map((root) => ({ data: brass(root), root })),
  hok: () => [{ data: shout(0.17, [460, 850], [560, 980], 205, 0.9), root: 0 }],
  ya: () => [{ data: shout(0.3, [380, 1900], [800, 1300], 225, 0.1), root: 0 }],
  gong: () => [{ data: gong(), root: 0 }],
};
export const INSTRUMENTS = Object.keys(RECIPE) as Inst[];
export const build = (i: Inst): Sample[] => RECIPE[i]().map((s) => { for (let k = 0; k < s.data.length; k++) s.data[k] = clamp(s.data[k]); return s; });

/** Tata suara panggung: kerasnya dan letaknya di kiri-kanan. */
export const MIX: Record<Inst, { g: number; pan: number }> = {
  dut: { g: 0.6, pan: -0.08 }, tung: { g: 0.44, pan: 0.14 }, tak: { g: 0.36, pan: 0.22 }, ket: { g: 0.15, pan: 0.22 }, kick: { g: 0.52, pan: 0 }, clap: { g: 0.26, pan: -0.1 },
  kecrek: { g: 0.17, pan: -0.4 }, hat: { g: 0.14, pan: 0.4 }, bass: { g: 0.42, pan: 0 }, organ: { g: 0.18, pan: -0.35 }, suling: { g: 0.17, pan: 0.12 }, orgen: { g: 0.17, pan: -0.14 },
  mandolin: { g: 0.34, pan: 0.38 }, tiup: { g: 0.22, pan: 0.3 }, hok: { g: 0.26, pan: -0.3 }, ya: { g: 0.28, pan: 0.3 }, gong: { g: 0.34, pan: 0 },
};
