import type { VehicleDef } from '../core/defs';
import { VEHICLES } from '../core/defs';
import { MeshBuf } from './meshbuf';

// Semua model dibuat orisinal dari kode. Satuan meter, diukur dari tanah (y = 0), moncong ke +z.

export interface Livery { body: number; second: number; accent: number }
export const LIVERIES: readonly (readonly Livery[])[] = [
  [{ body: 0x2274d6, second: 0xffc914, accent: 0xf4f4f0 }, { body: 0xd7263d, second: 0xf4f4f0, accent: 0xffc914 }, { body: 0x17a05e, second: 0xffffff, accent: 0xffc914 }],
  [{ body: 0xf2701d, second: 0x23232c, accent: 0xffc914 }, { body: 0x1f6fd1, second: 0x23232c, accent: 0xffffff }, { body: 0x9b2fae, second: 0x23232c, accent: 0xffc914 }],
  [{ body: 0xe0b012, second: 0xb3152b, accent: 0x1f4e9e }, { body: 0x17855a, second: 0xd98e1f, accent: 0xffc914 }, { body: 0xc8324a, second: 0x2b5fb0, accent: 0xffffff }],
  [{ body: 0x6b2fb3, second: 0xff7a1a, accent: 0xffc914 }, { body: 0xe8e8ea, second: 0xd7263d, accent: 0x1f4e9e }, { body: 0x0f7f86, second: 0xffc914, accent: 0xffffff }],
  [{ body: 0xe9e4d4, second: 0x17a05e, accent: 0xd7263d }, { body: 0x28a7b8, second: 0xffc914, accent: 0xffffff }, { body: 0x2b2b33, second: 0xd7263d, accent: 0xffc914 }],
];

const DARK = 0x1a1a20;
const TYRE = 0x25252b;
const GLASS = 0x36566b;
const CHROME = 0xc9ccd2;
const BAMBOO = 0xd6b45a;
type P = readonly [number, number, number];

const pane = (m: MeshBuf, a: P, b: P, c: P, d: P, color = GLASS): void => m.quad(a, b, c, d, color, { shade: [0.55, 0.7, 1.75, 1.35] });

/** Kaca samping di kedua sisi, sedikit di luar bodi. */
function sideGlass(m: MeshBuf, x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, rakeF = 0): void {
  pane(m, [x0, y0, z1], [x0, y0, z0], [x1, y1, z0], [x1, y1, z1 - rakeF]);
  pane(m, [-x0, y0, z0], [-x0, y0, z1], [-x1, y1, z1 - rakeF], [-x1, y1, z0]);
}
/** Garis warna tipis di samping. */
function sideStripe(m: MeshBuf, x: number, z0: number, z1: number, y0: number, y1: number, color: number, slant = 0): void {
  m.quad([x, y0, z1], [x, y0, z0], [x, y1, z0 + slant], [x, y1, z1 + slant], color, { tex: 'paint' });
  m.quad([-x, y0, z0], [-x, y0, z1], [-x, y1, z1 + slant], [-x, y1, z0 + slant], color, { tex: 'paint' });
}
function lamps(m: MeshBuf, x: number, y: number, z: number, w: number, h: number, front: boolean): void {
  for (const s of [-1, 1]) {
    m.box(x * s, y, z, w * 1.25, h * 1.25, 0.06, front ? CHROME : DARK, { ao: 1 });
    m.box(x * s, y, z + (front ? 0.05 : -0.05), w, h, 0.05, front ? 0xfff3c4 : 0xe0263a, { ao: 1 });
  }
}
function arches(m: MeshBuf, d: VehicleDef, x: number): void {
  const R = d.wheelR;
  for (const z of [d.wheelF, d.wheelB])
    for (const s of [-1, 1]) {
      // lengkung spatbor: 5 bilah hitam setengah lingkaran
      m.push(x * s, R, z);
      for (let i = 0; i < 6; i++) {
        const a0 = -0.25 + (i / 6) * (Math.PI + 0.5), a1 = -0.25 + ((i + 1) / 6) * (Math.PI + 0.5);
        const k = R * 1.32, t = 0.03 * s;
        const A: P = [t, 0, 0], B: P = [t, Math.sin(a0) * k, Math.cos(a0) * k], C: P = [t, Math.sin(a1) * k, Math.cos(a1) * k];
        if (s > 0) m.triangle(A, C, B, 0x0e0e12); else m.triangle(A, B, C, 0x0e0e12);
      }
      m.pop();
    }
}
/** Posisi x roda untuk tampilan: sedikit keluar dari bodi. */
export const wheelViewX = (d: VehicleDef): number => d.hw - 0.05;
/** Senapan mesin rakitan di atap plus dua meriam bambu. */
function guns(m: MeshBuf, y: number, z: number, x: number, bambooX: number): void {
  m.box(x, y + 0.08, z, 0.5, 0.16, 0.5, 0x3b3f46);
  m.cyl(x, y + 0.25, z, 0.1, 0.1, 0.22, 6, 0x565b64);
  m.box(x, y + 0.42, z - 0.05, 0.2, 0.22, 0.62, 0x3b3f46);
  m.box(x + 0.19, y + 0.36, z - 0.05, 0.16, 0.26, 0.26, 0x5e6b3a);
  for (const s of [-0.055, 0.055]) m.cyl(x + s, y + 0.45, z + 0.62, 0.035, 0.035, 0.8, 5, 0x24262b, { axis: 'z' });
  m.cyl(x, y + 0.45, z + 0.95, 0.09, 0.09, 0.1, 6, 0x24262b, { axis: 'z' });
  for (const s of [-1, 1]) {
    m.cyl(bambooX * s, y + 0.16, z + 0.1, 0.12, 0.12, 1.5, 6, BAMBOO, { axis: 'z', top: 0x1a1008 });
    for (const k of [-0.5, 0, 0.5]) m.cyl(bambooX * s, y + 0.16, z + 0.1 + k, 0.135, 0.135, 0.05, 6, 0x8a6a26, { axis: 'z' });
    m.box(bambooX * s, y + 0.03, z - 0.3, 0.3, 0.06, 0.1, 0xb3152b);
  }
}
function plates(m: MeshBuf, yf: number, zf: number, yb: number, zb: number): void {
  m.sign('plate', 0, yf, zf, 0.46, 0.17);
  m.sign('plate', 0, yb, zb, 0.46, 0.17, Math.PI);
}

function angkot(m: MeshBuf, d: VehicleDef, c: Livery): void {
  const w = 0.93;
  m.hull([[-2.02, 0.36, w], [1.9, 0.36, w], [2.08, 0.62, w * 0.97], [2.03, 1.02, w * 0.95], [1.74, 1.14, w * 0.95], [1.12, 1.9, w * 0.84], [0.9, 1.97, w * 0.82], [-1.92, 1.99, w * 0.82], [-2.08, 1.12, w]], c.body, {
    colors: [DARK, c.accent, null, null, null, null, c.accent, null, null],
  });
  // moncong dan atap
  m.quad([-w * 0.97, 0.62, 2.08], [w * 0.97, 0.62, 2.08], [w * 0.95, 1.02, 2.03], [-w * 0.95, 1.02, 2.03], c.body, { tex: 'paint' });
  m.quad([-w * 0.95, 1.02, 2.03], [w * 0.95, 1.02, 2.03], [w * 0.95, 1.14, 1.74], [-w * 0.95, 1.14, 1.74], c.body, { tex: 'paint' });
  pane(m, [-w * 0.93, 1.15, 1.745], [w * 0.93, 1.15, 1.745], [w * 0.82, 1.88, 1.15], [-w * 0.82, 1.88, 1.15]);
  m.quad([-w * 0.84, 1.88, 1.15], [w * 0.84, 1.88, 1.15], [w * 0.82, 1.97, 0.9], [-w * 0.82, 1.97, 0.9], c.accent, { tex: 'paint' });
  // belakang
  m.quad([w, 0.36, -2.02], [-w, 0.36, -2.02], [-w, 1.12, -2.08], [w, 1.12, -2.08], c.body, { tex: 'paint' });
  pane(m, [w * 0.95, 1.16, -2.09], [-w * 0.95, 1.16, -2.09], [-w * 0.8, 1.93, -1.95], [w * 0.8, 1.93, -1.95]);
  sideStripe(m, w + 0.012, -2.03, 2.0, 0.62, 0.84, c.second);
  sideStripe(m, w + 0.014, -2.03, 2.0, 0.84, 0.89, c.accent);
  sideGlass(m, w * 0.985, w * 0.85, 0.5, 1.68, 1.16, 1.84, 0.52);
  sideGlass(m, w * 0.985, w * 0.845, -0.55, 0.4, 1.16, 1.86);
  sideGlass(m, w * 0.985, w * 0.845, -1.9, -0.65, 1.16, 1.86);
  // pintu penumpang terbuka di kiri (lokal +x), bangku kelihatan
  m.box(w - 0.02, 1.08, -0.1, 0.09, 1.36, 0.94, 0x15151b, { ao: 1 });
  m.box(w - 0.01, 0.72, -0.1, 0.09, 0.14, 0.84, 0xb3152b, { ao: 1 });
  m.box(w + 0.1, 0.42, -0.1, 0.24, 0.07, 1.0, CHROME);
  m.box(w + 0.07, 1.12, -1.1, 0.06, 1.3, 0.95, c.body, { tex: 'paint' });
  // bumper, gril, lampu
  m.box(0, 0.46, 2.06, 1.84, 0.2, 0.16, DARK);
  m.box(0, 0.46, -2.1, 1.84, 0.2, 0.14, DARK);
  m.box(0, 0.82, 2.08, 0.8, 0.14, 0.05, DARK);
  lamps(m, 0.68, 0.8, 2.07, 0.3, 0.2, true);
  lamps(m, 0.76, 0.86, -2.07, 0.16, 0.34, false);
  arches(m, d, w);
  // rak atap + ban serep
  for (const z of [-1.6, -0.7]) m.box(0, 2.1, z, 1.5, 0.05, 0.06, DARK);
  for (const s of [-1, 1]) m.box(0.72 * s, 2.1, -1.15, 0.05, 0.05, 1.1, DARK);
  m.cyl(0, 2.2, -1.15, 0.38, 0.38, 0.2, 9, TYRE, { top: 0x3a3a42 });
  m.cyl(0, 2.31, -1.15, 0.17, 0.17, 0.03, 7, CHROME);
  guns(m, 1.98, 0.15, 0, 0.62);
  m.sign('angkot', -0.36, 1.32, 1.66, 0.62, 0.31, 0, -0.68);
  m.sign('angkotBack', 0, 1.36, -2.14, 1.2, 0.3, Math.PI, -0.17);
  plates(m, 0.5, 2.15, 0.56, -2.18);
}

function bajaj(m: MeshBuf, _d: VehicleDef, c: Livery): void {
  const w = 0.68;
  // bak belakang
  m.hull([[-1.3, 0.3, w], [0.35, 0.3, w], [0.35, 0.95, w], [-1.1, 0.98, w], [-1.36, 0.7, w]], c.body, {});
  // moncong runcing membulat
  m.hull([[0.3, 0.3, w], [1.1, 0.34, 0.36], [1.32, 0.52, 0.26], [1.24, 0.86, 0.27], [0.92, 1.06, 0.48], [0.34, 1.06, w]], c.body, {});
  // kaca depan miring
  pane(m, [-0.5, 1.07, 0.93], [0.5, 1.07, 0.93], [0.52, 1.64, 0.62], [-0.52, 1.64, 0.62]);
  for (const s of [-1, 1]) m.box(0.54 * s, 1.35, 0.77, 0.07, 0.62, 0.08, c.body, { shear: -0.3 });
  m.box(0, 1.35, 0.79, 0.05, 0.56, 0.05, c.body, { shear: -0.28 });
  // atap terpal hitam melengkung
  m.hull([[-1.34, 0.98, w * 0.99], [-1.22, 0.98, w * 0.99], [-1.08, 1.56, w * 0.95], [0.7, 1.6, w * 0.95], [0.78, 1.7, w * 0.86], [0.3, 1.84, w * 0.74], [-0.95, 1.82, w * 0.74], [-1.28, 1.62, w * 0.9]], c.second, { tex: 'thatch', scale: 1.4 });
  for (const s of [-1, 1]) m.box(0.64 * s, 1.28, -0.02, 0.06, 0.66, 0.06, c.second);
  // kabin: bangku penumpang dan sopir
  m.box(0, 1.0, -0.72, 1.2, 0.2, 0.5, 0x7a1f2b);
  m.box(0, 1.25, -1.0, 1.2, 0.42, 0.14, 0x8c2433);
  m.box(0, 1.02, 0.14, 0.5, 0.18, 0.34, 0x23232c);
  // sopir
  m.box(0, 1.28, 0.1, 0.4, 0.42, 0.24, c.accent);
  m.ball(0, 1.6, 0.12, 0.15, 0xa8714a, { seg: 6 });
  m.box(0, 1.69, 0.13, 0.32, 0.08, 0.34, 0xd7263d);
  m.box(0, 1.16, 0.62, 0.72, 0.05, 0.05, DARK);
  // detail
  sideStripe(m, w + 0.01, -1.28, 0.3, 0.56, 0.66, c.accent);
  m.box(0, 0.78, 1.3, 0.24, 0.2, 0.08, CHROME);
  m.box(0, 0.78, 1.35, 0.18, 0.15, 0.04, 0xfff3c4, { ao: 1 });
  m.box(0, 0.42, 1.24, 0.42, 0.1, 0.3, DARK);
  lamps(m, 0.52, 0.62, -1.35, 0.14, 0.14, false);
  m.box(0, 0.42, -1.34, 1.3, 0.1, 0.1, CHROME);
  for (const s of [-1, 1]) m.box(w * s, 0.38, -0.85, 0.1, 0.5, 0.74, 0x101014, { tz: 0.6, ao: 1 });
  // knalpot besar: sumber asap
  for (const s of [-1, 1]) m.cyl(0.34 * s, 0.34, -1.5, 0.09, 0.12, 0.5, 6, 0x6a6e76, { axis: 'z', top: 0x0a0a0c });
  guns(m, 1.82, -0.2, 0, 0.46);
  plates(m, 0.58, 1.34, 0.52, -1.42);
}

function truk(m: MeshBuf, d: VehicleDef, c: Livery): void {
  const w = 1.14;
  // sasis
  m.box(0, 0.66, -0.3, 0.9, 0.24, 6.3, 0x24242a);
  // kabin
  m.hull([[1.5, 0.55, w], [3.35, 0.55, w], [3.46, 0.9, w], [3.42, 1.6, w], [3.1, 2.44, w * 0.92], [2.9, 2.56, w * 0.9], [1.55, 2.56, w * 0.9], [1.5, 1.6, w]], c.body, {});
  pane(m, [-w * 0.95, 1.66, 3.415], [w * 0.95, 1.66, 3.415], [w * 0.88, 2.4, 3.13], [-w * 0.88, 2.4, 3.13]);
  sideGlass(m, w * 1.005, w * 0.935, 1.95, 3.25, 1.62, 2.36, 0.22);
  sideStripe(m, w + 0.012, 1.52, 3.42, 1.2, 1.4, c.second);
  m.box(0, 1.16, 3.47, 1.5, 0.5, 0.06, DARK);
  for (const y of [1.02, 1.16, 1.3]) m.box(0, y, 3.51, 1.4, 0.05, 0.04, CHROME);
  m.box(0, 0.6, 3.5, 2.36, 0.34, 0.2, c.second);
  m.box(0, 0.84, 3.52, 2.36, 0.07, 0.16, CHROME);
  lamps(m, 0.94, 1.14, 3.47, 0.26, 0.26, true);
  for (const s of [-1, 1]) m.box((w + 0.17) * s, 1.9, 3.2, 0.1, 0.42, 0.24, DARK);
  for (let i = -2; i <= 2; i++) m.box(i * 0.36, 2.64, 2.95, 0.16, 0.1, 0.12, 0xff9f1c, { ao: 1 });
  // bak kayu
  const bz = -1.1;
  m.box(0, 1.02, bz, 2.4, 0.14, 4.9, 0x7a5230, { tex: 'wood' });
  for (const s of [-1, 1]) {
    m.box(1.17 * s, 1.72, bz, 0.1, 1.3, 4.9, c.second, { tex: 'wood', scale: 2.4 });
    m.box(1.2 * s, 2.42, bz, 0.16, 0.12, 4.9, c.accent, { tex: 'paint' });
    m.box(1.2 * s, 1.12, bz, 0.16, 0.12, 4.9, c.accent, { tex: 'paint' });
    for (let k = -2; k <= 2; k++) m.box(1.21 * s, 1.75, bz + k * 1.1, 0.16, 1.44, 0.12, c.accent, { tex: 'paint' });
  }
  m.box(0, 1.72, bz + 2.42, 2.4, 1.5, 0.1, c.second, { tex: 'wood' });
  m.box(0, 1.72, bz - 2.42, 2.4, 1.34, 0.1, c.second, { tex: 'wood' });
  m.sign('truk1', 0, 1.78, bz - 2.49, 2.2, 1.0, Math.PI);
  m.sign('truk2', 0, 0.78, -3.52, 1.9, 0.26, Math.PI);
  m.box(0, 0.78, -3.44, 2.2, 0.3, 0.12, c.accent);
  // muatan: drum dan terpal
  const drum = [0xc8324a, 0x1f6fd1, 0xe0b012, 0x17855a];
  for (let i = 0; i < 6; i++) m.cyl(-0.62 + (i % 3) * 0.62, 1.72 + 0.06, -2.7 + Math.floor(i / 3) * 0.72, 0.28, 0.28, 1.35, 7, drum[i % 4], { tex: 'metal', top: 0x50545c });
  m.hull([[-1.55, 2.3, 1.1], [1.2, 2.3, 1.1], [1.1, 2.72, 0.9], [-0.1, 2.92, 0.7], [-1.4, 2.7, 0.9]], 0x2f6f9f, { tex: 'leaf' });
  lamps(m, 0.98, 1.02, -3.5, 0.2, 0.2, false);
  for (const z of [d.wheelF, d.wheelB]) for (const s of [-1, 1]) m.box(1.06 * s, 0.98, z, 0.34, 0.1, 1.3, DARK);
  for (const s of [-1, 1]) m.box(1.0 * s, 0.5, -2.75, 0.5, 0.56, 0.05, 0x101014);
  guns(m, 2.58, 2.2, 0, 0.78);
  plates(m, 0.6, 3.62, 1.02, -3.56);
}

function bus(m: MeshBuf, d: VehicleDef, c: Livery): void {
  const w = 1.24;
  m.hull([[-4.35, 0.42, w], [4.3, 0.42, w], [4.5, 0.8, w], [4.46, 1.5, w], [4.1, 2.78, w * 0.95], [3.8, 2.94, w * 0.9], [-4.2, 2.94, w * 0.9], [-4.44, 2.7, w * 0.95], [-4.46, 0.9, w]], c.body, {
    colors: [DARK, null, null, null, null, 0xf0f0f2, null, null, null],
  });
  // muka: kaca besar
  m.quad([-w, 0.42, 4.3], [w, 0.42, 4.3], [w, 0.8, 4.5], [-w, 0.8, 4.5], c.second, { tex: 'paint' });
  m.quad([-w, 0.8, 4.5], [w, 0.8, 4.5], [w, 1.5, 4.46], [-w, 1.5, 4.46], c.body, { tex: 'paint' });
  m.quad([-w, 1.5, 4.46], [w, 1.5, 4.46], [w * 0.95, 2.78, 4.1], [-w * 0.95, 2.78, 4.1], DARK);
  pane(m, [-w * 0.96, 1.54, 4.47], [-0.04, 1.54, 4.47], [-0.04, 2.5, 4.2], [-w * 0.92, 2.5, 4.2]);
  pane(m, [0.04, 1.54, 4.47], [w * 0.96, 1.54, 4.47], [w * 0.92, 2.5, 4.2], [0.04, 2.5, 4.2]);
  m.quad([-w * 0.95, 2.78, 4.1], [w * 0.95, 2.78, 4.1], [w * 0.9, 2.94, 3.8], [-w * 0.9, 2.94, 3.8], c.body, { tex: 'paint' });
  // belakang
  m.quad([w, 0.42, -4.35], [-w, 0.42, -4.35], [-w, 0.9, -4.46], [w, 0.9, -4.46], DARK);
  m.quad([w, 0.9, -4.46], [-w, 0.9, -4.46], [-w * 0.95, 2.7, -4.44], [w * 0.95, 2.7, -4.44], c.second, { tex: 'paint' });
  m.quad([w * 0.95, 2.7, -4.44], [-w * 0.95, 2.7, -4.44], [-w * 0.9, 2.94, -4.2], [w * 0.9, 2.94, -4.2], c.body, { tex: 'paint' });
  pane(m, [w * 0.86, 1.9, -4.47], [-w * 0.86, 1.9, -4.47], [-w * 0.82, 2.56, -4.46], [w * 0.82, 2.56, -4.46]);
  for (let i = 0; i < 4; i++) m.box(0, 1.0 + i * 0.1, -4.48, 1.4, 0.05, 0.04, DARK);
  // kaca samping satu pita panjang + tiang
  sideGlass(m, w * 1.004, w * 0.965, -4.1, 3.95, 1.66, 2.5, 0.2);
  for (let k = 0; k < 7; k++) sideStripe(m, w * 0.995 + 0.012, -3.3 + k * 1.06, -3.2 + k * 1.06, 1.64, 2.5, DARK);
  // livery sapuan
  sideStripe(m, w + 0.012, -4.4, -0.4, 0.5, 1.6, c.second, 1.6);
  sideStripe(m, w + 0.016, -0.2, 0.25, 0.5, 1.6, c.accent, 1.6);
  sideStripe(m, w + 0.014, 0.5, 0.75, 0.5, 1.6, c.second, 1.6);
  m.sign('bus', w + 0.03, 1.2, -2.5, 3.0, 0.62, Math.PI / 2);
  m.sign('bus', -w - 0.03, 1.2, -2.5, 3.0, 0.62, -Math.PI / 2);
  m.sign('busTop', 0, 2.64, 4.19, 1.5, 0.24, 0, -0.27);
  // pintu
  for (const s of [1]) {
    m.box((w + 0.005) * s, 1.45, 3.35, 0.04, 1.8, 0.86, 0x15151b, { ao: 1 });
    pane(m, [w + 0.03, 0.8, 3.72], [w + 0.03, 0.8, 2.98], [w + 0.02, 2.25, 2.98], [w + 0.02, 2.25, 3.72]);
  }
  lamps(m, 0.88, 0.98, 4.5, 0.46, 0.22, true);
  m.box(0, 0.98, 4.51, 0.9, 0.16, 0.05, CHROME);
  m.box(0, 0.52, 4.44, 2.5, 0.2, 0.2, DARK);
  lamps(m, 1.02, 1.2, -4.47, 0.2, 0.7, false);
  m.box(0, 0.54, -4.46, 2.5, 0.22, 0.16, DARK);
  for (const s of [-1, 1]) { m.box((w + 0.22) * s, 2.3, 4.42, 0.16, 0.5, 0.12, DARK); m.box((w + 0.1) * s, 2.58, 4.3, 0.26, 0.06, 0.06, DARK); }
  arches(m, d, w - 0.01);
  // corong telolet di atap
  for (let i = -2; i <= 2; i++) m.cyl(i * 0.3, 3.1, 3.35 - Math.abs(i) * 0.08, 0.05, 0.15, 0.7, 7, 0xe0b012, { axis: 'z', top: 0x3a2a05 });
  m.box(0, 3.0, 3.1, 1.6, 0.1, 0.2, DARK);
  m.box(0, 3.06, -2.2, 1.5, 0.24, 1.6, 0xdcdde2, { tx: 0.9, tz: 0.9 });
  guns(m, 2.95, 1.5, 0, 0.84);
  plates(m, 0.66, 4.56, 0.66, -4.56);
}

function pikap(m: MeshBuf, d: VehicleDef, c: Livery): void {
  const w = 0.92;
  // kabin + moncong
  m.hull([[0.15, 0.4, w], [2.12, 0.4, w], [2.3, 0.62, w * 0.97], [2.28, 1.0, w * 0.96], [1.5, 1.14, w * 0.95], [1.0, 1.8, w * 0.82], [0.8, 1.86, w * 0.8], [0.2, 1.86, w * 0.8], [0.12, 1.1, w * 0.97]], c.body, {});
  pane(m, [-w * 0.92, 1.16, 1.5], [w * 0.92, 1.16, 1.5], [w * 0.8, 1.78, 1.03], [-w * 0.8, 1.78, 1.03]);
  sideGlass(m, w * 0.97, w * 0.83, 0.28, 1.42, 1.14, 1.76, 0.42);
  sideStripe(m, w + 0.012, 0.14, 2.24, 0.72, 0.82, c.accent);
  sideStripe(m, w + 0.012, 0.14, 2.24, 0.6, 0.7, c.second);
  pane(m, [w * 0.7, 1.2, 0.13], [-w * 0.7, 1.2, 0.13], [-w * 0.7, 1.76, 0.17], [w * 0.7, 1.76, 0.17]);
  // bak
  m.box(0, 0.66, -1.12, 1.86, 0.12, 2.5, 0x4a4a52, { tex: 'metal' });
  for (const s of [-1, 1]) {
    m.box(0.9 * s, 0.88, -1.12, 0.08, 0.5, 2.5, c.body, { tex: 'metal', scale: 1.4 });
    for (const z of [-2.2, -1.12, -0.05]) m.box(0.9 * s, 1.42, z, 0.06, 0.66, 0.06, c.second);
    for (const y of [1.36, 1.72]) m.box(0.9 * s, y, -1.12, 0.05, 0.06, 2.3, c.second);
  }
  m.box(0, 0.88, -2.35, 1.86, 0.5, 0.08, c.body, { tex: 'metal', scale: 1.4 });
  for (const y of [1.36, 1.72]) m.box(0, y, -2.24, 1.8, 0.06, 0.05, c.second);
  // muatan: kol, durian, wortel, karung
  let k = 0;
  for (let z = -2.0; z <= -0.9; z += 0.42) for (let x = -0.62; x <= 0.63; x += 0.41) m.ball(x + (k % 2) * 0.06, 1.1 + (k % 3) * 0.06, z, 0.25, k++ % 4 === 1 ? 0xcfe3a0 : 0x86b84a, { tex: 'leaf', seg: 6, rough: 0.06, seed: k });
  for (let i = 0; i < 5; i++) m.ball(-0.5 + i * 0.27, 1.5 + (i % 2) * 0.05, -1.5 + (i % 3) * 0.25, 0.22, 0xa89a2e, { seg: 7, rough: 0.28, seed: i, sy: 1.15 });
  for (const x of [-0.55, 0, 0.55]) m.box(x, 1.12, -0.36, 0.48, 0.66, 0.46, 0xd9c79a, { tex: 'thatch', tx: 0.8, tz: 0.7 });
  for (let i = 0; i < 6; i++) m.cyl(-0.6 + i * 0.1, 1.52, -0.36 + (i % 2) * 0.1, 0.05, 0.02, 0.34, 4, 0xf2701d);
  // muka
  m.box(0, 0.46, 2.26, 1.86, 0.2, 0.18, DARK);
  m.box(0, 0.8, 2.3, 0.9, 0.2, 0.05, DARK);
  m.box(0, 0.8, 2.33, 0.86, 0.04, 0.04, CHROME);
  lamps(m, 0.7, 0.8, 2.28, 0.28, 0.22, true);
  lamps(m, 0.8, 0.86, -2.4, 0.16, 0.26, false);
  m.box(0, 0.48, -2.38, 1.7, 0.14, 0.12, DARK);
  arches(m, d, w - 0.01);
  guns(m, 1.87, 0.45, 0, 0.6);
  m.sign('pikap', 0, 0.9, -2.41, 1.1, 0.3, Math.PI);
  m.sign('pikap', 0.955, 0.9, -1.12, 1.5, 0.36, Math.PI / 2);
  m.sign('pikap', -0.955, 0.9, -1.12, 1.5, 0.36, -Math.PI / 2);
  plates(m, 0.5, 2.36, 0.6, -2.46);
}

const BUILDERS = [angkot, bajaj, truk, bus, pikap];

/** Bodi kendaraan; titik nol geometri = titik pusat fisika. */
export function buildVehicle(def: number, livery: number): MeshBuf {
  const d = VEHICLES[def];
  const m = new MeshBuf();
  m.push(0, -d.ride, 0);
  BUILDERS[def](m, d, LIVERIES[def][livery % LIVERIES[def].length]);
  m.pop();
  return m;
}

/** Roda satuan (jari-jari 1, lebar 1), poros sepanjang x. */
export function buildWheel(): MeshBuf {
  const m = new MeshBuf();
  m.cyl(0, 0, 0, 1, 1, 1, 10, TYRE, { axis: 'x', top: 0x2e2e35, ao: 1 });
  for (const s of [-1, 1]) {
    m.cyl(0.5 * s, 0, 0, 0.58, 0.58, 0.08, 8, 0xb9bcc4, { axis: 'x', ao: 1 });
    m.cyl(0.55 * s, 0, 0, 0.2, 0.2, 0.1, 5, 0xffc914, { axis: 'x', ao: 1 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      m.box(0.56 * s, Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0.03, 0.14, 0.14, 0x3a3a42, { ao: 1 });
    }
  }
  return m;
}

// ---------- proyektil dan kotak ----------

export function buildProjectiles(): MeshBuf[] {
  const rocket = new MeshBuf();
  rocket.cyl(0, 0, 0, 0.13, 0.13, 0.8, 6, 0xd7263d, { axis: 'z', ao: 1 });
  rocket.cyl(0, 0, 0.55, 0.14, 0.01, 0.34, 6, 0xffc914, { axis: 'z', ao: 1 });
  rocket.cyl(0, 0, -0.1, 0.14, 0.14, 0.12, 6, 0xffffff, { axis: 'z', ao: 1 });
  rocket.cyl(0.13, 0, -0.55, 0.025, 0.025, 1.3, 4, 0xd6b45a, { axis: 'z', ao: 1 });

  const homing = new MeshBuf();
  homing.cyl(0, 0, 0, 0.15, 0.15, 0.7, 7, 0x1f4e9e, { axis: 'z', ao: 1 });
  homing.cyl(0, 0, 0.5, 0.16, 0.02, 0.36, 7, 0xffffff, { axis: 'z', ao: 1 });
  for (let i = 0; i < 4; i++) homing.push(0, 0, 0, 0, 0, (i * Math.PI) / 2).box(0, 0.24, -0.3, 0.03, 0.26, 0.26, 0xffc914, { ao: 1, tz: 0.4 });
  for (let i = 0; i < 4; i++) homing.pop();

  // tabung gas hijau
  const mine = new MeshBuf();
  mine.cyl(0, -0.02, 0, 0.3, 0.38, 0.2, 9, 0x4fae3a, { ao: 0.7 });
  mine.cyl(0, 0.18, 0, 0.38, 0.38, 0.22, 9, 0x5cc043);
  mine.cyl(0, 0.38, 0, 0.38, 0.2, 0.18, 9, 0x6bd150);
  mine.cyl(0, 0.52, 0, 0.07, 0.07, 0.14, 6, 0xd9b23a);
  for (const s of [-1, 1]) mine.box(0.18 * s, 0.56, 0, 0.05, 0.22, 0.24, 0x4fae3a);
  mine.box(0, 0.68, 0, 0.42, 0.05, 0.26, 0x4fae3a);

  const tire = new MeshBuf();
  tire.cyl(0, 0, 0, 0.55, 0.55, 0.34, 11, TYRE, { axis: 'x', top: 0x34343c, ao: 1 });
  for (const s of [-1, 1]) tire.cyl(0.17 * s, 0, 0, 0.3, 0.3, 0.05, 8, 0xffc914, { axis: 'x', ao: 1 });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; tire.box(0, Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.38, 0.09, 0.09, 0xd7263d, { ao: 1 }); }

  const barrel = new MeshBuf();
  barrel.cyl(0, 0, 0, 0.42, 0.42, 1.1, 9, 0xd7263d, { axis: 'x', tex: 'metal', scale: 1, top: 0x7a1522, ao: 1 });
  for (const x of [-0.3, 0.3]) barrel.cyl(x, 0, 0, 0.45, 0.45, 0.07, 9, 0xffc914, { axis: 'x', ao: 1 });

  const durian = new MeshBuf();
  durian.ball(0, 0, 0, 0.42, 0xa8a031, { seg: 8, rough: 0.05, sy: 1.15 });
  for (let i = 0; i < 20; i++) {
    const y = 1 - (i / 19) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.4;
    durian.push(Math.sin(a) * r * 0.42, y * 0.48, Math.cos(a) * r * 0.42, a, Math.acos(y));
    durian.cyl(0, 0.07, 0, 0.1, 0, 0.2, 4, 0xc2b83c, { ao: 1, caps: false });
    durian.pop();
  }
  durian.cyl(0, 0.56, 0, 0.05, 0.06, 0.2, 5, 0x6b4a22);
  return [rocket, homing, mine, tire, barrel, durian];
}

export const PICKUP_COLORS = [0xff5a3c, 0x3f8cff, 0x58d15a, 0xffffff, 0xffc914];
export function buildPickups(): MeshBuf[] {
  const icons = ['iRocket', 'iHoming', 'iMine', 'iRepair', 'iTurbo'] as const;
  return icons.map((tex, i) => {
    const m = new MeshBuf();
    const s = 0.62;
    const uv = [0, 0, 1, 0, 1, 1, 0, 1];
    for (let k = 0; k < 4; k++) {
      m.push(0, 0, 0, (k * Math.PI) / 2);
      m.quad([-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s], PICKUP_COLORS[i], { tex, uv });
      m.pop();
    }
    m.quad([-s, s, s], [s, s, s], [s, s, -s], [-s, s, -s], PICKUP_COLORS[i], { tex: 'crate', uv });
    m.quad([-s, -s, -s], [s, -s, -s], [s, -s, s], [-s, -s, s], PICKUP_COLORS[i], { tex: 'crate', uv });
    for (const x of [-s, s]) for (const z of [-s, s]) m.box(x, 0, z, 0.1, s * 2.1, 0.1, PICKUP_COLORS[i], { ao: 1 });
    return m;
  });
}
