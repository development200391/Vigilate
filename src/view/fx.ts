import * as THREE from 'three';
import type { Arena } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { EV, PROJ } from '../core/defs';
import { Rng } from '../core/math';
import type { World } from '../core/world';
import { DITHER_GLSL, retro } from './materials';
import { PICKUP_COLORS } from './vehicles';

const TILE = { puff: 0, star: 1, square: 2, ring: 3, soft: 4, note: 5, streak: 6, crack: 7 } as const;
const MAX = 1100;

/** Gambar sprite kecil 32x32 langsung dari piksel, supaya kasar seperti PS1. */
function atlas(): THREE.CanvasTexture {
  const S = 32;
  const c = document.createElement('canvas');
  c.width = S * 8;
  c.height = S;
  const g = c.getContext('2d')!;
  const img = g.createImageData(S * 8, S);
  const rng = new Rng(31);
  const set = (t: number, x: number, y: number, v: number, a: number): void => {
    const k = (y * S * 8 + t * S + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = v * 255;
    img.data[k + 3] = a * 255;
  };
  const note = ['...#######', '...#.....#', '...#######', '...#.....#', '...#.....#', '...#.....#', '.###...###', '####..####', '####..####', '.##....##.'];
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const dx = (x - 15.5) / 15.5;
      const dy = (y - 15.5) / 15.5;
      const r = Math.hypot(dx, dy);
      const an = Math.atan2(dy, dx);
      const lump = 0.84 + 0.1 * Math.sin(an * 5 + 1) + 0.06 * Math.sin(an * 9);
      set(TILE.puff, x, y, 0.72 + 0.28 * (1 - Math.min(1, Math.hypot(dx + 0.3, dy + 0.35))) - rng.next() * 0.08, r < lump ? 1 : 0);
      const ray = 0.28 + 0.68 * Math.pow(Math.abs(Math.cos(an * 4)), 5);
      set(TILE.star, x, y, 1, r < ray ? 1 : 0);
      set(TILE.square, x, y, 0.8 + rng.next() * 0.2, Math.abs(dx) < 0.72 && Math.abs(dy) < 0.72 && Math.abs(dx + dy * 0.4) < 0.9 ? 1 : 0);
      set(TILE.ring, x, y, 1, r > 0.78 && r < 0.97 ? 1 : 0);
      set(TILE.soft, x, y, 1, Math.max(0, 1 - r) ** 1.5);
      set(TILE.streak, x, y, 1, Math.max(0, 1 - Math.abs(dx) * 1.05) * (Math.abs(dy) < 0.9 ? 1 : 0));
      const crack = r < 0.92 && (r < 0.3 + 0.55 * Math.abs(Math.sin(an * 3.5 + Math.sin(r * 9))) || rng.next() < 0.18 * (1 - r));
      set(TILE.crack, x, y, 1, crack ? Math.min(1, (1 - r) * 1.7) : 0);
    }
  note.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) set(TILE.note, 1 + x * 3 + a, 1 + y * 3 + b, 1, 1); }));
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.flipY = false;
  return t;
}

interface Part {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; age: number;
  s0: number; s1: number;
  c0: THREE.Color; c1: THREE.Color;
  a: number; add: number;
  grav: number; drag: number;
  rot: number; vr: number;
  tile: number;
  mode: 0 | 1 | 2; // 0 menghadap kamera, 1 memanjang searah sumbu, 2 rebah di tanah
  ax: number; ay: number; az: number;
  bounce: boolean;
  delay: number;
}
type Spec = Partial<Omit<Part, 'c0' | 'c1'>> & { x: number; y: number; z: number; c0: number; c1?: number };

const C = new Map<number, THREE.Color>();
const color = (h: number): THREE.Color => {
  let c = C.get(h);
  if (!c) C.set(h, (c = new THREE.Color().setHex(h, THREE.SRGBColorSpace)));
  return c;
};

export class Fx {
  readonly group = new THREE.Group();
  /** Guncangan kamera yang diminta efek terakhir; dibaca lalu dinolkan oleh kamera. */
  trauma = 0;
  reduced = false;
  density = 1;
  private parts: Part[] = [];
  private flats: Part[] = [];
  private geo: THREE.InstancedBufferGeometry;
  private pos = new Float32Array(MAX * 4);
  private axis = new Float32Array(MAX * 4);
  private col = new Float32Array(MAX * 4);
  private ext = new Float32Array(MAX * 3);
  private attrs: THREE.InstancedBufferAttribute[];
  private lights: { l: THREE.PointLight; t: number; d: number; i: number }[] = [];
  private rng = new Rng(8);
  private tick = 0;
  count = 0;

  constructor(private arena: Arena, lights: number) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.attrs = [new THREE.InstancedBufferAttribute(this.pos, 4), new THREE.InstancedBufferAttribute(this.axis, 4), new THREE.InstancedBufferAttribute(this.col, 4), new THREE.InstancedBufferAttribute(this.ext, 3)];
    ['iPos', 'iAxis', 'iCol', 'iExt'].forEach((n, i) => {
      this.attrs[i].setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(n, this.attrs[i]);
    });
    g.instanceCount = 0;
    this.geo = g;
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      side: THREE.DoubleSide,
      fog: true,
      uniforms: { map: { value: atlas() }, uRetro: retro.uRetro, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 100 } },
      vertexShader: `
        attribute vec4 iPos; attribute vec4 iAxis; attribute vec4 iCol; attribute vec3 iExt;
        varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vD; varying float vNear;
        void main(){
          vNear = iAxis.w < .5 && iPos.w > .9 ? 1. : 0.; // sprite besar memudar di dekat kamera
          vec2 q = position.xy; vec3 w = iPos.xyz; float s = iPos.w;
          if (iAxis.w > 1.5) {
            vec3 n = normalize(iAxis.xyz); vec3 t = normalize(cross(n, abs(n.z) > .9 ? vec3(1.,0.,0.) : vec3(0.,0.,1.))); vec3 b = cross(n, t);
            float cr = cos(iExt.y), sr = sin(iExt.y); q = vec2(q.x*cr-q.y*sr, q.x*sr+q.y*cr);
            w += (t*q.x + b*q.y) * s + n*.05;
          } else if (iAxis.w > .5) {
            vec3 toCam = normalize(cameraPosition - w); vec3 side = normalize(cross(iAxis.xyz, toCam) + vec3(1e-5));
            w += iAxis.xyz * q.x + side * q.y * s;
          } else {
            float cr = cos(iExt.y), sr = sin(iExt.y); q = vec2(q.x*cr-q.y*sr, q.x*sr+q.y*cr) * s;
            w += vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * q.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * q.y;
          }
          vec4 v = viewMatrix * vec4(w, 1.); vD = -v.z; gl_Position = projectionMatrix * v;
          vUv = vec2((position.x + .5 + iExt.x) / 8., .5 - position.y); vC = iCol; vAdd = iExt.z;
        }`,
      fragmentShader: `
        uniform sampler2D map; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
        varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vD; varying float vNear; ${DITHER_GLSL}
        void main(){
          vec4 t = texture2D(map, vUv); float a = t.a * vC.a * mix(1., smoothstep(2.5, 9., vD), vNear); if (a < .02) discard;
          vec3 c = vC.rgb * mix(t.rgb, vec3(1.), vAdd);
          float f = smoothstep(fogNear, fogFar, vD); c = mix(c, mix(fogColor, vec3(0.), vAdd), f);
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb = retroColor(gl_FragColor.rgb);
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1. - vAdd));
        }`,
    });
    const mesh = new THREE.Mesh(g, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 5;
    this.group.add(mesh);
    for (let i = 0; i < lights; i++) {
      const l = new THREE.PointLight(0xffa040, 0, 34, 1.6);
      this.lights.push({ l, t: 0, d: 1, i: 0 });
      this.group.add(l);
    }
  }

  private r(a: number, b: number): number {
    return this.rng.range(a, b);
  }

  spawn(s: Spec): void {
    const p: Part = {
      vx: 0, vy: 0, vz: 0, life: 0.5, age: 0, s0: 1, s1: s.s0 ?? 1, a: 1, add: 0, grav: 0, drag: 0, rot: 0, vr: 0, tile: TILE.puff, mode: 0,
      ax: 0, ay: 1, az: 0, bounce: false, delay: 0, ...s, c0: color(s.c0), c1: color(s.c1 ?? s.c0),
    };
    if (p.mode === 2 && p.life > 2) {
      this.flats.push(p);
      if (this.flats.length > 46) this.flats.shift();
      return;
    }
    if (this.parts.length > MAX - 140) this.parts.splice(0, 20);
    this.parts.push(p);
  }

  private light(x: number, y: number, z: number, i: number, d: number, c: number): void {
    const s = this.lights.reduce<(typeof this.lights)[number] | null>((m, q) => (!m || q.t < m.t ? q : m), null);
    if (!s) return;
    s.l.position.set(x, y + 1.5, z);
    s.l.color.copy(color(c));
    s.t = s.d = d;
    s.i = i;
  }

  explosion(x: number, y: number, z: number, size: number, tint = 0xff8a1e): void {
    const k = size / 5;
    const g = this.arena.terrain(x, z);
    const n = (q: number): number => Math.round(q * this.density);
    this.light(x, y, z, 260 * k, 0.35, tint);
    // kilat bintang
    this.spawn({ x, y: y + 0.4, z, s0: 3.2 * k, s1: 5.5 * k, life: 0.09, c0: 0xfffbe6, tile: TILE.star, add: 1, rot: this.r(0, 6) });
    this.spawn({ x, y: y + 0.4, z, s0: 5 * k, s1: 1 * k, life: 0.16, c0: 0xffd36a, c1: 0xff7a1a, tile: TILE.soft, add: 1 });
    // bola api lalu asap
    for (let i = 0; i < n(9); i++) {
      const a = this.r(0, 6.28), u = this.r(0.1, 1), sp = this.r(2, 7) * k;
      this.spawn({ x: x + Math.sin(a) * 0.5 * k, y: y + this.r(0, 0.8) * k, z: z + Math.cos(a) * 0.5 * k, vx: Math.sin(a) * sp, vy: u * 5 * k, vz: Math.cos(a) * sp, drag: 3.6, s0: this.r(1.2, 2) * k, s1: this.r(2.2, 3) * k, life: this.r(0.25, 0.5), c0: i % 3 ? tint : 0xffe28a, c1: 0x8a2a10, add: 0.55, rot: this.r(0, 6), vr: this.r(-3, 3) });
    }
    for (let i = 0; i < n(8); i++) {
      const a = this.r(0, 6.28), sp = this.r(1, 4) * k;
      this.spawn({ x, y: y + 0.6 * k, z, vx: Math.sin(a) * sp, vy: this.r(2, 5) * k, vz: Math.cos(a) * sp, drag: 1.8, s0: 0.9 * k, s1: this.r(2.2, 3.4) * k, life: this.r(0.8, 1.4), a: 0.62, c0: 0x4a423d, c1: 0xa39a90, rot: this.r(0, 6), vr: this.r(-1, 1), delay: 0.08 });
    }
    // percikan dan serpihan
    for (let i = 0; i < n(12); i++) {
      const a = this.r(0, 6.28), sp = this.r(8, 20) * k;
      this.spawn({ x, y: y + 0.4, z, vx: Math.sin(a) * sp, vy: this.r(4, 14) * k, vz: Math.cos(a) * sp, grav: 20, drag: 0.6, s0: 0.2, s1: 0.05, life: this.r(0.3, 0.8), c0: 0xffe9a0, c1: 0xff5a10, tile: TILE.square, add: 1 });
    }
    for (let i = 0; i < n(6); i++) this.debris(x, y + 0.5, z, [0x3a3a40, 0x6b4a2e, 0x8a8a90][i % 3], 10 * k);
    // gelombang di tanah dan bekas gosong
    if (y - g < 3) {
      this.spawn({ x, y: g, z, mode: 2, tile: TILE.ring, s0: 1, s1: size * 2.5, life: 0.32, c0: 0xfff0c0, a: 0.75, add: 0.6 });
      this.spawn({ x, y: g, z, mode: 2, tile: TILE.crack, s0: size * 1.25, s1: size * 1.25, life: 14, c0: 0x14100c, a: 0.8, rot: this.r(0, 6), ...this.normal(x, z) });
    }
  }

  private normal(x: number, z: number): { ax: number; ay: number; az: number } {
    const e = 1;
    const a = this.arena;
    return { ax: a.terrain(x - e, z) - a.terrain(x + e, z), ay: 2 * e, az: a.terrain(x, z - e) - a.terrain(x, z + e) };
  }

  debris(x: number, y: number, z: number, c: number, speed: number, dx = 0, dz = 0): void {
    const a = this.r(0, 6.28), sp = this.r(0.3, 1) * speed;
    this.spawn({ x, y, z, vx: Math.sin(a) * sp + dx, vy: this.r(0.4, 1.1) * speed, vz: Math.cos(a) * sp + dz, grav: 22, drag: 0.3, s0: this.r(0.22, 0.6), life: this.r(0.9, 1.8), c0: c, tile: TILE.square, rot: this.r(0, 6), vr: this.r(-14, 14), bounce: true });
  }

  handle(e: SimEvent, w: World, localId: number, camX: number, camZ: number): void {
    const near = Math.max(0, 1 - Math.hypot(e.x - camX, e.z - camZ) / 55);
    const mine = e.a === localId;
    if (e.t === EV.shot) {
      const dx = e.x2 - e.x, dy = e.y2 - e.y, dz = e.z2 - e.z, l = Math.hypot(dx, dy, dz) || 1;
      const s = Math.min(l, 14), o = this.r(0.1, 0.6) * Math.max(0, l - s);
      const k = (o + s / 2) / l;
      this.spawn({ x: e.x + dx * k, y: e.y + dy * k, z: e.z + dz * k, mode: 1, ax: (dx / l) * s, ay: (dy / l) * s, az: (dz / l) * s, s0: 0.09, life: 0.05, c0: 0xffe27a, tile: TILE.streak, add: 1 });
      this.spawn({ x: e.x, y: e.y, z: e.z, s0: 0.9, s1: 0.4, life: 0.045, c0: 0xffd05a, tile: TILE.star, add: 1, rot: this.r(0, 6) });
      if (e.v > 0) for (let i = 0; i < 3; i++) this.spawn({ x: e.x2, y: e.y2, z: e.z2, vx: this.r(-5, 5), vy: this.r(1, 6), vz: this.r(-5, 5), grav: 20, s0: 0.14, s1: 0.03, life: 0.22, c0: 0xfff0b0, c1: 0xff7a1a, tile: TILE.square, add: 1 });
    } else if (e.t === EV.launch) {
      for (let i = 0; i < 6; i++) this.spawn({ x: e.x, y: e.y, z: e.z, vx: this.r(-2, 2), vy: this.r(0, 2), vz: this.r(-2, 2), drag: 2, s0: 0.5, s1: 1.5, life: 0.5, a: 0.7, c0: 0xe9dfcd, c1: 0xa59c90 });
      if (e.b !== PROJ.mine) this.spawn({ x: e.x, y: e.y, z: e.z, s0: 2, s1: 1, life: 0.07, c0: 0xffc860, tile: TILE.star, add: 1, rot: this.r(0, 6) });
    } else if (e.t === EV.explode) {
      this.explosion(e.x, e.y, e.z, e.v, e.b === PROJ.durian ? 0xc8d02a : e.b === PROJ.mine ? 0x8fe04a : 0xff8a1e);
      if (e.b === PROJ.durian) for (let i = 0; i < 8; i++) this.debris(e.x, e.y + 0.4, e.z, i & 1 ? 0xa89a2e : 0xffe68a, 9);
      this.trauma = Math.max(this.trauma, near * Math.min(0.75, e.v / 9));
    } else if (e.t === EV.hit) {
      if (mine) this.trauma = Math.max(this.trauma, Math.min(0.5, e.v / 40));
      if (e.v > 4) for (let i = 0; i < 4; i++) this.debris(e.x, e.y + 0.5, e.z, 0x9a9aa2, 6);
    } else if (e.t === EV.kill) {
      this.explosion(e.x, e.y, e.z, 9);
      this.spawn({ x: e.x, y: e.y + 1, z: e.z, s0: 9, s1: 3, life: 0.28, c0: 0xffc46a, c1: 0xff4a10, tile: TILE.soft, add: 1, delay: 0.06 });
      for (let i = 0; i < 14; i++) this.debris(e.x, e.y + 0.6, e.z, [0xd7263d, 0xffc914, 0x2a2a30, 0xc9ccd2][i % 4], 13, e.x2 * 0.3, e.z2 * 0.3);
      if (e.b === localId) this.trauma = 1;
    } else if (e.t === EV.smash) {
      const i = e.a | (e.b << 8);
      const p = this.arena.props[i];
      if (!p) return;
      const cols: Record<string, number[]> = { stall: [0xd7263d, 0xa8743e, 0xffc914, 0x86b84a], warung: [0x9a6a3c, 0x1f4e9e, 0xd9b06a], cart: [0x17a05e, 0xf4efe0, 0x1f6fd1], pole: [0xa9a59c, 0x5f4026], palm: [0x6da33c, 0x8c6d47], cone: [0xff6a1a, 0xffffff], drum: [0xd7263d], pump: [0xf0f2f4, 0xd7263d] };
      const list = cols[p.kind] ?? [0x8a8a90];
      const n = Math.round((p.kind === 'stall' || p.kind === 'warung' ? 22 : 9) * this.density);
      for (let k = 0; k < n; k++) this.debris(e.x + this.r(-p.hx, p.hx), e.y + this.r(0, 1.4), e.z + this.r(-p.hz, p.hz), list[k % list.length], 5 + e.v * 0.3, e.x2 * 0.45, e.z2 * 0.45);
      for (let k = 0; k < 5; k++) this.spawn({ x: e.x + this.r(-1, 1), y: e.y, z: e.z + this.r(-1, 1), vy: 1.4, drag: 1, s0: 1, s1: 2.8, life: 0.8, a: 0.55, c0: 0xcbb694, c1: 0xb5a88f, rot: this.r(0, 6) });
      this.trauma = Math.max(this.trauma, near * near * 0.28);
    } else if (e.t === EV.telolet) {
      for (let k = 0; k < 4; k++) this.spawn({ x: e.x, y: e.y - 0.6, z: e.z, mode: 2, tile: TILE.ring, s0: 3, s1: e.v * 2, life: 0.55, c0: k & 1 ? 0xffc914 : 0xffffff, add: 0.5, a: 0.95, delay: k * 0.09 });
      for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.28; this.spawn({ x: e.x, y: e.y + 2, z: e.z, vx: Math.sin(a) * 15, vy: this.r(2, 6), vz: Math.cos(a) * 15, drag: 1.5, grav: 3, s0: 1.3, s1: 0.8, life: 1.1, c0: [0xffc914, 0xff5a8a, 0x6de0ff][k % 3], tile: TILE.note, add: 0.3, rot: this.r(-0.4, 0.4), vr: this.r(-2, 2) }); }
      this.trauma = Math.max(this.trauma, near * 0.7);
    } else if (e.t === EV.pickup) {
      const c = PICKUP_COLORS[e.b] ?? 0xffffff;
      this.spawn({ x: e.x, y: e.y - 0.5, z: e.z, mode: 2, tile: TILE.ring, s0: 5, s1: 1, life: 0.3, c0: c, add: 0.7 });
      for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.28; this.spawn({ x: e.x + Math.sin(a) * 1.4, y: e.y, z: e.z + Math.cos(a) * 1.4, vy: this.r(3, 7), grav: 6, s0: 0.34, s1: 0.1, life: 0.6, c0: c, tile: TILE.star, add: 0.8, vr: 5 }); }
    } else if (e.t === EV.respawn) {
      for (let k = 0; k < 3; k++) this.spawn({ x: e.x, y: e.y - 0.6, z: e.z, mode: 2, tile: TILE.ring, s0: 8, s1: 1.5, life: 0.5, c0: 0x8fe9ff, add: 0.8, delay: k * 0.12 });
    } else if (e.t === EV.land) {
      const n = Math.min(10, 3 + e.v * 0.5);
      for (let k = 0; k < n; k++) { const a = (k / n) * 6.28; this.spawn({ x: e.x + Math.sin(a) * 1.3, y: e.y - 0.9, z: e.z + Math.cos(a) * 1.3, vx: Math.sin(a) * 4, vy: 0.8, vz: Math.cos(a) * 4, drag: 3, s0: 0.6, s1: 1.9, life: 0.6, a: 0.55, c0: 0xd8c7a4, c1: 0xb7ab94 }); }
      if (mine) this.trauma = Math.max(this.trauma, Math.min(0.5, e.v / 30));
    } else if (e.t === EV.clang) {
      const n = Math.min(12, 3 + e.v * 0.5);
      for (let k = 0; k < n; k++) this.spawn({ x: e.x, y: e.y, z: e.z, vx: this.r(-8, 8), vy: this.r(1, 8), vz: this.r(-8, 8), grav: 22, s0: 0.17, s1: 0.03, life: 0.4, c0: 0xfff3c0, c1: 0xff8a1e, tile: TILE.square, add: 1 });
      if (mine || e.b === localId) this.trauma = Math.max(this.trauma, Math.min(0.55, e.v / 32));
    }
    void w;
  }

  /** Efek berkelanjutan: debu roda, asap rusak, turbo, jejak roket, awan asap bajaj. */
  ambient(w: World, poses: readonly { p: { x: number; y: number; z: number } }[], camX: number, camZ: number, dt: number): void {
    this.tick += dt;
    const every = (rate: number): boolean => this.rng.next() < rate * dt * this.density;
    for (const v of w.vehicles) {
      if (!v.active || !v.alive) continue;
      const p = poses[v.id].p;
      const far = Math.hypot(p.x - camX, p.z - camZ) > 80;
      if (far) continue;
      const sp = Math.hypot(v.v.x, v.v.z);
      const fx = v.q.x * v.q.z * 2 + v.q.w * v.q.y * 2;
      const fz = 1 - 2 * (v.q.x * v.q.x + v.q.y * v.q.y);
      const bx = p.x - fx * v.def.hl, bz = p.z - fz * v.def.hl, by = p.y - v.def.ride;
      const zone = this.arena.zone(p.x, p.z);
      const dusty = zone !== 'road' && zone !== 'concrete' && zone !== 'paving';
      if (v.grounded > 1 && ((dusty && sp > 7 && every(16)) || (v.slip > 4.5 && every(34)))) {
        const c = zone === 'river' ? 0xb7c0a0 : dusty ? 0xc9ad7c : 0xd9d6cf;
        this.spawn({ x: bx + this.r(-0.8, 0.8), y: by + 0.25, z: bz + this.r(-0.8, 0.8), vx: v.v.x * 0.15, vy: this.r(0.6, 1.6), vz: v.v.z * 0.15, drag: 1.5, s0: 0.5, s1: this.r(1.4, 2.4), life: 0.7, a: 0.5, c0: c, c1: c, rot: this.r(0, 6), vr: this.r(-1, 1) });
      }
      const hurt = v.hp / v.def.hp;
      if (hurt < 0.5 && every(hurt < 0.25 ? 22 : 9)) {
        this.spawn({ x: p.x + fx * v.def.hl * 0.55, y: p.y + v.def.hh * 0.6, z: p.z + fz * v.def.hl * 0.55, vy: 2.4, vx: this.r(-0.6, 0.6), vz: this.r(-0.6, 0.6), s0: 0.5, s1: 1.9, life: 1, a: 0.7, c0: hurt < 0.25 ? 0x1c1a1a : 0x7d7a78, c1: 0x9a9692, rot: this.r(0, 6) });
        if (hurt < 0.25) this.spawn({ x: p.x + fx * v.def.hl * 0.55, y: p.y + v.def.hh * 0.5, z: p.z + fz * v.def.hl * 0.55, vy: 2, s0: 0.8, s1: 0.2, life: 0.3, c0: 0xffc04a, c1: 0xff3a10, add: 0.9 });
      }
      if (v.turboOn) for (const s of [-0.4, 0.4]) this.spawn({ x: bx + fz * s, y: by + 0.5, z: bz - fx * s, vx: -fx * 5 + v.v.x * 0.7, vy: this.r(0, 0.6), vz: -fz * 5 + v.v.z * 0.7, s0: 0.75, s1: 0.1, life: 0.16, c0: 0xfff2b0, c1: 0xff5a10, add: 1, tile: TILE.puff });
      if (v.slowT > 0 && every(8)) this.spawn({ x: p.x, y: p.y + v.def.hh + 0.6, z: p.z, vy: 1.2, s0: 0.5, s1: 0.5, life: 0.6, c0: 0xffffff, tile: TILE.star, vr: 6 });
    }
    for (const p of w.projectiles) {
      const x = p.p.x, y = p.p.y, z = p.p.z;
      if (Math.hypot(x - camX, z - camZ) > 120) continue;
      if (p.type === PROJ.rocket || p.type === PROJ.homing) {
        const l = p.v.len() || 1;
        this.spawn({ x: x - (p.v.x / l) * 0.8, y: y - (p.v.y / l) * 0.8, z: z - (p.v.z / l) * 0.8, s0: 0.8, s1: 0.2, life: 0.1, c0: 0xfff0a0, c1: 0xff6a10, add: 1 });
        if (every(55)) this.spawn({ x: x - p.v.x / l, y: y - p.v.y / l, z: z - p.v.z / l, vx: this.r(-0.5, 0.5), vy: this.r(0, 0.8), vz: this.r(-0.5, 0.5), s0: 0.35, s1: 1.2, life: 0.7, a: 0.65, c0: 0xf0e8da, c1: 0xb0a89e, rot: this.r(0, 6) });
      } else if (p.type === PROJ.smoke) {
        if (every(9)) this.spawn({ x: x + this.r(-1.5, 1.5), y: y + this.r(-0.2, 1), z: z + this.r(-1.5, 1.5), vy: 0.5, s0: 1.4, s1: 3.6, life: 1.2, a: 0.62, c0: 0x3b3a34, c1: 0x77745f, rot: this.r(0, 6), vr: this.r(-0.8, 0.8) });
      } else if (p.type === PROJ.tire && every(26)) this.spawn({ x, y, z, s0: 0.9, s1: 0.2, life: 0.35, c0: 0xffc04a, c1: 0xff3a10, add: 0.9 });
      else if (p.type === PROJ.mine && p.grounded !== undefined && Math.sin(this.tick * 9 + p.id) > 0.75) this.immediate(x, y + 0.75, z, 0.5, 0xff3030, 0.9, TILE.soft, 0, 1);
      else if (p.type === PROJ.durian) this.immediate(x, this.arena.terrain(x, z), z, 2.4, 0x101010, 0.35, TILE.soft, 2, 0);
    }
  }

  private now: Part[] = [];
  /** Sprite satu frame (bayangan bulat, kilau kotak, lampu ranjau). */
  immediate(x: number, y: number, z: number, size: number, c: number, a: number, tile: number, mode: 0 | 2, add: number, n?: { ax: number; ay: number; az: number }): void {
    this.now.push({ x, y, z, vx: 0, vy: 0, vz: 0, life: 1, age: 0, s0: size, s1: size, c0: color(c), c1: color(c), a, add, grav: 0, drag: 0, rot: 0, vr: 0, tile, mode, ax: n?.ax ?? 0, ay: n?.ay ?? 1, az: n?.az ?? 0, bounce: false, delay: 0 });
  }
  shadow(x: number, z: number, y: number, size: number): void {
    const g = this.arena.ground(x, z, y + 0.5);
    const n = { ax: this.arena.gn.x, ay: this.arena.gn.y, az: this.arena.gn.z };
    this.immediate(x, g, z, size, 0x000000, Math.max(0, 0.55 - (y - g) * 0.05), TILE.soft, 2, 0, n);
  }
  glow(x: number, y: number, z: number, size: number, c: number): void {
    this.immediate(x, y, z, size, c, 0.5, TILE.ring, 2, 0.7);
  }

  update(dt: number): void {
    for (const q of this.lights) {
      q.t = Math.max(0, q.t - dt);
      q.l.intensity = q.i * (q.t / q.d) ** 2;
    }
    let n = 0;
    const write = (p: Part): void => {
      if (n >= MAX) return;
      const k = Math.min(1, p.age / p.life);
      const i4 = n * 4, i3 = n * 3;
      this.pos[i4] = p.x; this.pos[i4 + 1] = p.y; this.pos[i4 + 2] = p.z;
      this.pos[i4 + 3] = p.s0 + (p.s1 - p.s0) * (1 - (1 - k) * (1 - k));
      this.axis[i4] = p.ax; this.axis[i4 + 1] = p.ay; this.axis[i4 + 2] = p.az; this.axis[i4 + 3] = p.mode;
      this.col[i4] = p.c0.r + (p.c1.r - p.c0.r) * k; this.col[i4 + 1] = p.c0.g + (p.c1.g - p.c0.g) * k; this.col[i4 + 2] = p.c0.b + (p.c1.b - p.c0.b) * k;
      this.col[i4 + 3] = p.a * (p.life > 2 ? Math.min(1, (1 - k) * 3) : k < 0.5 ? 1 : 2 - 2 * k);
      this.ext[i3] = p.tile; this.ext[i3 + 1] = p.rot; this.ext[i3 + 2] = p.add;
      n++;
    };
    const live = (p: Part): boolean => {
      if (p.delay > 0) { p.delay -= dt; return true; }
      p.age += dt;
      if (p.age >= p.life) return false;
      p.vy -= p.grav * dt;
      const d = p.drag ? Math.exp(-p.drag * dt) : 1;
      p.vx *= d; p.vy *= d; p.vz *= d;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.rot += p.vr * dt;
      if (p.bounce) {
        const g = this.arena.terrain(p.x, p.z) + p.s0 * 0.4;
        if (p.y < g) { p.y = g; p.vy *= -0.4; p.vx *= 0.6; p.vz *= 0.6; p.vr *= 0.5; }
      }
      return true;
    };
    this.flats = this.flats.filter(live);
    this.parts = this.parts.filter(live);
    for (const p of this.flats) write(p);
    for (const p of this.now) if (p.mode === 2) write(p);
    for (const p of this.parts) if (p.delay <= 0 && p.add < 0.5) write(p);
    for (const p of this.now) if (p.mode !== 2) write(p);
    for (const p of this.parts) if (p.delay <= 0 && p.add >= 0.5) write(p);
    this.now.length = 0;
    this.count = n;
    this.geo.instanceCount = n;
    for (const a of this.attrs) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, n * a.itemSize);
      a.needsUpdate = true;
    }
  }
  clear(): void {
    this.parts.length = this.flats.length = this.now.length = 0;
  }
}
