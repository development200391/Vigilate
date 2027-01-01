import * as THREE from 'three';
import { PART_SHADOW_GLSL, VERT_LIGHT_GLSL } from './chunks';
import { addGlass, SOFT_GLSL, U } from './lit';
import { LAYER } from './shadow';

export type SprayKind = 'drop' | 'mist' | 'mud' | 'spark' | 'dust';
const KIND: Record<SprayKind, { id: number; size: number; grow: number; drag: number; grav: number; life: number; alpha: number; color: number }> = {
  drop: { id: 0, size: 0.085, grow: 0, drag: 0.5, grav: 15, life: 0.95, alpha: 0.85, color: 0xdfe6e2 },
  mist: { id: 1, size: 0.55, grow: 2.2, drag: 2.4, grav: 3.2, life: 0.85, alpha: 0.2, color: 0xd6dcd6 },
  mud: { id: 2, size: 0.085, grow: 0, drag: 0.35, grav: 19, life: 1.1, alpha: 1, color: 0x5a3d22 },
  spark: { id: 3, size: 0.028, grow: 0, drag: 1.1, grav: 16, life: 0.55, alpha: 1, color: 0xffb347 },
  dust: { id: 1, size: 0.5, grow: 2.6, drag: 1.9, grav: -0.35, life: 1.3, alpha: 0.3, color: 0xc4a171 },
};

/**
 * Semburan partikel yang sepenuhnya dihitung GPU: CPU hanya mencatat titik lahir dan kecepatan awal,
 * lalu vertex shader menghitung lintasannya. Ribuan tetes air tetap ringan.
 */
export class Spray {
  readonly mesh: THREE.Mesh;
  private head = 0;
  private time = 0;
  private dirtyFrom = -1;
  private dirtyTo = -1;
  private readonly P: Float32Array;
  private readonly V: Float32Array;
  private readonly A: Float32Array;
  private readonly C: Float32Array;
  private readonly attr: THREE.InstancedBufferAttribute[];
  private readonly col = new THREE.Color();
  private readonly uT = { value: 0 };

  constructor(readonly max: number) {
    this.P = new Float32Array(max * 4).fill(-999); this.V = new Float32Array(max * 4).fill(0.001); this.A = new Float32Array(max * 4); this.C = new Float32Array(max * 4);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.attr = [this.P, this.V, this.A, this.C].map((a, i) => { const t = new THREE.InstancedBufferAttribute(a, 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(['sP', 'sV', 'sA', 'sC'][i], t); return t; });
    g.instanceCount = max;
    const m = new THREE.ShaderMaterial({
      name: 'semburan', transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...U, uT: this.uT },
      vertexShader: `attribute vec4 sP, sV, sA, sC; varying vec2 vUv; varying vec4 vC; varying float vK, vD; varying vec3 vL, vS, vQ; uniform float uT; ${VERT_LIGHT_GLSL}
        void main(){
          float t = uT - sP.w, k = t / sV.w; vUv = position.xy + .5; vK = sA.w; vC = vec4(0.); vD = 0.; vL = vS = vQ = vec3(0.);
          if (t < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          float dr = max(sA.y, .01), e = exp(-dr * t); vec3 w = sP.xyz + sV.xyz * (1. - e) / dr, v = sV.xyz * e; w.y -= .5 * sA.z * t * t; v.y -= sA.z * t;
          bool puff = sA.w > .5 && sA.w < 1.5; float s = puff ? mix(sA.x, sA.x * 4.2, 1. - (1. - k) * (1. - k)) : sA.x;
          if (puff) { float a = sP.x * 37. + k * 1.5, c = cos(a), n = sin(a); vec2 q = mat2(c, -n, n, c) * position.xy * s; w += vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * q.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * q.y; }
          else { vec3 dir = v * (sA.w > 2.5 ? .035 : .022); float l = length(dir); dir = l < s ? normalize(v + 1e-5) * s : dir; vec3 side = normalize(cross(dir, cameraPosition - w) + 1e-5); w += dir * position.x + side * position.y * s; }
          float fade = puff ? smoothstep(0., .12, k) * (1. - k) * (1. - k) : 1. - smoothstep(.75, 1., k); vC = vec4(sC.rgb, sC.a * fade);
          vQ = (uShSM * vec4(sP.xyz + vec3(0., .3, 0.), 1.)).xyz;
          vec3 rd = normalize(w - cameraPosition); float mu = max(dot(rd, uSun), 0.);
          vS = uSunCol * (.42 + pow(mu, 6.) * (puff ? 2.2 : 3.4)); vL = textureLod(uSky, vec2(.5, .88), 0.).rgb * 1.5;
          if (sA.w > 2.5) { vL = vec3(26., 15., 6.) * mix(1., .25, k); vS = vec3(0.); }
          vec4 vv = viewMatrix * vec4(w, 1.); vD = -vv.z; gl_Position = projectionMatrix * vv; }`,
      fragmentShader: `precision highp sampler2DShadow; varying vec2 vUv; varying vec4 vC; varying float vK, vD; varying vec3 vL, vS, vQ; uniform sampler2D uNoise; uniform vec2 uRes; uniform sampler2DShadow uShS;
        ${PART_SHADOW_GLSL}
        ${SOFT_GLSL}
        void main(){ vec2 q = vUv * 2. - 1.; float r = length(q), a; vec3 c = vC.rgb * (vL + vS * partShadow(vQ));
          if (vK > .5 && vK < 1.5) { a = smoothstep(1., .1, r) * smoothstep(.38, .78, texture2D(uNoise, vUv * .3 + vC.rg * .7 + vC.a).b + (1. - r) * .34);
            #ifdef SOFT
              a *= clamp((sceneZ() - vD) * 1.4, 0., 1.);
            #endif
            a *= smoothstep(.6, 3., vD); }
          else {
            #ifdef SOFT
              if (vD > sceneZ()) discard;
            #endif
            a = smoothstep(1., .35, r); if (vK < .5) c *= .75 + smoothstep(.5, .1, length(q - vec2(-.2, .35))) * 1.6; }
          a *= vC.a; if (a < .01) discard; gl_FragColor = vec4(c * a, vK > 2.5 ? 0. : a); }`,
    });
    this.mesh = new THREE.Mesh(g, addGlass(m));
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.glass);
    this.mesh.renderOrder = 6;
  }

  emit(kind: SprayKind, x: number, y: number, z: number, vx: number, vy: number, vz: number, o: { size?: number; life?: number; color?: number; alpha?: number } = {}): void {
    const k = KIND[kind], i = this.head, j = i * 4;
    this.head = (i + 1) % this.max;
    this.P[j] = x; this.P[j + 1] = y; this.P[j + 2] = z; this.P[j + 3] = this.time;
    this.V[j] = vx; this.V[j + 1] = vy; this.V[j + 2] = vz; this.V[j + 3] = k.life * (o.life ?? 1);
    this.A[j] = k.size * (o.size ?? 1); this.A[j + 1] = k.drag; this.A[j + 2] = k.grav; this.A[j + 3] = k.id;
    this.col.setHex(o.color ?? k.color, THREE.SRGBColorSpace);
    this.C[j] = this.col.r; this.C[j + 1] = this.col.g; this.C[j + 2] = this.col.b; this.C[j + 3] = o.alpha ?? k.alpha;
    if (this.dirtyFrom < 0) this.dirtyFrom = i;
    this.dirtyTo = i;
  }

  update(dt: number): void {
    this.time += dt;
    this.uT.value = this.time;
    if (this.dirtyFrom < 0) return;
    for (const a of this.attr) {
      a.clearUpdateRanges();
      if (this.dirtyTo >= this.dirtyFrom) a.addUpdateRange(this.dirtyFrom * 4, (this.dirtyTo - this.dirtyFrom + 1) * 4);
      a.needsUpdate = true;
    }
    this.dirtyFrom = -1;
  }
  clear(): void { this.P.fill(-999); for (const a of this.attr) { a.clearUpdateRanges(); a.needsUpdate = true; } this.dirtyFrom = -1; }
}
