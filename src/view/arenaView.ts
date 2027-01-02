import * as THREE from 'three';
import type { Arena, Prop, PropKind } from '../core/arena';
import { Rng } from '../core/math';
import type { Puddle } from '../gfx/ground';
import { buildGround, makePuddles } from '../gfx/ground';
import { MAT } from '../gfx/mats';
import { LAYER } from '../gfx/shadow';
import type { TexName } from '../gfx/textures';
import { buildWater } from '../gfx/water';
import { STREET } from './civil';
import { MeshBuf } from './meshbuf';

const WALLS = [0xf1e3c2, 0x9fd0c4, 0xf0b8a0, 0xbcd3ea, 0xf3d98b, 0xd9c6e6];
const ROOFS = [0xc4532f, 0xa94428, 0xb8603a, 0x8f3f2c];

export class ArenaView {
  readonly group = new THREE.Group();
  private smash = new Map<number, { mesh: THREE.InstancedMesh[]; slot: number; base: THREE.Matrix4 }>();
  private alive: Uint8Array;
  private falling: { i: number; t: number; dir: number }[] = [];
  private rising: { i: number; t: number }[] = [];
  readonly puddles: readonly Puddle[];
  /** Dipanggil kalau bentuk arena berubah, supaya bayangan statis digambar ulang. */
  onChange: () => void = () => undefined;

  constructor(private arena: Arena) {
    this.alive = new Uint8Array(arena.props.length).fill(1);
    this.puddles = makePuddles(arena);
    this.group.add(buildGround(arena, this.puddles), buildWater(arena));
    this.statics();
    this.greenery();
    this.smashables();
  }

  // ---------- bangunan tetap ----------

  private statics(): void {
    const m = new MeshBuf();
    const paint = new MeshBuf();
    this.markings(paint, m);
    for (const p of this.arena.props) {
      if (p.smash || p.kind === 'pump' || p.kind === 'tree' || p.kind === 'palm') continue;
      m.push(p.x, p.y, p.z, p.yaw);
      build(m, p, this.arena);
      m.pop();
    }
    this.extras(m);
    const mesh = new THREE.Mesh(m.geometry(), MAT.solid);
    mesh.name = 'bangunan';
    const pm = new THREE.Mesh(paint.geometry(), MAT.cut);
    pm.name = 'marka';
    pm.layers.set(LAYER.grass); // tidak perlu ikut bayangan dan AO
    this.group.add(mesh, pm);
    const sg = m.signGeometry();
    if (sg) {
      const s = new THREE.Mesh(sg, MAT.sign);
      s.name = 'papan';
      this.group.add(s);
    }
  }

  private markings(m: MeshBuf, solid: MeshBuf): void {
    const y = 0.035;
    const W = 0xe6e2d3;
    const Y = 0xe7b93a;
    const line = (x0: number, z0: number, x1: number, z1: number, w: number, c: number): void => {
      const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = (dz / l) * w * 0.5, nz = (-dx / l) * w * 0.5;
      m.quad([x0 - nx, y, z0 - nz], [x0 + nx, y, z0 + nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], c, { tex: 'roadpaint', scale: 1.7 });
    };
    for (let t = 22; t < 83; t += 7) {
      line(0, t, 0, t + 3.5, 0.28, W);
      line(t, 0, t + 3.5, 0, 0.28, W);
      line(-t, 0, -t - 3.5, 0, 0.28, W);
      if (t < 46 || t > 68) line(0, -t, 0, -t - 3.5, 0.28, W);
    }
    for (const s of [-1, 1]) {
      line(5.6 * s, 20, 5.6 * s, 84, 0.18, Y);
      line(5.6 * s, -20, 5.6 * s, -50, 0.18, Y);
      line(20, 5.6 * s, 84, 5.6 * s, 0.18, Y);
      line(-20, 5.6 * s, -84, 5.6 * s, 0.18, Y);
      for (let t = -80; t < 82; t += 8) {
        if (Math.abs(t) > 9) line(88.5 * s, t > -69 && t < -46 ? -44 : t, 88.5 * s, (t > -69 && t < -46 ? -44 : t) + 3.5, 0.25, W);
        if (Math.abs(t) > 9) line(t, 88.5 * s, t + 3.5, 88.5 * s, 0.25, W);
      }
    }
    // zebra cross di mulut bundaran
    for (let k = -5; k <= 5; k++) {
      line(k, 20, k, 23.2, 0.52, W);
      line(k, -20, k, -23.2, 0.52, W);
      line(20, k, 23.2, k, 0.52, W);
      line(-20, k, -23.2, k, 0.52, W);
    }
    // tepi bundaran
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      solid.push(Math.sin(a) * 6.1, 0.12, Math.cos(a) * 6.1, a).box(0, 0, 0, 0.98, 0.26, 0.4, i & 1 ? 0x22222a : 0xf0ede2, { tex: 'concrete' }).pop();
    }
  }

  /** Kabel listrik, umbul-umbul, pagar pinggir. */
  private extras(m: MeshBuf): void {
    const poles = this.arena.props.filter((p) => p.kind === 'pole');
    const wire = (a: Prop, b: Prop): void => {
      const d = Math.hypot(a.x - b.x, a.z - b.z);
      if (d > 30 || d < 3) return;
      const yaw = Math.atan2(b.x - a.x, b.z - a.z);
      for (const o of [-0.7, 0.7]) {
        for (let k = 0; k < 4; k++) {
          const t0 = k / 4, t1 = (k + 1) / 4;
          const sag = (t: number): number => 7.5 - Math.sin(t * Math.PI) * 0.9;
          const ox = Math.cos(yaw) * o, oz = -Math.sin(yaw) * o;
          const x0 = a.x + (b.x - a.x) * t0 + ox, z0 = a.z + (b.z - a.z) * t0 + oz, x1 = a.x + (b.x - a.x) * t1 + ox, z1 = a.z + (b.z - a.z) * t1 + oz;
          m.quad([x0, sag(t0) - 0.03, z0], [x1, sag(t1) - 0.03, z1], [x1, sag(t1) + 0.03, z1], [x0, sag(t0) + 0.03, z0], 0x17171c);
          m.quad([x1, sag(t1) - 0.03, z1], [x0, sag(t0) - 0.03, z0], [x0, sag(t0) + 0.03, z0], [x1, sag(t1) + 0.03, z1], 0x17171c);
        }
      }
    };
    for (let i = 0; i < poles.length; i++)
      for (let j = i + 1; j < poles.length; j++) {
        const a = poles[i], b = poles[j];
        if ((a.x === b.x && Math.abs(a.z - b.z) <= 21) || (a.z === b.z && Math.abs(a.x - b.x) <= 21)) wire(a, b);
      }
    // bendera segitiga warna-warni melintang di pasar dan kampung
    const flags = [0xd7263d, 0xffc914, 0x17a05e, 0x1f4e9e, 0xffffff];
    const bunting = (x0: number, z0: number, x1: number, z1: number, h: number): void => {
      const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.3);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = h - Math.sin(t * Math.PI) * 1.1;
        const dx = ((x1 - x0) / n) * 0.36, dz = ((z1 - z0) / n) * 0.36;
        m.triangle([x - dx, y, z - dz], [x, y - 0.6, z], [x + dx, y, z + dz], flags[i % 5], 'cloth', 2, [0.02, 1.1, 0.02]);
        m.triangle([x + dx, y, z + dz], [x, y - 0.6, z], [x - dx, y, z - dz], flags[i % 5], 'cloth', 2, [0.02, 1.1, 0.02]);
      }
    };
    bunting(19, -23, 78, -23, 6.4);
    bunting(19, -35, 78, -35, 6.4);
    bunting(-7.6, 52, 7.6, 52, 6.5);
    bunting(-7.6, 60, 7.6, 60, 6.5);
    bunting(-52, 50, -36, 66, 6.2);
    // pagar batas: tembok bercat hitam-putih di kaki tebing
    for (let t = -102; t < 102; t += 6) {
      for (const [x, z, yaw] of [[t + 3, 108.4, 0], [t + 3, -108.4, 0], [108.4, t + 3, Math.PI / 2], [-108.4, t + 3, Math.PI / 2]] as const) {
        if (Math.abs(x) > 107 && Math.abs(z + 58.5) < 10) continue;
        const y = this.arena.terrain(x, z);
        m.push(x, y, z, yaw).box(0, 0.5, 0, 6.05, 1.7, 0.35, 0xe9e0c9, { tex: 'plaster' }).box(0, 1.4, 0, 6.1, 0.16, 0.5, 0xb3152b).pop();
      }
    }
  }

  /** Pohon, palem pinggir, dan semak: tiap bentuk satu geometri, digandakan GPU. */
  private greenery(): void {
    const rng = new Rng(5);
    const plant = (name: string, make: (m: MeshBuf) => void, at: readonly THREE.Matrix4[]): void => {
      if (!at.length) return;
      const m = new MeshBuf();
      make(m);
      const q = new THREE.InstancedMesh(m.geometry(), MAT.cut, at.length);
      at.forEach((x, i) => q.setMatrixAt(i, x));
      q.computeBoundingSphere();
      q.name = name;
      this.group.add(q);
    };
    const mat = (x: number, y: number, z: number, yaw: number, s: number): THREE.Matrix4 => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(s, s, s));
    for (const kind of ['tree', 'palm'] as const) for (let v = 0; v < 3; v++) {
      const list = this.arena.props.filter((p) => p.kind === kind && !p.smash && p.variant === v);
      plant(kind, (m) => (kind === 'tree' ? tree(m, v) : palm(m, v)), list.map((p) => mat(p.x, p.y - 0.1, p.z, p.yaw, p.ghost ? rng.range(0.9, 1.35) : 1)));
    }
    for (let v = 0; v < 2; v++) {
      const at: THREE.Matrix4[] = [];
      for (let i = 0; i < 90; i++) {
        const x = rng.range(-106, 106), z = rng.range(-106, 106);
        if (this.arena.zone(x, z) !== 'grass' || Math.hypot(x, z) < 9) continue;
        if (this.arena.near(x, z).some((k) => { const p = this.arena.props[k]; return Math.hypot(p.x - x, p.z - z) < Math.hypot(p.hx, p.hz) + 0.8; })) continue;
        at.push(mat(x, this.arena.terrain(x, z) - 0.1, z, rng.range(0, 6), rng.range(0.6, 1.25)));
      }
      plant('semak', (m) => bush(m, v), at);
    }
  }

  // ---------- benda yang bisa hancur ----------

  private smashables(): void {
    const groups = new Map<string, number[]>();
    this.arena.props.forEach((p, i) => {
      if (!p.smash && p.kind !== 'pump') return;
      const key = `${p.kind}-${p.kind === 'stall' ? p.variant % 4 : p.kind === 'warung' ? p.variant % 3 : p.kind === 'palm' ? p.variant % 2 : p.kind === 'motor' ? p.variant % 4 : p.kind === 'cart' ? p.variant % 2 : STREET[p.kind] ? p.variant % 3 : 0}`;
      (groups.get(key) ?? groups.set(key, []).get(key)!).push(i);
    });
    for (const list of groups.values()) {
      const m = new MeshBuf();
      build(m, this.arena.props[list[0]], this.arena);
      const meshes: THREE.InstancedMesh[] = [new THREE.InstancedMesh(m.geometry(), LEAFY.has(this.arena.props[list[0]].kind) ? MAT.cut : MAT.solid, list.length)];
      const sg = m.signGeometry();
      if (sg) meshes.push(new THREE.InstancedMesh(sg, MAT.sign, list.length));
      list.forEach((i, slot) => {
        const p = this.arena.props[i];
        const base = new THREE.Matrix4().makeRotationY(p.yaw).setPosition(p.x, p.y, p.z);
        for (const q of meshes) q.setMatrixAt(slot, base);
        this.smash.set(i, { mesh: meshes, slot, base });
      });
      for (const q of meshes) {
        q.computeBoundingSphere();
        q.name = this.arena.props[list[0]].kind;
        this.group.add(q);
      }
    }
  }

  private setMatrix(i: number, m: THREE.Matrix4): void {
    const s = this.smash.get(i);
    if (!s) return;
    for (const q of s.mesh) {
      q.setMatrixAt(s.slot, m);
      q.instanceMatrix.needsUpdate = true;
    }
  }

  /** Samakan dengan simulasi; benda tinggi roboh dulu, sisanya langsung hilang (serpihannya dari efek). */
  sync(alive: Uint8Array, dt: number): void {
    for (const i of this.smash.keys()) {
      if (alive[i] === this.alive[i]) continue;
      this.alive[i] = alive[i];
      this.onChange();
      const s = this.smash.get(i)!;
      if (alive[i]) {
        this.falling = this.falling.filter((f) => f.i !== i);
        // dibangun lagi warga: muncul membesar, bukan tiba-tiba ada
        if (dt > 0) this.rising.push({ i, t: 0 }); else this.setMatrix(i, s.base);
      } else {
        const p = this.arena.props[i];
        this.rising = this.rising.filter((f) => f.i !== i);
        if (p.h > 5) this.falling.push({ i, t: 0, dir: this.fallDir.get(i) ?? 0 });
        else this.setMatrix(i, ZERO);
      }
    }
    for (const f of this.falling) {
      f.t += dt;
      if (f.t < 1.1 || f.t > 4.4) this.onChange();
      const k = Math.min(1, f.t / 0.85);
      const sink = Math.max(0, f.t - 3) * 0.6;
      const m = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(Math.cos(f.dir), 0, -Math.sin(f.dir)), k * k * 1.5);
      const p = this.arena.props[f.i];
      const r = new THREE.Matrix4().makeRotationY(p.yaw);
      m.multiply(r).setPosition(p.x, p.y + 0.1 - sink, p.z);
      this.setMatrix(f.i, f.t > 4.5 ? ZERO : m);
    }
    this.falling = this.falling.filter((f) => f.t <= 4.5);
    for (const f of this.rising) {
      f.t += dt;
      this.onChange();
      const t = Math.min(1, f.t / 0.5), k = 1 - (1 - t) ** 3 + Math.sin(t * Math.PI) * 0.12;
      this.setMatrix(f.i, t >= 1 ? this.smash.get(f.i)!.base : this.smash.get(f.i)!.base.clone().scale(V1.set(k, k, k)));
    }
    this.rising = this.rising.filter((f) => f.t < 0.5);
  }
  private fallDir = new Map<number, number>();
  setFallDir(i: number, dir: number): void {
    this.fallDir.set(i, dir);
  }
}
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0), V1 = new THREE.Vector3();
/** Yang bergoyang kena angin atau dilihat dari dua sisi */
const LEAFY = new Set<PropKind>(['palm', 'umbul', 'jemuran']);

// ---------- tumbuhan ----------

type V = [number, number, number];
/** Gerombol daun: kartu berlubang tersebar di permukaan elips, normalnya mengikuti elips supaya cahayanya halus. */
function leaves(m: MeshBuf, r: Rng, cx: number, cy: number, cz: number, rx: number, ry: number, n: number, size: number, colors: readonly number[], wind: number): void {
  for (let i = 0; i < n; i++) {
    const u = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996 + r.range(-0.3, 0.3), k = Math.sqrt(1 - u * u), d = r.range(0.62, 1);
    const nx = Math.cos(a) * k, ny = u, nz = Math.sin(a) * k;
    const x = cx + nx * rx * d, y = cy + ny * ry * d, z = cz + nz * rx * d, s = size * r.range(0.8, 1.2);
    // bidang kartu: kurang lebih menghadap keluar, diputar acak
    const o = new THREE.Vector3(nx + r.range(-0.6, 0.6), ny * 0.7 + r.range(-0.3, 0.6), nz + r.range(-0.6, 0.6)).normalize();
    const t = new THREE.Vector3(r.range(-1, 1), r.range(-1, 1), r.range(-1, 1)).cross(o).normalize().multiplyScalar(s), b = new THREE.Vector3().crossVectors(o, t);
    const P = (q: number, w: number): V => [x + t.x * q + b.x * w, y + t.y * q + b.y * w, z + t.z * q + b.z * w];
    const N = (q: number, w: number): V => { const v = new THREE.Vector3((x + (t.x * q + b.x * w) * 0.6 - cx) / rx, (y + (t.y * q + b.y * w) * 0.6 - cy) / ry + 0.15, (z + (t.z * q + b.z * w) * 0.6 - cz) / rx).normalize(); return [v.x, v.y, v.z]; };
    const sh = 0.42 + 0.58 * Math.max(0, d - 0.45) / 0.55 * (0.62 + 0.38 * (ny * 0.5 + 0.5)); // bagian dalam dan bawah lebih gelap
    m.quad(P(-0.5, -0.5), P(0.5, -0.5), P(0.5, 0.5), P(-0.5, 0.5), colors[i % colors.length], { tex: 'leafs', uv: [0, 0, 1, 0, 1, 1, 0, 1], shade: [sh, sh, sh, sh], wind, nrm: [N(-0.5, -0.5), N(0.5, -0.5), N(0.5, 0.5), N(-0.5, 0.5)] });
  }
}
function tree(m: MeshBuf, v: number): void {
  const r = new Rng(300 + v * 7), G = [[0x4c702c, 0x5b7e30, 0x40642a], [0x667f30, 0x738a38, 0x556f30], [0x3e6432, 0x4c7238, 0x597a3c]][v % 3];
  m.cyl(0, 1.3, 0, 0.44, 0.27, 2.8, 8, 0x7a5a3e, { tex: 'bark', scale: 1.4, caps: false });
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + v, l = r.range(1.3, 1.9); m.push(Math.cos(a) * 0.12, 2.5 + i * 0.08, Math.sin(a) * 0.12, -a, 0, -r.range(0.45, 0.85)).cyl(0, l / 2, 0, 0.16, 0.06, l, 5, 0x6f5138, { tex: 'bark', scale: 1.2, caps: false }).pop(); }
  leaves(m, r, 0, 4.75, 0, 2.15, 1.75, 46, 1.9, G, 0.8);
  leaves(m, r, 1.45, 4.0, 0.7, 1.45, 1.15, 26, 1.6, G, 0.7);
  leaves(m, r, -1.3, 4.15, -0.7, 1.55, 1.2, 28, 1.65, G, 0.7);
  leaves(m, r, -0.1, 3.9, 1.5, 1.3, 1, 20, 1.5, G, 0.7);
}
function bush(m: MeshBuf, v: number): void {
  const r = new Rng(40 + v);
  leaves(m, r, 0, 0.5, 0, 0.75, 0.6, 20, 0.95, v ? [0x56762e, 0x64803a] : [0x3f622c, 0x4b6e34], 0.35);
  leaves(m, r, 0.6, 0.35, 0.3, 0.5, 0.42, 12, 0.75, v ? [0x64803a, 0x56762e] : [0x4b6e34, 0x3f622c], 0.3);
}
function palm(m: MeshBuf, v: number): void {
  const r = new Rng(90 + v), lean = ((v % 2) - 0.5) * 1.1, seg = 9;
  const at = (t: number): V => [lean * t * t * 1.15, 7.7 * t, 0];
  for (let i = 0; i < seg; i++) {
    const A = at(i / seg), B = at((i + 1) / seg), l = Math.hypot(B[0] - A[0], B[1] - A[1]), k = i / seg;
    m.push((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, 0, 0, -Math.atan2(B[0] - A[0], B[1] - A[1])).cyl(0, 0, 0, 0.3 - k * 0.13 + (i === 0 ? 0.1 : 0), 0.29 - k * 0.13, l * 1.02, 8, 0x9c8160, { tex: 'palmbark', scale: 1.1, caps: false, ao: 1 }).pop();
  }
  const [tx, ty] = at(1);
  const n = 15;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r.range(-0.12, 0.12), up = i % 3 === 0 ? 1.0 : i % 3 === 1 ? 0.62 : 0.2, L = r.range(3.5, 4.3), S = 7;
    const c = [0x47692a, 0x52722c, 0x66762f][i % 3];
    m.push(tx, ty, 0, a);
    // tulang pelepah melengkung turun, anak daun menggantung di kedua sisi
    const rib = (t: number): V => [0, Math.sin(up) * L * t * 0.95 - (1.5 + (1 - up) * 0.9) * L * 0.34 * t * t * 1.55, Math.cos(up * 0.85) * L * (t - 0.14 * t * t)];
    for (let k = 0; k < S; k++) {
      const t0 = k / S, t1 = (k + 1) / S, A = rib(t0), B = rib(t1), w = (t: number): number => 0.92 * Math.sin(Math.min(1, t * 1.15 + 0.16) * Math.PI * 0.93) ** 0.6 + 0.06;
      for (const s of [-1, 1]) {
        const o = (Q: V, t: number): V => [w(t) * s * 0.9, Q[1] - w(t) * 0.46, Q[2] + w(t) * 0.22];
        const nn: V = [s * 0.42, 0.86, -0.2], nc: V = [s * 0.12, 0.97, -0.1], sh0 = 0.6 + 0.4 * Math.min(1, t0 * 2), sh1 = 0.6 + 0.4 * Math.min(1, t1 * 2);
        const q: [V, V, V, V] = s > 0 ? [A, o(A, t0), o(B, t1), B] : [o(A, t0), A, B, o(B, t1)];
        const v0 = t0 * L * 0.55, v1 = t1 * L * 0.55;
        m.quad(...q, c, { tex: 'frond', wind: 0.35 + t1 * 1.5, uv: s > 0 ? [0, v0, 1, v0, 1, v1, 0, v1] : [1, v0, 0, v0, 0, v1, 1, v1], shade: s > 0 ? [sh0, sh0, sh1, sh1] : [sh0, sh0, sh1, sh1], nrm: s > 0 ? [nc, nn, nn, nc] : [nn, nc, nc, nn] });
      }
    }
    m.pop();
  }
  for (let i = 0; i < 6; i++) m.ball(tx + Math.sin(i * 1.05) * 0.34, ty - 0.28 - (i % 2) * 0.16, Math.cos(i * 1.05) * 0.34, 0.2, i & 1 ? 0xc08a34 : 0x86a23a, { seg: 6, tex: 'paint' });
}

// ---------- pembuat bentuk tiap jenis ----------

function gable(m: MeshBuf, w: number, d: number, y: number, h: number, over: number, color: number, tex: TexName = 'roof'): void {
  const x = w / 2 + over, z = d / 2 + over;
  const t = 0.14;
  m.quad([-x, y, z], [x, y, z], [x * 0.92, y + h, 0], [-x * 0.92, y + h, 0], color, { tex, scale: 2.4 });
  m.quad([x, y, -z], [-x, y, -z], [-x * 0.92, y + h, 0], [x * 0.92, y + h, 0], color, { tex, scale: 2.4 });
  m.quad([-x, y - t, z], [-x, y - t, -z], [x, y - t, -z], [x, y - t, z], 0x5a4030, { tex: 'wood' });
  m.quad([-x, y - t, z], [x, y - t, z], [x, y, z], [-x, y, z], 0xe9e0c9);
  m.quad([x, y - t, -z], [-x, y - t, -z], [-x, y, -z], [x, y, -z], 0xe9e0c9);
  for (const s of [1, -1]) {
    // segitiga ujung atap, menghadap keluar di kedua sisi
    const a: [number, number, number] = [x * s * 0.92, y, z * s * 0.86], b: [number, number, number] = [x * s * 0.92, y, -z * s * 0.86], c: [number, number, number] = [x * 0.9 * s, y + h * 0.96, 0];
    m.triangle(a, b, c, 0xe9d9b4, 'plaster');
  }
  m.box(0, y + h, 0, x * 1.86, 0.2, 0.3, color);
}
function windowAt(m: MeshBuf, x: number, y: number, z: number, w: number, h: number, frame = 0xf4efe0): void {
  m.box(x, y, z, w + 0.2, h + 0.2, 0.1, frame, { ao: 1 });
  m.quad([x - w / 2, y - h / 2, z + 0.06], [x + w / 2, y - h / 2, z + 0.06], [x + w / 2, y + h / 2, z + 0.06], [x - w / 2, y + h / 2, z + 0.06], 0x35505e, { shade: [0.6, 0.7, 1.6, 1.3] });
  m.box(x, y, z + 0.07, 0.07, h, 0.04, frame, { ao: 1 });
}

function build(m: MeshBuf, p: Prop, arena: Arena): void {
  const K: Record<PropKind, () => void> = {
    house: () => {
      const wall = WALLS[p.variant % WALLS.length];
      const roof = ROOFS[p.variant % ROOFS.length];
      m.box(0, 0.2, 0, 10, 0.5, 8.4, 0x9a938a, { tex: 'concrete' });
      m.box(0, 1.85, -0.5, 9.2, 3.1, 7, wall, { tex: 'plaster', scale: 3 });
      m.box(0, 0.75, -0.5, 9.26, 0.7, 7.06, 0x8a5b3c, { tex: 'brick' });
      gable(m, 9.2, 7, 3.4, 2.3, 0.7, roof);
      // teras
      for (const x of [-4.2, -1.4, 1.4, 4.2]) m.box(x, 1.7, 3.75, 0.22, 2.9, 0.22, 0xf4efe0);
      m.quad([-4.8, 2.85, 4.3], [4.8, 2.85, 4.3], [4.6, 3.45, 2.9], [-4.6, 3.45, 2.9], roof, { tex: 'roof' });
      m.quad([-4.8, 2.83, 4.3], [-4.6, 3.43, 2.9], [4.6, 3.43, 2.9], [4.8, 2.83, 4.3], 0x5a4030);
      m.box(p.variant & 1 ? -1.5 : 1.5, 1.5, 3.03, 1.1, 2.2, 0.12, [0x7a4a28, 0x1f5f4a, 0x23477e][p.variant % 3], { tex: 'wood', ao: 1 });
      windowAt(m, p.variant & 1 ? 1.6 : -1.6, 1.95, 3.02, 1.5, 1.2);
      windowAt(m, p.variant & 1 ? -3.6 : 3.6, 1.95, 3.02, 0.9, 1.2);
      for (const s of [-1, 1]) { m.push(4.62 * s, 0, -0.6, (Math.PI / 2) * s); windowAt(m, -1.3, 2, 0, 1.3, 1.1); windowAt(m, 1.5, 2, 0, 1.3, 1.1); m.pop(); }
      // jemuran, pot, antena
      if (p.variant % 3 === 0) {
        m.box(-3.2, 1.5, 4.0, 2.2, 0.04, 0.04, 0x222228);
        [0xd7263d, 0xffffff, 0x3f8cff, 0xffc914].forEach((c, i) => m.box(-4 + i * 0.55, 1.15, 4.0, 0.42, 0.62, 0.04, c, { ao: 1, tx: 0.8 }));
      } else for (const x of [-3.4, -2.7]) { m.cyl(x, 0.65, 3.9, 0.16, 0.24, 0.36, 6, 0xb5552f); m.ball(x, 1.05, 3.9, 0.34, 0x5f9a3a, { tex: 'leaf', seg: 5, rough: 0.2, seed: x }); }
      m.cyl(3.2, 6.1, -0.4, 0.03, 0.03, 2.2, 4, 0x3a3a42);
      for (const k of [0, 0.3, 0.6]) m.box(3.2, 6.4 + k, -0.4, 1.1 - k * 0.6, 0.04, 0.04, 0x3a3a42);
    },
    warung: () => {
      const tarp = [0xd7263d, 0x1f4e9e, 0x17a05e][p.variant % 3];
      m.box(0, 0.5, -0.2, 4.8, 1.0, 2.6, 0x9a6a3c, { tex: 'wood' });
      m.box(0, 1.05, 0.95, 5, 0.1, 0.7, 0xd9b06a, { tex: 'wood' });
      m.box(0, 1.7, -1.55, 4.8, 2.6, 0.12, 0x8a5b34, { tex: 'wood' });
      for (const x of [-2.4, 2.4]) for (const z of [-1.5, 1.4]) m.box(x, 1.4, z, 0.1, 2.8, 0.1, 0x5f4026);
      m.quad([-2.9, 2.35, 2.2], [2.9, 2.35, 2.2], [2.7, 3.0, -1.7], [-2.7, 3.0, -1.7], tarp, { tex: 'tarp', scale: 2.6 });
      m.quad([-2.9, 2.33, 2.2], [-2.7, 2.98, -1.7], [2.7, 2.98, -1.7], [2.9, 2.33, 2.2], tarp, { tex: 'tarp', scale: 2.6 });
      for (let i = 0; i < 6; i++) m.cyl(-1.8 + i * 0.7, 1.28, 0.9, 0.1, 0.1, 0.34, 5, [0xff7a1a, 0x58d15a, 0xf4d35e, 0xd7263d][i % 4]);
      for (let i = 0; i < 9; i++) m.box(-2 + i * 0.5, 2.05, 1.1, 0.16, 0.3, 0.06, [0xffc914, 0xd7263d, 0x3f8cff][i % 3], { ao: 1 });
      m.sign(['warung', 'warung2', 'warung3'][p.variant % 3], 0, 2.1, 2.24, 4.6, 0.72);
      m.box(0, 0.45, 1.75, 3.8, 0.08, 0.36, 0xb98a50, { tex: 'wood' });
      for (const x of [-1.6, 1.6]) m.box(x, 0.2, 1.75, 0.08, 0.44, 0.3, 0x5f4026);
    },
    shop: () => {
      m.box(0, 1.8, 0, 18, 3.6, 9, 0xe7ecee, { tex: 'plaster', scale: 3, top: 0xb9b5ac });
      m.box(0, 3.2, 4.56, 18.1, 0.9, 0.2, 0x17a05e, { ao: 1 });
      m.sign('toko', 0, 3.2, 4.68, 6.6, 0.86);
      m.box(0, 0.35, 4.55, 18.05, 0.7, 0.08, 0x1f4e9e, { ao: 1 });
      for (const x of [-7, -3.6, 3.6, 7]) windowAt(m, x, 1.75, 4.52, 2.7, 1.7, 0xd7dde0);
      m.box(0, 1.35, 4.54, 2.2, 2.6, 0.1, 0x23303a, { ao: 1 });
      for (const s of [-1, 1]) m.box(8.85 * s, 3.66, 0, 0.3, 0.12, 9, 0xffc914);
      m.box(0, 3.66, -4.35, 18, 0.12, 0.3, 0xffc914);
      m.box(5.5, 4.05, -2.6, 1.6, 0.9, 1.2, 0xcfd3d6, { tex: 'metal' });
    },
    canopy: () => {
      m.box(0, 0.45, 0, 22, 0.9, 12, 0xf0f2f4, { tex: 'plain', top: 0xc2c6ca });
      m.box(0, 0.45, 0, 22.1, 0.36, 12.1, 0xd7263d, { ao: 1 });
      m.box(0, 0.17, 0, 22.08, 0.14, 12.08, 0x1f4e9e, { ao: 1 });
      for (const s of [1, -1]) m.sign('spbu', 0, 0.46, 6.1 * s, 6.5, 0.8, s > 0 ? 0 : Math.PI);
      for (const x of [-7, 0, 7]) m.box(x, -0.04, 0, 2.6, 0.06, 1.2, 0xfff8dc, { ao: 1 });
    },
    column: () => {
      m.box(0, p.h / 2, 0, p.hx * 2, p.h, p.hz * 2, 0xd9d6cc, { tex: 'concrete' });
      m.box(0, 0.5, 0, p.hx * 2 + 0.06, 0.9, p.hz * 2 + 0.06, 0xffc914, { tex: 'tarp', scale: 0.8 });
    },
    pump: () => {
      m.box(0, 0.12, 0, 1.9, 0.24, 3.4, 0xbfbbb2, { tex: 'concrete' });
      m.box(0, 1.1, 0, 0.8, 1.8, 1.5, 0xf0f2f4, { tx: 0.92 });
      m.box(0, 1.9, 0, 0.9, 0.34, 1.6, 0xd7263d, { ao: 1 });
      for (const s of [-1, 1]) {
        m.box(0.42 * s, 1.42, 0, 0.06, 0.4, 0.9, 0x182028, { ao: 1 });
        m.box(0.44 * s, 1.42, 0, 0.05, 0.16, 0.7, 0x6dff8a, { ao: 1 });
        m.box(0.44 * s, 0.9, 0.4, 0.14, 0.42, 0.14, 0x1a1a20);
        m.box(0.44 * s, 0.9, -0.4, 0.14, 0.42, 0.14, 0x1a1a20);
      }
    },
    monument: () => {
      m.cyl(0, 0.35, 0, 3.4, 3.2, 0.7, 8, 0xd9d3c4, { tex: 'concrete' });
      m.cyl(0, 1.0, 0, 2.5, 2.2, 0.7, 8, 0xc9532f, { tex: 'brick' });
      m.cyl(0, 1.6, 0, 1.8, 1.5, 0.6, 8, 0xd9d3c4, { tex: 'concrete' });
      // tugu tangan menggenggam busi raksasa
      m.cyl(0, 3.3, 0, 0.9, 0.7, 3, 6, 0xb78a4a);
      m.cyl(0, 4.9, 0, 0.95, 1.15, 0.5, 6, 0xc79a55);
      for (let i = 0; i < 4; i++) m.box(-0.66 + i * 0.44, 5.75, 0.78, 0.38, 1.3, 0.6, 0xc79a55);
      m.box(0.95, 5.5, 0.35, 0.44, 0.9, 0.7, 0xc79a55);
      m.cyl(0, 6.6, 0, 0.62, 0.62, 3.2, 8, 0xf4f4f0);
      for (const y of [7.3, 7.6, 7.9]) m.cyl(0, y, 0, 0.72, 0.72, 0.12, 8, 0xe0e0dc);
      m.cyl(0, 8.5, 0, 0.9, 0.9, 0.8, 6, 0xb9bcc4, { tex: 'metal' });
      m.cyl(0, 9.5, 0, 0.55, 0.5, 1.3, 8, 0xa9acb4, { tex: 'metal', scale: 0.8 });
      m.cyl(0, 10.35, 0, 0.12, 0.12, 0.5, 5, 0xffc914);
      m.box(0.35, 10.5, 0, 0.1, 0.9, 0.24, 0xb9bcc4);
      m.box(0.12, 10.9, 0, 0.56, 0.1, 0.24, 0xb9bcc4);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; m.ball(Math.sin(a) * 4.7, 0.3, Math.cos(a) * 4.7, 0.6, i & 1 ? 0xd7487a : 0x5f9a3a, { tex: 'leaf', seg: 5, rough: 0.2, seed: i }); }
    },
    ramp: () => {
      const { hx, hz, s0, s1 } = p;
      const wood = p.variant === 1;
      const c = wood ? 0xb98a50 : 0xb9b5ac;
      const o = { tex: (wood ? 'wood' : 'concrete') as TexName };
      m.quad([-hx, s1, hz], [hx, s1, hz], [hx, s0, -hz], [-hx, s0, -hz], c, o);
      m.quad([-hx, 0, hz], [hx, 0, hz], [hx, s1, hz], [-hx, s1, hz], c, { ...o, shade: [0.6, 0.6, 0.9, 0.9] });
      for (const s of [1, -1]) {
        const x = hx * s;
        if (s > 0) m.triangle([x, 0, hz], [x, s0, -hz], [x, s1, hz], c, o.tex);
        else m.triangle([x, s0, -hz], [x, 0, hz], [x, s1, hz], c, o.tex);
      }
      // panah kuning di permukaan
      const at = (t: number): number => s0 + (s1 - s0) * t + 0.03;
      for (const k of [0.22, 0.5, 0.78]) {
        const z = (t: number): number => -hz + 2 * hz * t;
        for (const s of [-1, 1]) {
          const q: [number, number, number][] = [[0, at(k + 0.09), z(k + 0.09)], [hx * 0.55 * s, at(k - 0.06), z(k - 0.06)], [hx * 0.55 * s, at(k - 0.13), z(k - 0.13)], [0, at(k + 0.02), z(k + 0.02)]];
          if (s > 0) m.quad(q[3], q[0], q[1], q[2], 0xffc914); else m.quad(q[3], q[2], q[1], q[0], 0xffc914);
        }
      }
    },
    container: () => {
      const c = [0xc8324a, 0x1f6fd1, 0xe08a1e, 0x17855a][p.variant % 4];
      m.box(0, 1.4, 0, 12.4, 2.8, 3.2, c, { tex: 'metal', scale: 1.6 });
      for (const x of [-6.15, 6.15]) for (const z of [-1.55, 1.55]) m.box(x, 1.4, z, 0.2, 2.84, 0.2, 0x2a2a30);
      for (const s of [-1, 1]) { m.box(6.22 * s, 1.4, 0, 0.06, 2.5, 0.1, 0x2a2a30); for (const z of [-0.7, 0.7]) m.cyl(6.28 * s, 1.4, z, 0.05, 0.05, 2.4, 5, 0xc9ccd2); }
    },
    bridge: () => {
      const { hx, hz } = p;
      m.box(0, 0.3, 0, hx * 2, 0.6, hz * 2, 0xa9a59c, { tex: 'concrete', top: 0x7a7983 });
      for (let z = -hz + 1; z < hz; z += 4) m.box(0, 0.62, z, 0.28, 0.03, 2, 0xe6e2d3, { ao: 1 });
      for (const s of [-1, 1]) {
        m.box((hx - 0.15) * s, 0.72, 0, 0.3, 0.24, hz * 2, 0xd9d6cc);
        for (let i = 0; i <= 8; i++) m.box((hx - 0.15) * s, 1.1, -hz + 0.2 + (i * (hz * 2 - 0.4)) / 8, 0.16, 0.8, 0.16, i & 1 ? 0xd7263d : 0xffffff);
        m.box((hx - 0.15) * s, 1.46, 0, 0.12, 0.12, hz * 2, 0xffffff);
      }
      for (const z of [-3, 3]) m.box(0, -1.6, z, hx * 1.7, 3.2, 0.7, 0x9a968d, { tex: 'concrete' });
    },
    stall: () => {
      const c = [0xd7263d, 0x1f6fd1, 0xffb400, 0x17a05e][p.variant % 4];
      for (const x of [-2.4, 2.4]) for (const z of [-1.4, 1.4]) m.cyl(x, 1.35, z, 0.06, 0.06, 2.7, 5, 0xa98a4a);
      m.box(0, 0.45, 0, 4.9, 0.9, 2.2, 0xa8743e, { tex: 'wood' });
      m.box(0, 0.93, 0, 5.1, 0.08, 2.4, 0xd9b06a, { tex: 'wood' });
      m.quad([-2.9, 2.4, 2], [2.9, 2.4, 2], [2.9, 3.05, 0], [-2.9, 3.05, 0], c, { tex: 'tarp', scale: 2.4 });
      m.quad([2.9, 2.4, -2], [-2.9, 2.4, -2], [-2.9, 3.05, 0], [2.9, 3.05, 0], c, { tex: 'tarp', scale: 2.4 });
      m.quad([-2.9, 2.38, 2], [-2.9, 3.03, 0], [2.9, 3.03, 0], [2.9, 2.38, 2], c, { tex: 'tarp', scale: 2.4 });
      m.quad([2.9, 2.38, -2], [2.9, 3.03, 0], [-2.9, 3.03, 0], [-2.9, 2.38, -2], c, { tex: 'tarp', scale: 2.4 });
      const goods = [[0xff7a1a, 0xffc914, 0x86b84a], [0xd7263d, 0xf4f4f0, 0x7a3fa0], [0x86b84a, 0xd9c79a, 0xd7263d], [0xffc914, 0x86b84a, 0xff7a1a]][p.variant % 4];
      for (let i = 0; i < 3; i++) {
        const x = -1.6 + i * 1.6;
        m.box(x, 1.05, 0.1, 1.3, 0.2, 1.7, 0x7a5230, { tex: 'wood', tx: 1.08 });
        for (let k = 0; k < 6; k++) m.ball(x - 0.4 + (k % 3) * 0.4, 1.24, -0.3 + Math.floor(k / 3) * 0.7, 0.24, goods[i], { seg: 5 });
      }
    },
    cart: () => {
      const c = p.variant & 1 ? 0x1f6fd1 : 0x17a05e;
      m.box(0, 0.95, 0, 1.3, 0.9, 2, c, { tex: 'paint' });
      m.box(0, 1.55, 0.15, 1.2, 0.34, 1.5, 0xbfe0ea, { ao: 1 });
      m.box(0, 2.1, 0, 1.5, 0.1, 2.3, 0xf4efe0);
      for (const x of [-0.6, 0.6]) for (const z of [-0.95, 0.95]) m.box(x, 1.75, z, 0.06, 0.74, 0.06, 0x8a5b34);
      for (const s of [-1, 1]) { m.cyl(0.72 * s, 0.42, -0.2, 0.42, 0.42, 0.1, 9, 0x25252b, { axis: 'x' }); m.sign('kaki5', 0.66 * s, 0.98, 0, 1.6, 0.4, (Math.PI / 2) * s); }
      m.cyl(-0.3, 1.85, -0.7, 0.26, 0.26, 0.4, 7, 0xc9ccd2, { tex: 'metal' });
      m.box(0, 0.8, -1.3, 0.9, 0.06, 0.6, 0x8a5b34);
    },
    palm: () => palm(m, p.variant),
    tree: () => tree(m, p.variant),
    motor: () => STREET.motor!(m, p.variant), pagar: () => STREET.pagar!(m, p.variant), kursi: () => STREET.kursi!(m, p.variant),
    tong: () => STREET.tong!(m, p.variant), jemuran: () => STREET.jemuran!(m, p.variant), umbul: () => STREET.umbul!(m, p.variant),
    pole: () => {
      m.cyl(0, 4, 0, 0.19, 0.13, 8, 6, 0xa9a59c, { tex: 'concrete' });
      m.box(0, 7.4, 0, 1.9, 0.12, 0.12, 0x5f4026);
      m.box(0, 6.8, 0, 1.3, 0.1, 0.1, 0x5f4026);
      for (const x of [-0.7, 0, 0.7]) m.cyl(x, 7.55, 0, 0.05, 0.05, 0.2, 5, 0xe9e9e4);
      m.box(0.26, 5.9, 0, 0.34, 0.7, 0.34, 0x7f868e, { tex: 'metal', scale: 0.8 });
      m.box(0, 1.5, 0, 0.44, 0.5, 0.44, 0xffc914);
    },
    drum: () => {
      m.cyl(0, 0.65, 0, 0.45, 0.45, 1.3, 9, 0xd7263d, { tex: 'metal', scale: 1, top: 0x8a1c2b });
      for (const y of [0.4, 0.9]) m.cyl(0, y, 0, 0.48, 0.48, 0.07, 9, 0xffc914, { caps: false });
    },
    cone: () => {
      m.box(0, 0.04, 0, 0.6, 0.08, 0.6, 0x23232c);
      m.cyl(0, 0.44, 0, 0.24, 0.04, 0.76, 7, 0xff6a1a);
      m.cyl(0, 0.46, 0, 0.18, 0.13, 0.18, 7, 0xffffff, { caps: false });
    },
    halte: () => {
      m.box(0, 0.1, 0, 14, 0.2, 3.6, 0xb9b5ac, { tex: 'concrete' });
      m.box(0, 3.3, 0, 14.4, 0.24, 4, 0x17a05e, { tex: 'metal', top: 0x2f9a68 });
      for (const x of [-6.6, -2.2, 2.2, 6.6]) m.box(x, 1.7, 1.5, 0.16, 3.1, 0.16, 0xe9e9e4);
      m.box(0, 1.8, 1.68, 13.6, 2.2, 0.08, 0x9fc6cf);
      m.box(0, 0.62, 1.1, 12, 0.1, 0.5, 0xb98a50, { tex: 'wood' });
      m.sign('terminal', 0, 3.34, -2.06, 4.4, 0.7, Math.PI);
      m.sign('terminal', 0, 3.34, 2.06, 4.4, 0.7);
    },
    wreck: () => {
      const c = p.variant ? 0x8a6a4a : 0x6f7f88;
      m.hull([[-4.5, 0.3, 1.3], [4.4, 0.2, 1.3], [4.5, 1.4, 1.3], [4.1, 2.7, 1.2], [-4.3, 2.9, 1.2], [-4.55, 1, 1.3]], c, { tex: 'paint' });
      for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const z = -3.4 + k * 1.3; m.quad([1.285 * s, 1.5, z + (s > 0 ? 1 : 0)], [1.285 * s, 1.5, z + (s > 0 ? 0 : 1)], [1.24 * s, 2.4, z + (s > 0 ? 0 : 1)], [1.24 * s, 2.4, z + (s > 0 ? 1 : 0)], k === 2 ? 0x8fb0b8 : 0x15151b); }
      m.quad([-1.1, 1.4, 4.51], [1.1, 1.4, 4.51], [1.05, 2.4, 4.22], [-1.05, 2.4, 4.22], 0x15151b);
      for (const s of [-1, 1]) for (const z of [-2.8, 2.9]) m.cyl(1.18 * s, 0.34, z, 0.46, 0.46, 0.24, 8, 0x3a2f28, { axis: 'x' });
      for (let i = 0; i < 5; i++) m.box(Math.sin(i * 7) * 1.31, 0.8, -3 + i * 1.5, 0.02, 0.5, 0.6, 0x9a4f28, { ao: 1 });
    },
    slab: () => {
      m.box(0, 0.25, 0, 20, 0.5, 12, 0xa9a59c, { tex: 'concrete' });
      for (let i = 0; i < 9; i++) for (const z of [-5.6, 5.6]) m.cyl(-9 + i * 2.25, 0.95, z, 0.04, 0.04, 0.9, 4, 0x8a4a2a);
    },
    crane: () => {
      for (let y = 0; y < 26; y += 2.6) {
        for (const x of [-0.8, 0.8]) for (const z of [-0.8, 0.8]) m.box(x, y + 1.3, z, 0.16, 2.6, 0.16, 0xffb400);
        for (const s of [-1, 1]) { m.push(0, y + 1.3, 0.8 * s, 0, 0, 0.55 * s).box(0, 0, 0, 0.1, 2.9, 0.1, 0xe09a00).pop(); m.push(0.8 * s, y + 1.3, 0, 0, 0.55 * s).box(0, 0, 0, 0.1, 2.9, 0.1, 0xe09a00).pop(); }
      }
      m.box(0, 0.4, 0, 3.4, 0.8, 3.4, 0xa9a59c, { tex: 'concrete' });
      m.box(1.5, 25.4, 0.4, 1.3, 1.5, 1.3, 0xe9e9e4);
      m.push(0, 26.6, 0, -0.7);
      for (let i = -4; i < 14; i++) { m.box(0, 0, i * 2, 0.9, 0.14, 2, 0xffb400); if (i >= 0) m.push(0, 0.5, i * 2, 0, i & 1 ? 0.7 : -0.7).box(0, 0, 0, 0.1, 0.1, 2.2, 0xe09a00).pop(); m.box(0, 0.95, i * 2, 0.14, 0.14, 2, 0xffb400); }
      m.box(0, -0.9, -7, 1.6, 1.8, 2, 0x8f8b83, { tex: 'concrete' });
      m.box(0, -4, 21, 0.06, 8, 0.06, 0x17171c);
      m.box(0, -8.4, 21, 1.6, 0.8, 1.6, 0xa9683e, { tex: 'wood' });
      m.pop();
    },
    sandpile: () => { m.cyl(0, 1.1, 0, 3.2, 0.3, 2.2, 9, 0xd9b677, { tex: 'dirt' }); m.cyl(2.2, 0.5, 1.4, 1.6, 0.2, 1, 7, 0xcfa968, { tex: 'dirt' }); },
    gapura: () => {
      const paint = p.variant === 2 ? 0x1f4e9e : 0xd7263d;
      const s = p.hx;
      m.box(0, 0.4, 0, s * 2.3, 0.8, s * 2.3, 0xd9d3c4, { tex: 'concrete' });
      m.box(0, 2.9, 0, s * 1.7, 4.4, s * 1.7, 0xf4f4f0, { tex: 'brick' });
      for (const y of [1.3, 2.9, 4.5]) m.box(0, y, 0, s * 1.9, 0.5, s * 1.9, paint);
      m.box(0, 5.3, 0, s * 2.2, 0.3, s * 2.2, paint);
      m.box(0, 5.7, 0, s * 1.5, 0.6, s * 1.5, 0xffc914, { tx: 0.6, tz: 0.6 });
      m.cyl(0, 6.3, 0, 0.22, 0.02, 0.8, 5, 0xffc914);
      // palang atas dipasang dari tiang pertama
      if (p.variant === 0) {
        const w = Math.abs(p.x) * 2;
        m.box(w / 2, 5.4, 0, w, 0.9, 0.5, 0xd7263d);
        for (const k of [1, -1]) m.sign('kampung', w / 2, 5.45, 0.28 * k, 6.4, 1.1, k > 0 ? 0 : Math.PI);
      }
      if (p.variant === 2 && p.z > -20) {
        m.box(0, 5.6, -4, 0.5, 0.9, 8, 0x1f4e9e);
        for (const k of [1, -1]) m.sign('pasar', 0.28 * k, 5.65, -4, 5.6, 1.05, (Math.PI / 2) * k);
      }
    },
    watertower: () => {
      for (const x of [-1.8, 1.8]) for (const z of [-1.8, 1.8]) m.box(x, 3.6, z, 0.28, 7.2, 0.28, 0x7f868e);
      for (const y of [2, 4.6]) { m.box(0, y, 1.8, 3.8, 0.14, 0.14, 0x7f868e); m.box(0, y, -1.8, 3.8, 0.14, 0.14, 0x7f868e); m.box(1.8, y, 0, 0.14, 0.14, 3.8, 0x7f868e); m.box(-1.8, y, 0, 0.14, 0.14, 3.8, 0x7f868e); }
      m.cyl(0, 7.3, 0, 2.6, 2.6, 0.24, 10, 0x6a7078);
      m.cyl(0, 9, 0, 2.1, 2.1, 3.2, 10, 0xff8a1e, { tex: 'metal' });
      m.cyl(0, 11, 0, 2.2, 0.3, 0.9, 10, 0xd96a10);
    },
    saung: () => {
      for (const x of [-2.1, 2.1]) for (const z of [-2.1, 2.1]) m.cyl(x, 1.3, z, 0.12, 0.1, 2.6, 5, 0x8c6d47);
      m.box(0, 0.9, 0, 4.8, 0.16, 4.8, 0xb98a50, { tex: 'wood' });
      m.cyl(0, 3.3, 0, 4, 0.2, 1.9, 4, 0xb79a58, { tex: 'thatch', scale: 1.6 });
      // orang-orangan sawah
      m.push(6.5, -0.2, 3, 0.4);
      m.box(0, 1.1, 0, 0.1, 2.2, 0.1, 0x8c6d47); m.box(0, 1.5, 0, 1.7, 0.1, 0.1, 0x8c6d47); m.box(0, 1.35, 0, 0.7, 0.8, 0.3, 0xd7263d); m.ball(0, 2, 0, 0.24, 0xd9c79a, { seg: 6 }); m.cyl(0, 2.25, 0, 0.55, 0.03, 0.34, 8, 0xc9a24a, { tex: 'thatch' });
      m.pop();
    },
    billboard: () => {
      for (const x of [-2.4, 2.4]) m.cyl(x, 2.9, 0, 0.14, 0.14, 6, 6, 0x7f868e);
      m.box(0, 7.2, 0, 7.2, 3.7, 0.24, 0x3a3f46, { ao: 1 });
      m.sign(`ad${p.variant % 3}`, 0, 7.2, 0.15, 6.9, 3.4);
      m.sign(`ad${(p.variant + 1) % 3}`, 0, 7.2, -0.15, 6.9, 3.4, Math.PI);
      for (const x of [-2, 0, 2]) m.box(x, 9.2, 0.5, 0.3, 0.14, 0.5, 0xfff3c4);
    },
    pos: () => {
      for (const x of [-1.4, 1.4]) for (const z of [-1.4, 1.4]) m.box(x, 1.4, z, 0.14, 2.8, 0.14, 0x5f4026);
      m.box(0, 0.5, 0, 3.2, 0.2, 3.2, 0xb98a50, { tex: 'wood' });
      m.box(0, 1.3, -1.5, 3.1, 1.5, 0.1, 0x17a05e, { tex: 'wood' });
      for (const s of [-1, 1]) m.box(1.5 * s, 0.95, 0, 0.1, 0.8, 3, 0x17a05e, { tex: 'wood' });
      gable(m, 3.2, 3.2, 2.8, 1, 0.5, 0xa94428);
      m.cyl(1, 1.9, 1.45, 0.13, 0.13, 0.9, 6, 0x8c6d47);
    },
  };
  K[p.kind]();
  void arena;
}

