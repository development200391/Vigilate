import * as THREE from 'three';
import type { Arena, Prop, PropKind, Zone } from '../core/arena';
import { CELL, GRID_N, MAP_HALF } from '../core/arena';
import { Rng } from '../core/math';
import type { TexName } from './materials';
import { DITHER_GLSL, retro, signMat, worldMat } from './materials';
import { MeshBuf } from './meshbuf';

const ZONE: Record<Zone, { tex: TexName; color: number; alt: number }> = {
  grass: { tex: 'grass', color: 0x86a64a, alt: 0x94ad4e },
  road: { tex: 'asphalt', color: 0x6d6c76, alt: 0x67666f },
  dirt: { tex: 'dirt', color: 0xb98a58, alt: 0xae8150 },
  paving: { tex: 'paving', color: 0xc08b6c, alt: 0xb98262 },
  sawah: { tex: 'rice', color: 0x9cc53f, alt: 0xb3c844 },
  river: { tex: 'dirt', color: 0x8b6a45, alt: 0x7e6140 },
  concrete: { tex: 'concrete', color: 0xaeaaa2, alt: 0xa7a39b },
};
const WALLS = [0xf1e3c2, 0x9fd0c4, 0xf0b8a0, 0xbcd3ea, 0xf3d98b, 0xd9c6e6];
const ROOFS = [0xc4532f, 0xa94428, 0xb8603a, 0x8f3f2c];

export class ArenaView {
  readonly group = new THREE.Group();
  private smash = new Map<number, { mesh: THREE.InstancedMesh[]; slot: number; base: THREE.Matrix4 }>();
  private alive: Uint8Array;
  private falling: { i: number; t: number; dir: number }[] = [];
  private water: THREE.Mesh;

  constructor(private arena: Arena) {
    this.alive = new Uint8Array(arena.props.length).fill(1);
    this.group.add(this.ground());
    this.water = this.river();
    this.group.add(this.water);
    this.statics();
    this.smashables();
  }

  // ---------- tanah ----------

  private ground(): THREE.Mesh {
    const a = this.arena;
    const m = new MeshBuf();
    const rng = new Rng(99);
    const col = (hex: number, s: number): [number, number, number] => {
      const c = new THREE.Color().setHex(hex, THREE.SRGBColorSpace);
      return [c.r * s, c.g * s, c.b * s];
    };
    const vn = new Float32Array(GRID_N * GRID_N * 3);
    const H = (i: number, j: number): number => a.heights[Math.min(GRID_N - 1, Math.max(0, j)) * GRID_N + Math.min(GRID_N - 1, Math.max(0, i))];
    for (let j = 0; j < GRID_N; j++)
      for (let i = 0; i < GRID_N; i++) {
        const v = new THREE.Vector3(H(i - 1, j) - H(i + 1, j), 2 * CELL, H(i, j - 1) - H(i, j + 1)).normalize();
        vn.set([v.x, v.y, v.z], (j * GRID_N + i) * 3);
      }
    // noda terang-gelap besar supaya tanah tidak rata
    const patch = (x: number, z: number): number => 0.94 + 0.07 * Math.sin(x * 0.07 + 1.3) * Math.cos(z * 0.06) + 0.05 * Math.sin(x * 0.19 + z * 0.13);
    for (let j = 0; j < GRID_N - 1; j++) {
      for (let i = 0; i < GRID_N - 1; i++) {
        const x = -MAP_HALF + i * CELL;
        const z = -MAP_HALF + j * CELL;
        const zone = a.zone(x + CELL / 2, z + CELL / 2);
        const spec = ZONE[zone];
        let hex = rng.next() < 0.5 ? spec.color : spec.alt;
        const mid = (H(i, j) + H(i + 1, j + 1)) / 2;
        let tex = spec.tex;
        if (zone === 'grass' && mid > 7) { hex = 0x7a8f4a; }
        if (zone === 'sawah' && ((x - 36) % 9 < 1 || (z - 30) % 15 < 1)) { tex = 'grass'; hex = 0x6e8f3a; }
        const tone = zone === 'road' || zone === 'concrete' || zone === 'paving' ? 1 : 1 + rng.range(-0.05, 0.05);
        const P = (di: number, dj: number): number[] => [x + di * CELL, H(i + di, j + dj), z + dj * CELL];
        const N = (di: number, dj: number): number[] => { const k = ((j + dj) * GRID_N + i + di) * 3; return [vn[k], vn[k + 1], vn[k + 2]]; };
        const C = (di: number, dj: number): number[] => {
          const px = x + di * CELL;
          const pz = z + dj * CELL;
          const deep = Math.min(0, H(i + di, j + dj));
          return col(hex, tone * patch(px, pz) * (1 + deep * 0.13));
        };
        const s = 1 / 3;
        const U = (di: number, dj: number): number[] => [(x + di * CELL) * s, (z + dj * CELL) * s];
        // pembagian segitiga sama dengan Arena.terrain()
        m.rawTri([...P(0, 0), ...P(0, 1), ...P(1, 0)], [...N(0, 0), ...N(0, 1), ...N(1, 0)], [...C(0, 0), ...C(0, 1), ...C(1, 0)], [...U(0, 0), ...U(0, 1), ...U(1, 0)], tex);
        m.rawTri([...P(1, 1), ...P(1, 0), ...P(0, 1)], [...N(1, 1), ...N(1, 0), ...N(0, 1)], [...C(1, 1), ...C(1, 0), ...C(0, 1)], [...U(1, 1), ...U(1, 0), ...U(0, 1)], tex);
      }
    }
    const mesh = new THREE.Mesh(m.geometry(), worldMat);
    mesh.receiveShadow = true;
    mesh.name = 'tanah';
    return mesh;
  }

  private river(): THREE.Mesh {
    const g = new THREE.PlaneGeometry(200, 13, 50, 3);
    g.rotateX(-Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: retro.uTime, uRetro: retro.uRetro, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 100 } },
      vertexShader: `uniform float uTime; varying vec2 vP; varying float vD;
        void main(){ vec3 p=position; p.y+=sin(p.x*.5+uTime*1.4)*.05+sin(p.z*1.3+uTime)*.05; vec4 w=modelMatrix*vec4(p,1.); vP=w.xz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; }`,
      fragmentShader: `uniform float uTime; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec2 vP; varying float vD; ${DITHER_GLSL}
        float h(vec2 p){ return fract(sin(dot(floor(p),vec2(12.98,78.23)))*43758.5); }
        void main(){ vec2 q=vP*vec2(1.4,3.2); q.x+=uTime*1.6; float a=h(q); float b=h(q*.5+7.3-vec2(uTime*.5,0.)); vec3 c=mix(vec3(.115,.15,.085),vec3(.24,.23,.12),a*b); if(a>.93&&b>.4) c=vec3(.75,.62,.38);
        c=mix(c,fogColor,smoothstep(fogNear,fogFar,vD)); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=retroColor(gl_FragColor.rgb); }`,
      fog: true,
    });
    const w = new THREE.Mesh(g, mat);
    w.position.set(0, -1.75, -58.5);
    w.name = 'kali';
    return w;
  }

  // ---------- bangunan tetap ----------

  private statics(): void {
    const m = new MeshBuf();
    this.markings(m);
    for (const p of this.arena.props) {
      if (p.smash || p.kind === 'pump') continue;
      m.push(p.x, p.y, p.z, p.yaw);
      build(m, p, this.arena);
      m.pop();
    }
    this.extras(m);
    const mesh = new THREE.Mesh(m.geometry(), worldMat);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = 'bangunan';
    this.group.add(mesh);
    const sg = m.signGeometry();
    if (sg) {
      const s = new THREE.Mesh(sg, signMat);
      s.name = 'papan';
      this.group.add(s);
    }
  }

  private markings(m: MeshBuf): void {
    const y = 0.035;
    const W = 0xe6e2d3;
    const Y = 0xe7b93a;
    const line = (x0: number, z0: number, x1: number, z1: number, w: number, c: number): void => {
      const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = (dz / l) * w * 0.5, nz = (-dx / l) * w * 0.5;
      m.quad([x0 - nx, y, z0 - nz], [x0 + nx, y, z0 + nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], c);
      m.quad([x0 + nx, y, z0 + nz], [x0 - nx, y, z0 - nz], [x1 - nx, y, z1 - nz], [x1 + nx, y, z1 + nz], c);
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
      m.push(Math.sin(a) * 6.1, 0.12, Math.cos(a) * 6.1, a).box(0, 0, 0, 0.98, 0.26, 0.4, i & 1 ? 0x22222a : 0xf0ede2).pop();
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
        m.triangle([x - dx, y, z - dz], [x, y - 0.6, z], [x + dx, y, z + dz], flags[i % 5]);
        m.triangle([x + dx, y, z + dz], [x, y - 0.6, z], [x - dx, y, z - dz], flags[i % 5]);
      }
    };
    bunting(19, -23, 78, -23, 6.4);
    bunting(19, -35, 78, -35, 6.4);
    bunting(-7.6, 52, 7.6, 52, 6.5);
    bunting(-7.6, 60, 7.6, 60, 6.5);
    bunting(-52, 50, -36, 66, 6.2);
    // tanaman padi sebagai rumpun segitiga
    const rng = new Rng(5);
    for (let i = 0; i < 620; i++) {
      const x = rng.range(37, 80), z = rng.range(31, 80);
      if ((x - 36) % 9 < 1.8 || (z - 30) % 15 < 1.8 || Math.hypot(x - 58, z - 55) < 4.5) continue;
      const y = this.arena.terrain(x, z);
      const h = rng.range(0.45, 0.8), a = rng.range(0, 3.1), s = Math.sin(a) * 0.35, c = Math.cos(a) * 0.35;
      const col = rng.next() < 0.3 ? 0xd8c84a : 0xa6d04a;
      m.triangle([x - s, y, z - c], [x + s, y, z + c], [x, y + h, z], col);
      m.triangle([x + s, y, z + c], [x - s, y, z - c], [x, y + h, z], col);
    }
    // rumput dan semak pinggir jalan
    for (let i = 0; i < 300; i++) {
      const x = rng.range(-104, 104), z = rng.range(-104, 104);
      if (this.arena.zone(x, z) !== 'grass') continue;
      const y = this.arena.terrain(x, z);
      if (rng.next() < 0.22) m.ball(x, y + 0.25, z, rng.range(0.4, 0.8), 0x5f8a36, { tex: 'leaf', seg: 5, rough: 0.15, seed: i, sy: 0.8 });
      else {
        const h = rng.range(0.4, 0.9), a = rng.range(0, 3.1), s = Math.sin(a) * 0.3, c = Math.cos(a) * 0.3;
        m.triangle([x - s, y, z - c], [x + s, y, z + c], [x, y + h, z], 0x7ba03e);
        m.triangle([x + s, y, z + c], [x - s, y, z - c], [x, y + h, z], 0x7ba03e);
      }
    }
    // pagar batas: tembok bercat hitam-putih di kaki tebing
    for (let t = -102; t < 102; t += 6) {
      for (const [x, z, yaw] of [[t + 3, 108.4, 0], [t + 3, -108.4, 0], [108.4, t + 3, Math.PI / 2], [-108.4, t + 3, Math.PI / 2]] as const) {
        if (Math.abs(x) > 107 && Math.abs(z + 58.5) < 10) continue;
        const y = this.arena.terrain(x, z);
        m.push(x, y, z, yaw).box(0, 0.5, 0, 6.05, 1.7, 0.35, 0xe9e0c9, { tex: 'plaster' }).box(0, 1.4, 0, 6.1, 0.16, 0.5, 0xb3152b).pop();
      }
    }
  }

  // ---------- benda yang bisa hancur ----------

  private smashables(): void {
    const groups = new Map<string, number[]>();
    this.arena.props.forEach((p, i) => {
      if (!p.smash && p.kind !== 'pump') return;
      const key = `${p.kind}-${p.kind === 'stall' ? p.variant % 4 : p.kind === 'warung' ? p.variant % 3 : p.kind === 'palm' ? p.variant % 2 : 0}`;
      (groups.get(key) ?? groups.set(key, []).get(key)!).push(i);
    });
    for (const list of groups.values()) {
      const m = new MeshBuf();
      build(m, this.arena.props[list[0]], this.arena);
      const meshes: THREE.InstancedMesh[] = [new THREE.InstancedMesh(m.geometry(), worldMat, list.length)];
      const sg = m.signGeometry();
      if (sg) meshes.push(new THREE.InstancedMesh(sg, signMat, list.length));
      meshes[0].castShadow = true;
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
      const s = this.smash.get(i)!;
      if (alive[i]) {
        this.falling = this.falling.filter((f) => f.i !== i);
        this.setMatrix(i, s.base);
      } else {
        const p = this.arena.props[i];
        if (p.h > 5) this.falling.push({ i, t: 0, dir: this.fallDir.get(i) ?? 0 });
        else this.setMatrix(i, ZERO);
      }
    }
    for (const f of this.falling) {
      f.t += dt;
      const k = Math.min(1, f.t / 0.85);
      const sink = Math.max(0, f.t - 3) * 0.6;
      const m = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(Math.cos(f.dir), 0, -Math.sin(f.dir)), k * k * 1.5);
      const p = this.arena.props[f.i];
      const r = new THREE.Matrix4().makeRotationY(p.yaw);
      m.multiply(r).setPosition(p.x, p.y + 0.1 - sink, p.z);
      this.setMatrix(f.i, f.t > 4.5 ? ZERO : m);
    }
    this.falling = this.falling.filter((f) => f.t <= 4.5);
  }
  private fallDir = new Map<number, number>();
  setFallDir(i: number, dir: number): void {
    this.fallDir.set(i, dir);
  }
}
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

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
    palm: () => {
      const lean = ((p.variant % 2) - 0.5) * 0.9;
      let x = 0;
      for (let i = 0; i < 6; i++) {
        const nx = x + lean * 0.06 * (i + 1);
        m.push((x + nx) / 2, 0.66 + i * 1.25, 0, 0, 0, -Math.atan2(nx - x, 1.25)).cyl(0, 0, 0, 0.28 - i * 0.022, 0.25 - i * 0.022, 1.32, 6, i & 1 ? 0x9a7a52 : 0x8c6d47, { caps: false }).pop();
        x = nx;
      }
      const top = 7.7;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + p.variant;
        m.push(x, top, 0, a, 0);
        const c = i & 1 ? 0x5c8f34 : 0x6da33c;
        const seg: [number, number, number][] = [[0, 0, 0.55], [1.3, 0.55, 0.72], [2.6, 0.25, 0.6], [3.7, -0.9, 0.1]];
        for (let k = 0; k < 3; k++) {
          const [z0, y0, w0] = seg[k], [z1, y1, w1] = seg[k + 1];
          for (const s of [-1, 1]) {
            const A: [number, number, number] = [0, y0, z0], B: [number, number, number] = [w0 * s, y0 - 0.28, z0 + 0.15], C: [number, number, number] = [w1 * s, y1 - 0.28, z1 + 0.15], D: [number, number, number] = [0, y1, z1];
            m.quad(A, B, C, D, c, { tex: 'leaf', shade: [1, 0.75, 0.75, 1] });
            m.quad(D, C, B, A, c, { tex: 'leaf', shade: [0.7, 0.55, 0.55, 0.7] });
          }
        }
        m.pop();
      }
      for (let i = 0; i < 4; i++) m.ball(x + Math.sin(i * 1.6) * 0.34, top - 0.25, Math.cos(i * 1.6) * 0.34, 0.24, i & 1 ? 0xb98a3a : 0x7da33c, { seg: 5 });
    },
    tree: () => {
      m.cyl(0, 1.3, 0, 0.42, 0.3, 2.8, 6, 0x6b4a2e, { tex: 'wood' });
      m.push(0.3, 2.9, 0, 0, 0, -0.5).cyl(0, 0.4, 0, 0.2, 0.12, 1.2, 5, 0x6b4a2e).pop();
      const g = [0x4f7f35, 0x5f8f3a, 0x6f9a3c];
      m.ball(0, 4.5, 0, 2.3, g[p.variant % 3], { tex: 'leaf', seg: 7, rough: 0.14, seed: p.variant, sy: 0.8 });
      m.ball(1.3, 3.9, 0.7, 1.5, g[(p.variant + 1) % 3], { tex: 'leaf', seg: 6, rough: 0.14, seed: p.variant + 2, sy: 0.8 });
      m.ball(-1.2, 4.0, -0.6, 1.6, g[(p.variant + 2) % 3], { tex: 'leaf', seg: 6, rough: 0.14, seed: p.variant + 4, sy: 0.8 });
    },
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

// ---------- langit ----------

export class Sky {
  readonly group = new THREE.Group();
  constructor() {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(420, 24, 12),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: { uRetro: retro.uRetro, uTime: retro.uTime },
        vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }',
        fragmentShader: `varying vec3 vD; uniform float uTime; ${DITHER_GLSL}
          float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
          float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
          void main(){ vec3 d=normalize(vD); float y=max(d.y,0.);
            vec3 c=mix(vec3(1.,.72,.42),vec3(.98,.80,.60),smoothstep(0.,.10,y));
            c=mix(c,vec3(.50,.71,.80),smoothstep(.07,.34,y)); c=mix(c,vec3(.20,.42,.66),smoothstep(.3,.95,y));
            float s=dot(d,normalize(vec3(0.,.155,1.)));
            c+=vec3(1.,.55,.2)*pow(max(s,0.),24.)*.5; if(s>.9978) c=vec3(1.,.94,.72);
            vec2 q=d.xz/(d.y+.16)*1.5+uTime*.006; float k=n(q)*.6+n(q*2.3+3.)*.4; float m=smoothstep(.54,.66,k)*smoothstep(.06,.22,y);
            c=mix(c,mix(vec3(1.,.80,.62),vec3(1.,.95,.88),smoothstep(.6,.8,k)),m*.85);
            gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb=retroColor(gl_FragColor.rgb); }`,
      }),
    );
    dome.renderOrder = -10;
    dome.frustumCulled = false;
    this.group.add(dome);
    // dua gunung kembar dengan matahari di tengah: pemandangan wajib gambar anak SD
    const m = new MeshBuf();
    const mount = (x: number, z: number, r: number, h: number, c: number, seed: number): void => {
      const n = 11;
      const rows = [[1, 0], [0.62, 0.4], [0.3, 0.76], [0.1, 1]];
      const at = (i: number, j: number): [number, number, number] => {
        const a = ((j % n) / n) * Math.PI * 2;
        const w = 1 + 0.16 * Math.sin((j % n) * 5.1 + seed + i);
        return [x + Math.sin(a) * r * rows[i][0] * w, h * rows[i][1] - 12, z + Math.cos(a) * r * rows[i][0] * w];
      };
      for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) m.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), c, { shade: [0.85 + i * 0.06, 0.85 + i * 0.06, 0.95 + i * 0.06, 0.95 + i * 0.06] });
    };
    mount(-105, 330, 130, 112, 0x6f8fa6, 1);
    mount(112, 325, 138, 118, 0x66879f, 2);
    mount(-300, 210, 120, 50, 0x87a3a8, 3);
    mount(310, 180, 130, 56, 0x87a3a8, 4);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.62 + (i / 8) * 0.76); mount(Math.sin(a) * 330, Math.cos(a) * 330, 90, 30 + (i % 3) * 10, 0x8fae8c, i + 5); }
    const mm = new THREE.Mesh(m.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    mm.renderOrder = -9;
    this.group.add(mm);
  }
}
