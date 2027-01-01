import * as THREE from 'three';
import { hash2, NoiseSet } from './noise';

/**
 * Tekstur PBR buatan kode, disusun sebagai array: satu material bisa memakai semua permukaan.
 *  - albedo: rgb warna; a = seberapa kuat warna titik (vertex color) mewarnai bagian itu, atau potongan daun
 *  - normal: rg arah; b = subsurface scattering; a = menyala sendiri (emissive)
 *  - orm   : r ambient occlusion, g roughness, b metalness, a tinggi permukaan
 */
export const TEX = {
  plain: 0, asphalt: 1, grass: 2, dirt: 3, brick: 4, plaster: 5, roof: 6, wood: 7, metal: 8, concrete: 9, paving: 10,
  leaf: 11, tarp: 12, paint: 13, crate: 14, rice: 15, iRocket: 16, iHoming: 17, iMine: 18, iRepair: 19, iTurbo: 20, thatch: 21,
  trim: 22, glass: 23, chrome: 24, rubber: 25, lampW: 26, lampR: 27, bark: 28, palmbark: 29, leafs: 30, frond: 31,
  roadpaint: 32, cloth: 33, mud: 34, cracked: 35,
} as const;
export type TexName = keyof typeof TEX;
const LAYERS = 36;

interface Px {
  h: number; r: number; g: number; b: number; tint: number;
  rough: number; metal: number; sss: number; glow: number; ao: number;
}
type Shade = (x: number, y: number, o: number, p: Px) => void;

const cl = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const ss = (a: number, b: number, v: number): number => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const rgb = (p: Px, r: number, g: number, b: number): void => { p.r = r; p.g = g; p.b = b; };
const toward = (p: Px, r: number, g: number, b: number, tint: number, t: number): void => {
  p.r = mix(p.r, r, t); p.g = mix(p.g, g, t); p.b = mix(p.b, b, t); p.tint = mix(p.tint, tint, t);
};

const ICONS: Record<string, string[]> = {
  iRocket: ['.....#.....', '....###....', '....###....', '...#####...', '...#####...', '...#####...', '...#####...', '..#######..', '.##.###.##.', '.#..#.#..#.', '....#.#....'],
  iHoming: ['....###....', '..##.#.##..', '.#...#...#.', '.#...#...#.', '#.........#', '####.#.####', '#.........#', '.#...#...#.', '.#...#...#.', '..##.#.##..', '....###....'],
  iMine: ['...#####...', '...#...#...', '....###....', '..#######..', '.#########.', '.#########.', '.#########.', '.#########.', '..#######..', '..#######..', '...#####...'],
  iRepair: ['.##.....##.', '.###...###.', '..###.###..', '...#####...', '....###....', '...#####...', '..###.###..', '.###...###.', '###.....###', '##.......##', '...........'],
  iTurbo: ['......##...', '.....##....', '....##.....', '...###.....', '..#######..', '.....###...', '.....##....', '....##.....', '...##......', '..##.......', '...........'],
};

export interface Pbr {
  albedo: THREE.DataArrayTexture;
  normal: THREE.DataArrayTexture;
  orm: THREE.DataArrayTexture;
  noise: THREE.DataTexture;
}

/** Dibuat bertahap supaya layar pemuatan tetap hidup. */
export async function buildPbr(S: number, aniso: number, progress: (k: number) => void): Promise<Pbr> {
  const N = new NoiseSet(S);
  const U = 256 / S; // koordinat ditulis seolah ukuran 256
  const n4 = N.fbm(4, 4, 6, 1), n8 = N.fbm(8, 8, 5, 2), n16 = N.fbm(16, 16, 4, 3), n32 = N.fbm(32, 32, 3, 4), n3 = N.fbm(3, 3, 6, 11);
  const grainV = N.fbm(48, 3, 3, 6), grainH = N.fbm(3, 48, 3, 7), wh = N.white(3);
  const [c8, c8e, c8i] = N.cells(8), [c20, , c20i] = N.cells(20, 8), [c40, , c40i] = N.cells(40, 12);
  await tick();
  // cari nilai pada koordinat bergeser
  const at = (f: Float32Array, x: number, y: number): number => f[(((y | 0) % S) + S) % S * S + (((x | 0) % S) + S) % S];

  const L: Partial<Record<TexName, { k: number; fn: Shade }>> = {
    plain: { k: 0.5, fn: (_x, _y, o, p) => { p.h = n32[o] * 0.15; const v = 0.94 + n8[o] * 0.1; rgb(p, v, v, v); p.rough = 0.52 + n16[o] * 0.2; } },
    trim: { k: 1, fn: (_x, _y, o, p) => { p.h = wh[o] * 0.12; rgb(p, 1, 1, 1); p.rough = 0.48 + n16[o] * 0.22; } },
    glass: { k: 0, fn: (_x, _y, o, p) => { rgb(p, 1, 1, 1); p.rough = 0.05 + ss(0.55, 0.8, n8[o]) * 0.1; p.metal = 0.55; } },
    // kaca retak: jaring putih di atas kaca gelap
    cracked: { k: 2.2, fn: (_x, _y, o, p) => {
      const web = Math.max(ss(0.09, 0.02, c8e[o]), ss(0.07, 0.02, at(c8e, (o % S) * 2, ((o / S) | 0) * 2)) * 0.85);
      p.h = web * 0.5 + c8i[o] * 0.3; rgb(p, 0.55, 0.6, 0.64); toward(p, 0.95, 1, 1, 0, web * 0.9);
      p.rough = mix(0.12, 0.7, web); p.metal = 0.4 * (1 - web);
    } },
    chrome: { k: 0.3, fn: (_x, _y, o, p) => { p.h = grainH[o] * 0.1; rgb(p, 1, 1, 1); p.rough = 0.16 + n8[o] * 0.16; p.metal = 1; } },
    lampW: { k: 1.5, fn: (x, y, _o, p) => { const e = Math.abs(((x * U) % 32) - 16) / 16; p.h = e * 0.3 + (Math.abs(((y * U) % 32) - 16) / 16) * 0.3; rgb(p, 1, 1, 1); p.rough = 0.1; p.glow = 1; } },
    lampR: { k: 1.5, fn: (x, y, _o, p) => { const e = Math.hypot(((x * U) % 16) - 8, ((y * U) % 16) - 8) / 11; p.h = e * 0.5; rgb(p, 1, 1, 1); p.rough = 0.12; p.glow = 0.5; } },
    rubber: { k: 3, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, z = Math.abs(((u + Math.abs(((v * 2) % 128) - 64)) % 32) - 16);
      p.h = ss(3, 6, z) * 0.6 + n32[o] * 0.08; rgb(p, 1, 1, 1); p.rough = 0.86 + n16[o] * 0.12; toward(p, 0.3, 0.26, 0.2, 0.4, ss(0.5, 0.75, n8[o]) * 0.5);
    } },
    asphalt: { k: 1.3, fn: (_x, _y, o, p) => {
      const stone = 1 - c40[o];
      const crack = ss(0.045, 0, c8e[o]) * ss(0.5, 0.62, n4[o]);
      p.h = stone * 0.42 + n16[o] * 0.25 - crack * 0.9;
      const v = 0.8 + c40i[o] * 0.2 * stone + (n8[o] - 0.5) * 0.34;
      rgb(p, v * 1.02, v, v * 0.98);
      const patch = ss(0.6, 0.66, n3[o]);
      toward(p, 0.5, 0.5, 0.52, 1, patch * 0.7);
      toward(p, 0.2, 0.18, 0.16, 0.5, crack);
      toward(p, 0.62, 0.54, 0.42, 0.4, ss(0.58, 0.82, n8[o]) * 0.35);
      p.rough = mix(0.9 - stone * 0.12, 0.58, patch * 0.7);
    } },
    grass: { k: 1.7, fn: (x, y, o, p) => {
      const b = Math.max(at(grainV, x + n8[o] * 50 / U, y), at(grainH, x, y + n8[o] * 50 / U));
      p.h = b * 0.8 + n16[o] * 0.3;
      const d = ss(0.35, 0.7, n4[o]);
      rgb(p, mix(0.78, 1.12, d) * (0.55 + b * 0.75), mix(0.92, 1, d) * (0.55 + b * 0.75), mix(0.7, 0.62, d) * (0.55 + b * 0.7));
      toward(p, 0.9, 0.55, 0.9, 0, ss(0.62, 0.78, n8[o]) * 0.5);
      p.rough = 0.9; p.sss = 0.25;
    } },
    dirt: { k: 1.7, fn: (_x, _y, o, p) => {
      const peb = ss(0.55, 0.15, c20[o]) * ss(0.55, 0.7, c20i[o]);
      p.h = n8[o] * 0.55 + n32[o] * 0.2 + peb * 0.22;
      const v = 0.68 + n8[o] * 0.5 + (n32[o] - 0.5) * 0.2;
      rgb(p, v * 1.03, v * 0.98, v * 0.92);
      toward(p, 0.62, 0.58, 0.52, 0.3, peb * 0.7);
      p.rough = 0.93 - peb * 0.2;
    } },
    mud: { k: 2.4, fn: (_x, _y, o, p) => {
      p.h = n8[o] * 0.7 + n16[o] * 0.3; const v = 0.66 + n8[o] * 0.45; rgb(p, v, v * 0.96, v * 0.88); p.rough = 0.35 + n16[o] * 0.5;
    } },
    rice: { k: 2.6, fn: (x, _y, o, p) => {
      const row = Math.sin(((x * U) / 32) * Math.PI * 2) * 0.5 + 0.5;
      p.h = row * 0.55 + n16[o] * 0.35; const v = 0.6 + n8[o] * 0.45 + row * 0.1; rgb(p, v, v, v * 0.9); p.rough = mix(0.22, 0.85, row);
    } },
    brick: { k: 3, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, row = (v / 32) | 0, off = row & 1 ? 32 : 0, bx = ((u + off) / 64) | 0;
      const ex = (u + off) % 64, ey = v % 32;
      const e = Math.min(ex, 64 - ex, ey, 32 - ey) + (n32[o] - 0.5) * 3;
      const m = ss(3.4, 1.6, e), id = hash2(bx % 4, row, 77);
      p.h = (1 - m) * (0.7 + id * 0.14) + n32[o] * 0.16;
      const c = 0.74 + id * 0.42 + (n16[o] - 0.5) * 0.3;
      rgb(p, c, c * (0.94 + id * 0.08), c * 0.95);
      toward(p, 0.62, 0.59, 0.54, 0.1, m);
      p.rough = 0.88;
    } },
    plaster: { k: 1.5, fn: (_x, y, o, p) => {
      const crack = ss(0.02, 0, c8e[o]) * ss(0.56, 0.64, n4[o]);
      const peel = ss(0.68, 0.7, n3[o]);
      p.h = n32[o] * 0.16 + n16[o] * 0.12 - crack * 0.6 - peel * 0.35;
      const v = 0.9 + n8[o] * 0.14; rgb(p, v, v, v);
      const streak = ss(0.55, 0.85, grainV[o]) * ss(0.3, 0.7, n4[o]);
      toward(p, 0.45, 0.42, 0.36, 0.5, streak * 0.42);
      toward(p, 0.64, 0.58, 0.5, 0.15, peel * 0.85);
      toward(p, 0.2, 0.18, 0.15, 0.3, crack);
      p.rough = 0.84 + peel * 0.1; void y;
    } },
    roof: { k: 4.6, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, row = (v / 32) | 0, uu = (u + (row & 1) * 16) % 32, ey = (v % 32) / 32, id = hash2(((u + (row & 1) * 16) / 32) | 0, row, 9);
      const arch = Math.sin((uu / 32) * Math.PI);
      const lip = ss(0, 0.1, ey);
      p.h = arch * 0.5 + (1 - ey) * 0.42 * lip + n32[o] * 0.07;
      const c = 0.72 + id * 0.42 + (n16[o] - 0.5) * 0.26; rgb(p, c, c * (0.92 + id * 0.1), c * 0.94);
      toward(p, 0.2, 0.24, 0.12, 0, ss(0.56, 0.74, n4[o]) * (1 - arch * 0.6) * 0.75);
      p.rough = 0.72 + n16[o] * 0.2; p.ao = 0.55 + 0.45 * lip * (0.5 + arch * 0.5);
    } },
    wood: { k: 2.4, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, b = (u / 64) | 0, e = Math.min(u % 64, 64 - (u % 64)), id = hash2(b, 0, 5);
      const gr = at(grainV, x + Math.sin(v * 0.05 + b * 3) * 5 / U + b * 31, y + b * 47);
      const gap = ss(2.6, 0.8, e), nail = ss(3.2, 1.6, Math.hypot((u % 64) - 12, (v % 128) - 14)) + ss(3.2, 1.6, Math.hypot((u % 64) - 52, (v % 128) - 14));
      p.h = 0.7 + gr * 0.3 - gap * 0.9 + nail * 0.1;
      const c = 0.56 + id * 0.3 + gr * 0.5; rgb(p, c, c * 0.95, c * 0.88);
      toward(p, 0.5, 0.49, 0.47, 0.35, ss(0.55, 0.8, n4[o]) * 0.45);
      toward(p, 0.12, 0.08, 0.05, 0.3, gap); toward(p, 0.25, 0.2, 0.18, 0, nail);
      p.rough = 0.74 - gr * 0.12; p.metal = nail * 0.6;
    } },
    metal: { k: 3.4, fn: (x, y, o, p) => {
      const w = Math.sin(((x * U) / 32) * Math.PI * 2);
      const rust = ss(0.66, 0.77, n4[o] + (n16[o] - 0.5) * 0.3 + (w < -0.5 ? 0.05 : 0));
      p.h = w * 0.34 + 0.4 + rust * (n32[o] - 0.3) * 0.3;
      const c = 0.9 + n8[o] * 0.16; rgb(p, c, c, c);
      toward(p, 0.52, 0.26, 0.12, 0.05, rust * 0.9); toward(p, 0.24, 0.12, 0.07, 0, rust * ss(0.5, 0.8, n16[o]));
      toward(p, 0.46, 0.4, 0.32, 0.4, ss(0.6, 0.85, grainV[o]) * 0.35);
      p.rough = mix(0.38 + n8[o] * 0.16, 0.94, rust); p.metal = 0.12 * (1 - rust); void y;
    } },
    concrete: { k: 1.9, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, e = Math.min(u, 256 - u, v, 256 - v), pore = ss(0.16, 0.06, c40[o]) * ss(0.6, 0.8, c40i[o]);
      p.h = 0.5 + n8[o] * 0.16 + n32[o] * 0.1 - ss(3.5, 1, e) * 0.5 - pore * 0.5;
      const c = 0.8 + (n4[o] - 0.5) * 0.36 + (n16[o] - 0.5) * 0.2; rgb(p, c * 1.01, c, c * 0.97);
      toward(p, 0.34, 0.34, 0.27, 0.3, ss(0.56, 0.8, n3[o]) * 0.5); toward(p, 0.25, 0.24, 0.22, 0.3, ss(3.5, 1, e) * 0.8 + pore * 0.5);
      p.rough = 0.8 + n16[o] * 0.14;
    } },
    paving: { k: 3.4, fn: (x, y, o, p) => {
      const u = x * U, v = y * U, row = (v / 32) | 0, off = row & 1 ? 32 : 0, bx = (((u + off) / 64) | 0) % 4, ex = (u + off) % 64, ey = v % 32;
      const e = Math.min(ex, 64 - ex, ey, 32 - ey) + (n32[o] - 0.5) * 2, g = ss(3.2, 1.4, e), id = hash2(bx, row, 21);
      p.h = (1 - g) * (0.62 + id * 0.2) + n32[o] * 0.12;
      const c = 0.72 + id * 0.44 + (n16[o] - 0.5) * 0.24; rgb(p, c, c * (0.96 + (id - 0.5) * 0.1), c);
      toward(p, 0.22, 0.25, 0.13, 0, g * ss(0.35, 0.6, n4[o])); toward(p, 0.4, 0.34, 0.27, 0.1, g * ss(0.65, 0.4, n4[o]));
      p.rough = mix(0.74 + id * 0.14, 0.95, g);
    } },
    leaf: { k: 4, fn: (_x, _y, o, p) => {
      p.h = (1 - c20[o]) * 0.9; const c = 0.5 + (1 - c20[o]) * 0.55 + c20i[o] * 0.24; rgb(p, c * (0.9 + c20i[o] * 0.25), c, c * 0.82); p.rough = 0.56 + n16[o] * 0.2; p.sss = 0.8;
      p.ao = 0.45 + 0.55 * ss(0.75, 0.2, c20[o]);
    } },
    tarp: { k: 1.8, fn: (x, y, o, p) => {
      const s = ((x * U) / 64) | 0, e = Math.min((x * U) % 64, 64 - ((x * U) % 64));
      p.h = n4[o] * 1.1 + ((x ^ y) & 1) * 0.04 + ss(2.5, 0.5, e) * 0.1; rgb(p, 1, 1, 1);
      if (s & 1) { rgb(p, 0.96, 0.94, 0.88); p.tint = 0; }
      toward(p, 0.42, 0.37, 0.3, 0.2, ss(0.55, 0.85, n3[o]) * 0.35); p.rough = 0.55 + n16[o] * 0.2; p.sss = 0.75;
    } },
    cloth: { k: 1.2, fn: (x, y, o, p) => { p.h = n8[o] * 0.8 + ((x ^ y) & 1) * 0.05; const c = 0.94 + n16[o] * 0.1; rgb(p, c, c, c); p.rough = 0.72; p.sss = 0.9; } },
    paint: { k: 0.35, fn: (_x, _y, o, p) => {
      const scr = ss(0.84, 0.94, at(grainH, o % S, (o / S) | 0)) * ss(0.5, 0.64, n4[o]);
      p.h = n32[o] * 0.1; const c = 0.97 + n8[o] * 0.05; rgb(p, c, c, c);
      toward(p, 0.5, 0.42, 0.32, 0.5, ss(0.58, 0.9, n4[o]) * 0.25); toward(p, 0.72, 0.72, 0.72, 0.2, scr * 0.5);
      p.rough = 0.3 + ss(0.5, 0.9, n4[o]) * 0.22 + scr * 0.2; p.metal = 0.08;
    } },
    thatch: { k: 3.2, fn: (x, y, o, p) => {
      const g = at(grainV, x, y + Math.sin(x * 0.7) * 6), ly = ((y * U) % 64) / 64; p.h = g * 0.8 + (1 - ly) * 0.35; const c = 0.5 + g * 0.72; rgb(p, c, c * 0.95, c * 0.84); p.rough = 0.92; p.sss = 0.25;
      p.ao = 0.5 + 0.5 * ss(0, 0.3, ly); void o;
    } },
    bark: { k: 4.5, fn: (x, y, o, p) => {
      const g = at(grainV, x + n8[o] * 24 / U, y); p.h = g; const c = 0.45 + g * 0.85; rgb(p, c, c * 0.96, c * 0.9); toward(p, 0.3, 0.36, 0.18, 0, ss(0.58, 0.75, n4[o]) * 0.55); p.rough = 0.93;
    } },
    palmbark: { k: 4, fn: (_x, y, o, p) => {
      const r = ((y * U) % 32) / 32; p.h = (1 - r) * 0.7 + grainV[o] * 0.35; const c = 0.58 + (1 - r) * 0.3 + grainV[o] * 0.3; rgb(p, c, c * 0.97, c * 0.92); p.rough = 0.92; p.ao = 0.5 + 0.5 * ss(1, 0.8, r);
    } },
    roadpaint: { k: 1, fn: (_x, _y, o, p) => {
      p.h = (1 - c40[o]) * 0.3; rgb(p, 0.95, 0.95, 0.95); toward(p, 0.55, 0.53, 0.5, 1, n16[o] * 0.35); p.rough = 0.6;
      p.tint = ss(0.68, 0.56, n8[o] * 0.6 + n16[o] * 0.5 - (1 - c40[o]) * 0.06); // di material berlubang: a = utuh/terkelupas
    } },
    // segerombol daun lonjong, dipotong lewat alpha
    leafs: { k: 2.2, fn: (x, y, o, p) => {
      const u = x * U - 128, v = y * U - 128;
      let best = 0, edge = 0, tone = 0;
      for (let i = 0; i < 26; i++) {
        const a = i * 2.399, r = Math.sqrt((i + 0.5) / 26) * 96, cx = Math.cos(a) * r, cy = Math.sin(a) * r;
        const t = a + 0.7 * Math.sin(i * 5.1), dx = u - cx, dy = v - cy, lx = (dx * Math.cos(t) + dy * Math.sin(t)) / 32, ly = (-dx * Math.sin(t) + dy * Math.cos(t)) / (15 * (1 - lx * 0.35));
        const d = 1 - lx * lx - ly * ly;
        if (d > 0) { const z = d * 0.3 + i * 0.03; if (z > best) { best = z; edge = 1 - Math.abs(ly); tone = hash2(i, 3, 8); } }
      }
      p.tint = best > 0 ? 1 : 0; p.h = best * 0.7 + edge * 0.2;
      const c = 0.66 + tone * 0.5 + (edge > 0.9 ? 0.16 : 0); rgb(p, c * (0.9 + tone * 0.3), c, c * 0.74); p.rough = 0.48 + n16[o] * 0.16; p.sss = 1; p.ao = 0.6 + 0.4 * cl(best * 1.3);
    } },
    // pelepah: u melintang dari tulang tengah (0) ke ujung anak daun (1), v sepanjang pelepah
    frond: { k: 2.4, fn: (x, y, o, p) => {
      const u = x / S, v = y * U + u * 46, k = (v / 16) % 1, f = ((v / 16) | 0);
      const w = 0.44 * (1 - u * 0.75), d = Math.abs(k - 0.5), id = hash2(f % 16, 2, 4), len = 0.82 + id * 0.18;
      const rib = u < 0.06 ? 1 : 0;
      p.tint = rib || (d < w && u < len) ? 1 : 0; p.h = (1 - d * 2) * 0.6 + rib * 0.4;
      const c = 0.72 + id * 0.34 + (d < 0.06 ? 0.18 : 0); rgb(p, c * (0.95 + u * 0.35), c, c * 0.72); p.rough = 0.44 + n16[o] * 0.14; p.sss = 1;
    } },
  };
  const crate: Shade = (x, y, o, p) => {
    const u = x * U, v = y * U, e = Math.min(u, v, 255 - u, 255 - v), fr = ss(26, 23, e), bolt = ss(7, 5, Math.hypot(Math.min(u, 255 - u) - 12, Math.min(v, 255 - v) - 12));
    p.h = fr * 0.5 + bolt * 0.3 + n32[o] * 0.05; const c = mix(0.16, 0.9, fr) + (n8[o] - 0.5) * 0.12; rgb(p, c, c, c);
    p.rough = mix(0.5, 0.32, fr) + n16[o] * 0.12; p.metal = fr * 0.5; toward(p, 0.35, 0.3, 0.25, 0.5, ss(0.6, 0.8, n4[o]) * 0.4 * fr);
  };
  L.crate = { k: 3, fn: crate };
  for (const [name, rows] of Object.entries(ICONS)) {
    L[name as TexName] = { k: 3, fn: (x, y, o, p) => {
      crate(x, y, o, p);
      const i = Math.floor((x * U - 40) / 16), j = 10 - Math.floor((y * U - 40) / 16);
      if (rows[j]?.[i] === '#') { rgb(p, 1, 1, 1); p.glow = 0.9; p.h += 0.25; p.rough = 0.3; p.metal = 0; p.tint = 0.35; }
    } };
  }

  const alb = new Uint8Array(S * S * 4 * LAYERS), nor = new Uint8Array(alb.length), orm = new Uint8Array(alb.length);
  const H = new Float32Array(S * S), AO = new Float32Array(S * S);
  const p: Px = { h: 0, r: 1, g: 1, b: 1, tint: 1, rough: 0.6, metal: 0, sss: 0, glow: 0, ao: 1 };
  const srgb = (v: number): number => { const c = cl(v); return (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055) * 255; };
  const lut = new Uint8Array(1025);
  for (let i = 0; i <= 1024; i++) lut[i] = srgb((i / 1024) * 1.35) | 0; // ruang sampai 1.35x lalu dikembalikan di shader
  const enc = (v: number): number => lut[Math.min(1024, Math.max(0, (v / 1.35) * 1024)) | 0];
  let done = 0;
  for (const [name, def] of Object.entries(L)) {
    const base = TEX[name as TexName] * S * S * 4;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const o = y * S + x, k = base + o * 4;
      p.h = 0; p.r = p.g = p.b = p.tint = 1; p.rough = 0.6; p.metal = p.sss = p.glow = 0; p.ao = 1;
      def!.fn(x, y, o, p);
      H[o] = p.h; AO[o] = p.ao;
      alb[k] = enc(p.r); alb[k + 1] = enc(p.g); alb[k + 2] = enc(p.b); alb[k + 3] = cl(p.tint) * 255;
      nor[k + 2] = cl(p.sss) * 255; nor[k + 3] = cl(p.glow) * 255;
      orm[k + 1] = cl(p.rough) * 255; orm[k + 2] = cl(p.metal) * 255; orm[k + 3] = cl(p.h) * 255;
    }
    // normal dari kemiringan tinggi, AO dari cekungan
    const st = def!.k * (S / 128);
    for (let y = 0; y < S; y++) {
      const ym = ((y + S - 1) % S) * S, yp = ((y + 1) % S) * S, y0 = y * S, yM = ((y + S - 3) % S) * S, yP = ((y + 3) % S) * S;
      for (let x = 0; x < S; x++) {
        const xm = (x + S - 1) % S, xp = (x + 1) % S, k = base + (y0 + x) * 4, c = H[y0 + x];
        const dx = (H[y0 + xm] - H[y0 + xp]) * st, dy = (H[ym + x] - H[yp + x]) * st, l = 1 / Math.sqrt(dx * dx + dy * dy + 1);
        nor[k] = (dx * l * 0.5 + 0.5) * 255; nor[k + 1] = (dy * l * 0.5 + 0.5) * 255;
        const around = (H[y0 + ((x + S - 3) % S)] + H[y0 + ((x + 3) % S)] + H[yM + x] + H[yP + x]) / 4;
        orm[k] = cl(AO[y0 + x] * (1 - Math.max(0, around - c) * Math.min(1.5, def!.k * 0.5))) * 255;
      }
    }
    progress(++done / LAYERS);
    if (done % 4 === 0) await tick();
  }

  const make = (d: Uint8Array<ArrayBuffer>, color: boolean): THREE.DataArrayTexture => {
    const t = new THREE.DataArrayTexture(d, S, S, LAYERS);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = aniso;
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  };
  // noise serbaguna untuk awan, kabut, air, dan tepi tanah
  const nd = new Uint8Array(S * S * 4);
  const m1 = N.fbm(4, 4, 7, 41), m2 = N.fbm(8, 8, 6, 42), m3 = N.fbm(16, 16, 5, 43);
  for (let i = 0; i < S * S; i++) { nd[i * 4] = m1[i] * 255; nd[i * 4 + 1] = m2[i] * 255; nd[i * 4 + 2] = m3[i] * 255; nd[i * 4 + 3] = c8[i] * 255; }
  void c8i;
  const noise = new THREE.DataTexture(nd, S, S);
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  noise.magFilter = THREE.LinearFilter;
  noise.minFilter = THREE.LinearMipmapLinearFilter;
  noise.generateMipmaps = true;
  noise.needsUpdate = true;
  return { albedo: make(alb, true), normal: make(nor, false), orm: make(orm, false), noise };
}
const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
