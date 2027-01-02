import type { VehicleDef } from '../core/defs';
import type { Kit } from '../core/defs';
import { NO_KIT, VEHICLES } from '../core/defs';
import { MeshBuf } from './meshbuf';

// Semua model dibuat orisinal dari kode. Satuan meter, diukur dari tanah (y = 0), moncong ke +z.

export interface Livery { body: number; second: number; accent: number }
export const LIVERIES: readonly (readonly Livery[])[] = [
  [{ body: 0x2274d6, second: 0xffc914, accent: 0xf4f4f0 }, { body: 0xd7263d, second: 0xf4f4f0, accent: 0xffc914 }, { body: 0x17a05e, second: 0xffffff, accent: 0xffc914 }],
  [{ body: 0xf2701d, second: 0x23232c, accent: 0xffc914 }, { body: 0x1f6fd1, second: 0x23232c, accent: 0xffffff }, { body: 0x9b2fae, second: 0x23232c, accent: 0xffc914 }],
  [{ body: 0xe0b012, second: 0xb3152b, accent: 0x1f4e9e }, { body: 0x17855a, second: 0xd98e1f, accent: 0xffc914 }, { body: 0xc8324a, second: 0x2b5fb0, accent: 0xffffff }],
  [{ body: 0x6b2fb3, second: 0xff7a1a, accent: 0xffc914 }, { body: 0xe8e8ea, second: 0xd7263d, accent: 0x1f4e9e }, { body: 0x0f7f86, second: 0xffc914, accent: 0xffffff }],
  [{ body: 0xe9e4d4, second: 0x17a05e, accent: 0xd7263d }, { body: 0x28a7b8, second: 0xffc914, accent: 0xffffff }, { body: 0x2b2b33, second: 0xd7263d, accent: 0xffc914 }],
  [{ body: 0x17855a, second: 0xd7263d, accent: 0xffc914 }, { body: 0x1f4e9e, second: 0xffc914, accent: 0xffffff }, { body: 0x8c2433, second: 0x17a05e, accent: 0xffc914 }],
  [{ body: 0xff5a8a, second: 0xffc914, accent: 0x28a7e0 }, { body: 0x28a7e0, second: 0xff7a1a, accent: 0xffffff }, { body: 0x6fc23a, second: 0xd7263d, accent: 0xffc914 }],
];

export const DARK = 0x1a1a20;
export const TYRE = 0x25252b;
export const GLASS = 0x36566b;
export const CHROME = 0xc9ccd2;
const BAMBOO = 0xd6b45a;
type P = readonly [number, number, number];

export const pane = (m: MeshBuf, a: P, b: P, c: P, d: P, color = GLASS): void => m.quad(a, b, c, d, color, { shade: [0.55, 0.7, 1.75, 1.35] });

/** Kaca samping di kedua sisi, sedikit di luar bodi. */
export function sideGlass(m: MeshBuf, x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, rakeF = 0): void {
  pane(m, [x0, y0, z1], [x0, y0, z0], [x1, y1, z0], [x1, y1, z1 - rakeF]);
  pane(m, [-x0, y0, z0], [-x0, y0, z1], [-x1, y1, z1 - rakeF], [-x1, y1, z0]);
}
/** Garis warna tipis di samping. */
export function sideStripe(m: MeshBuf, x: number, z0: number, z1: number, y0: number, y1: number, color: number, slant = 0): void {
  m.quad([x, y0, z1], [x, y0, z0], [x, y1, z0 + slant], [x, y1, z1 + slant], color, { tex: 'paint' });
  m.quad([-x, y0, z0], [-x, y0, z1], [-x, y1, z1 + slant], [-x, y1, z0 + slant], color, { tex: 'paint' });
}
export function lamps(m: MeshBuf, x: number, y: number, z: number, w: number, h: number, front: boolean): void {
  for (const s of [-1, 1]) {
    m.box(x * s, y, z, w * 1.25, h * 1.25, 0.06, front ? CHROME : DARK, { ao: 1 });
    m.box(x * s, y, z + (front ? 0.05 : -0.05), w, h, 0.05, front ? 0xfff3c4 : 0xe0263a, { ao: 1 });
  }
}
export function arches(m: MeshBuf, d: VehicleDef, x: number): void {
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
/** Pelat pintu yang bisa copot, dengan rongga gelap di baliknya. side +1 = kiri (+x). */
export function door(m: MeshBuf, name: string, side: 1 | -1, x: number, z0: number, z1: number, y0: number, y1: number, color: number): void {
  const X = (x + 0.006) * side, cz = (z0 + z1) / 2, cy = (y0 + y1) / 2, i = 0.05;
  const a: P = [X, y0 + i, z1 - i], b: P = [X, y0 + i, z0 + i], c: P = [X, y1 - i, z0 + i], e: P = [X, y1 - i, z1 - i];
  if (side > 0) m.quad(a, b, c, e, 0x101014); else m.quad(b, a, e, c, 0x101014);
  m.part(name, side > 0 ? 'l' : 'r', [(x + 0.02) * side, cy, z1], 'y', side * 1.15, () => {
    m.box((x + 0.022) * side, cy, cz, 0.04, y1 - y0, z1 - z0, color, { tex: 'paint' });
    m.box((x + 0.055) * side, y1 - 0.12, z0 + 0.14, 0.03, 0.05, 0.16, CHROME);
  });
}
/** Kap mesin di atas moncong: [y, z] belakang ke depan. */
export function hood(m: MeshBuf, w: number, yb: number, zb: number, yf: number, zf: number, color: number): void {
  const l = Math.hypot(zf - zb, yf - yb), ny = (zf - zb) / l, nz = -(yf - yb) / l;
  const q = (o: number, k: number): [P, P, P, P] => [[-w + k, yf + ny * o, zf + nz * o - k], [w - k, yf + ny * o, zf + nz * o - k], [w - k, yb + ny * o, zb + nz * o + k], [-w + k, yb + ny * o, zb + nz * o + k]];
  m.quad(...q(0.008, 0.04), 0x101014);
  m.box(0, (yb + yf) / 2 + 0.03, (zb + zf) / 2, w * 0.8, 0.07, l * 0.4, 0x6a6e76);
  m.part('kap', 'f', [0, yb + 0.03, zb], 'x', -1.05, () => {
    const t = q(0.05, 0), b = q(0.02, 0);
    m.quad(...t, color, { tex: 'paint' });
    m.quad(b[0], b[1], t[1], t[0], color, { tex: 'paint' });
    m.quad(b[1], b[2], t[2], t[1], color, { tex: 'paint' });
    m.quad(b[3], b[0], t[0], t[3], color, { tex: 'paint' });
    m.quad(b[3], b[2], b[1], b[0], 0x101014);
  });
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
  m.part('pintu geser', 'l', [w + 0.07, 1.7, -0.65], 'x', 0.5, () => m.box(w + 0.07, 1.12, -1.1, 0.06, 1.3, 0.95, c.body, { tex: 'paint' }));
  door(m, 'pintu sopir', -1, w - 0.01, 0.52, 1.5, 0.45, 1.12, c.body);
  hood(m, 0.78, 1.15, 1.72, 1.03, 2.03, c.body);
  // bumper, gril, lampu
  m.part('bumper depan', 'f', [0.9, 0.46, 2.06], 'z', -0.3, () => { m.box(0, 0.46, 2.08, 1.84, 0.2, 0.16, DARK); m.box(0, 0.58, 2.1, 1.7, 0.05, 0.1, CHROME); m.sign('plate', 0, 0.48, 2.17, 0.46, 0.17); });
  m.part('bumper belakang', 'b', [-0.9, 0.46, -2.1], 'z', 0.3, () => { m.box(0, 0.46, -2.12, 1.84, 0.2, 0.14, DARK); m.sign('plate', 0, 0.48, -2.2, 0.46, 0.17, Math.PI); });
  m.box(0, 0.82, 2.08, 0.8, 0.14, 0.05, DARK);
  lamps(m, 0.68, 0.8, 2.07, 0.3, 0.2, true);
  lamps(m, 0.76, 0.86, -2.07, 0.16, 0.34, false);
  arches(m, d, w);
  // rak atap + ban serep
  m.part('rak atap', 't', [0.7, 2.05, -1.15], 'z', -0.35, () => {
    for (const z of [-1.6, -0.7]) m.box(0, 2.1, z, 1.5, 0.05, 0.06, DARK);
    for (const s of [-1, 1]) m.box(0.72 * s, 2.1, -1.15, 0.05, 0.05, 1.1, DARK);
    m.cyl(0, 2.2, -1.15, 0.38, 0.38, 0.2, 9, TYRE, { top: 0x3a3a42 });
    m.cyl(0, 2.31, -1.15, 0.17, 0.17, 0.03, 7, CHROME);
  });
  guns(m, 1.98, 0.15, 0, 0.62);
  m.sign('angkot', -0.36, 1.32, 1.66, 0.62, 0.31, 0, -0.68);
  m.sign('angkotBack', 0, 1.36, -2.14, 1.2, 0.3, Math.PI, -0.17);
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
  m.part('atap terpal', 't', [0, 1.1, -1.3], 'x', -0.9, () =>
    m.hull([[-1.34, 0.98, w * 0.99], [-1.22, 0.98, w * 0.99], [-1.08, 1.56, w * 0.95], [0.7, 1.6, w * 0.95], [0.78, 1.7, w * 0.86], [0.3, 1.84, w * 0.74], [-0.95, 1.82, w * 0.74], [-1.28, 1.62, w * 0.9]], c.second, { tex: 'thatch', scale: 1.4 }));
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
  m.part('lampu depan', 'f', [0, 0.9, 1.3], 'x', 0.8, () => { m.box(0, 0.78, 1.3, 0.24, 0.2, 0.08, CHROME); m.box(0, 0.78, 1.35, 0.18, 0.15, 0.04, 0xfff3c4, { ao: 1 }); });
  m.part('spatbor depan', 'f', [0.2, 0.42, 1.2], 'z', -0.5, () => { m.box(0, 0.42, 1.24, 0.42, 0.1, 0.3, DARK); m.sign('plate', 0, 0.58, 1.34, 0.46, 0.17); });
  door(m, 'pintu kiri', 1, w, -0.5, 0.26, 0.36, 0.9, c.body);
  door(m, 'pintu kanan', -1, w, -0.5, 0.26, 0.36, 0.9, c.body);
  lamps(m, 0.52, 0.62, -1.35, 0.14, 0.14, false);
  m.part('bumper belakang', 'b', [0.6, 0.42, -1.34], 'z', -0.4, () => { m.box(0, 0.42, -1.36, 1.3, 0.1, 0.1, CHROME); m.sign('plate', 0, 0.52, -1.42, 0.46, 0.17, Math.PI); });
  for (const s of [-1, 1]) m.box(w * s, 0.38, -0.85, 0.1, 0.5, 0.74, 0x101014, { tz: 0.6, ao: 1 });
  // knalpot besar: sumber asap
  m.part('knalpot', 'b', [0, 0.34, -1.3], 'x', 0.5, () => { for (const s of [-1, 1]) m.cyl(0.34 * s, 0.34, -1.5, 0.09, 0.12, 0.5, 6, 0x6a6e76, { axis: 'z', top: 0x0a0a0c }); });
  guns(m, 1.82, -0.2, 0, 0.46);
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
  m.box(0, 1.16, 3.462, 1.5, 0.5, 0.05, 0x101014);
  m.part('gril', 'f', [0, 0.92, 3.48], 'x', 0.9, () => { m.box(0, 1.16, 3.5, 1.5, 0.5, 0.05, DARK); for (const y of [1.02, 1.16, 1.3]) m.box(0, y, 3.54, 1.4, 0.05, 0.04, CHROME); });
  m.part('bumper depan', 'f', [1.1, 0.6, 3.5], 'z', -0.28, () => { m.box(0, 0.6, 3.5, 2.36, 0.34, 0.2, c.second); m.box(0, 0.84, 3.52, 2.36, 0.07, 0.16, CHROME); m.sign('plate', 0, 0.6, 3.62, 0.46, 0.17); });
  door(m, 'pintu kiri', 1, w, 1.9, 3.1, 0.62, 1.58, c.body);
  door(m, 'pintu kanan', -1, w, 1.9, 3.1, 0.62, 1.58, c.body);
  lamps(m, 0.94, 1.14, 3.47, 0.26, 0.26, true);
  for (const s of [-1, 1]) m.box((w + 0.17) * s, 1.9, 3.2, 0.1, 0.42, 0.24, DARK);
  for (let i = -2; i <= 2; i++) m.box(i * 0.36, 2.64, 2.95, 0.16, 0.1, 0.12, 0xff9f1c, { ao: 1 });
  // bak kayu
  const bz = -1.1;
  m.box(0, 1.02, bz, 2.4, 0.14, 4.9, 0x7a5230, { tex: 'wood' });
  for (const s of [-1, 1] as const) for (const h of [1, -1])
    m.part(`papan ${s > 0 ? 'kiri' : 'kanan'} ${h > 0 ? 'depan' : 'belakang'}`, s > 0 ? 'l' : 'r', [1.17 * s, 1.1, bz + h * 1.22], 'z', s * -1.25, () => {
      const cz = bz + h * 1.225;
      m.box(1.17 * s, 1.72, cz, 0.1, 1.3, 2.43, c.second, { tex: 'wood', scale: 2.4 });
      m.box(1.2 * s, 2.42, cz, 0.16, 0.12, 2.43, c.accent, { tex: 'paint' });
      m.box(1.2 * s, 1.12, cz, 0.16, 0.12, 2.43, c.accent, { tex: 'paint' });
      for (const k of [-0.95, 0, 0.95]) m.box(1.21 * s, 1.75, cz + k, 0.16, 1.44, 0.12, c.accent, { tex: 'paint' });
    });
  m.box(0, 1.72, bz + 2.42, 2.4, 1.5, 0.1, c.second, { tex: 'wood' });
  m.part('bak belakang', 'b', [0, 1.08, bz - 2.42], 'x', -1.5, () => { m.box(0, 1.72, bz - 2.42, 2.4, 1.34, 0.1, c.second, { tex: 'wood' }); m.sign('truk1', 0, 1.78, bz - 2.49, 2.2, 1.0, Math.PI); });
  m.part('bumper belakang', 'b', [1.05, 0.78, -3.44], 'z', -0.3, () => { m.box(0, 0.78, -3.44, 2.2, 0.3, 0.12, c.accent); m.sign('truk2', 0, 0.78, -3.52, 1.9, 0.26, Math.PI); });
  // muatan: drum dan terpal
  const drum = [0xc8324a, 0x1f6fd1, 0xe0b012, 0x17855a];
  for (let i = 0; i < 6; i++) m.cyl(-0.62 + (i % 3) * 0.62, 1.72 + 0.06, -2.7 + Math.floor(i / 3) * 0.72, 0.28, 0.28, 1.35, 7, drum[i % 4], { tex: 'metal', top: 0x50545c });
  m.part('terpal', 't', [0, 2.35, 1.1], 'x', -0.35, () => m.hull([[-1.55, 2.3, 1.1], [1.2, 2.3, 1.1], [1.1, 2.72, 0.9], [-0.1, 2.92, 0.7], [-1.4, 2.7, 0.9]], 0x2f6f9f, { tex: 'tarp' }));
  lamps(m, 0.98, 1.02, -3.5, 0.2, 0.2, false);
  for (const z of [d.wheelF, d.wheelB]) for (const s of [-1, 1]) m.box(1.06 * s, 0.98, z, 0.34, 0.1, 1.3, DARK);
  for (const s of [-1, 1]) m.box(1.0 * s, 0.5, -2.75, 0.5, 0.56, 0.05, 0x101014);
  guns(m, 2.58, 2.2, 0, 0.78);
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
  m.part('gril', 'f', [0.4, 0.98, 4.51], 'z', -0.7, () => m.box(0, 0.98, 4.51, 0.9, 0.16, 0.05, CHROME));
  m.part('bumper depan', 'f', [1.2, 0.52, 4.44], 'z', -0.24, () => { m.box(0, 0.52, 4.44, 2.5, 0.2, 0.2, DARK); m.box(0, 0.65, 4.47, 2.4, 0.05, 0.16, CHROME); m.sign('plate', 0, 0.5, 4.56, 0.46, 0.17); });
  for (const s of [-1, 1] as const) for (const z of [1.5, -0.2]) m.part(`panel ${s > 0 ? 'kiri' : 'kanan'} ${z > 0 ? 'depan' : 'belakang'}`, s > 0 ? 'l' : 'r', [(w + 0.03) * s, 1.3, z], 'z', s * 0.9, () => {
    m.box((w + 0.035) * s, 0.94, z, 0.05, 0.72, 1.62, c.accent, { tex: 'paint' });
    m.box((w + 0.066) * s, 1.18, z, 0.03, 0.05, 1.56, CHROME);
  });
  lamps(m, 1.02, 1.2, -4.47, 0.2, 0.7, false);
  m.part('bumper belakang', 'b', [-1.2, 0.54, -4.46], 'z', 0.24, () => { m.box(0, 0.54, -4.46, 2.5, 0.22, 0.16, DARK); m.sign('plate', 0, 0.56, -4.55, 0.46, 0.17, Math.PI); });
  m.part('tutup mesin', 'b', [0, 1.5, -4.48], 'x', -0.9, () => { m.box(0, 1.16, -4.49, 1.6, 0.62, 0.05, c.body, { tex: 'paint' }); for (let i = 0; i < 4; i++) m.box(0, 1.0 + i * 0.1, -4.53, 1.4, 0.05, 0.04, DARK); });
  for (const s of [-1, 1]) { m.box((w + 0.22) * s, 2.3, 4.42, 0.16, 0.5, 0.12, DARK); m.box((w + 0.1) * s, 2.58, 4.3, 0.26, 0.06, 0.06, DARK); }
  arches(m, d, w - 0.01);
  // corong telolet di atap
  m.part('corong telolet', 't', [0.7, 2.98, 3.2], 'z', -0.5, () => {
    for (let i = -2; i <= 2; i++) m.cyl(i * 0.3, 3.1, 3.35 - Math.abs(i) * 0.08, 0.05, 0.15, 0.7, 7, 0xe0b012, { axis: 'z', top: 0x3a2a05 });
    m.box(0, 3.0, 3.1, 1.6, 0.1, 0.2, DARK);
  });
  m.part('AC atap', 't', [-0.7, 2.96, -2.2], 'z', 0.4, () => m.box(0, 3.06, -2.2, 1.5, 0.24, 1.6, 0xdcdde2, { tx: 0.9, tz: 0.9 }));
  guns(m, 2.95, 1.5, 0, 0.84);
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
    m.part(s > 0 ? 'bak kiri' : 'bak kanan', s > 0 ? 'l' : 'r', [0.9 * s, 0.66, -1.12], 'z', s * -1.3, () => {
      m.box(0.9 * s, 0.88, -1.12, 0.08, 0.5, 2.5, c.body, { tex: 'metal', scale: 1.4 });
      m.sign('pikap', 0.955 * s, 0.9, -1.12, 1.5, 0.36, (s * Math.PI) / 2);
    });
    m.part(s > 0 ? 'pagar kiri' : 'pagar kanan', s > 0 ? 'l' : 'r', [0.9 * s, 1.12, -0.1], 'y', s * 0.7, () => {
      for (const z of [-2.2, -1.12, -0.05]) m.box(0.9 * s, 1.42, z, 0.06, 0.66, 0.06, c.second);
      for (const y of [1.36, 1.72]) m.box(0.9 * s, y, -1.12, 0.05, 0.06, 2.3, c.second);
    });
  }
  m.part('pintu bak', 'b', [0, 0.66, -2.35], 'x', -1.5, () => {
    m.box(0, 0.88, -2.35, 1.86, 0.5, 0.08, c.body, { tex: 'metal', scale: 1.4 });
    for (const y of [1.36, 1.72]) m.box(0, y, -2.24, 1.8, 0.06, 0.05, c.second);
    m.sign('pikap', 0, 0.9, -2.41, 1.1, 0.3, Math.PI);
  });
  // muatan: kol, durian, wortel, karung
  m.part('muatan sayur', 't', [0, 0.8, -0.9], 'x', -0.3, () => {
  let k = 0;
  for (let z = -2.0; z <= -0.9; z += 0.42) for (let x = -0.62; x <= 0.63; x += 0.41) m.ball(x + (k % 2) * 0.06, 1.1 + (k % 3) * 0.06, z, 0.25, k++ % 4 === 1 ? 0xcfe3a0 : 0x86b84a, { tex: 'leaf', seg: 6, rough: 0.06, seed: k });
  for (let i = 0; i < 5; i++) m.ball(-0.5 + i * 0.27, 1.5 + (i % 2) * 0.05, -1.5 + (i % 3) * 0.25, 0.22, 0xa89a2e, { seg: 7, rough: 0.28, seed: i, sy: 1.15 });
  });
  for (const x of [-0.55, 0, 0.55]) m.box(x, 1.12, -0.36, 0.48, 0.66, 0.46, 0xd9c79a, { tex: 'thatch', tx: 0.8, tz: 0.7 });
  for (let i = 0; i < 6; i++) m.cyl(-0.6 + i * 0.1, 1.52, -0.36 + (i % 2) * 0.1, 0.05, 0.02, 0.34, 4, 0xf2701d);
  // muka
  m.part('bumper depan', 'f', [-0.9, 0.46, 2.26], 'z', 0.3, () => { m.box(0, 0.46, 2.28, 1.86, 0.2, 0.18, DARK); m.sign('plate', 0, 0.48, 2.38, 0.46, 0.17); });
  hood(m, 0.78, 1.15, 1.56, 1.01, 2.27, c.body);
  door(m, 'pintu kiri', 1, w - 0.01, 0.3, 1.34, 0.46, 1.08, c.body);
  door(m, 'pintu kanan', -1, w - 0.01, 0.3, 1.34, 0.46, 1.08, c.body);
  m.box(0, 0.8, 2.3, 0.9, 0.2, 0.05, DARK);
  m.box(0, 0.8, 2.33, 0.86, 0.04, 0.04, CHROME);
  lamps(m, 0.7, 0.8, 2.28, 0.28, 0.22, true);
  lamps(m, 0.8, 0.86, -2.4, 0.16, 0.26, false);
  m.part('bumper belakang', 'b', [0.8, 0.48, -2.38], 'z', -0.35, () => { m.box(0, 0.48, -2.38, 1.7, 0.14, 0.12, DARK); m.sign('plate', 0, 0.5, -2.45, 0.46, 0.17, Math.PI); });
  arches(m, d, w - 0.01);
  guns(m, 1.87, 0.45, 0, 0.6);
}

/** Ayam jago kecil; dipakai di kandang dan sebagai proyektil. */
export function rooster(m: MeshBuf, x: number, y: number, z: number, s: number, yaw: number, legs = true): void {
  m.push(x, y, z, yaw, 0, 0, s);
  m.ball(0, 0.3, 0, 0.2, 0xb3441c, { seg: 7, sy: 0.95 });
  m.ball(0, 0.36, -0.12, 0.15, 0x7a2412, { seg: 6 });
  m.cyl(0, 0.5, 0.15, 0.1, 0.06, 0.28, 6, 0xe08a1e, { ao: 1 });
  m.ball(0, 0.68, 0.17, 0.085, 0xe08a1e, { seg: 6 });
  m.box(0, 0.79, 0.17, 0.03, 0.12, 0.16, 0xd7263d, { ao: 1, tz: 0.6 });
  m.box(0, 0.6, 0.27, 0.03, 0.09, 0.05, 0xd7263d, { ao: 1 });
  m.cyl(0, 0.68, 0.29, 0.03, 0.004, 0.1, 4, 0xffc914, { ao: 1, axis: 'z' });
  for (let i = -2; i <= 2; i++) m.push(0, 0.38, -0.2, i * 0.16, 0.55).box(0, 0.2, -0.05, 0.05, 0.46, 0.09, i & 1 ? 0x12331f : 0x1f6b3a, { ao: 1, tz: 0.5, shear: -0.14 }).pop();
  for (const k of [-1, 1]) {
    m.box(0.19 * k, 0.32, -0.03, 0.05, 0.2, 0.3, 0x8a3014, { ao: 1, tz: 0.5 });
    if (legs) { m.box(0.07 * k, 0.07, 0.02, 0.025, 0.16, 0.025, 0xe0b012); m.box(0.07 * k, 0.0, 0.05, 0.08, 0.02, 0.13, 0xe0b012); }
  }
  m.pop();
}

function bentor(m: MeshBuf, _d: VehicleDef, c: Livery): void {
  const w = 0.74;
  // bak penumpang di depan
  m.hull([[0.15, 0.36, w], [1.35, 0.36, w * 0.96], [1.66, 0.5, w * 0.9], [1.58, 0.78, w * 0.92], [1.16, 0.86, w * 0.96], [1.06, 0.62, w * 0.96], [0.72, 0.62, w], [0.58, 0.98, w], [0.12, 1.02, w]], c.body, {});
  sideStripe(m, w + 0.012, 0.18, 1.3, 0.5, 0.6, c.accent);
  m.box(0, 0.98, 0.42, 1.32, 0.14, 0.5, 0xb3152b, { tex: 'cloth' });
  m.box(0, 1.28, 0.16, 1.32, 0.56, 0.13, 0xb3152b, { tex: 'cloth', tx: 0.94 });
  m.part('pijakan depan', 'f', [0.6, 0.44, 1.66], 'z', -0.5, () => { m.box(0, 0.44, 1.7, 1.24, 0.1, 0.16, CHROME); m.sign('plate', 0, 0.58, 1.68, 0.46, 0.17, 0, -0.2); });
  m.part('lampu depan', 'f', [0, 0.9, 1.5], 'x', 0.9, () => { for (const s of [-1, 1]) { m.cyl(0.46 * s, 0.92, 1.5, 0.12, 0.1, 0.14, 8, CHROME, { axis: 'z' }); m.cyl(0.46 * s, 0.92, 1.58, 0.09, 0.09, 0.04, 8, 0xfff3c4, { axis: 'z' }); } });
  door(m, 'spatbor kiri', 1, w, 0.2, 0.98, 0.4, 0.94, c.second);
  door(m, 'spatbor kanan', -1, w, 0.2, 0.98, 0.4, 0.94, c.second);
  for (const s of [-1, 1]) { m.cyl(0.68 * s, 1.36, 1.0, 0.03, 0.03, 1.02, 5, CHROME); m.cyl(0.68 * s, 1.4, 0.16, 0.03, 0.03, 0.9, 5, CHROME); }
  // tudung terpal bergaris dengan rumbai
  m.part('tudung', 't', [0, 1.84, 0.1], 'x', -0.9, () => {
    m.hull([[0.02, 1.82, 0.78], [1.22, 1.78, 0.78], [1.28, 1.86, 0.76], [0.66, 2.02, 0.6], [0.0, 1.96, 0.7]], c.second, { tex: 'tarp', scale: 1.1 });
    for (let i = 0; i < 9; i++) m.box(-0.68 + i * 0.17, 1.74, 1.25, 0.1, 0.14, 0.02, i & 1 ? c.accent : 0xffffff, { ao: 1, tx: 0.4 });
    m.sign('bentor', 0, 1.5, 0.02, 1.2, 0.3, Math.PI);
  });
  // kandang ayam di atas tudung
  m.part('kandang ayam', 't', [0.5, 2.0, 0.55], 'z', -0.6, () => {
    m.box(0, 2.04, 0.5, 1.0, 0.05, 0.66, BAMBOO, { tex: 'wood' });
    m.box(0, 2.42, 0.5, 1.0, 0.05, 0.66, BAMBOO, { tex: 'wood' });
    for (let i = 0; i < 7; i++) for (const z of [0.18, 0.82]) m.box(-0.48 + i * 0.16, 2.23, z, 0.035, 0.36, 0.035, BAMBOO);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) m.box(0.48 * s, 2.23, 0.34 + i * 0.16, 0.035, 0.36, 0.035, BAMBOO);
    rooster(m, -0.24, 2.05, 0.5, 0.5, 0.4, false);
    rooster(m, 0.24, 2.05, 0.46, 0.5, -0.5, false);
  });
  // motor di belakang
  m.box(0, 0.5, -0.55, 0.16, 0.14, 1.5, 0x3b3f46);
  m.box(0, 0.52, -0.5, 0.4, 0.36, 0.44, 0x6a6e76, { tex: 'metal' });
  m.part('tangki', 'r', [0, 0.9, -0.3], 'z', 0.5, () => m.hull([[-0.5, 0.82, 0.17], [-0.05, 0.84, 0.17], [0.0, 1.02, 0.15], [-0.18, 1.1, 0.12], [-0.5, 1.02, 0.14]], c.body, { bevel: 0.03 }));
  m.hull([[-1.3, 0.9, 0.16], [-0.5, 0.9, 0.17], [-0.5, 1.02, 0.16], [-1.34, 1.06, 0.13]], 0x1a1a20, { tex: 'cloth', bevel: 0.03 });
  m.box(0, 1.24, -0.1, 0.9, 0.05, 0.05, CHROME);
  m.box(0, 1.06, -0.06, 0.06, 0.4, 0.06, CHROME);
  m.part('spatbor belakang', 'b', [0, 0.95, -1.3], 'x', -0.8, () => { m.hull([[-1.66, 0.62, 0.12], [-1.2, 0.86, 0.12], [-1.2, 0.92, 0.12], [-1.72, 0.72, 0.12]], c.body, { bevel: 0.02 }); m.box(0, 0.76, -1.68, 0.2, 0.1, 0.05, 0xe0263a); m.sign('plate', 0, 0.6, -1.72, 0.46, 0.17, Math.PI); });
  m.part('knalpot', 'b', [-0.22, 0.44, -0.8], 'x', 0.5, () => m.cyl(-0.24, 0.42, -1.15, 0.06, 0.09, 0.9, 6, 0x9a9ea6, { axis: 'z', top: 0x0a0a0c }));
  // Mbah Karto dengan caping
  m.box(0, 1.3, -0.72, 0.4, 0.5, 0.26, 0x2b3a67, { tex: 'cloth', shear: 0.05 });
  for (const s of [-1, 1]) { m.push(0.25 * s, 1.42, -0.55, 0, -0.9).box(0, 0, 0.2, 0.1, 0.1, 0.5, 0x2b3a67, { tex: 'cloth' }).pop(); m.box(0.17 * s, 0.94, -0.52, 0.13, 0.14, 0.46, 0x2a2a30, { tex: 'cloth' }); m.box(0.22 * s, 0.66, -0.34, 0.12, 0.5, 0.13, 0x2a2a30, { tex: 'cloth' }); }
  m.ball(0, 1.68, -0.68, 0.15, 0xa8714a, { seg: 6 });
  m.cyl(0, 1.84, -0.68, 0.34, 0.02, 0.2, 9, 0xd9b06a, { tex: 'thatch', caps: false });
  // senapan di rangka tudung, meriam di samping
  guns(m, 1.0, -0.15, 0.56, 0.62);
}

function odong(m: MeshBuf, d: VehicleDef, c: Livery): void {
  const w = 1.02;
  // kabin berwajah: mata lampu besar dan gril senyum
  m.hull([[0.95, 0.44, w], [2.42, 0.44, w * 0.96], [2.66, 0.72, w * 0.9], [2.62, 1.22, w * 0.9], [2.2, 1.44, w * 0.92], [1.94, 2.12, w * 0.84], [1.7, 2.24, w * 0.8], [1.0, 2.24, w * 0.8], [0.92, 1.4, w]], c.body, {});
  pane(m, [-w * 0.86, 1.48, 2.2], [w * 0.86, 1.48, 2.2], [w * 0.8, 2.08, 1.97], [-w * 0.8, 2.08, 1.97]);
  sideGlass(m, w * 0.96, w * 0.86, 1.1, 2.05, 1.46, 2.1, 0.22);
  for (const s of [-1, 1]) {
    m.cyl(0.58 * s, 1.42, 2.42, 0.3, 0.27, 0.3, 11, 0xffffff, { axis: 'z', ao: 1 });
    m.cyl(0.58 * s, 1.42, 2.59, 0.24, 0.22, 0.05, 11, 0xfff3c4, { axis: 'z', ao: 1 });
    m.cyl(0.53 * s, 1.4, 2.63, 0.1, 0.1, 0.03, 9, 0x14141a, { axis: 'z', ao: 1 });
  }
  m.part('gril senyum', 'f', [0.5, 0.92, 2.66], 'z', -0.6, () => { for (let i = -4; i <= 4; i++) m.box(i * 0.14, 0.84 + Math.abs(i) * Math.abs(i) * 0.012, 2.68, 0.11, 0.2, 0.05, i & 1 ? 0xffffff : 0xf4f4f0, { ao: 1 }); m.box(0, 0.74, 2.67, 1.0, 0.05, 0.05, 0xd7263d); });
  m.part('bumper depan', 'f', [0.95, 0.5, 2.6], 'z', -0.3, () => { m.box(0, 0.5, 2.62, 1.96, 0.2, 0.2, c.second, { tex: 'paint' }); m.sign('plate', 0, 0.5, 2.73, 0.46, 0.17); });
  door(m, 'pintu kiri', 1, w - 0.005, 1.08, 1.98, 0.5, 1.4, c.body);
  door(m, 'pintu kanan', -1, w - 0.005, 1.08, 1.98, 0.5, 1.4, c.body);
  // panggung
  m.box(0, 0.66, -0.9, 2.06, 0.22, 3.6, c.accent, { tex: 'paint' });
  m.box(0, 0.79, -0.9, 2.0, 0.05, 3.5, 0xe9c48a, { tex: 'wood' });
  for (const s of [-1, 1] as const) m.part(s > 0 ? 'lis kiri' : 'lis kanan', s > 0 ? 'l' : 'r', [1.05 * s, 0.62, 0.7], 'y', s * 0.5, () => {
    m.box(1.05 * s, 0.66, -0.9, 0.06, 0.34, 3.5, c.second, { tex: 'paint' });
    for (let i = 0; i < 9; i++) m.ball(1.09 * s, 0.66, 0.7 - i * 0.4, 0.06, i & 1 ? 0xfff3c4 : 0xff9f1c, { seg: 5 });
  });
  m.part('papan belakang', 'b', [0, 0.8, -2.7], 'x', -1.4, () => { m.box(0, 1.12, -2.68, 2.0, 0.6, 0.06, c.second, { tex: 'paint' }); m.sign('odong', 0, 1.12, -2.72, 1.8, 0.44, Math.PI); });
  m.part('bumper belakang', 'b', [-0.9, 0.5, -2.66], 'z', 0.3, () => { m.box(0, 0.5, -2.68, 1.9, 0.16, 0.12, DARK); m.sign('plate', 0, 0.5, -2.75, 0.46, 0.17, Math.PI); });
  lamps(m, 0.86, 0.72, -2.7, 0.18, 0.16, false);
  // tiang dan atap tenda komidi putar
  m.cyl(0, 1.66, -0.9, 0.1, 0.1, 1.7, 8, 0xffc914);
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; m.cyl(Math.sin(a) * 1.18, 1.62, -0.9 + Math.cos(a) * 1.5, 0.035, 0.035, 1.66, 6, CHROME); }
  m.part('atap komidi', 't', [0, 2.45, 0.6], 'x', -0.35, () => {
    const n = 12, R = 1.3, Z = 1.72;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 6.2832, a1 = ((i + 1) / n) * 6.2832, col = i & 1 ? c.second : 0xfff6e0;
      const A: P = [Math.sin(a0) * R, 2.44, -0.9 + Math.cos(a0) * Z], B: P = [Math.sin(a1) * R, 2.44, -0.9 + Math.cos(a1) * Z];
      m.triangle(A, B, [0, 3.0, -0.9], col, 'tarp');
      m.triangle(B, A, [0, 2.5, -0.9], 0x8c2433, 'tarp');
      m.quad([A[0], 2.28, A[2]], [B[0], 2.28, B[2]], B, A, i & 1 ? c.body : c.accent, { tex: 'paint' });
      m.quad([B[0], 2.28, B[2]], [A[0], 2.28, A[2]], A, B, 0x8c2433);
      m.ball(A[0], 2.44, A[2], 0.07, i & 1 ? 0xfff3c4 : 0xff9f1c, { seg: 5 });
    }
    m.ball(0, 3.08, -0.9, 0.13, 0xffc914, { seg: 8 });
  });
  // empat tunggangan bebek
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.5, x = Math.sin(a) * 0.66, z = -0.9 + Math.cos(a) * 1.0, col = [0xffc914, 0xff7a1a, 0x6de0ff, 0xffffff][i];
    m.part(`bebek ${i + 1}`, i === 0 ? 'l' : i === 2 ? 'r' : i === 1 ? 't' : 'b', [x, 1.0, z], 'z', i & 1 ? 0.7 : -0.7, () => {
      m.cyl(x, 1.62, z, 0.022, 0.022, 1.6, 5, CHROME);
      m.push(x, 1.16 + (i & 1) * 0.16, z, a + Math.PI / 2);
      m.ball(0, 0, 0, 0.25, col, { seg: 8, sy: 0.85 });
      m.ball(0, 0.3, 0.17, 0.15, col, { seg: 7 });
      m.box(0, 0.28, 0.34, 0.13, 0.05, 0.14, 0xff7a1a, { ao: 1 });
      m.box(0, 0.06, -0.26, 0.16, 0.14, 0.16, col, { ao: 1, tz: 0.4, shear: -0.1 });
      for (const s of [-1, 1]) m.ball(0.09 * s, 0.34, 0.27, 0.03, 0x14141a, { seg: 5 });
      m.pop();
    });
  }
  arches(m, d, w + 0.01);
  guns(m, 2.25, 1.3, 0, 0.7);
}

/** Kolong: gardan, as roda, tangki, dan knalpot. Baru kelihatan saat mobil terbalik. */
export function under(m: MeshBuf, d: VehicleDef): void {
  const y = d.wheelR * 0.95, w = d.hw * 1.7, x = d.hw;
  for (const z of [d.wheelF, d.wheelB]) { m.cyl(0, y, z, 0.07, 0.07, w, 6, 0x3b3f46, { axis: 'x' }); m.ball(0, y, z, 0.16, 0x565b64, { seg: 6 }); }
  m.cyl(0, y, (d.wheelF + d.wheelB) / 2, 0.05, 0.05, d.wheelF - d.wheelB, 6, 0x6a6e76, { axis: 'z' });
  for (const s of [-1, 1]) m.box(x * 0.45 * s, y + 0.03, (d.wheelF + d.wheelB) / 2, 0.1, 0.1, d.hl * 1.5, 0x24262b);
  m.cyl(x * 0.7, y, d.wheelB * 0.4, 0.05, 0.05, d.hl * 0.9, 6, 0x8a5a3a, { axis: 'z', tex: 'metal' });
  m.cyl(x * 0.7, y, d.wheelB * 0.7, 0.11, 0.11, d.hl * 0.34, 8, 0x8a5a3a, { axis: 'z', tex: 'metal' });
  m.box(-x * 0.68, y, d.wheelB * 0.35, 0.34, 0.18, d.hl * 0.36, 0x565b64, { tex: 'metal' });
}

/** Tambahan yang kelihatan dari upgrade: mesin, bodi, dan senjata mulai tingkat 2. */
function addKit(m: MeshBuf, d: VehicleDef, k: Kit): void {
  const steel = 0x565b64, x = d.hw, z = d.hl, y = d.ride * 0.62;
  if (k.body >= 1) m.part('pagar depan', 'f', [x * 0.9, y, z + 0.1], 'z', -0.35, () => {
    for (const q of [0.3, 0.62]) m.cyl(0, y + q - 0.2, z + 0.16, 0.05, 0.05, x * 1.8, 7, CHROME, { axis: 'x' });
    for (const s of [-1, 0, 1]) m.box(x * 0.55 * s, y + 0.2, z + 0.12, 0.08, 0.7, 0.08, steel);
  });
  if (k.body >= 2) for (const s of [-1, 1] as const) m.part(s > 0 ? 'pelat kiri' : 'pelat kanan', s > 0 ? 'l' : 'r', [(x + 0.06) * s, y + 0.3, (d.wheelF + d.wheelB) / 2], 'z', s * 0.9, () => {
    const cz = (d.wheelF + d.wheelB) / 2, len = d.wheelF - d.wheelB - d.wheelR * 2.6;
    m.box((x + 0.07) * s, d.ride * 0.5, cz, 0.05, 0.36, len, steel, { tex: 'chrome' });
    for (const q of [-1, 1]) for (const u of [-1, 1]) m.ball((x + 0.1) * s, d.ride * 0.5 + u * 0.12, cz + q * len * 0.42, 0.045, CHROME, { seg: 5 });
  });
  if (k.body >= 3) m.part('tanduk', 'f', [0, y + 0.1, z + 0.2], 'x', 0.8, () => { for (const s of [-1, -0.33, 0.33, 1]) m.cyl(x * 0.7 * s, y - 0.05, z + 0.42, 0.09, 0.005, 0.5, 6, 0xd9d2c0, { axis: 'z' }); });
  if (k.engine >= 2) for (const s of [-1, 1]) {
    const h = d.hh * 1.5;
    m.cyl((x + 0.08) * s, d.ride * 0.5 + h / 2, -z * 0.78, 0.07, 0.07, h, 7, CHROME);
    m.cyl((x + 0.08) * s, d.ride * 0.5 + h, -z * 0.78, 0.09, 0.07, 0.12, 7, 0x0e0e12);
  }
  if (k.engine >= 3) m.part('turbin', 'b', [0, d.ride * 0.8, -z], 'x', 0.7, () => { m.cyl(0, d.ride * 0.85, -z - 0.16, 0.26, 0.2, 0.5, 10, steel, { axis: 'z', top: 0x101014 }); m.cyl(0, d.ride * 0.85, -z - 0.42, 0.2, 0.17, 0.06, 10, 0xff9f1c, { axis: 'z' }); });
  if (k.jurus >= 2) m.part('antena', 't', [-x * 0.7, d.ride + d.hh * 0.8, -z * 0.5], 'x', -0.8, () => { m.cyl(-x * 0.7, d.ride + d.hh + 0.5, -z * 0.5, 0.02, 0.01, 1.3, 4, 0x24262b); m.box(-x * 0.7 + 0.16, d.ride + d.hh + 1.0, -z * 0.5, 0.32, 0.2, 0.02, k.jurus >= 3 ? 0xffc914 : 0xd7263d, { ao: 1 }); });
}

const BUILDERS = [angkot, bajaj, truk, bus, pikap, bentor, odong];
/** Roda tunggal: bajaj di depan, bentor di belakang. */
export const SOLO_WHEEL: Record<number, 'front' | 'back'> = { 1: 'front', 5: 'back' };

/** Bodi kendaraan; titik nol geometri = titik pusat fisika. */
export function buildVehicle(def: number, livery: number, kit: Kit = NO_KIT, edge = 0.5): MeshBuf {
  const d = VEHICLES[def];
  const m = new MeshBuf();
  m.push(0, -d.ride, 0);
  BUILDERS[def](m, d, LIVERIES[def][livery % LIVERIES[def].length]);
  under(m, d);
  addKit(m, d, kit);
  m.pop();
  m.tessellate(edge);
  return m;
}

/** Roda satuan (jari-jari 1, lebar 1), poros sepanjang x. */
export function buildWheel(): MeshBuf {
  const m = new MeshBuf();
  m.cyl(0, 0, 0, 1, 1, 0.86, 15, TYRE, { axis: 'x', top: 0x2e2e35, ao: 1 });
  for (const s of [-1, 1]) m.cyl(0.46 * s, 0, 0, s > 0 ? 1 : 0.86, s > 0 ? 0.86 : 1, 0.08, 15, 0x2e2e35, { axis: 'x', ao: 1 });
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
  // rongsokan: gir besar dengan baut
  const scrap = new MeshBuf();
  scrap.cyl(0, 0, 0, 0.3, 0.3, 0.14, 10, 0xffc914, { axis: 'z', ao: 1, tex: 'chrome' });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; scrap.push(Math.sin(a) * 0.33, Math.cos(a) * 0.33, 0, 0, 0, -a).box(0, 0, 0, 0.13, 0.16, 0.14, 0xffc914, { ao: 1, tex: 'chrome', tx: 0.7 }).pop(); }
  scrap.cyl(0, 0, 0, 0.12, 0.12, 0.17, 8, 0x3b3f46, { axis: 'z', ao: 1 });
  const hen = new MeshBuf();
  rooster(hen, 0, -0.45, 0, 1.5, 0);
  return [rocket, homing, mine, tire, barrel, durian, new MeshBuf(), scrap, hen];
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
