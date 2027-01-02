import type { Prop } from '../core/arena';
import type { VehicleDef } from '../core/defs';
import { CIVIL } from '../core/traffic';
import { MeshBuf } from './meshbuf';
import { arches, CHROME, DARK, door, hood, lamps, pane, sideGlass, sideStripe, under } from './vehicles';

// Kendaraan warga, perabot jalanan, potongan barang yang pecah, dan anggota badan orang. Semuanya dibuat dari kode.

const BODY: readonly (readonly number[])[] = [
  [0xaab2ba, 0x27465f, 0xe9e6dc, 0x7d2430],
  [0x2f8fd0, 0xe8e6de, 0x2f8fd0, 0xd9a514],
  [0xc8202f, 0x1f4e9e, 0x2b2b33, 0x17855a],
  [0xeeeae0, 0xf0d9a8, 0xeeeae0, 0xf0d9a8],
  [0xe9e4d4, 0xc8324a, 0xe9e4d4, 0x1f6fd1],
];

function mpv(m: MeshBuf, d: VehicleDef, c: number): void {
  const w = 0.88;
  m.hull([[-2.05, 0.34, w], [1.98, 0.34, w], [2.13, 0.56, w * 0.97], [2.09, 0.88, w * 0.95], [1.34, 1.06, w * 0.95], [0.66, 1.66, w * 0.83], [0.44, 1.75, w * 0.81], [-1.72, 1.77, w * 0.81], [-1.98, 1.68, w * 0.83], [-2.12, 1.08, w * 0.97]], c, { colors: [DARK, null, null, null, null, null, null, null, null, null].map((x, i) => (i ? c : x)) as number[] });
  pane(m, [-w * 0.9, 1.1, 1.315], [w * 0.9, 1.1, 1.315], [w * 0.8, 1.64, 0.7], [-w * 0.8, 1.64, 0.7]);
  pane(m, [w * 0.86, 1.14, -2.125], [-w * 0.86, 1.14, -2.125], [-w * 0.76, 1.62, -2.01], [w * 0.76, 1.62, -2.01]);
  sideGlass(m, w * 0.985, w * 0.85, 0.28, 1.2, 1.1, 1.62, 0.5);
  sideGlass(m, w * 0.985, w * 0.85, -0.78, 0.2, 1.1, 1.64);
  sideGlass(m, w * 0.985, w * 0.85, -1.78, -0.86, 1.1, 1.64);
  sideStripe(m, w + 0.01, -2.0, 1.98, 0.42, 0.5, DARK);
  for (const s of [-1, 1] as const) door(m, s > 0 ? 'pintu kiri' : 'pintu kanan', s, w - 0.01, 0.22, 1.2, 0.5, 1.04, c);
  hood(m, 0.74, 1.08, 1.36, 0.9, 2.08, c);
  m.part('bumper depan', 'f', [0.84, 0.46, 2.1], 'z', -0.3, () => { m.box(0, 0.46, 2.12, 1.76, 0.22, 0.14, c, { tex: 'paint' }); m.sign('plate', 0, 0.5, 2.2, 0.42, 0.15); });
  m.part('bumper belakang', 'b', [-0.84, 0.46, -2.1], 'z', 0.3, () => { m.box(0, 0.46, -2.12, 1.76, 0.22, 0.14, c, { tex: 'paint' }); m.sign('plate', 0, 0.5, -2.2, 0.42, 0.15, Math.PI); });
  m.box(0, 0.72, 2.12, 0.8, 0.13, 0.05, DARK); m.box(0, 0.72, 2.15, 0.76, 0.03, 0.03, CHROME);
  lamps(m, 0.66, 0.76, 2.09, 0.26, 0.17, true);
  lamps(m, 0.76, 0.98, -2.1, 0.14, 0.34, false);
  for (const s of [-1, 1]) { m.box((w + 0.1) * s, 1.14, 1.02, 0.16, 0.12, 0.1, c, { tex: 'paint' }); m.box(0.62 * s, 1.8, -0.7, 0.04, 0.05, 1.7, DARK); }
  arches(m, d, w);
}

function taksi(m: MeshBuf, d: VehicleDef, c: number): void {
  const w = 0.87;
  m.hull([[-2.12, 0.32, w], [2.08, 0.32, w], [2.24, 0.52, w * 0.97], [2.2, 0.8, w * 0.95], [1.18, 0.97, w * 0.95], [0.5, 1.44, w * 0.81], [0.28, 1.51, w * 0.79], [-0.85, 1.5, w * 0.79], [-1.05, 1.44, w * 0.81], [-1.58, 1.0, w * 0.94], [-2.2, 0.94, w * 0.94], [-2.24, 0.6, w * 0.97]], c, {});
  pane(m, [-w * 0.9, 1.0, 1.15], [w * 0.9, 1.0, 1.15], [w * 0.78, 1.43, 0.54], [-w * 0.78, 1.43, 0.54]);
  pane(m, [w * 0.88, 1.03, -1.565], [-w * 0.88, 1.03, -1.565], [-w * 0.77, 1.43, -1.09], [w * 0.77, 1.43, -1.09]);
  sideGlass(m, w * 0.975, w * 0.835, 0.02, 1.04, 1.01, 1.42, 0.52);
  sideGlass(m, w * 0.975, w * 0.835, -1.25, -0.06, 1.01, 1.42);
  sideStripe(m, w + 0.01, -2.1, 2.05, 0.56, 0.66, 0xffc914);
  for (const s of [-1, 1] as const) door(m, s > 0 ? 'pintu kiri' : 'pintu kanan', s, w - 0.01, 0, 1.02, 0.46, 0.96, c);
  hood(m, 0.74, 0.98, 1.2, 0.83, 2.18, c);
  m.part('lampu taksi', 't', [0.2, 1.52, -0.2], 'z', -0.5, () => { m.box(0, 1.6, -0.25, 0.62, 0.19, 0.2, 0xfff3c4, { ao: 1 }); m.sign('taksi', 0, 1.6, -0.145, 0.5, 0.18); m.sign('taksi', 0, 1.6, -0.355, 0.5, 0.18, Math.PI); });
  m.part('bumper depan', 'f', [0.84, 0.42, 2.2], 'z', -0.3, () => { m.box(0, 0.42, 2.22, 1.74, 0.2, 0.14, DARK); m.sign('plate', 0, 0.44, 2.3, 0.42, 0.15); });
  m.part('bumper belakang', 'b', [-0.84, 0.42, -2.2], 'z', 0.3, () => { m.box(0, 0.42, -2.22, 1.74, 0.2, 0.14, DARK); m.sign('plate', 0, 0.44, -2.3, 0.42, 0.15, Math.PI); });
  m.box(0, 0.66, 2.24, 0.84, 0.14, 0.05, CHROME);
  lamps(m, 0.66, 0.68, 2.21, 0.28, 0.17, true);
  lamps(m, 0.66, 0.8, -2.22, 0.3, 0.14, false);
  arches(m, d, w);
}

/** Motor bebek tanpa roda; dipakai yang jalan maupun yang parkir. */
function motor(m: MeshBuf, c: number): void {
  m.box(0, 0.56, -0.02, 0.17, 0.15, 0.74, c, { tex: 'paint', tx: 0.8 });
  m.hull([[-0.95, 0.72, 0.09], [-0.1, 0.5, 0.12], [0.02, 0.62, 0.12], [-0.1, 0.76, 0.12], [-0.92, 0.84, 0.08]], c, {});
  m.box(0, 0.83, -0.36, 0.25, 0.09, 0.82, 0x1a1a20, { tz: 0.94, tex: 'rubber' });
  m.push(0, 0.74, 0.44, 0, -0.42).box(0, 0, 0, 0.4, 0.62, 0.06, c, { tex: 'paint', tx: 0.66 }).pop();
  m.box(0, 0.42, -0.05, 0.26, 0.22, 0.34, 0x6a6e76, { tex: 'metal' });
  m.push(0, 0.66, 0.6, 0, -0.4).cyl(0, 0, 0, 0.035, 0.035, 0.78, 6, CHROME).pop();
  m.box(0, 1.03, 0.43, 0.3, 0.19, 0.2, c, { tex: 'paint', tz: 0.7 });
  m.box(0, 1.03, 0.545, 0.17, 0.11, 0.04, 0xfff3c4, { ao: 1 });
  m.cyl(0, 1.1, 0.36, 0.022, 0.022, 0.66, 6, 0x24262b, { axis: 'x' });
  for (const s of [-1, 1]) { m.cyl(0.24 * s, 1.27, 0.38, 0.012, 0.012, 0.24, 4, 0x24262b); m.box(0.27 * s, 1.38, 0.37, 0.12, 0.08, 0.02, CHROME); m.cyl(0.34 * s, 1.1, 0.36, 0.03, 0.03, 0.12, 6, 0x101014, { axis: 'x' }); }
  m.cyl(0.15, 0.34, -0.42, 0.045, 0.055, 0.74, 7, CHROME, { axis: 'z' });
  m.box(0, 0.76, -0.95, 0.15, 0.07, 0.05, 0xe0263a, { ao: 1 });
  m.box(0, 0.58, -0.98, 0.16, 0.16, 0.02, DARK); m.sign('plate', 0, 0.58, -1.0, 0.2, 0.09, Math.PI);
  for (const s of [-1, 1]) m.box(0.07 * s, 0.38, -0.5, 0.03, 0.07, 0.42, 0x3b3f46);
  m.box(0, 0.62, 0.64, 0.14, 0.03, 0.4, c, { tex: 'paint' });
}

function boxCar(m: MeshBuf, d: VehicleDef, c: number, i: number): void {
  const w = 0.98;
  m.box(0, 0.58, -0.2, 0.8, 0.2, 5, 0x24242a);
  m.hull([[1.12, 0.46, w], [2.6, 0.46, w], [2.74, 0.74, w], [2.7, 1.28, w], [2.36, 2.02, w * 0.9], [2.18, 2.1, w * 0.88], [1.16, 2.1, w * 0.88], [1.12, 1.3, w]], c, {});
  pane(m, [-w * 0.94, 1.34, 2.69], [w * 0.94, 1.34, 2.69], [w * 0.86, 1.98, 2.4], [-w * 0.86, 1.98, 2.4]);
  sideGlass(m, w * 1.0, w * 0.91, 1.42, 2.52, 1.32, 1.94, 0.24);
  for (const s of [-1, 1] as const) door(m, s > 0 ? 'pintu kiri' : 'pintu kanan', s, w, 1.38, 2.4, 0.54, 1.26, c);
  m.part('bumper depan', 'f', [0.9, 0.5, 2.74], 'z', -0.3, () => { m.box(0, 0.5, 2.76, 2.0, 0.26, 0.16, DARK); m.sign('plate', 0, 0.5, 2.85, 0.44, 0.16); });
  m.box(0, 0.94, 2.75, 1.1, 0.24, 0.05, DARK);
  lamps(m, 0.8, 0.92, 2.74, 0.24, 0.2, true);
  for (const s of [-1, 1]) m.box((w + 0.15) * s, 1.56, 2.46, 0.08, 0.34, 0.2, DARK);
  // kotak muatan dari aluminium, kedua sisinya bisa copot
  m.box(0, 0.8, -1.0, 1.96, 0.12, 3.5, 0x6a6e76, { tex: 'metal' });
  m.box(0, 1.66, -1.0, 1.84, 1.64, 3.38, 0x3a3a42, { ao: 1 });
  const wall = i & 1 ? 0xf6efe0 : 0xe6e8ea;
  for (const s of [-1, 1] as const) m.part(s > 0 ? 'dinding kiri' : 'dinding kanan', s > 0 ? 'l' : 'r', [1.0 * s, 0.84, -1], 'z', s * -1.2, () => { m.box(0.97 * s, 1.68, -1, 0.07, 1.7, 3.46, wall, { tex: 'paint' }); for (let k = 0; k < 8; k++) m.box(1.01 * s, 1.68, -2.6 + k * 0.457, 0.03, 1.62, 0.05, 0xc9ccd2, { ao: 1 }); m.sign(`box${i & 1}`, 1.032 * s, 1.76, -1, 3.1, 0.86, (s * Math.PI) / 2); });
  m.part('atap muatan', 't', [0, 2.5, 0.7], 'x', -0.3, () => m.box(0, 2.53, -1, 2.02, 0.07, 3.5, wall, { tex: 'paint' }));
  m.part('pintu belakang', 'b', [0.94, 1.66, -2.75], 'y', 1.3, () => { m.box(0, 1.66, -2.75, 1.96, 1.7, 0.07, wall, { tex: 'paint' }); m.box(0.06, 1.6, -2.8, 0.05, 1.3, 0.04, CHROME); m.sign('plate', -0.5, 0.96, -2.795, 0.44, 0.16, Math.PI); });
  m.box(0, 1.66, 0.73, 1.96, 1.7, 0.05, wall, { tex: 'paint' });
  m.box(0, 0.6, -2.7, 1.9, 0.18, 0.1, DARK);
  lamps(m, 0.84, 0.74, -2.72, 0.16, 0.14, false);
  for (const s of [-1, 1]) m.box(0.9 * s, 0.84, d.wheelB, 0.3, 0.08, 1.05, DARK);
  arches(m, { ...d, wheelB: d.wheelF }, w);
}

function tangki(m: MeshBuf, d: VehicleDef, c: number): void {
  const w = 1.08, R = 0.86;
  m.box(0, 0.64, -0.3, 0.86, 0.22, 6.2, 0x24242a);
  m.hull([[1.7, 0.52, w], [3.2, 0.52, w], [3.34, 0.84, w], [3.3, 1.5, w], [3.0, 2.32, w * 0.92], [2.8, 2.42, w * 0.9], [1.74, 2.42, w * 0.9], [1.7, 1.5, w]], c, {});
  pane(m, [-w * 0.94, 1.56, 3.295], [w * 0.94, 1.56, 3.295], [w * 0.87, 2.26, 3.04], [-w * 0.87, 2.26, 3.04]);
  sideGlass(m, w * 1.0, w * 0.93, 2.05, 3.12, 1.54, 2.24, 0.22);
  sideStripe(m, w + 0.012, 1.72, 3.28, 1.18, 1.32, 0xd7263d);
  for (const s of [-1, 1] as const) door(m, s > 0 ? 'pintu kiri' : 'pintu kanan', s, w, 2.0, 2.98, 0.6, 1.5, c);
  m.part('bumper depan', 'f', [1.0, 0.56, 3.36], 'z', -0.28, () => { m.box(0, 0.56, 3.38, 2.2, 0.3, 0.18, 0xd7263d); m.sign('plate', 0, 0.56, 3.48, 0.44, 0.16); });
  m.box(0, 1.06, 3.34, 1.3, 0.36, 0.05, DARK);
  lamps(m, 0.88, 1.02, 3.34, 0.24, 0.24, true);
  // tangki perak dengan gelang merah
  m.cyl(0, 1.72, -0.95, R, R, 4.5, 14, 0xd4d9df, { axis: 'z', tex: 'paint' });
  for (const z of [1.3, -3.2]) m.ball(0, 1.72, z, R * 0.985, 0xd4d9df, { tex: 'paint', seg: 14, sy: 1 });
  for (const z of [0.9, -0.95, -2.8]) m.cyl(0, 1.72, z, R + 0.025, R + 0.025, 0.12, 14, 0xd7263d, { axis: 'z', caps: false });
  for (const s of [-1, 1]) { m.sign('tangki', (R + 0.03) * s, 1.76, -0.95, 3.1, 0.66, (s * Math.PI) / 2); m.box(0.72 * s, 0.94, -0.95, 0.24, 0.3, 4.2, 0x3b3f46); }
  for (const z of [0.3, -1.0, -2.3]) m.cyl(0, 2.62, z, 0.24, 0.24, 0.14, 9, 0x8a9098, { tex: 'metal' });
  m.part('tangga', 'b', [0.36, 2.3, -3.42], 'x', -0.4, () => { for (const s of [-1, 1]) m.cyl(0.36 + 0.14 * s, 1.5, -3.86, 0.02, 0.02, 1.6, 5, CHROME); for (let i = 0; i < 5; i++) m.box(0.36, 0.85 + i * 0.32, -3.86, 0.28, 0.03, 0.03, CHROME); });
  m.box(0, 0.68, -3.3, 2.0, 0.22, 0.12, 0xd7263d); m.sign('plate', 0, 0.9, -3.38, 0.44, 0.16, Math.PI);
  lamps(m, 0.9, 0.9, -3.34, 0.18, 0.16, false);
  for (const s of [-1, 1]) m.box(0.94 * s, 0.98, d.wheelB, 0.36, 0.08, 1.3, DARK);
}

/** Bodi kendaraan warga; titik nol = titik pusat fisika. */
export function buildCivil(kind: number, livery: number, edge: number): MeshBuf {
  const d = CIVIL[kind], m = new MeshBuf(), c = BODY[kind][livery % BODY[kind].length];
  m.push(0, -d.ride, 0);
  if (kind === 0) mpv(m, d, c); else if (kind === 1) taksi(m, d, c); else if (kind === 2) motor(m, c); else if (kind === 3) boxCar(m, d, c, livery); else tangki(m, d, c);
  if (kind !== 2) under(m, d);
  m.pop();
  m.tessellate(edge);
  return m;
}

// ---------- perabot jalanan ----------

const wheelAt = (m: MeshBuf, z: number, r: number): void => { m.cyl(0, r, z, r, r, 0.1, 12, 0x25252b, { axis: 'x' }); m.cyl(0, r, z, r * 0.55, r * 0.55, 0.12, 8, 0xb9bcc4, { axis: 'x' }); };
const chair = (m: MeshBuf, c: number): void => {
  for (const x of [-0.17, 0.17]) for (const z of [-0.17, 0.17]) m.box(x, 0.21, z, 0.05, 0.42, 0.05, c, { ao: 1 });
  m.box(0, 0.44, 0, 0.42, 0.05, 0.42, c, { ao: 1 });
  m.box(0, 0.7, -0.19, 0.42, 0.46, 0.05, c, { ao: 1, shear: -0.06 });
};
const CHAIR = [0xd7263d, 0x1f6fd1, 0x17a05e];

export const STREET: Partial<Record<Prop['kind'], (m: MeshBuf, v: number) => void>> = {
  motor: (m, v) => { m.push(0, 0, 0, 0, 0, 0.13); motor(m, [0xc8202f, 0x1f4e9e, 0x2b2b33, 0xe9e6dc][v % 4]); wheelAt(m, 0.64, 0.3); wheelAt(m, -0.6, 0.3); m.box(0.16, 0.2, -0.1, 0.03, 0.4, 0.03, 0x3b3f46); m.pop(); },
  pagar: (m, v) => {
    for (const x of [-1.9, 0, 1.9]) m.cyl(x, 0.6, 0, 0.06, 0.06, 1.24, 6, 0xa98a4a, { tex: 'bark', scale: 0.8 });
    for (const y of [0.34, 0.86]) m.cyl(0, y, 0.05, 0.035, 0.035, 3.96, 5, 0xc0a050, { axis: 'x' });
    for (let i = 0; i < 17; i++) m.cyl(-1.84 + i * 0.23, 0.53 + ((i * 7 + v) % 3) * 0.03, -0.03, 0.04, 0.034, 1.02, 5, [0xd6b45a, 0xc7a44c, 0xb8953f][(i + v) % 3]);
  },
  kursi: (m, v) => {
    m.cyl(0, 0.68, 0, 0.5, 0.5, 0.05, 12, 0xf4f4f0); m.cyl(0, 0.34, 0, 0.05, 0.05, 0.66, 6, 0xe0e0dc); m.cyl(0, 0.03, 0, 0.26, 0.26, 0.05, 8, 0xe0e0dc);
    m.cyl(0.14, 0.78, 0.1, 0.05, 0.05, 0.15, 6, 0xb5652f); m.cyl(-0.16, 0.74, -0.08, 0.11, 0.07, 0.07, 8, 0xf4f4f0);
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + v; m.push(Math.sin(a) * 0.86, 0, Math.cos(a) * 0.86, a + Math.PI + 0.2); chair(m, CHAIR[(v + (i === 2 ? 1 : 0)) % 3]); m.pop(); }
  },
  tong: (m, v) => { const c = [0x17855a, 0x1f6fd1, 0xffb400][v % 3]; m.cyl(0, 0.42, 0, 0.27, 0.33, 0.84, 10, c, { tex: 'trim' }); m.cyl(0, 0.88, 0, 0.35, 0.3, 0.1, 10, c, { tex: 'trim' }); m.ball(0.1, 0.92, 0.05, 0.18, 0x23232c, { seg: 6, rough: 0.2 }); },
  jemuran: (m, v) => {
    for (const x of [-1.8, 1.8]) for (const s of [-1, 1]) m.push(x, 0.92, 0.17 * s, 0, 0.18 * -s).cyl(0, 0, 0, 0.035, 0.035, 1.9, 5, 0xc0a050).pop();
    m.cyl(0, 1.84, 0, 0.03, 0.03, 3.8, 5, 0xc0a050, { axis: 'x' });
    const C = [0xd7263d, 0xf4f4f0, 0x1f6fd1, 0xffc914, 0x17a05e, 0xe88ab0];
    for (let i = 0; i < 6; i++) { const x = -1.5 + i * 0.6, h = 0.62 + ((i * 5 + v) % 3) * 0.16, w = 0.24; for (const s of [-1, 1]) { const a = [x - w, 1.82 - h, 0.03 * s] as const, b = [x + w, 1.82 - h, 0.03 * s] as const, c = [x + w, 1.84, 0.02 * s] as const, d = [x - w, 1.84, 0.02 * s] as const; if (s > 0) m.quad(a, b, c, d, C[(i + v) % 6], { tex: 'cloth', wind: 0.25 }); else m.quad(b, a, d, c, C[(i + v) % 6], { tex: 'cloth', wind: 0.25 }); } }
  },
  umbul: (m, v) => {
    const c = [[0xd7263d, 0xffc914], [0x1f6fd1, 0xf4f4f0], [0x17a05e, 0xffc914]][v % 3];
    // bambu melengkung, kain panjang menjuntai di satu sisi
    const at = (t: number): [number, number] => [t * t * t * 1.1, t * 5.3];
    for (let i = 0; i < 6; i++) { const A = at(i / 6), B = at((i + 1) / 6), l = Math.hypot(B[0] - A[0], B[1] - A[1]); m.push((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, 0, 0, -Math.atan2(B[0] - A[0], B[1] - A[1])).cyl(0, 0, 0, 0.05 - i * 0.005, 0.045 - i * 0.005, l, 5, 0xc7a44c).pop(); }
    for (let i = 0; i < 9; i++) {
      const t0 = 0.24 + i * 0.083, t1 = t0 + 0.083, A = at(t0), B = at(t1), w = (t: number): number => 0.62 * (1 - ((t - 0.24) / 0.76) ** 2 * 0.75) + (i & 1 ? 0.05 : 0);
      m.quad([A[0] + 0.05, A[1], 0], [A[0] + 0.05 + w(t0), A[1] - 0.06, 0], [B[0] + 0.05 + w(t1), B[1] - 0.06, 0], [B[0] + 0.05, B[1], 0], c[i & 1], { tex: 'cloth', wind: 0.5 + i * 0.08 });
    }
  },
};

// ---------- potongan barang yang pecah ----------

/** Satu potongan: letak pusat, setengah ukuran, dan bentuknya (digambar di sekitar titik nol). */
export interface Piece { at: readonly [number, number, number]; half: readonly [number, number, number]; make: (m: MeshBuf) => void }
const plank = (at: Piece['at'], x: number, y: number, z: number, c: number, tex: 'wood' | 'metal' | 'tarp' | 'paint' = 'wood'): Piece => ({ at, half: [x / 2, y / 2, z / 2], make: (m) => m.box(0, 0, 0, x, y, z, c, { tex, ao: 1 }) });
const cloth = (at: Piece['at'], x: number, z: number, c: number): Piece => ({ at, half: [x / 2, 0.06, z / 2], make: (m) => { const a = [-x / 2, -0.05, z / 2] as const, b = [x / 2, 0.06, z / 2] as const, d = [x / 2, -0.04, -z / 2] as const, e = [-x / 2, 0.07, -z / 2] as const; m.quad(a, b, d, e, c, { tex: 'tarp', scale: 2.4 }); m.quad(b, a, e, d, c, { tex: 'tarp', scale: 2.4 }); } });
const TARP = [0xd7263d, 0x1f4e9e, 0x17a05e], STALL = [0xd7263d, 0x1f6fd1, 0xffb400, 0x17a05e];

export function pieces(p: Prop): readonly Piece[] {
  const v = p.variant;
  switch (p.kind) {
    case 'warung': return [
      cloth([-1.3, 2.7, 0.3], 2.7, 3.8, TARP[v % 3]), cloth([1.3, 2.7, 0.3], 2.7, 3.8, TARP[v % 3]),
      { at: [0, 2.1, 2.2], half: [2.3, 0.36, 0.04], make: (m) => { m.box(0, 0, -0.02, 4.6, 0.72, 0.05, 0x5f4026, { tex: 'wood' }); m.sign(['warung', 'warung2', 'warung3'][v % 3], 0, 0, 0.012, 4.6, 0.72); } },
      plank([0, 1.05, 0.95], 4.8, 0.1, 0.7, 0xd9b06a), plank([-1.2, 1.7, -1.5], 2.3, 2.4, 0.1, 0x8a5b34), plank([1.2, 1.7, -1.5], 2.3, 2.4, 0.1, 0x8a5b34), plank([0, 0.45, 1.75], 3.8, 0.1, 0.36, 0xb98a50),
    ];
    case 'stall': return [
      cloth([-1.4, 2.7, 1], 2.7, 2, STALL[v % 4]), cloth([1.4, 2.7, 1], 2.7, 2, STALL[v % 4]), cloth([0, 2.7, -1], 3, 2, STALL[v % 4]),
      plank([0, 0.93, 0], 4.9, 0.08, 2.2, 0xd9b06a), plank([-1.6, 1.1, 0.1], 1.3, 0.24, 1.6, 0x7a5230), plank([1.6, 1.1, 0.1], 1.3, 0.24, 1.6, 0x7a5230),
      plank([2.4, 1.3, -1.4], 0.12, 2.5, 0.12, 0xa98a4a),
    ];
    case 'cart': return [
      { at: [0, 0.95, 0], half: [0.66, 0.46, 1], make: (m) => { const c = v & 1 ? 0x1f6fd1 : 0x17a05e; m.box(0, 0, 0, 1.3, 0.9, 2, c, { tex: 'paint' }); for (const s of [-1, 1]) m.sign('kaki5', 0.66 * s, 0.02, 0, 1.6, 0.4, (Math.PI / 2) * s); } },
      plank([0, 2.1, 0], 1.5, 0.1, 2.3, 0xf4efe0, 'paint'),
      { at: [-0.3, 1.9, -0.7], half: [0.26, 0.22, 0.26], make: (m) => m.cyl(0, 0, 0, 0.26, 0.26, 0.4, 9, 0xc9ccd2, { tex: 'metal' }) },
    ];
    case 'motor': return [{ at: [0, 0.6, 0], half: [0.3, 0.56, 0.95], make: (m) => { m.push(0, -0.6, 0); motor(m, [0xc8202f, 0x1f4e9e, 0x2b2b33, 0xe9e6dc][v % 4]); wheelAt(m, 0.64, 0.3); wheelAt(m, -0.6, 0.3); m.pop(); } }];
    case 'pagar': return [-1, 1].map((s): Piece => ({ at: [s, 0.6, 0], half: [0.98, 0.55, 0.07], make: (m) => { for (const y of [-0.26, 0.26]) m.cyl(0, y, 0.05, 0.035, 0.035, 1.94, 5, 0xc0a050, { axis: 'x' }); for (let i = 0; i < 8; i++) m.cyl(-0.84 + i * 0.24, -0.05, -0.03, 0.04, 0.034, 1.02, 5, [0xd6b45a, 0xc7a44c, 0xb8953f][i % 3]); } }));
    case 'kursi': return [
      ...[0, 1, 2].map((i): Piece => { const a = i * 2.1 + v; return { at: [Math.sin(a) * 0.86, 0.46, Math.cos(a) * 0.86], half: [0.22, 0.46, 0.22], make: (m) => { m.push(0, -0.46, 0, a + Math.PI); chair(m, CHAIR[(v + (i === 2 ? 1 : 0)) % 3]); m.pop(); } }; }),
      { at: [0, 0.5, 0], half: [0.48, 0.34, 0.48], make: (m) => { m.cyl(0, 0.2, 0, 0.5, 0.5, 0.05, 12, 0xf4f4f0); m.cyl(0, -0.14, 0, 0.05, 0.05, 0.66, 6, 0xe0e0dc); } },
    ];
    case 'tong': return [{ at: [0, 0.46, 0], half: [0.3, 0.45, 0.3], make: (m) => { m.push(0, -0.46, 0); STREET.tong!(m, v); m.pop(); } }];
    case 'jemuran': return [
      { at: [0, 1.5, 0], half: [1.85, 0.05, 0.08], make: (m) => m.cyl(0, 0, 0, 0.03, 0.03, 3.8, 5, 0xc0a050, { axis: 'x' }) },
      ...[0, 1, 2].map((i): Piece => cloth([-1.1 + i * 1.1, 1.5, 0], 0.5, 0.7, [0xd7263d, 0xf4f4f0, 0x1f6fd1, 0xffc914][(i + v) % 4])),
    ];
    case 'cone': return [{ at: [0, 0.4, 0], half: [0.24, 0.38, 0.24], make: (m) => { m.box(0, -0.36, 0, 0.6, 0.08, 0.6, 0x23232c); m.cyl(0, 0.04, 0, 0.24, 0.04, 0.76, 9, 0xff6a1a); m.cyl(0, 0.06, 0, 0.18, 0.13, 0.18, 9, 0xffffff, { caps: false }); } }];
    default: return [];
  }
}
/** Buah dan dagangan yang menggelinding saat lapak pecah. */
export const FRUIT: readonly (readonly number[])[] = [[0xff7a1a, 0xffc914, 0x86b84a], [0xd7263d, 0xf4f4f0, 0x7a3fa0], [0x86b84a, 0xd9c79a, 0xd7263d], [0xffc914, 0x86b84a, 0xff7a1a]];

// ---------- orang ----------

const SKIN = 0xa9714b, HAIR = 0x17120f;
/** Anggota badan dengan titik nol di sendinya. Yang putih diwarnai per orang. */
export function limbs(): { torso: MeshBuf; sleeve: MeshBuf; arm: MeshBuf; leg: MeshBuf; heads: MeshBuf[] } {
  const torso = new MeshBuf(), sleeve = new MeshBuf(), arm = new MeshBuf(), leg = new MeshBuf();
  torso.cyl(0, 0.12, 0, 0.155, 0.15, 0.26, 8, 0xffffff, { tex: 'cloth' });
  torso.cyl(0, 0.37, 0, 0.15, 0.185, 0.28, 8, 0xffffff, { tex: 'cloth' });
  torso.ball(0, 0.49, 0, 0.185, 0xffffff, { tex: 'cloth', seg: 8, sy: 0.42 });
  sleeve.cyl(0, -0.12, 0, 0.062, 0.078, 0.28, 7, 0xffffff, { tex: 'cloth' });
  sleeve.ball(0, 0, 0, 0.08, 0xffffff, { tex: 'cloth', seg: 7 });
  arm.cyl(0, -0.36, 0, 0.034, 0.045, 0.3, 6, SKIN); arm.ball(0, -0.54, 0, 0.055, SKIN, { seg: 6 });
  leg.cyl(0, -0.34, 0, 0.062, 0.088, 0.72, 7, 0xffffff, { tex: 'cloth' });
  leg.box(0, -0.76, 0.05, 0.11, 0.09, 0.26, 0x2a2420, { tz: 0.85 });
  const heads = [0, 1, 2, 3, 4].map((k) => {
    const m = new MeshBuf();
    m.cyl(0, 0.04, 0, 0.055, 0.055, 0.12, 6, SKIN);
    m.ball(0, 0.2, 0, 0.128, SKIN, { seg: 8, sy: 1.12 });
    for (const s of [-1, 1]) m.box(0.046 * s, 0.215, 0.118, 0.026, 0.03, 0.02, 0x101014, { ao: 1 });
    m.box(0, 0.15, 0.122, 0.05, 0.012, 0.02, 0x5a2a20, { ao: 1 });
    if (k === 0) m.cyl(0, 0.32, -0.005, 0.128, 0.118, 0.13, 9, 0x15151b, { tex: 'cloth' });
    else if (k === 1) { m.ball(0, 0.245, -0.022, 0.134, HAIR, { seg: 8, sy: 0.95 }); m.box(0, 0.33, 0.07, 0.2, 0.05, 0.1, HAIR); }
    else if (k === 2) { m.ball(0, 0.22, -0.03, 0.155, 0xd8608a, { seg: 9, sy: 1.1, tex: 'cloth' }); m.cyl(0, 0.03, -0.01, 0.2, 0.1, 0.18, 9, 0xd8608a, { tex: 'cloth' }); m.cyl(0, 0.2, 0.06, 0.098, 0.098, 0.15, 9, SKIN, { axis: 'z' }); for (const s of [-1, 1]) m.box(0.046 * s, 0.215, 0.138, 0.026, 0.03, 0.02, 0x101014, { ao: 1 }); m.box(0, 0.15, 0.138, 0.05, 0.012, 0.015, 0x7a2a2a, { ao: 1 }); }
    else if (k === 3) { m.ball(0, 0.24, -0.02, 0.13, HAIR, { seg: 8, sy: 0.9 }); m.cyl(0, 0.36, 0, 0.34, 0.015, 0.2, 12, 0xd9b878, { tex: 'thatch', scale: 0.8 }); }
    else { m.ball(0, 0.235, -0.012, 0.172, 0x1f9a4a, { seg: 9, tex: 'paint' }); m.box(0, 0.21, 0.13, 0.22, 0.12, 0.08, 0x36566b, { ao: 1 }); }
    return m;
  });
  return { torso, sleeve, arm, leg, heads };
}
