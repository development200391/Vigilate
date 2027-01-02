import { clamp, DEG, Rng, smooth, V3 } from './math';

export const MAP_HALF = 120; // setengah ukuran mesh tanah
export const PLAY_HALF = 107; // batas main
export const CELL = 3;
export const GRID_N = (MAP_HALF * 2) / CELL + 1;

export type PropKind =
  | 'house' | 'warung' | 'shop' | 'canopy' | 'column' | 'pump' | 'monument' | 'ramp' | 'container' | 'bridge'
  | 'stall' | 'cart' | 'palm' | 'tree' | 'pole' | 'drum' | 'halte' | 'wreck' | 'slab' | 'crane' | 'gapura'
  | 'watertower' | 'saung' | 'sandpile' | 'cone' | 'billboard' | 'pos'
  | 'motor' | 'pagar' | 'kursi' | 'tong' | 'jemuran' | 'umbul';

export interface Prop {
  kind: PropKind;
  x: number;
  z: number;
  yaw: number;
  /** setengah lebar (x lokal) dan setengah panjang (z lokal) */
  hx: number;
  hz: number;
  /** dasar dan tinggi kotak tabrakan */
  y: number;
  h: number;
  /** tinggi permukaan di ujung -z dan +z lokal (beda = ramp) */
  s0: number;
  s1: number;
  round: boolean;
  walk: boolean;
  smash: boolean; // hancur kalau ditabrak
  hp: number; // 0 = tidak bisa dihancurkan
  explosive: boolean;
  ghost: boolean; // hanya hiasan, tanpa tabrakan
  variant: number;
  sin: number;
  cos: number;
}

export type Zone = 'grass' | 'road' | 'dirt' | 'paving' | 'sawah' | 'river' | 'concrete';

const BRIDGES = [
  { x: 0, hw: 6.5 },
  { x: -88.5, hw: 5 },
  { x: 88.5, hw: 5 },
];
const RIVER_Z = -58.5;

export class Arena {
  readonly heights = new Float32Array(GRID_N * GRID_N);
  readonly props: Prop[] = [];
  readonly spawns: { x: number; z: number; yaw: number }[] = [];
  readonly pickups: { x: number; y: number; z: number }[] = [];
  /** Normal tanah dari panggilan ground() terakhir */
  readonly gn = new V3(0, 1, 0);
  /** Indeks prop dari ground() terakhir, -1 = tanah */
  groundProp = -1;
  private readonly cells: number[][] = [];
  private static readonly HASH = 12;
  private static readonly HN = Math.ceil((MAP_HALF * 2) / 12);

  constructor() {
    for (let j = 0; j < GRID_N; j++) {
      for (let i = 0; i < GRID_N; i++) {
        this.heights[j * GRID_N + i] = terrainShape(-MAP_HALF + i * CELL, -MAP_HALF + j * CELL);
      }
    }
    this.layout();
    this.buildHash();
    this.aimSpawns();
  }

  /** Putar tiap titik muncul ke arah yang lega, sedekat mungkin dengan arah ke tengah arena. */
  private aimSpawns(): void {
    const alive = new Uint8Array(this.props.length).fill(1);
    const a = new V3();
    const b = new V3();
    const reach = 45;
    for (const s of this.spawns) {
      let best = s.yaw;
      let score = -Infinity;
      for (let k = -12; k <= 12; k++) {
        const yaw = s.yaw + (k / 12) * Math.PI;
        let free = 1;
        // periksa kipas sempit, bukan satu garis, supaya belok sedikit pun tetap aman
        for (const o of [-0.35, -0.15, 0, 0.15, 0.35]) {
          for (const side of [-1.6, 1.6]) {
            const h = yaw + o;
            a.set(s.x + Math.cos(yaw) * side, this.terrain(s.x, s.z) + 1.1, s.z - Math.sin(yaw) * side);
            b.set(a.x + Math.sin(h) * reach, 0, a.z + Math.cos(h) * reach);
            b.y = Math.max(a.y, this.terrain(b.x, b.z) + 1.1);
            const out = Math.max(Math.abs(b.x), Math.abs(b.z)) > PLAY_HALF - 6 ? 0.45 : 1;
            free = Math.min(free, this.raycast(a, b, alive, true) * out);
          }
        }
        const sc = free - Math.abs(k) * 0.035;
        if (sc > score) {
          score = sc;
          best = yaw;
        }
      }
      s.yaw = best;
    }
  }

  // ---------- tanah ----------

  /** Tinggi tanah, memakai pembagian segitiga yang sama dengan mesh supaya roda pas menempel. */
  terrain(x: number, z: number): number {
    const fx = clamp((x + MAP_HALF) / CELL, 0, GRID_N - 1.001);
    const fz = clamp((z + MAP_HALF) / CELL, 0, GRID_N - 1.001);
    const i = Math.floor(fx);
    const j = Math.floor(fz);
    const u = fx - i;
    const v = fz - j;
    const k = j * GRID_N + i;
    const h = this.heights;
    const a = h[k];
    const b = h[k + 1];
    const c = h[k + GRID_N];
    const d = h[k + GRID_N + 1];
    if (u + v <= 1) return a + (b - a) * u + (c - a) * v;
    return d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }

  /** Permukaan tertinggi di (x,z) yang tidak lebih tinggi dari refY (tanah, atap, jembatan, ramp). */
  ground(x: number, z: number, refY: number): number {
    const e = 0.9;
    let best = this.terrain(x, z);
    this.groundProp = -1;
    this.gn
      .set(this.terrain(x - e, z) - this.terrain(x + e, z), 2 * e, this.terrain(x, z - e) - this.terrain(x, z + e))
      .norm();
    const list = this.near(x, z);
    for (const i of list) {
      const p = this.props[i];
      if (!p.walk) continue;
      const dx = x - p.x;
      const dz = z - p.z;
      const lx = dx * p.cos - dz * p.sin;
      const lz = dx * p.sin + dz * p.cos;
      if (Math.abs(lx) > p.hx || Math.abs(lz) > p.hz) continue;
      const t = (lz + p.hz) / (2 * p.hz);
      const s = p.y + p.s0 + (p.s1 - p.s0) * t;
      if (s > refY || s <= best) continue;
      best = s;
      this.groundProp = i;
      const slope = (p.s1 - p.s0) / (2 * p.hz);
      // normal lokal (0, 1, -slope) diputar ke dunia
      this.gn.set(-slope * p.sin, 1, -slope * p.cos).norm();
    }
    return best;
  }

  zone(x: number, z: number): Zone {
    const ax = Math.abs(x);
    const az = Math.abs(z);
    const r = Math.hypot(x, z);
    if (r < 6) return 'grass';
    if (ax < 6 || az < 6 || r < 19) return 'road';
    if (z > -66 && z < -51) return 'river';
    if ((ax > 84 && ax < 93 && az < 93) || (az > 84 && az < 93 && ax < 93)) return 'road';
    if (x > 36 && x < 81 && z > 30 && z < 81) return 'sawah';
    if (x > -57 && x < -18 && z > 6 && z < 48) return 'concrete';
    if (x > 9 && x < 81 && z > -48 && z < -9) return 'paving';
    if (x < -9 && x > -81 && z > -48 && z < -9) return 'concrete';
    if (z < -69 && z > -84) return 'dirt';
    if (x < -18 && x > -81 && z > 48 && z < 84) return 'dirt';
    return 'grass';
  }

  // ---------- pencarian ----------

  near(x: number, z: number): number[] {
    const i = clamp(Math.floor((x + MAP_HALF) / Arena.HASH), 0, Arena.HN - 1);
    const j = clamp(Math.floor((z + MAP_HALF) / Arena.HASH), 0, Arena.HN - 1);
    return this.cells[j * Arena.HN + i];
  }

  private buildHash(): void {
    const n = Arena.HN;
    const pad = 3.2;
    for (let k = 0; k < n * n; k++) this.cells.push([]);
    this.props.forEach((p, idx) => {
      if (p.ghost) return;
      const ex = Math.abs(p.cos) * p.hx + Math.abs(p.sin) * p.hz + pad;
      const ez = Math.abs(p.sin) * p.hx + Math.abs(p.cos) * p.hz + pad;
      const i0 = clamp(Math.floor((p.x - ex + MAP_HALF) / Arena.HASH), 0, n - 1);
      const i1 = clamp(Math.floor((p.x + ex + MAP_HALF) / Arena.HASH), 0, n - 1);
      const j0 = clamp(Math.floor((p.z - ez + MAP_HALF) / Arena.HASH), 0, n - 1);
      const j1 = clamp(Math.floor((p.z + ez + MAP_HALF) / Arena.HASH), 0, n - 1);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) this.cells[j * n + i].push(idx);
    });
  }

  /**
   * Garis dari a ke b. Mengembalikan 0..1 titik tabrak pertama, 1 = bebas.
   * hitProp diisi indeks prop, -1 kalau tanah, -2 kalau bebas.
   */
  hitProp = -2;
  raycast(a: V3, b: V3, alive: Uint8Array, skipSmash = false): number {
    let best = 1;
    this.hitProp = -2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      if (p.ghost || !alive[i] || (skipSmash && p.smash)) continue;
      const ox = a.x - p.x;
      const oz = a.z - p.z;
      const lx = ox * p.cos - oz * p.sin;
      const lz = ox * p.sin + oz * p.cos;
      const rx = dx * p.cos - dz * p.sin;
      const rz = dx * p.sin + dz * p.cos;
      const top = Math.max(p.h, p.s0, p.s1);
      const t = slab(lx, a.y - p.y - top / 2, lz, rx, dy, rz, p.hx, top / 2, p.hz);
      if (t >= 0 && t < best) {
        if (p.s0 !== p.s1) {
          // ramp: cek apakah titik masuk memang di bawah permukaan miring
          const lzh = lz + rz * t;
          const yh = a.y + dy * t - p.y;
          const s = p.s0 + ((p.s1 - p.s0) * (lzh + p.hz)) / (2 * p.hz);
          if (yh > s + 0.2) continue;
        }
        best = t;
        this.hitProp = i;
      }
    }
    const len = Math.hypot(dx, dz);
    const steps = Math.max(1, Math.ceil(len / 2.5));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      if (t > best) break;
      if (a.y + dy * t < this.terrain(a.x + dx * t, a.z + dz * t)) {
        best = t;
        this.hitProp = -1;
        break;
      }
    }
    return best;
  }

  // ---------- tata letak ----------

  private add(kind: PropKind, x: number, z: number, o: Partial<Prop> = {}): Prop {
    const yaw = o.yaw ?? 0;
    const h = o.h ?? 2;
    const p: Prop = {
      kind, x, z, yaw,
      hx: o.hx ?? 1,
      hz: o.hz ?? 1,
      y: o.y ?? this.terrain(x, z),
      h,
      s0: o.s0 ?? h,
      s1: o.s1 ?? h,
      round: o.round ?? false,
      walk: o.walk ?? false,
      smash: o.smash ?? false,
      hp: o.hp ?? 0,
      explosive: o.explosive ?? false,
      ghost: o.ghost ?? false,
      variant: o.variant ?? 0,
      sin: Math.sin(yaw),
      cos: Math.cos(yaw),
    };
    this.props.push(p);
    return p;
  }

  private layout(): void {
    const rng = new Rng(77123);
    const S = Math.PI; // menghadap -z
    const E = Math.PI / 2; // menghadap +x

    // --- pusat ---
    this.add('monument', 0, 0, { hx: 3.4, hz: 3.4, h: 14, round: true });

    // --- jembatan: pelat yang bisa dilewati di atas kali ---
    BRIDGES.forEach((b, i) => {
      this.add('bridge', b.x, RIVER_Z, { hx: b.hw, hz: 9.5, y: -0.55, h: 0.6, s0: 0.6, s1: 0.6, walk: true, variant: i });
    });

    // --- SPBU dan kampung (kiri atas) ---
    this.add('canopy', -38, 22, { hx: 11, hz: 6, y: 5.2, h: 0.9, walk: true });
    for (const [cx, cz] of [[-47, 18], [-29, 18], [-47, 26], [-29, 26]]) this.add('column', cx, cz, { hx: 0.35, hz: 0.35, h: 5.2 });
    for (const cx of [-43, -38, -33]) this.add('pump', cx, 22, { hx: 0.8, hz: 1.3, h: 2, hp: 30, explosive: true });
    this.add('shop', -38, 39, { hx: 9, hz: 4.5, h: 3.6, walk: true, yaw: S });
    this.add('ramp', -52, 39, { hx: 3, hz: 5.5, h: 3.6, s0: 0, s1: 3.6, walk: true, yaw: E });
    const houses: [number, number, number][] = [
      [-76, 57, S], [-60, 56, S], [-44, 58, S], [-28, 57, S],
      [-70, 75, S], [-52, 76, S], [-34, 75, S],
      [-74, 20, E], [-74, 36, E],
      [26, 15.5, S], [44, 15.5, S], [63, 15.5, S],
      [22, 40, -E], [22, 58, -E], [22, 75, -E],
    ];
    houses.forEach(([x, z, yaw], i) => this.add('house', x, z, { hx: 5, hz: 4.2, h: 4.4, yaw, variant: i }));
    this.add('pos', -66, 47, { hx: 1.6, hz: 1.6, h: 3, yaw: S });
    for (const x of [-7.6, 7.6]) this.add('gapura', x, 46, { hx: 0.9, hz: 0.9, h: 6.5, variant: x < 0 ? 0 : 1 });

    // --- sawah (kanan atas) ---
    this.add('saung', 58, 55, { hx: 2.6, hz: 2.6, h: 3.2, yaw: 0.3 });

    // --- pasar (kanan bawah) ---
    let v = 0;
    for (const z of [-17, -29, -41]) {
      for (const x of [25, 37, 49, 61, 73]) {
        if (rng.next() < 0.08) continue;
        this.add('stall', x + rng.range(-0.8, 0.8), z, { hx: 2.6, hz: 1.6, h: 2.8, smash: true, hp: 18, variant: v++, yaw: z === -29 ? 0 : S });
      }
    }
    for (const [x, z] of [[31, -23], [44, -35], [56, -23], [67, -35], [14, -35], [79, -23]]) {
      this.add('cart', x, z, { hx: 0.8, hz: 1.2, h: 2.1, smash: true, hp: 8, yaw: rng.range(0, 6), variant: v++ });
    }
    for (const z of [-19, -27]) this.add('gapura', 13, z, { hx: 0.7, hz: 0.7, h: 6, variant: 2 });
    this.add('watertower', 79, -44, { hx: 2.2, hz: 2.2, h: 11, hp: 0 });
    for (const [x, z] of [[20, 21], [35, 20], [53, 20]]) this.add('warung', x, z + 3.5, { hx: 2.6, hz: 1.8, h: 3, smash: true, hp: 30, yaw: S, variant: v++ });

    // --- terminal (kiri bawah) ---
    this.add('halte', -26, -14, { hx: 7, hz: 1.8, h: 3.4, walk: true, yaw: 0 });
    this.add('container', -44, -26, { hx: 6.2, hz: 1.6, h: 2.8, walk: true, variant: 0 });
    this.add('container', -44, -29.3, { hx: 6.2, hz: 1.6, h: 2.8, walk: true, variant: 1 });
    this.add('container', -28, -40, { hx: 6.2, hz: 1.6, h: 2.8, walk: true, variant: 2, yaw: 0.2 });
    this.add('container', -62, -43, { hx: 6.2, hz: 1.6, h: 2.8, walk: true, variant: 3, yaw: -0.1 });
    this.add('ramp', -54.7, -27.6, { hx: 3, hz: 4.5, h: 2.8, s0: 0, s1: 2.8, walk: true, yaw: E });
    this.add('ramp', -33.3, -27.6, { hx: 3, hz: 4.5, h: 2.8, s0: 0, s1: 2.8, walk: true, yaw: -E });
    this.add('wreck', -73, -17, { hx: 1.4, hz: 4.6, h: 3, yaw: 0.35 });
    this.add('wreck', -18, -30, { hx: 1.4, hz: 4.6, h: 3, yaw: 0.05, variant: 1 });

    // --- ramp lompat kali ---
    this.add('ramp', -40, -46.5, { hx: 3.4, hz: 4.5, h: 2.6, s0: 0, s1: 2.6, walk: true, yaw: S, variant: 1 });
    this.add('ramp', 40, -70.5, { hx: 3.4, hz: 4.5, h: 2.6, s0: 0, s1: 2.6, walk: true, yaw: 0, variant: 1 });

    // --- proyek (bawah) ---
    this.add('slab', 46, -97, { hx: 10, hz: 6, y: 2.8, h: 0.5, walk: true });
    for (const [x, z] of [[37, -92], [55, -92], [37, -102], [55, -102]]) this.add('column', x, z, { hx: 0.45, hz: 0.45, h: 2.9 });
    this.add('ramp', 31, -97, { hx: 3, hz: 5.2, h: 3.3, s0: 0, s1: 3.3, walk: true, yaw: E, variant: 1 });
    this.add('crane', 70, -98, { hx: 1.6, hz: 1.6, h: 26 });
    this.add('sandpile', 16, -99, { hx: 3, hz: 3, h: 2.2, round: true });
    for (const [x, z] of [[62, -80], [64, -81.5], [20, -80], [-22, -96], [-24, -95]]) this.add('drum', x, z, { hx: 0.45, hz: 0.45, h: 1.3, round: true, smash: true, hp: 4, explosive: true });
    for (const [x, z] of [[-36, -44], [-37.5, -43], [-64, -30], [-22, 30], [-52, 28], [30, -46], [76, 24]]) this.add('drum', x, z, { hx: 0.45, hz: 0.45, h: 1.3, round: true, smash: true, hp: 4, explosive: true });
    for (let i = 0; i < 9; i++) this.add('cone', -8 + i * 2, -77, { hx: 0.3, hz: 0.3, h: 0.8, round: true, smash: true, hp: 1 });

    // --- papan reklame ---
    this.add('billboard', -24, -72, { hx: 0.5, hz: 0.5, h: 9, yaw: 0.25, variant: 0 });
    this.add('billboard', 30, -8.6, { hx: 0.5, hz: 0.5, h: 9, yaw: -0.5, variant: 1 });
    this.add('billboard', -80, 7.8, { hx: 0.5, hz: 0.5, h: 9, yaw: 1.2, variant: 2 });

    // --- tiang listrik sepanjang jalan ---
    for (let t = -80; t <= 80; t += 20) {
      if (Math.abs(t) < 21) continue;
      if (Math.abs(t - RIVER_Z) > 11) this.add('pole', -7.4, t, { hx: 0.2, hz: 0.2, h: 8, round: true, smash: true, hp: 12 });
      this.add('pole', t, -7.4, { hx: 0.2, hz: 0.2, h: 8, round: true, smash: true, hp: 12, yaw: E });
    }

    // --- pohon ---
    const palms: [number, number][] = [
      [36, 28], [46, 27.5], [57, 27], [70, 28], [34, 44], [34, 60], [34, 76], [82, 40], [82, 62], [60, 82.5], [46, 82.5],
      [-14, 66], [-14, 80], [-84, 47], [-16, 40], [-60, 10], [66, -50], [20, -50], [-14, -50], [-70, -49],
      [-30, -84], [-64, -84], [8.5, -88], [8.5, -102], [78, -84],
    ];
    for (const [x, z] of palms) this.add('palm', x, z, { hx: 0.28, hz: 0.28, h: 8, round: true, smash: true, hp: 25, yaw: rng.range(0, 6), variant: rng.int(3) });
    const trees: [number, number][] = [
      [14, 30], [-64, 29], [-63, 66], [-20, 70], [14, 84], [-78, -44], [84, -80], [-8.5, -94], [-86, 78], [76, 84],
    ];
    for (const [x, z] of trees) this.add('tree', x, z, { hx: 0.5, hz: 0.5, h: 6, round: true, hp: 0, yaw: rng.range(0, 6), variant: rng.int(3) });
    // hutan pinggir, hanya hiasan
    for (let k = 0; k < 96; k++) {
      const a = (k / 96) * Math.PI * 2 + rng.range(-0.02, 0.02);
      const m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      const d = rng.range(109.5, 117) / m;
      this.add(rng.next() < 0.45 ? 'palm' : 'tree', Math.cos(a) * d, Math.sin(a) * d, { ghost: true, yaw: rng.range(0, 6), variant: rng.int(3) });
    }

    // --- perabot jalanan: semuanya boleh ditabrak ---
    const small = (kind: PropKind, hx: number, hz: number, h: number, hp: number, at: readonly (readonly [number, number, number?])[], round = false): void =>
      at.forEach(([x, z, yaw], i) => this.add(kind, x, z, { hx, hz, h, hp, smash: true, round, yaw: yaw ?? 0, variant: i }));
    small('motor', 0.36, 0.98, 1.2, 6, [[-46.2, 32.4, 0.3], [-44.9, 32.4, 0.34], [-43.6, 32.4, 0.28], [-33.2, 32.4, 0.3], [-31.9, 32.4, 0.26], [16.2, -19.4, E], [16.2, -20.7, E], [16.2, -25.6, E], [16.2, -26.9, E], [-16.6, -11.4, 0.4], [-15.3, -11.4, 0.36]]);
    small('pagar', 2, 0.14, 1.15, 4, [
      [-79, 50.4], [-74.8, 50.4], [-63.4, 50.4], [-57.6, 50.4], [-47.6, 50.4], [-41.4, 50.4], [-31.6, 50.4], [-25.4, 50.4],
      [16.2, 35.6, E], [16.2, 44.2, E], [16.2, 53.8, E], [16.2, 62.2, E], [16.2, 70.8, E], [16.2, 79, E],
    ]);
    small('kursi', 1.15, 1.15, 1, 3, [[23.4, 21.6], [16.4, 21.8], [38.4, 21.2], [31.6, 21.4], [56.5, 21.2], [49.6, 21.3], [-50.5, 33.6]], true);
    small('tong', 0.34, 0.34, 0.95, 3, [[-9.4, 27], [9.3, -12.6], [-9.6, 41], [9.5, 31], [-9.4, 63], [46, -10.6], [-31, -10.2], [-58, 9.6], [30, 9.4], [20.4, -32]], true);
    small('jemuran', 1.9, 0.3, 1.9, 4, [[-69, 65.5], [-43.5, 66.5], [-26.5, 66], [28.6, 66.4, E], [-67.5, 28.6, E]]);
    small('umbul', 0.12, 0.12, 5.4, 3, [[-8.6, 24.6], [8.6, 24.6], [-8.6, 33], [8.6, 35.5], [-8.6, 52], [8.6, 52], [-8.6, 69], [8.6, 69], [25.5, -8.9], [47.5, -8.9], [-35, 8.9], [-49, 8.9]], true);

    // --- titik muncul, menghadap ke tengah ---
    for (const [x, z] of [[0, 78], [-88, 62], [-88, -30], [-66, -76], [0, -84], [88, -74], [88, -28], [88, 52], [-58, 6.5], [40, -9]]) {
      this.spawns.push({ x, z, yaw: Math.atan2(-x, -z) });
    }

    // --- kotak senjata ---
    const pk: [number, number][] = [
      [14, 14], [-14, -14], [0, 34], [-38, 39], [-38, 30], [-60, 67], [-66, 0], [58, 66], [44, 42], [66, 0],
      [43, -23], [67, -29], [-44, -27.6], [-70, -34], [0, -58.5], [-52, -92], [46, -97], [0, -96], [88, 0], [-88, 0], [-26, -20], [88, -90],
    ];
    for (const [x, z] of pk) this.pickups.push({ x, y: 0, z });
    this.buildPickupHeights();
  }

  private buildPickupHeights(): void {
    for (const p of this.pickups) {
      let best = this.terrain(p.x, p.z);
      for (const o of this.props) {
        if (!o.walk || o.kind === 'canopy') continue;
        const dx = p.x - o.x;
        const dz = p.z - o.z;
        const lx = dx * o.cos - dz * o.sin;
        const lz = dx * o.sin + dz * o.cos;
        if (Math.abs(lx) > o.hx || Math.abs(lz) > o.hz) continue;
        best = Math.max(best, o.y + o.s0 + ((o.s1 - o.s0) * (lz + o.hz)) / (2 * o.hz));
      }
      p.y = best;
    }
  }
}

/** Irisan garis dengan kotak berpusat di origin. -1 kalau tidak kena. */
function slab(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, hx: number, hy: number, hz: number): number {
  let t0 = 0;
  let t1 = 1;
  const o = [ox, oy, oz];
  const d = [dx, dy, dz];
  const h = [hx, hy, hz];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-7) {
      if (Math.abs(o[i]) > h[i]) return -1;
      continue;
    }
    let a = (-h[i] - o[i]) / d[i];
    let b = (h[i] - o[i]) / d[i];
    if (a > b) [a, b] = [b, a];
    t0 = Math.max(t0, a);
    t1 = Math.min(t1, b);
    if (t0 > t1) return -1;
  }
  return t0;
}

function terrainShape(x: number, z: number): number {
  let h = 0;
  const ax = Math.abs(x);
  const az = Math.abs(z);
  // tebing keliling
  const edge = Math.max(ax, az);
  h += smooth((edge - 99) / 18) * 13;
  if (edge > 100) h += Math.sin(x * 0.21) * Math.cos(z * 0.17) * 1.6 * smooth((edge - 100) / 12);
  // kali
  if (ax < 102) {
    const d = Math.abs(z - RIVER_Z);
    h -= (1 - smooth((d - 2.5) / 5)) * 2.7 * (1 - smooth((ax - 93) / 9));
  }
  // sawah bertingkat dengan pematang
  if (x > 36 && x < 81 && z > 30 && z < 81) {
    const step = Math.floor((x - 36) / 9);
    const inner = Math.min(smooth((x - 36) / 3), smooth((81 - x) / 6), smooth((z - 30) / 6), smooth((81 - z) / 6));
    const dike = (x - 36) % 9 < 1.5 || (z - 30) % 15 < 1.5 ? 0.42 : 0;
    h += (step * 0.42 + dike) * inner - 0.35 * inner;
  }
  // bukit proyek
  const d1 = Math.hypot(x + 52, z + 92);
  h += (1 - smooth(d1 / 19)) * 5.2;
  // gundukan kecil di padang
  const grassy = z > 12 && z < 82 && x > -16 && x < 16 && ax > 9 ? 1 : 0;
  h += grassy * 0.25 * Math.sin(x * 0.5) * Math.sin(z * 0.35);
  return h;
}

export const yawDeg = (d: number): number => d * DEG;
