import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { MAP_HALF } from '../core/arena';
import { fullscreen, QUAD_VS } from './pass';
import { SUN } from './sky';

/** Layer render: siapa ikut pass mana. */
export const LAYER = { static: 0, dynamic: 1, glass: 2, sky: 3, grass: 4 } as const;

const depthRT = (w: number, h: number): THREE.WebGLRenderTarget => {
  const t = new THREE.WebGLRenderTarget(w, h, { depthBuffer: true, generateMipmaps: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
  d.compareFunction = THREE.LessEqualCompare; // perbandingan + bilinear dikerjakan perangkat keras
  d.minFilter = d.magFilter = THREE.LinearFilter;
  t.depthTexture = d;
  return t;
};

/**
 * Dua peta bayangan:
 *  - statis : seluruh arena, digambar ulang hanya kalau ada benda hancur
 *  - dinamis: kendaraan dan proyektil di sekitar pemain, tiap frame
 * Hasilnya lebih tajam dan jauh lebih murah daripada menggambar ulang semua bangunan tiap frame.
 */
export class ShadowRig {
  readonly staticRT: THREE.WebGLRenderTarget;
  readonly dynRT: THREE.WebGLRenderTarget;
  readonly uniforms: Record<string, THREE.IUniform>;
  dirty = true;
  private sCam = new THREE.OrthographicCamera();
  private dCam = new THREE.OrthographicCamera();
  private readonly half = 42;
  private up = new THREE.Vector3(0, 1, 0);

  constructor(sizeS: number, sizeD: number, private caster: THREE.Material, private sky: THREE.Texture) {
    this.staticRT = depthRT(sizeS, sizeS);
    this.dynRT = depthRT(sizeD, sizeD);
    this.frame(this.sCam, new THREE.Vector3(0, 4, 0), 142, 92, 190);
    this.uniforms = {
      uShS: { value: this.staticRT.depthTexture }, uShD: { value: this.dynRT.depthTexture },
      uShSM: { value: new THREE.Matrix4() }, uShDM: { value: new THREE.Matrix4() },
      uShTexel: { value: new THREE.Vector2(1 / sizeS, 1 / sizeD) },
      uOcc: { value: this.sky },
    };
    this.matrix(this.sCam, this.uniforms.uShSM.value as THREE.Matrix4);
  }

  private frame(c: THREE.OrthographicCamera, at: THREE.Vector3, hw: number, hh: number, far: number): void {
    c.position.copy(at).addScaledVector(SUN, far);
    c.up.copy(this.up);
    c.lookAt(at);
    c.left = -hw; c.right = hw; c.top = hh; c.bottom = -hh; c.near = 1; c.far = far * 2;
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  }
  private matrix(c: THREE.OrthographicCamera, out: THREE.Matrix4): void {
    out.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
  }

  update(r: THREE.WebGLRenderer, scene: THREE.Scene, x: number, y: number, z: number): void {
    const over = scene.overrideMaterial, auto = r.autoClear;
    scene.overrideMaterial = this.caster;
    r.autoClear = true;
    if (this.dirty) {
      this.dirty = false;
      this.sCam.layers.set(LAYER.static);
      r.setRenderTarget(this.staticRT);
      r.render(scene, this.sCam);
    }
    // kunci ke kelipatan texel supaya tepi bayangan tidak merayap
    const q = (this.half * 2) / this.dynRT.width * 4;
    this.frame(this.dCam, new THREE.Vector3(Math.round(x / q) * q, Math.round(y), Math.round(z / q) * q), this.half, this.half * 0.72, 90);
    this.matrix(this.dCam, this.uniforms.uShDM.value as THREE.Matrix4);
    this.dCam.layers.set(LAYER.dynamic);
    r.setRenderTarget(this.dynRT);
    r.render(scene, this.dCam);
    scene.overrideMaterial = over;
    r.autoClear = auto;
  }
}

/**
 * Peta keterbukaan langit dilihat dari atas: seberapa banyak langit yang terlihat di dekat tanah (r)
 * dan di ketinggian 3 m (g). Membuat bawah kanopi, sela rumah, dan kolong jembatan redup dengan satu kali baca.
 */
export function buildSkyVisibility(r: THREE.WebGLRenderer, scene: THREE.Scene, arena: Arena): THREE.Texture {
  const S = 512;
  const type = THREE.HalfFloatType;
  const height = new THREE.WebGLRenderTarget(S, S, { type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const out = new THREE.WebGLRenderTarget(S / 2, S / 2, { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const c = new THREE.OrthographicCamera(-MAP_HALF, MAP_HALF, MAP_HALF, -MAP_HALF, 1, 80);
  c.position.set(0, 50, 0);
  c.up.set(0, 0, -1);
  c.lookAt(0, 0, 0);
  c.layers.set(LAYER.static);
  const over = scene.overrideMaterial;
  scene.overrideMaterial = new THREE.ShaderMaterial({
    vertexShader: `varying float vY; void main(){ vec4 w = vec4(position, 1.);
      #ifdef USE_INSTANCING
        w = instanceMatrix * w;
      #endif
      w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: 'varying float vY; void main(){ gl_FragColor = vec4(vY, 0., 0., 1.); }',
  });
  r.setRenderTarget(height);
  r.setClearColor(0x000000, 1);
  r.clear();
  r.render(scene, c);
  scene.overrideMaterial = over;
  // tinggi tanah asli dikirim sebagai tekstur kecil
  const G = 128;
  const g = new Float32Array(G * G);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) g[j * G + i] = arena.terrain(-MAP_HALF + ((i + 0.5) / G) * MAP_HALF * 2, -MAP_HALF + ((j + 0.5) / G) * MAP_HALF * 2);
  const half = new Uint16Array(G * G * 4);
  for (let i = 0; i < G * G; i++) { half[i * 4] = THREE.DataUtils.toHalfFloat(g[i]); half[i * 4 + 3] = THREE.DataUtils.toHalfFloat(1); }
  const ground = new THREE.DataTexture(half, G, G, THREE.RGBAFormat, THREE.HalfFloatType);
  ground.minFilter = ground.magFilter = THREE.LinearFilter;
  ground.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { uH: { value: height.texture }, uG: { value: ground } },
    vertexShader: QUAD_VS,
    fragmentShader: `varying vec2 vUv; uniform sampler2D uH, uG;
      // kamera atas: u searah x, v berlawanan z
      float H(vec2 p) { return texture2D(uH, vec2(p.x, 1. - p.y)).r; }
      float vis(vec2 p, float y) {
        float s = 0.;
        for (int i = 0; i < 16; i++) { float a = float(i) * .3927; vec2 d = vec2(cos(a), sin(a)); float h = 0.;
          for (int j = 1; j <= 7; j++) { float t = float(j * j) * .32; h = max(h, (H(p + d * t / ${(MAP_HALF * 2).toFixed(1)}) - y) / t); }
          h = h / sqrt(1. + h * h); s += 1. - h * h; }
        float cover = smoothstep(.4, 1.6, H(p) - y); // ada atap tepat di atas
        return mix(s / 16., .3 + .25 * s / 16., cover); }
      void main(){ float g = texture2D(uG, vUv).r; gl_FragColor = vec4(vis(vUv, g + .25), vis(vUv, g + 3.2), g, 1.); }`,
  });
  fullscreen(r, mat, out);
  height.dispose();
  ground.dispose();
  return out.texture;
}
