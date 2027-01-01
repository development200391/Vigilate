// Noise yang menyambung di tepi (tileable), dihitung sekali lalu dipakai ulang semua lapisan tekstur.

function hash(x: number, y: number, s: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export type Field = Float32Array;

/** Satu set peta noise berukuran S x S. */
export class NoiseSet {
  private cache = new Map<string, Field>();
  constructor(readonly S: number) {}

  /** Value noise berperiode; fx dan fy = jumlah sel melintang dan membujur. */
  private value(fx: number, fy: number, seed: number): Field {
    const S = this.S;
    const out = new Float32Array(S * S);
    for (let y = 0; y < S; y++) {
      const v = (y / S) * fy;
      const j = Math.floor(v);
      let b = v - j;
      b = b * b * b * (b * (b * 6 - 15) + 10);
      for (let x = 0; x < S; x++) {
        const u = (x / S) * fx;
        const i = Math.floor(u);
        let a = u - i;
        a = a * a * a * (a * (a * 6 - 15) + 10);
        const i1 = (i + 1) % fx, j1 = (j + 1) % fy;
        const p = hash(i, j, seed), q = hash(i1, j, seed), r = hash(i, j1, seed), s = hash(i1, j1, seed);
        out[y * S + x] = (p + (q - p) * a) * (1 - b) + (r + (s - r) * a) * b;
      }
    }
    return out;
  }

  fbm(fx: number, fy = fx, oct = 4, seed = 1): Field {
    const key = `f${fx},${fy},${oct},${seed}`;
    const c = this.cache.get(key);
    if (c) return c;
    const n = this.S * this.S;
    const out = new Float32Array(n);
    let amp = 0.5, sum = 0;
    for (let o = 0; o < oct; o++) {
      const ax = fx << o, ay = fy << o;
      if (ax > this.S / 2 || ay > this.S / 2) break;
      const v = this.value(ax, ay, seed + o * 17);
      for (let i = 0; i < n; i++) out[i] += v[i] * amp;
      sum += amp;
      amp *= 0.5;
    }
    for (let i = 0; i < n; i++) out[i] /= sum;
    this.cache.set(key, out);
    return out;
  }

  /** Worley: [jarak ke titik terdekat, selisih ke titik kedua, nomor sel acak]. */
  cells(f: number, seed = 5): [Field, Field, Field] {
    const k = `w${f},${seed}`;
    const c = this.cache.get(k);
    if (c) return [c, this.cache.get(k + 'e')!, this.cache.get(k + 'i')!];
    const S = this.S;
    const d1 = new Float32Array(S * S), ed = new Float32Array(S * S), id = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = (x / S) * f, v = (y / S) * f, i = Math.floor(u), j = Math.floor(v);
      let a = 9, b = 9, c2 = 0;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
        const ii = (i + p + f) % f, jj = (j + q + f) % f;
        const dx = i + p + hash(ii, jj, seed) - u, dy = j + q + hash(ii, jj, seed + 9) - v;
        const d = dx * dx + dy * dy;
        if (d < a) { b = a; a = d; c2 = hash(ii, jj, seed + 31); } else if (d < b) b = d;
      }
      const o = y * S + x;
      d1[o] = Math.min(1, Math.sqrt(a));
      ed[o] = Math.sqrt(b) - Math.sqrt(a);
      id[o] = c2;
    }
    this.cache.set(k, d1);
    this.cache.set(k + 'e', ed);
    this.cache.set(k + 'i', id);
    return [d1, ed, id];
  }

  white(seed = 3): Field {
    const k = `r${seed}`;
    let c = this.cache.get(k);
    if (!c) {
      const S = this.S;
      c = new Float32Array(S * S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) c[y * S + x] = hash(x, y, seed);
      this.cache.set(k, c);
    }
    return c;
  }
}
export const hash2 = hash;
