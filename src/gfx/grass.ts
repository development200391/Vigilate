import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { Rng } from '../core/math';
import { ENV_GLSL, LIGHT_GLSL } from './chunks';
import { envDef, U } from './lit';
import type { Quality } from './quality';
import { LAYER } from './shadow';

const CH = 18; // lebar petak
const HALF = 117;

/** Satu rumpun: beberapa helai melengkung. Digandakan puluhan ribu kali lewat GPU instancing. */
function clump(blades: number, tall: number, spread: number, width: number, seed: number): THREE.BufferGeometry {
  const r = new Rng(seed), pos: number[] = [], nor: number[] = [], h: number[] = [], idx: number[] = [];
  for (let b = 0; b < blades; b++) {
    const a = r.range(0, 6.28), d = Math.sqrt(r.next()) * spread, x = Math.cos(a) * d, z = Math.sin(a) * d, yaw = r.range(0, 6.28), lean = r.range(0.15, 0.6), H = tall * r.range(0.6, 1.1), w = width * r.range(0.7, 1.2);
    const sx = Math.cos(yaw), sz = Math.sin(yaw), fx = -sz, fz = sx, base = pos.length / 3;
    for (const [t, k] of [[0, 1], [0.5, 0.72], [1, 0]] as const) {
      const bend = t * t * lean * H, y = H * (t - 0.12 * t * t);
      for (const s of k > 0 ? [-1, 1] : [0]) {
        pos.push(x + sx * s * w * k + fx * bend, y, z + sz * s * w * k + fz * bend);
        nor.push(-fx * 0.8 + sx * s * 0.5, 0.55 + t * 0.3, -fz * 0.8 + sz * s * 0.5);
        h.push(t);
      }
    }
    idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2, base + 2, base + 3, base + 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('h', new THREE.Float32BufferAttribute(h, 1));
  g.setIndex(idx);
  return g;
}

interface Chunk { mesh: THREE.Mesh; geo: THREE.InstancedBufferGeometry; x: number; z: number; n: number; range: number }

export class Grass {
  readonly group = new THREE.Group();
  drawn = 0;
  private chunks: Chunk[] = [];
  private mats: THREE.ShaderMaterial[] = [];

  constructor(private arena: Arena, private q: Quality) {
    const mk = (rice: boolean): THREE.ShaderMaterial => {
      const m = new THREE.ShaderMaterial({
        name: rice ? 'padi' : 'rumput', side: THREE.DoubleSide, defines: { ...envDef(), ...(rice ? { RICE: '' } : {}), ...(q.lights ? { LIGHTS: '' } : {}) },
        uniforms: { ...U, uRange: { value: q.grassRange * (rice ? 1.35 : 1) } },
        vertexShader: `attribute vec4 iA, iB; attribute float h; varying vec3 vP, vN, vC; varying float vH; uniform float uTime, uRange; uniform vec4 uCars[6]; uniform sampler2D uNoise;
          void main(){
            float c = cos(iA.w), s = sin(iA.w); mat2 R = mat2(c, -s, s, c); vec3 p = position; p.xz = R * p.xz; vec3 n = normal; n.xz = R * n.xz;
            float d = distance(iA.xyz, cameraPosition), k = iB.x * (1. - smoothstep(uRange * .72, uRange, d)); p *= vec3(mix(1., 1.9, smoothstep(12., uRange, d)), 1., mix(1., 1.9, smoothstep(12., uRange, d))) * k;
            vec3 w = iA.xyz + p; float q = h * h * k;
            float g1 = textureLod(uNoise, iA.xz * .012 - uTime * vec2(.021, .013), 0.).r; // hembusan angin yang berjalan
            float a = uTime * 2.3 + iA.x * .4 + iA.z * .3; w.xz += vec2(.9, .45) * q * (g1 * 1.5 - .5 + sin(a) * .12) * .55;
            for (int i = 0; i < 6; i++) { vec2 v = iA.xz - uCars[i].xz; float l = length(v), r = uCars[i].w < 0. ? 0. : 2.3; if (l > r || abs(uCars[i].y - iA.y) > 3.) continue;
              float f = smoothstep(r, r * .45, l); w.xz += v / max(l, .05) * f * h * .5 * k; w.y -= p.y * f * .82; } // rebah dilindas
            vP = w; vH = h; vN = normalize(mix(n, vec3(0., 1., 0.), .55)); vC = iB.yzw; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
        fragmentShader: `varying vec3 vP, vN, vC; varying float vH; ${LIGHT_GLSL} ${ENV_GLSL}
          void main(){ vec3 V = normalize(cameraPosition - vP), N = normalize(vN); if (dot(N, V) < -.2) N = normalize(N + V * .6);
            vec3 alb = vC * mix(.42, 1.12, vH);
            #ifdef RICE
              alb = mix(alb, vec3(.42, .3, .07), smoothstep(.7, 1., vH) * .6);
            #endif
            float sh = sunShadow(vP, vec3(0., 1., 0.)), op = skyOpen(vP + vec3(0., .3, 0.)), ao = mix(.3, 1., vH) * op;
            vec3 c = alb * uSunCol * sh * clamp(dot(N, uSun) * .75 + .25, 0., 1.) * mix(.45, 1., vH);
            float back = pow(clamp(dot(V, -normalize(uSun + N * .3)), 0., 1.), 3.) * 1.7 + .2; c += alb * vec3(1.5, 1.35, .55) * uSunCol * sh * back * vH * .62;
            c += alb * envAt(N, 1.) * ao + alb * blastLight(vP, N);
            vec3 H = normalize(uSun + V); c += uSunCol * sh * pow(clamp(dot(N, H), 0., 1.), 26.) * .05 * vH;
            if (uDebugG == 1) c = alb; else if (uDebugG == 2) c = N * .25 + .25; else if (uDebugG == 3) c = vec3(.6); else if (uDebugG == 4) c = vec3(ao * ao); else if (uDebugG == 5) c = vec3(sh); else if (uDebugG == 6) c = alb * vec3(1.5, 1.35, .55) * uSunCol * sh * back * vH * .62; else c = aerial(c, vP, cameraPosition);
            gl_FragColor = vec4(c, 1.); }`.replace('void main(){ vec3 V', 'uniform int uDebug;\n#define uDebugG uDebug\nvoid main(){ vec3 V'),
      });
      this.mats.push(m);
      return m;
    };
    const grass = mk(false), rice = mk(true);
    const few = q.grass < 1;
    this.fill(clump(few ? 6 : 10, 0.46, 0.44, 0.036, 3), grass, q.grass, false);
    this.fill(clump(few ? 7 : 11, 0.82, 0.16, 0.026, 9), rice, Math.min(4.4, 1.6 + q.grass * 0.7), true);
  }

  private fill(base: THREE.BufferGeometry, mat: THREE.Material, density: number, rice: boolean): void {
    const a = this.arena, rng = new Rng(rice ? 71 : 70);
    const blocked = (x: number, z: number): boolean => a.near(x, z).some((i) => {
      const p = a.props[i];
      if (p.ghost || p.y > a.terrain(x, z) + 1 || p.kind === 'tree' || p.kind === 'palm') return false;
      const dx = x - p.x, dz = z - p.z;
      return Math.abs(dx * p.cos - dz * p.sin) < p.hx + 0.1 && Math.abs(dx * p.sin + dz * p.cos) < p.hz + 0.1;
    });
    for (let cz = -HALF; cz < HALF; cz += CH) for (let cx = -HALF; cx < HALF; cx += CH) {
      const A: number[] = [], B: number[] = [];
      const n = Math.round(CH * CH * density);
      for (let k = 0; k < n; k++) {
        const x = cx + rng.next() * CH, z = cz + rng.next() * CH, zn = a.zone(x, z), m = Math.max(Math.abs(x), Math.abs(z));
        if (m > HALF) continue;
        const dike = zn === 'sawah' && ((x - 36) % 9 < 1.6 || (z - 30) % 15 < 1.6);
        let s = 1;
        if (rice) { if (zn !== 'sawah' || dike) continue; } else {
          if (zn === 'sawah' ? !dike : zn === 'river' ? a.terrain(x, z) < -0.7 : zn === 'dirt' ? rng.next() > 0.16 : zn !== 'grass') continue;
          if (zn === 'dirt' || zn === 'river') s = 0.75;
          // makin pendek di dekat jalan
          for (const [dx, dz] of [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]]) { const q = a.zone(x + dx, z + dz); if (q === 'road' || q === 'paving' || q === 'concrete') s *= 0.62; }
          s *= 0.62 + 0.75 * (0.5 + 0.5 * Math.sin(x * 0.11 + 2) * Math.cos(z * 0.093)) + rng.range(-0.12, 0.2);
        }
        if (blocked(x, z)) continue;
        const px = rice ? Math.round(x / 0.42) * 0.42 + rng.range(-0.05, 0.05) : x, pz = rice ? Math.round(z / 0.34) * 0.34 + rng.range(-0.05, 0.05) : z;
        A.push(px, a.terrain(px, pz) - 0.03, pz, rng.range(0, 6.28));
        const dry = Math.max(0, Math.sin(x * 0.043 + 1) * Math.sin(z * 0.051)) * 0.7 + rng.range(0, 0.25), t = rng.range(0.82, 1.18);
        if (rice) B.push(rng.range(0.85, 1.12), (0.15 + dry * 0.1) * t, (0.27 + dry * 0.04) * t, 0.035 * t);
        else B.push(s, (0.088 + dry * 0.13) * t, (0.178 + dry * 0.05) * t, (0.03 + dry * 0.018) * t);
      }
      if (!A.length) continue;
      const g = new THREE.InstancedBufferGeometry();
      for (const [k, v] of Object.entries(base.attributes)) g.setAttribute(k, v);
      g.setIndex(base.index);
      g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4));
      g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(B), 4));
      const count = A.length / 4, x = cx + CH / 2, z = cz + CH / 2;
      let y = 0;
      for (let i = 1; i < A.length; i += 4) y += A[i] / count;
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x, y, z), CH * 0.85);
      g.instanceCount = count;
      const mesh = new THREE.Mesh(g, mat);
      mesh.layers.set(LAYER.grass);
      mesh.name = rice ? 'padi' : 'rumput';
      this.group.add(mesh);
      this.chunks.push({ mesh, geo: g, x, z, n: count, range: this.q.grassRange * (rice ? 1.35 : 1) });
    }
  }

  /** Petak jauh digambar lebih jarang dengan helai lebih lebar. */
  update(x: number, z: number): void {
    this.drawn = 0;
    for (const c of this.chunks) {
      const d = Math.hypot(c.x - x, c.z - z) - CH * 0.7;
      c.mesh.visible = d < c.range;
      if (!c.mesh.visible) continue;
      const k = d < 12 ? 1 : Math.max(0.34, 1 - ((d - 12) / (c.range - 12)) * 0.8);
      c.geo.instanceCount = Math.ceil(c.n * k);
      this.drawn += c.geo.instanceCount;
    }
  }
  dispose(): void {
    for (const c of this.chunks) c.geo.dispose();
    for (const m of this.mats) m.dispose();
    this.group.removeFromParent();
  }
}
