import * as THREE from 'three';
import type { Arena } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { EV, PROJ } from '../core/defs';
import { Rng } from '../core/math';
import type { World } from '../core/world';
import { LIGHT_GLSL, PART_SHADOW_GLSL, VERT_LIGHT_GLSL } from '../gfx/chunks';
import type { Puddle } from '../gfx/ground';
import { puddleAt } from '../gfx/ground';
import { addGlass, SOFT_GLSL, U } from '../gfx/lit';
import { MAT } from '../gfx/mats';
import { NoiseSet } from '../gfx/noise';
import type { Quality } from '../gfx/quality';
import { LAYER } from '../gfx/shadow';
import { Spray } from '../gfx/spray';
import { WATER_Y } from '../gfx/water';
import { MeshBuf } from './meshbuf';
import { PICKUP_COLORS } from './vehicles';

const TILE = { puff: 0, puff2: 1, puff3: 2, flame: 3, star: 4, ring: 5, soft: 6, note: 7, streak: 8, crack: 9, dot: 10, skid: 11 } as const;
const MAX = 1000;
const DEBRIS = 190;

/** Atlas 4x4 @128 px. Gumpalan asap menyimpan arah permukaan (rg) supaya bisa disinari matahari. */
function atlas(): THREE.DataTexture {
  const S = 128, W = S * 4, d = new Uint8Array(W * W * 4);
  const N = new NoiseSet(S), a4 = N.fbm(4, 4, 5, 90), a6 = N.fbm(6, 6, 5, 91), a12 = N.fbm(12, 12, 4, 92), [w5] = N.cells(5, 93), [w9] = N.cells(9, 94);
  const note = ['...#######', '...#.....#', '...#######', '...#.....#', '...#.....#', '...#.....#', '.###...###', '####..####', '####..####', '.##....##.'];
  const ss = (a: number, b: number, v: number): number => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const H = new Float32Array(S * S);
  for (let t = 0; t < 12; t++) {
    const ox = (t % 4) * S, oy = Math.floor(t / 4) * S;
    const puff = t <= 3;
    if (puff) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = (x / S) * 2 - 1, v = (y / S) * 2 - 1, r = Math.hypot(u, v), o = ((y + t * 31) % S) * S + ((x + t * 47) % S);
      const bil = (1 - w5[o]) * 0.55 + (1 - w9[o]) * 0.3 + a6[o] * 0.4;
      H[y * S + x] = Math.max(0, 1 - r * 1.06) ** 0.7 * (0.35 + bil);
    }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = (x / S) * 2 - 1, v = (y / S) * 2 - 1, r = Math.hypot(u, v), an = Math.atan2(v, u), o = y * S + x, k = ((oy + y) * W + ox + x) * 4;
      let R = 255, G = 255, B = 255, A = 0;
      if (puff) {
        const h = H[o], dx = H[y * S + Math.max(0, x - 2)] - H[y * S + Math.min(S - 1, x + 2)], dy = H[Math.max(0, y - 2) * S + x] - H[Math.min(S - 1, y + 2) * S + x];
        R = (dx * 2.4 * 0.5 + 0.5 + u * 0.16) * 255; G = (dy * 2.4 * 0.5 + 0.5 + v * 0.16) * 255; B = Math.min(1, h * 0.95) * 255;
        A = ss(0.16, t === TILE.flame ? 0.5 : 0.72, h) * ss(1, 0.8, r);
      } else if (t === TILE.star) A = Math.min(1, ss(1, 0, r) ** 3 * 1.3 + ss(0.9, 0, r) * Math.pow(Math.abs(Math.cos(an * 3 + 0.4)), 26) * 0.9 + ss(0.7, 0, r) * Math.pow(Math.abs(Math.cos(an * 4 + 1)), 40) * 0.6);
      else if (t === TILE.ring) A = ss(0.55, 0.86, r) * ss(1, 0.9, r) * (0.65 + a12[o] * 0.6);
      else if (t === TILE.soft) A = ss(1, 0, r);
      else if (t === TILE.note) A = note[9 - Math.floor((y - 24) / 8)]?.[Math.floor((x - 24) / 8)] === '#' ? 1 : 0;
      else if (t === TILE.streak) A = ss(1, 0.1, Math.abs(u)) * ss(1, 0, Math.abs(v));
      else if (t === TILE.crack) A = ss(1, 0.15, r + (a4[o] - 0.5) * 0.9) * (0.72 + a12[o] * 0.4);
      else if (t === TILE.dot) A = ss(1, 0.5, r);
      else if (t === TILE.skid) A = ss(1, 0.72, Math.abs(u)) * ss(1, 0.86, Math.abs(v)) * (0.5 + a12[o] * 0.8);
      d[k] = Math.max(0, Math.min(255, R)); d[k + 1] = Math.max(0, Math.min(255, G)); d[k + 2] = B; d[k + 3] = Math.min(255, A * 255);
    }
  }
  const t = new THREE.DataTexture(d, W, W);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

interface Part {
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  life: number; age: number; s0: number; s1: number; c0: THREE.Color; c1: THREE.Color;
  a: number; add: number; hot: number; grav: number; drag: number; rot: number; vr: number; tile: number;
  mode: 0 | 1 | 2; // 0 menghadap kamera, 1 memanjang searah sumbu, 2 rebah di tanah
  ax: number; ay: number; az: number; delay: number;
}
type Spec = Partial<Omit<Part, 'c0' | 'c1'>> & { x: number; y: number; z: number; c0: number; c1?: number };
interface Chunk { x: number; y: number; z: number; vx: number; vy: number; vz: number; rx: number; ry: number; wx: number; wy: number; s: number; life: number; c: THREE.Color }

const C = new Map<number, THREE.Color>();
const color = (h: number): THREE.Color => { let c = C.get(h); if (!c) C.set(h, (c = new THREE.Color().setHex(h, THREE.SRGBColorSpace))); return c; };

export class Fx {
  readonly group = new THREE.Group();
  /** Guncangan kamera yang diminta efek terakhir; dibaca lalu dinolkan oleh kamera. */
  trauma = 0;
  density = 1;
  readonly spray: Spray;
  private parts: Part[] = [];
  private flats: Part[] = [];
  private chunks: Chunk[] = [];
  private geo: THREE.InstancedBufferGeometry;
  private pos = new Float32Array(MAX * 4);
  private axis = new Float32Array(MAX * 4);
  private col = new Float32Array(MAX * 4);
  private ext = new Float32Array(MAX * 4);
  private attrs: THREE.InstancedBufferAttribute[];
  private debrisMesh: THREE.InstancedMesh;
  private blasts = [0, 1].map(() => ({ x: 0, y: 0, z: 0, t: 0, d: 1, i: 0, r: 1, c: new THREE.Color() }));
  private rng = new Rng(8);
  private tick = 0;
  private wet = new Map<number, boolean>();
  private skid = new Map<number, [number, number]>();
  count = 0;

  constructor(private arena: Arena, private puddles: readonly Puddle[], q: Quality) {
    this.density = q.particles;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.attrs = [this.pos, this.axis, this.col, this.ext].map((a, i) => { const t = new THREE.InstancedBufferAttribute(a, 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(['iPos', 'iAxis', 'iCol', 'iExt'][i], t); return t; });
    g.instanceCount = 0;
    this.geo = g;
    const mat = new THREE.ShaderMaterial({
      name: 'partikel', transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...U, map: { value: atlas() } },
      vertexShader: `attribute vec4 iPos, iAxis, iCol, iExt; varying vec2 vUv; varying vec4 vC; varying float vAdd, vD, vLit, vSoft; varying vec3 vQ, vAmb, vR, vU, vW; ${VERT_LIGHT_GLSL}
        void main(){
          vec2 q = position.xy; vec3 w = iPos.xyz; float s = iPos.w, c = cos(iExt.y), n = sin(iExt.y); vec3 cr = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), cu = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vLit = iExt.x < 2.5 && iAxis.w < .5 ? 1. : 0.; vSoft = iAxis.w < .5 ? clamp(s * .55, .15, 1.6) : 0.;
          if (iAxis.w > 1.5) { vec3 a = normalize(iAxis.xyz), t = normalize(cross(a, abs(a.z) > .9 ? vec3(1., 0., 0.) : vec3(0., 0., 1.))), b = cross(t, a); q = vec2(q.x * c - q.y * n, q.x * n + q.y * c); w += (t * q.x + b * q.y) * s + a * .05; }
          else if (iAxis.w > .5) { vec3 side = normalize(cross(iAxis.xyz, cameraPosition - w) + vec3(1e-5)); w += iAxis.xyz * q.x + side * q.y * s; }
          else { q = vec2(q.x * c - q.y * n, q.x * n + q.y * c) * s; w += cr * q.x + cu * q.y; }
          vR = cr * c + cu * n; vU = -cr * n + cu * c; // sumbu sprite setelah diputar
          vec3 p0 = iPos.xyz + vec3(0., s * .2, 0.); vQ = (uShSM * vec4(p0, 1.)).xyz;
          vAmb = textureLod(uSky, vec2(.5, .88), 0.).rgb * 1.7 + blastLight(p0, vec3(0., 1., 0.)) * .8; vW = w;
          vec4 v = viewMatrix * vec4(w, 1.); vD = -v.z; gl_Position = projectionMatrix * v;
          float t = iExt.x; vec2 cell = vec2(mod(t, 4.), floor(t / 4. + .001)); vUv = (cell + position.xy * .98 + .5) / 4.; vC = iCol; vAdd = iExt.z; if (vAdd > .01) vC.rgb *= iExt.w; }`,
      fragmentShader: `uniform sampler2D map; uniform vec2 uRes; varying vec2 vUv; varying vec4 vC; varying float vAdd, vD, vLit, vSoft; varying vec3 vQ, vAmb, vR, vU, vW; ${LIGHT_GLSL} ${PART_SHADOW_GLSL}
        ${SOFT_GLSL}
        void main(){
          vec4 t = texture2D(map, vUv); float a = t.a * vC.a; if (a < .008) discard; vec3 c = vC.rgb, vSun = uSunCol * partShadow(vQ);
          if (vLit > .5) {
            vec2 nx = t.rg * 2. - 1.; vec3 back = normalize(cameraPosition - vW), N = normalize(vR * nx.x + vU * nx.y + back * sqrt(max(.05, 1. - dot(nx, nx)))); float mu = max(dot(-back, uSun), 0.);
            vec3 li = vSun * (clamp(dot(N, uSun) * .62 + .38, 0., 1.) * .8 + pow(mu, 5.) * (1. - t.b) * 1.8) + vAmb * (.62 + .38 * N.y) * (.55 + .45 * t.b);
            float h = smoothstep(.25, .95, t.b); vec3 fire = vC.rgb * mix(vec3(.05, .025, .02), vec3(1.5, 1.9, 2.6), h * h * h); c = mix(c * li, fire, vAdd); // inti api lebih panas
          } else if (vAdd < .5) c *= vSun * .55 + vAmb * .6;
          #ifdef SOFT
            float dz = sceneZ() - vD; if (vSoft > 0.) a *= clamp(dz / vSoft, 0., 1.); else if (dz < -.25 - vD * .012) discard;
          #endif
          if (vSoft > .4) a *= smoothstep(.8, 7., vD);
          c = mix(aerial(c, vW, cameraPosition), c, vAdd); gl_FragColor = vec4(c * a, a * (1. - vAdd)); }`,
    });
    const mesh = new THREE.Mesh(g, addGlass(mat));
    mesh.frustumCulled = false;
    mesh.renderOrder = 5;
    mesh.layers.set(LAYER.glass);
    this.group.add(mesh);

    const b = new MeshBuf();
    b.box(0, 0, 0, 1, 0.5, 0.75, 0xffffff, { ao: 1, tx: 0.8, tz: 0.9, shear: 0.1, tex: 'plain' });
    this.debrisMesh = new THREE.InstancedMesh(b.geometry(), MAT.solid, DEBRIS);
    this.debrisMesh.setColorAt(0, new THREE.Color(1, 1, 1));
    this.debrisMesh.count = 0;
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.layers.set(LAYER.dynamic);
    this.group.add(this.debrisMesh);

    this.spray = new Spray(Math.round(5200 * q.particles));
    this.group.add(this.spray.mesh);
  }

  private r(a: number, b: number): number { return this.rng.range(a, b); }
  private n(q: number): number { return Math.round(q * this.density); }

  spawn(s: Spec): void {
    const p: Part = {
      vx: 0, vy: 0, vz: 0, life: 0.5, age: 0, s0: 1, s1: s.s0 ?? 1, a: 1, add: 0, hot: 5, grav: 0, drag: 0, rot: 0, vr: 0, tile: this.rng.int(3), mode: 0,
      ax: 0, ay: 1, az: 0, delay: 0, ...s, c0: color(s.c0), c1: color(s.c1 ?? s.c0),
    };
    if (p.mode === 2 && p.life > 2) { this.flats.push(p); if (this.flats.length > 170) this.flats.shift(); return; }
    if (this.parts.length > MAX - 240) this.parts.splice(0, 20);
    this.parts.push(p);
  }

  private light(x: number, y: number, z: number, i: number, d: number, c: number, r = 30): void {
    const s = this.blasts[0].t <= this.blasts[1].t ? this.blasts[0] : this.blasts[1];
    Object.assign(s, { x, y: y + 1.5, z, t: d, d, i, r });
    s.c.copy(color(c));
  }

  /** Semburan air: lembaran tetes ke samping plus kabut halus. */
  splash(x: number, y: number, z: number, power: number, dx: number, dz: number, mud = 0): void {
    const n = this.n(10 + power * 26);
    for (let i = 0; i < n; i++) {
      const a = this.r(0, 6.28), s = this.r(0.25, 1) * power * 5.5;
      this.spray.emit(this.rng.next() < mud ? 'mud' : 'drop', x + Math.cos(a) * 0.5, y, z + Math.sin(a) * 0.5, Math.cos(a) * s * 0.7 + dx * this.r(0.1, 0.5), this.r(0.5, 1.25) * (2.4 + power * 5.5), Math.sin(a) * s * 0.7 + dz * this.r(0.1, 0.5), { size: this.r(0.6, 1.7) });
    }
    for (let i = 0; i < this.n(3 + power * 6); i++) { const a = this.r(0, 6.28), s = this.r(0.3, 1) * power * 3; this.spray.emit('mist', x, y + 0.1, z, Math.cos(a) * s + dx * 0.2, this.r(1, 2.6) * (0.6 + power), Math.sin(a) * s + dz * 0.2, { size: 0.7 + power * 0.8 }); }
  }
  sparks(x: number, y: number, z: number, n: number, speed: number, dx = 0, dy = 0, dz = 0): void {
    for (let i = 0; i < this.n(n); i++) this.spray.emit('spark', x, y, z, this.r(-1, 1) * speed + dx, this.r(-0.1, 1) * speed + dy, this.r(-1, 1) * speed + dz, { life: this.r(0.5, 1.5), size: this.r(0.7, 1.5) });
  }

  explosion(x: number, y: number, z: number, size: number, tint = 0xff8a1e): void {
    const k = size / 5, g = this.arena.terrain(x, z), water = Math.abs(z + 58.5) < 7.5 && y < WATER_Y + 1.6 && Math.abs(x) < 102;
    this.light(x, y, z, 34 * k, 0.42, tint, 26 * k);
    if (water) this.splash(x, WATER_Y, z, 2.2 * k, 0, 0);
    // 1. kilat
    this.spawn({ x, y: y + 0.4, z, s0: 4 * k, s1: 7 * k, life: 0.07, c0: 0xffe2b0, tile: TILE.star, add: 1, hot: 12, rot: this.r(0, 6) });
    this.spawn({ x, y: y + 0.4, z, s0: 6 * k, s1: 2 * k, life: 0.18, c0: 0xffa040, c1: 0xff4a10, tile: TILE.soft, add: 1, hot: 2.4 });
    // 2. bola api yang mendingin jadi asap
    for (let i = 0; i < this.n(14); i++) {
      const a = this.r(0, 6.28), u = this.r(0, 1), sp = this.r(2, 8) * k;
      this.spawn({ x: x + Math.sin(a) * 0.5 * k, y: y + this.r(0, 0.9) * k, z: z + Math.cos(a) * 0.5 * k, vx: Math.sin(a) * sp, vy: u * 6.5 * k, vz: Math.cos(a) * sp, drag: 3.4, s0: this.r(1, 1.9) * k, s1: this.r(2.4, 3.4) * k, life: this.r(0.28, 0.62), c0: i % 3 ? tint : 0xffb040, c1: 0x5a1204, add: 0.82, hot: 2.6, tile: TILE.flame, rot: this.r(0, 6), vr: this.r(-2.4, 2.4) });
    }
    // 3. asap tersinari matahari
    for (let i = 0; i < this.n(17); i++) {
      const a = this.r(0, 6.28), sp = this.r(0.8, 4.6) * k;
      this.spawn({ x, y: y + 0.5 * k, z, vx: Math.sin(a) * sp, vy: this.r(1.6, 5.4) * k, vz: Math.cos(a) * sp, drag: 1.7, grav: -0.5, s0: 1.3 * k, s1: this.r(3.6, 6) * k, life: this.r(1.5, 2.45), a: 0.82, c0: 0x4a423c, c1: 0x988f84, rot: this.r(0, 6), vr: this.r(-0.7, 0.7), delay: this.r(0.04, 0.2) });
    }
    // 4. percikan, tanah terlempar, serpihan
    this.sparks(x, y + 0.4, z, 34 * k, 15 * k, 0, 4);
    if (!water && y - g < 3) for (let i = 0; i < this.n(18 * k); i++) { const a = this.r(0, 6.28), s = this.r(2, 9) * k; this.spray.emit('mud', x, g + 0.2, z, Math.cos(a) * s, this.r(4, 12) * k, Math.sin(a) * s, { size: this.r(0.8, 2.2) }); }
    for (let i = 0; i < this.n(8); i++) this.debris(x, y + 0.5, z, [0x3a3a40, 0x6b4a2e, 0x8a8a90][i % 3], 10 * k);
    // 5. gelombang kejut dan bekas gosong
    if (y - g < 3 && !water) {
      for (let i = 0; i < this.n(10); i++) { const a = (i / 10) * 6.28; this.spray.emit('dust', x + Math.cos(a), g + 0.3, z + Math.sin(a), Math.cos(a) * 11 * k, 0.8, Math.sin(a) * 11 * k, { size: 1.5 * k }); }
      this.spawn({ x, y: g, z, mode: 2, tile: TILE.ring, s0: 1, s1: size * 2.6, life: 0.3, c0: 0xffe0b0, a: 0.6, add: 0.8, hot: 2 });
      this.spawn({ x, y: g, z, mode: 2, tile: TILE.crack, s0: size * 1.5, life: 16, c0: 0x0a0806, a: 0.88, rot: this.r(0, 6), ...this.normal(x, z) });
    }
  }

  /** Pecahan kaca yang berkilau. */
  shards(x: number, y: number, z: number, n: number, dx: number, dz: number): void {
    for (let i = 0; i < this.n(n); i++) this.debris(x + this.r(-0.3, 0.3), y + this.r(-0.2, 0.2), z + this.r(-0.3, 0.3), i & 1 ? 0xcfeef5 : 0x8fb6c4, 4, dx * 0.5, dz * 0.5, 0.2);
    for (let i = 0; i < this.n(n * 0.8); i++) this.spray.emit('drop', x, y, z, this.r(-3, 3) + dx * 0.5, this.r(1, 5), this.r(-3, 3) + dz * 0.5, { size: 0.6, color: 0xe8fbff });
  }

  /** Bangkai terbakar: api menjilat dan kolom asap hitam, makin lama makin padam. k = 1..0 */
  burn(x: number, y: number, z: number, size: number, k: number, dt: number): void {
    const on = (rate: number): boolean => this.rng.next() < rate * dt * this.density * (0.3 + k * 0.7);
    if (on(22)) this.spawn({ x: x + this.r(-0.5, 0.5) * size, y: y + this.r(-0.1, 0.5), z: z + this.r(-0.5, 0.5) * size, vx: this.r(-0.3, 0.3), vy: this.r(1.6, 3.2), vz: this.r(-0.3, 0.3), s0: this.r(0.6, 1.1) * size * (0.4 + k * 0.6), s1: 0.25, life: this.r(0.35, 0.6), c0: 0xffa030, c1: 0xff3a10, add: 0.95, hot: 2.8, tile: TILE.flame, rot: this.r(0, 6), vr: this.r(-2, 2) });
    if (on(13)) this.spawn({ x: x + this.r(-0.3, 0.3) * size, y: y + 0.7, z: z + this.r(-0.3, 0.3) * size, vx: this.r(0.2, 1), vy: this.r(2.4, 3.8), vz: this.r(-0.3, 0.3), drag: 0.25, s0: 0.6 * size, s1: this.r(2.2, 3.4) * size, life: this.r(1.8, 2.8), a: 0.66, c0: 0x1b1816, c1: 0x6a635c, rot: this.r(0, 6), vr: this.r(-0.6, 0.6) });
    if (on(9)) this.sparks(x, y + 0.4, z, 2, 2.2, 0, 3);
  }

  /** Bulu ayam beterbangan. */
  feathers(x: number, y: number, z: number, n: number): void {
    for (let k = 0; k < this.n(n); k++) this.spawn({ x: x + this.r(-0.3, 0.3), y: y + this.r(0, 0.4), z: z + this.r(-0.3, 0.3), vx: this.r(-2, 2), vy: this.r(1.5, 4), vz: this.r(-2, 2), drag: 2.6, grav: 1.6, s0: 0.2, s1: 0.14, life: 1.3, c0: k & 1 ? 0xf4efe0 : 0xb3441c, a: 0.95, tile: TILE.streak, rot: this.r(0, 6), vr: this.r(-5, 5) });
  }

  private normal(x: number, z: number): { ax: number; ay: number; az: number } {
    const e = 1, a = this.arena;
    return { ax: a.terrain(x - e, z) - a.terrain(x + e, z), ay: 2 * e, az: a.terrain(x, z - e) - a.terrain(x, z + e) };
  }

  /** Serpihan padat 3D: berputar, memantul, dan ikut membayangi. */
  debris(x: number, y: number, z: number, c: number, speed: number, dx = 0, dz = 0, size = 1): void {
    const a = this.r(0, 6.28), sp = this.r(0.3, 1) * speed;
    if (this.chunks.length >= DEBRIS) this.chunks.shift();
    this.chunks.push({ x, y, z, vx: Math.sin(a) * sp + dx, vy: this.r(0.4, 1.1) * speed, vz: Math.cos(a) * sp + dz, rx: this.r(0, 6), ry: this.r(0, 6), wx: this.r(-14, 14), wy: this.r(-9, 9), s: this.r(0.09, 0.3) * size, life: this.r(1.6, 3), c: color(c) });
  }

  handle(e: SimEvent, w: World, localId: number, camX: number, camZ: number): void {
    const near = Math.max(0, 1 - Math.hypot(e.x - camX, e.z - camZ) / 55), mine = e.a === localId;
    if (e.t === EV.shot) {
      const dx = e.x2 - e.x, dy = e.y2 - e.y, dz = e.z2 - e.z, l = Math.hypot(dx, dy, dz) || 1, s = Math.min(l, 16), o = this.r(0.1, 0.6) * Math.max(0, l - s), k = (o + s / 2) / l;
      this.spawn({ x: e.x + dx * k, y: e.y + dy * k, z: e.z + dz * k, mode: 1, ax: (dx / l) * s, ay: (dy / l) * s, az: (dz / l) * s, s0: 0.085, life: 0.05, c0: 0xffc860, tile: TILE.streak, add: 1, hot: 12 });
      this.spawn({ x: e.x, y: e.y, z: e.z, s0: 1, s1: 0.5, life: 0.045, c0: 0xffc060, tile: TILE.star, add: 1, hot: 12, rot: this.r(0, 6) });
      if (mine) this.light(e.x, e.y - 1, e.z, 5, 0.06, 0xffc060, 12);
      if (e.v > 0) { this.sparks(e.x2, e.y2, e.z2, 5, 5, 0, 2); if (this.rng.next() < 0.3) this.spray.emit('dust', e.x2, e.y2, e.z2, 0, 1, 0, { size: 0.6 }); }
    } else if (e.t === EV.launch) {
      for (let i = 0; i < 6; i++) this.spawn({ x: e.x, y: e.y, z: e.z, vx: this.r(-2, 2), vy: this.r(0, 2), vz: this.r(-2, 2), drag: 2, s0: 0.5, s1: 1.7, life: 0.8, a: 0.6, c0: 0xd8d2c8, c1: 0xb8b0a6, rot: this.r(0, 6) });
      if (e.b !== PROJ.mine) { this.spawn({ x: e.x, y: e.y, z: e.z, s0: 2.4, s1: 1, life: 0.08, c0: 0xffb850, tile: TILE.star, add: 1, hot: 14, rot: this.r(0, 6) }); this.sparks(e.x, e.y, e.z, 8, 5); }
    } else if (e.t === EV.explode) {
      this.explosion(e.x, e.y, e.z, e.v, e.b === PROJ.durian ? 0xc8d02a : e.b === PROJ.mine ? 0x7fd84a : 0xff8a1e);
      if (e.b === PROJ.rooster) for (let i = 0; i < this.n(26); i++) { const a = this.r(0, 6.28), s = this.r(1, 6); this.spawn({ x: e.x, y: e.y + 0.5, z: e.z, vx: Math.sin(a) * s, vy: this.r(2, 7), vz: Math.cos(a) * s, drag: 2.2, grav: 1.6, s0: this.r(0.14, 0.34), life: this.r(1.2, 2.4), a: 1, c0: [0xb3441c, 0xe08a1e, 0xfff2dc, 0x1f6b3a][i % 4], tile: TILE.streak, rot: this.r(0, 6), vr: this.r(-7, 7) }); }
      if (e.b === PROJ.durian) for (let i = 0; i < 10; i++) this.debris(e.x, e.y + 0.4, e.z, i & 1 ? 0xa89a2e : 0xffe68a, 9);
      this.trauma = Math.max(this.trauma, near * Math.min(0.75, e.v / 9));
    } else if (e.t === EV.hit) {
      if (mine) this.trauma = Math.max(this.trauma, Math.min(0.5, e.v / 40));
      if (e.v > 4) { this.sparks(e.x, e.y + 0.5, e.z, 10, 7, 0, 3); for (let i = 0; i < 4; i++) this.debris(e.x, e.y + 0.5, e.z, 0x9a9aa2, 6); }
    } else if (e.t === EV.kill) {
      this.explosion(e.x, e.y, e.z, 9);
      for (let i = 0; i < this.n(16); i++) { const a = this.r(0, 6.28), s = this.r(3, 9); this.spawn({ x: e.x + Math.sin(a) * 1.4, y: e.y + this.r(0, 1.2), z: e.z + Math.cos(a) * 1.4, vx: Math.sin(a) * s, vy: this.r(2, 8), vz: Math.cos(a) * s, drag: 2.6, s0: this.r(1.6, 2.6), s1: this.r(3.4, 5), life: this.r(0.4, 0.85), c0: i % 3 ? 0xff8a1e : 0xffc050, c1: 0x5a1204, add: 0.88, hot: 3, tile: TILE.flame, rot: this.r(0, 6), vr: this.r(-2, 2), delay: this.r(0, 0.09) }); }
      this.spawn({ x: e.x, y: e.y + 1, z: e.z, s0: 9, s1: 4, life: 0.3, c0: 0xffb050, c1: 0xff4a10, tile: TILE.soft, add: 1, hot: 5, delay: 0.06 });
      for (let i = 0; i < 20; i++) this.debris(e.x, e.y + 0.6, e.z, [0xd7263d, 0xffc914, 0x2a2a30, 0xc9ccd2][i % 4], 13, e.x2 * 0.3, e.z2 * 0.3);
      if (e.b === localId) this.trauma = 1;
      else this.trauma = Math.max(this.trauma, near * 0.7);
    } else if (e.t === EV.smash) {
      const p = this.arena.props[e.a | (e.b << 8)];
      if (!p) return;
      const cols: Record<string, number[]> = { stall: [0xd7263d, 0xa8743e, 0xffc914, 0x86b84a], warung: [0x9a6a3c, 0x1f4e9e, 0xd9b06a], cart: [0x17a05e, 0xf4efe0, 0x1f6fd1], pole: [0xa9a59c, 0x5f4026], palm: [0x6da33c, 0x8c6d47], cone: [0xff6a1a, 0xffffff], motor: [0xc8202f, 0x24262b, 0xc9ccd2], pagar: [0xd6b45a, 0xb8953f], kursi: [0xd7263d, 0x1f6fd1, 0xf4f4f0], tong: [0x17855a, 0x8a8a90, 0xe9e6dc], jemuran: [0xf4f4f0, 0xd7263d, 0x1f6fd1], umbul: [0xd7263d, 0xffc914], drum: [0xd7263d], pump: [0xf0f2f4, 0xd7263d] };
      const list = cols[p.kind] ?? [0x8a8a90], big = p.kind === 'stall' || p.kind === 'warung', n = this.n(big ? 16 : 8);
      for (let k = 0; k < n; k++) this.debris(e.x + this.r(-p.hx, p.hx), e.y + this.r(0, 1.6), e.z + this.r(-p.hz, p.hz), list[k % list.length], 5 + e.v * 0.3, e.x2 * 0.45, e.z2 * 0.45);
      for (let k = 0; k < this.n(big ? 12 : 5); k++) this.spray.emit('dust', e.x + this.r(-1, 1) * p.hx, e.y, e.z + this.r(-1, 1) * p.hz, e.x2 * 0.3 + this.r(-2, 2), 1.6, e.z2 * 0.3 + this.r(-2, 2), { size: 1.4 });
      if (big) for (let k = 0; k < this.n(26); k++) this.spray.emit('mud', e.x + this.r(-2, 2), e.y + 0.6, e.z + this.r(-1, 1), e.x2 * 0.5 + this.r(-4, 4), this.r(3, 9), e.z2 * 0.5 + this.r(-4, 4), { color: list[2] ?? list[0], size: 1.5 });
      this.trauma = Math.max(this.trauma, near * near * 0.28);
    } else if (e.t === EV.civ) {
      if (e.b === 1) this.sparks(e.x, e.y, e.z, this.n(3 + e.v * 0.4), 4, (e.x2 - e.x) * 0.5, 1, (e.z2 - e.z) * 0.5);
      else if (e.b === 0 && Math.round(e.v) % 8 === 2) { this.sparks(e.x, e.y, e.z, this.n(14), 6, e.x2 * 0.4, 2, e.z2 * 0.4); for (let k = 0; k < this.n(8); k++) this.spray.emit('dust', e.x + this.r(-1, 1), e.y - 0.4, e.z + this.r(-1, 1), e.x2 * 0.3 + this.r(-2, 2), 1.4, e.z2 * 0.3 + this.r(-2, 2), { size: 1.3 }); }
    } else if (e.t === EV.telolet) {
      for (let k = 0; k < 4; k++) this.spawn({ x: e.x, y: e.y - 0.6, z: e.z, mode: 2, tile: TILE.ring, s0: 3, s1: e.v * 2, life: 0.55, c0: k & 1 ? 0xffc914 : 0xffffff, add: 1, hot: 3, a: 0.9, delay: k * 0.09 });
      for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.28; this.spawn({ x: e.x, y: e.y + 2, z: e.z, vx: Math.sin(a) * 15, vy: this.r(2, 6), vz: Math.cos(a) * 15, drag: 1.5, grav: 3, s0: 1.3, s1: 0.8, life: 1.1, c0: [0xffc914, 0xff5a8a, 0x6de0ff][k % 3], tile: TILE.note, add: 0.8, hot: 2, rot: this.r(-0.4, 0.4), vr: this.r(-2, 2) }); }
      for (let k = 0; k < this.n(40); k++) { const a = this.r(0, 6.28); this.spray.emit('dust', e.x + Math.cos(a) * 3, e.y - 1, e.z + Math.sin(a) * 3, Math.cos(a) * 20, 0.6, Math.sin(a) * 20, { size: 1.3 }); }
      this.trauma = Math.max(this.trauma, near * 0.7);
    } else if (e.t === EV.pickup) {
      const c = PICKUP_COLORS[e.b] ?? 0xffffff;
      this.spawn({ x: e.x, y: e.y - 0.5, z: e.z, mode: 2, tile: TILE.ring, s0: 5, s1: 1, life: 0.3, c0: c, add: 1, hot: 3 });
      for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.28; this.spawn({ x: e.x + Math.sin(a) * 1.4, y: e.y, z: e.z + Math.cos(a) * 1.4, vy: this.r(3, 7), grav: 6, s0: 0.3, s1: 0.08, life: 0.6, c0: c, tile: TILE.star, add: 1, hot: 5, vr: 5 }); }
    } else if (e.t === EV.scrap) {
      for (let k = 0; k < 7; k++) { const a = this.r(0, 6.28); this.spawn({ x: e.x, y: e.y + 0.4, z: e.z, vx: Math.sin(a) * 2.5, vy: this.r(2, 5), vz: Math.cos(a) * 2.5, grav: 7, s0: 0.26, s1: 0.05, life: 0.45, c0: 0xffd34a, tile: TILE.star, add: 1, hot: 6, vr: 6 }); }
    } else if (e.t === EV.fling) {
      for (let k = 0; k < 3; k++) this.spawn({ x: e.x, y: e.y - 0.6, z: e.z, mode: 2, tile: TILE.ring, s0: 2, s1: e.v * 2.2, life: 0.45, c0: [0xff5a8a, 0xffc914, 0x6de0ff][k], add: 1, hot: 4, a: 0.9, delay: k * 0.07 });
      for (let k = 0; k < this.n(60); k++) { const a = this.r(0, 6.28); this.spray.emit('dust', e.x + Math.cos(a) * 2, e.y - 0.8, e.z + Math.sin(a) * 2, Math.cos(a) * 18, 1, Math.sin(a) * 18, { size: 1.4 }); }
      this.trauma = Math.max(this.trauma, near * 0.6);
    } else if (e.t === EV.respawn) {
      for (let k = 0; k < 3; k++) this.spawn({ x: e.x, y: e.y - 0.6, z: e.z, mode: 2, tile: TILE.ring, s0: 8, s1: 1.5, life: 0.5, c0: 0x8fe9ff, add: 1, hot: 3, delay: k * 0.12 });
    } else if (e.t === EV.land) {
      const n = this.n(4 + e.v * 0.8);
      for (let k = 0; k < n; k++) { const a = (k / n) * 6.28; this.spray.emit('dust', e.x + Math.sin(a) * 1.3, e.y - 0.9, e.z + Math.cos(a) * 1.3, Math.sin(a) * 5, 0.8, Math.cos(a) * 5, { size: 1.1 }); }
      if (mine) this.trauma = Math.max(this.trauma, Math.min(0.5, e.v / 30));
    } else if (e.t === EV.clang) {
      this.sparks(e.x, e.y, e.z, 8 + e.v * 1.4, 8, 0, 2);
      if (mine || e.b === localId) this.trauma = Math.max(this.trauma, Math.min(0.55, e.v / 32));
    }
    void w;
  }

  /** Efek berkelanjutan: cipratan, debu, lumpur, asap rusak, turbo, jejak roket. */
  ambient(w: World, poses: readonly { p: { x: number; y: number; z: number } }[], camX: number, camZ: number, dt: number): void {
    this.tick += dt;
    const every = (rate: number): boolean => this.rng.next() < rate * dt * this.density;
    const times = (rate: number): number => { const k = rate * dt * this.density; return Math.floor(k) + (this.rng.next() < k % 1 ? 1 : 0); };
    for (const v of w.vehicles) {
      if (!v.active || !v.alive) continue;
      const p = poses[v.id].p;
      if (Math.hypot(p.x - camX, p.z - camZ) > 85) continue;
      const d = v.def, sp = Math.hypot(v.v.x, v.v.z);
      const fx = v.q.x * v.q.z * 2 + v.q.w * v.q.y * 2, fz = 1 - 2 * (v.q.x * v.q.x + v.q.y * v.q.y), rx = -fz, rz = fx;
      const by = p.y - d.ride, zone = this.arena.zone(p.x, p.z), gnd = v.grounded > 1;
      // --- air kali ---
      const inWater = zone === 'river' && by < WATER_Y + 0.15 && Math.abs(p.x) < 102;
      if (inWater && !this.wet.get(v.id) && sp > 3) { this.splash(p.x + fx * d.hl, WATER_Y, p.z + fz * d.hl, Math.min(2, 0.6 + sp / 14), v.v.x, v.v.z); for (const s of [-1, 1]) this.splash(p.x + rx * s * d.hw, WATER_Y, p.z + rz * s * d.hw, Math.min(1.5, sp / 14), v.v.x + rx * s * 6, v.v.z + rz * s * 6); }
      this.wet.set(v.id, inWater);
      for (const wz of [d.wheelF, d.wheelB]) for (const s of [-1, 1]) {
        const x = p.x + fx * wz + rx * s * d.hw, z = p.z + fz * wz + rz * s * d.hw;
        let power = 0, y = by + 0.1, mud = 0;
        if (inWater) { power = Math.min(1.6, sp / 15); y = WATER_Y + 0.05; }
        else if (gnd && sp > 3.5) {
          const zn = this.arena.zone(x, z);
          if (zn === 'sawah') { power = Math.min(1.1, sp / 20); mud = 0.55; } else { const q = puddleAt(this.puddles, x, z); if (q > 0.42) power = Math.min(1.5, sp / 15) * Math.min(1, q * 1.3); }
        }
        // tirai air menyembur keluar dari tiap roda
        for (let i = times(power * 260); i > 0; i--) {
          const out = this.r(0.35, 1) * (2.5 + sp * 0.3), back = this.r(-0.15, 0.55);
          this.spray.emit(this.rng.next() < mud ? 'mud' : 'drop', x + this.r(-0.15, 0.15), y, z + this.r(-0.15, 0.15), rx * s * out + v.v.x * back, this.r(0.35, 1) * (1.6 + sp * 0.26), rz * s * out + v.v.z * back, { size: this.r(0.5, 1.8) });
        }
        for (let i = times(power * 26); i > 0; i--) this.spray.emit('mist', x, y + 0.15, z, rx * s * (1.5 + sp * 0.14) + v.v.x * 0.35, 0.8 + sp * 0.09, rz * s * (1.5 + sp * 0.14) + v.v.z * 0.35, { size: 0.75 + power * 0.5, color: mud ? 0xb9a98a : undefined });
        if (power > 0 || wz === d.wheelF || !gnd) continue;
        // --- kering: debu, gumpalan tanah, asap ban, bekas selip ---
        const loose = zone === 'dirt' || zone === 'grass' || zone === 'sawah' || zone === 'river', slide = v.slip > 4;
        if (loose && sp > 5) {
          const c = zone === 'grass' ? 0xa08a5c : 0xc4a171;
          for (let i = times((sp > 9 ? 9 : 4) + v.slip * 1.5); i > 0; i--) this.spray.emit('dust', x, by + 0.2, z, v.v.x * 0.22 + this.r(-1, 1), this.r(0.5, 1.6), v.v.z * 0.22 + this.r(-1, 1), { size: this.r(0.8, 1.5), color: c });
          for (let i = times(8 + v.slip * 5 + (v.turboOn ? 26 : 0)); i > 0; i--) this.spray.emit('mud', x, by + 0.1, z, v.v.x * 0.5 - fx * this.r(1, 5) + this.r(-1.5, 1.5), this.r(1.5, 5.5), v.v.z * 0.5 - fz * this.r(1, 5) + this.r(-1.5, 1.5), { size: this.r(0.5, 1.4), color: zone === 'grass' && this.rng.next() < 0.5 ? 0x5c7a2c : 0x5a3d22 });
        } else if (slide && every(20)) this.spawn({ x, y: by + 0.2, z, vx: v.v.x * 0.15, vy: 0.8, vz: v.v.z * 0.15, drag: 1.4, s0: 0.5, s1: this.r(1.8, 3), life: 1.1, a: 0.42, c0: 0xdad6d0, rot: this.r(0, 6), vr: this.r(-1, 1) });
        if (slide && !loose && sp > 5) {
          const key = v.id * 2 + (s > 0 ? 1 : 0), last = this.skid.get(key);
          if (!last || Math.hypot(last[0] - x, last[1] - z) > 0.55) { this.skid.set(key, [x, z]); this.spawn({ x, y: by + 0.01, z, mode: 2, tile: TILE.skid, s0: 0.72, life: 12, a: 0.6, c0: 0x08080a, rot: -Math.atan2(v.v.x, v.v.z), ...this.normal(x, z) }); }
        }
      }
      const hurt = v.hp / d.hp, ex = p.x + fx * d.hl * 0.6, ez = p.z + fz * d.hl * 0.6;
      if (hurt < 0.5 && every(hurt < 0.25 ? 26 : 11)) {
        this.spawn({ x: ex, y: p.y + d.hh * 0.6, z: ez, vy: 2.6, vx: v.v.x * 0.35 + this.r(-0.6, 0.6), vz: v.v.z * 0.35 + this.r(-0.6, 0.6), s0: 0.45, s1: 2.3, life: 1.5, a: 0.62, drag: 0.6, c0: hurt < 0.25 ? 0x161413 : 0x6d6864, c1: 0x8a8480, rot: this.r(0, 6), vr: this.r(-1, 1) });
        if (hurt < 0.25) { this.spawn({ x: ex, y: p.y + d.hh * 0.5, z: ez, vx: v.v.x * 0.7, vz: v.v.z * 0.7, vy: 2.2, s0: 0.9, s1: 0.3, life: 0.32, c0: 0xffa030, c1: 0xff3a10, add: 0.95, hot: 3, tile: TILE.flame, rot: this.r(0, 6) }); if (every(300)) this.sparks(ex, p.y + d.hh * 0.5, ez, 2, 3); }
      }
      if (v.turboOn) for (const s of [-0.4, 0.4]) { const bx = p.x - fx * d.hl, bz = p.z - fz * d.hl; this.spawn({ x: bx + fz * s, y: by + 0.5, z: bz - fx * s, vx: -fx * 5 + v.v.x * 0.7, vy: this.r(0, 0.6), vz: -fz * 5 + v.v.z * 0.7, s0: 0.8, s1: 0.12, life: 0.15, c0: 0xffd070, c1: 0xff4a10, add: 1, hot: 9, tile: TILE.flame, rot: this.r(0, 6) }); if (every(70)) this.spray.emit('spark', bx + fz * s, by + 0.45, bz - fx * s, v.v.x * 0.5 - fx * 4 + this.r(-1, 1), this.r(0, 2), v.v.z * 0.5 - fz * 4 + this.r(-1, 1)); }
      if (v.vortexT > 0) {
        // komidi putar: pita not dan debu berputar tersedot ke tengah
        for (let i = times(34); i > 0; i--) { const a = this.tick * 5 + this.r(0, 6.28), q = this.r(4, 13), s = 9 + q * 0.9; this.spawn({ x: p.x + Math.sin(a) * q, y: by + this.r(0.3, 3.4), z: p.z + Math.cos(a) * q, vx: -Math.sin(a) * 7 + Math.cos(a) * s, vy: this.r(0, 1.4), vz: -Math.cos(a) * 7 - Math.sin(a) * s, drag: 0.4, s0: this.r(0.5, 1), s1: 0.2, life: 0.6, c0: [0xffc914, 0xff5a8a, 0x6de0ff, 0xffffff][i & 3], tile: i % 3 ? TILE.star : TILE.note, add: 0.9, hot: 3, vr: 6 }); }
        for (let i = times(60); i > 0; i--) { const a = this.r(0, 6.28), q = this.r(5, 14); this.spray.emit('dust', p.x + Math.sin(a) * q, by + 0.2, p.z + Math.cos(a) * q, -Math.sin(a) * 6 + Math.cos(a) * 9, 0.6, -Math.cos(a) * 6 - Math.sin(a) * 9, { size: 1.1 }); }
        if (every(7)) this.spawn({ x: p.x, y: by + 0.1, z: p.z, mode: 2, tile: TILE.ring, s0: 26, s1: 3, life: 0.5, c0: [0xffc914, 0xff5a8a, 0x6de0ff][this.rng.int(3)], add: 1, hot: 2.5, a: 0.7 });
      }
      if (v.slowT > 0 && every(8)) this.spawn({ x: p.x, y: p.y + d.hh + 0.6, z: p.z, vy: 1.2, s0: 0.5, life: 0.6, c0: 0xffffff, tile: TILE.star, add: 1, hot: 3, vr: 6 });
    }
    for (const p of w.projectiles) {
      const x = p.p.x, y = p.p.y, z = p.p.z;
      if (Math.hypot(x - camX, z - camZ) > 120) continue;
      if (p.type === PROJ.rocket || p.type === PROJ.homing) {
        const l = p.v.len() || 1, bx = x - p.v.x / l, bz = z - p.v.z / l, yb = y - p.v.y / l;
        this.spawn({ x: bx, y: yb, z: bz, s0: 0.95, s1: 0.2, life: 0.08, c0: 0xffd880, c1: 0xff6a10, add: 1, hot: 12, tile: TILE.flame, rot: this.r(0, 6) });
        if (every(90)) this.spawn({ x: bx, y: yb, z: bz, vx: this.r(-0.5, 0.5), vy: this.r(0, 0.8), vz: this.r(-0.5, 0.5), s0: 0.35, s1: 1.5, life: 1.2, a: 0.55, c0: 0xe8e2d8, c1: 0xbab2a8, rot: this.r(0, 6), vr: this.r(-1, 1) });
        for (let i = times(110); i > 0; i--) this.spray.emit('spark', bx, yb, bz, -p.v.x * 0.12 + this.r(-2, 2), this.r(-1, 2), -p.v.z * 0.12 + this.r(-2, 2));
      } else if (p.type === PROJ.smoke) {
        if (every(9)) this.spawn({ x: x + this.r(-1.5, 1.5), y: y + this.r(-0.2, 1), z: z + this.r(-1.5, 1.5), vy: 0.6, s0: 1.5, s1: 4.2, life: 1.7, a: 0.55, c0: 0x24231f, c1: 0x58554a, rot: this.r(0, 6), vr: this.r(-0.6, 0.6) });
      } else if (p.type === PROJ.tire) { if (every(40)) this.spawn({ x, y, z, s0: 1, s1: 0.2, life: 0.35, c0: 0xffa030, c1: 0xff3a10, add: 1, hot: 6, tile: TILE.flame }); for (let i = times(60); i > 0; i--) this.spray.emit('spark', x, y - 0.4, z, -p.v.x * 0.2 + this.r(-2, 2), this.r(1, 5), -p.v.z * 0.2 + this.r(-2, 2)); }
      else if (p.type === PROJ.mine && Math.sin(this.tick * 9 + p.id) > 0.75) this.immediate(x, y + 0.75, z, 0.9, 0xff2020, 0.9, TILE.soft, 0, 1, 8);
      else if (p.type === PROJ.durian) this.immediate(x, this.arena.terrain(x, z), z, 2.4, 0x101010, 0.5, TILE.soft, 2, 0);
    }
  }

  private now: Part[] = [];
  /** Sprite satu frame (bayangan bulat, kilau kotak, lampu ranjau). */
  immediate(x: number, y: number, z: number, size: number, c: number, a: number, tile: number, mode: 0 | 2, add: number, hot = 3, n?: { ax: number; ay: number; az: number }): void {
    this.now.push({ x, y, z, vx: 0, vy: 0, vz: 0, life: 1, age: 0, s0: size, s1: size, c0: color(c), c1: color(c), a, add, hot, grav: 0, drag: 0, rot: 0, vr: 0, tile, mode, ax: n?.ax ?? 0, ay: n?.ay ?? 1, az: n?.az ?? 0, delay: 0 });
  }
  shadow(x: number, z: number, y: number, size: number): void {
    const g = this.arena.ground(x, z, y + 0.5), n = { ax: this.arena.gn.x, ay: this.arena.gn.y, az: this.arena.gn.z };
    this.immediate(x, g, z, size, 0x000000, Math.max(0, 0.5 - (y - g) * 0.05), TILE.soft, 2, 0, 1, n);
  }
  glow(x: number, y: number, z: number, size: number, c: number): void { this.immediate(x, y, z, size, c, 0.55, TILE.ring, 2, 1, 2.2); }

  update(dt: number): void {
    const P = U.uLp.value as THREE.Vector4[], L = U.uLc.value as THREE.Vector3[];
    this.blasts.forEach((b, i) => { b.t = Math.max(0, b.t - dt); const k = b.i * (b.t / b.d) ** 2; P[i].set(b.x, b.y, b.z, b.t > 0 ? b.r : 0); L[i].set(b.c.r * k, b.c.g * k, b.c.b * k); });
    this.spray.update(dt);
    let n = 0;
    const write = (p: Part): void => {
      if (n >= MAX) return;
      const k = Math.min(1, p.age / p.life), i = n * 4;
      this.pos[i] = p.x; this.pos[i + 1] = p.y; this.pos[i + 2] = p.z; this.pos[i + 3] = p.s0 + (p.s1 - p.s0) * (1 - (1 - k) * (1 - k));
      this.axis[i] = p.ax; this.axis[i + 1] = p.ay; this.axis[i + 2] = p.az; this.axis[i + 3] = p.mode;
      this.col[i] = p.c0.r + (p.c1.r - p.c0.r) * k; this.col[i + 1] = p.c0.g + (p.c1.g - p.c0.g) * k; this.col[i + 2] = p.c0.b + (p.c1.b - p.c0.b) * k;
      this.col[i + 3] = p.a * (p.life > 2.5 ? Math.min(1, (1 - k) * 3) : Math.min(1, k * 9 + (p.add > 0.5 ? 1 : 0.2)) * (k < 0.4 ? 1 : ((1 - k) / 0.6) ** 1.2));
      this.ext[i] = p.tile; this.ext[i + 1] = p.rot; this.ext[i + 2] = p.add; this.ext[i + 3] = p.hot * (p.add > 0.5 ? 1 - 0.6 * k : 1);
      n++;
    };
    const live = (p: Part): boolean => {
      if (p.delay > 0) { p.delay -= dt; return true; }
      p.age += dt;
      if (p.age >= p.life) return false;
      p.vy -= p.grav * dt;
      const d = p.drag ? Math.exp(-p.drag * dt) : 1;
      p.vx *= d; p.vy *= d; p.vz *= d;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.vr * dt;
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
    for (const a of this.attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; }

    // serpihan padat
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3();
    this.chunks = this.chunks.filter((c) => {
      c.life -= dt; c.vy -= 22 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.rx += c.wx * dt; c.ry += c.wy * dt;
      const g = this.arena.terrain(c.x, c.z) + c.s * 0.22;
      if (c.y < g) { c.y = g; c.vy *= -0.38; c.vx *= 0.6; c.vz *= 0.6; c.wx *= 0.5; c.wy *= 0.5; if (Math.abs(c.vy) < 0.8) { c.vy = 0; c.wx = c.wy = 0; c.rx = Math.round(c.rx / Math.PI) * Math.PI; } }
      return c.life > 0;
    });
    this.chunks.forEach((c, i) => { const k = c.s * Math.min(1, c.life * 3); M.compose(v.set(c.x, c.y, c.z), q.setFromEuler(e.set(c.rx, c.ry, 0)), s.set(k, k, k)); this.debrisMesh.setMatrixAt(i, M); this.debrisMesh.setColorAt(i, c.c); });
    this.debrisMesh.count = this.chunks.length;
    if (this.chunks.length) { this.debrisMesh.instanceMatrix.needsUpdate = true; this.debrisMesh.instanceColor!.needsUpdate = true; }
  }
  clear(): void { this.parts.length = this.flats.length = this.now.length = this.chunks.length = 0; this.spray.clear(); this.wet.clear(); this.skid.clear(); }
}
