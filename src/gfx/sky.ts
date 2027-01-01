import * as THREE from 'three';
import { MeshBuf } from '../view/meshbuf';
import { fullscreen } from './pass';

/** Arah matahari sore: rendah di antara dua gunung, sumber semua cahaya, bayangan, dan berkas sinar. */
export const SUN = new THREE.Vector3(-0.2, 0.43, 0.9).normalize();

// Konstanta atmosfer bumi (km). Mie dinaikkan sedikit untuk udara lembap tropis.
const RE = 6360, RA = 6420, HR = 8, HM = 1.2;
const BR = [0.0058, 0.0135, 0.0331], BM = 0.0052, OZ = [0.00065, 0.001881, 0.000085];
const E_SUN = 20;

/** Cahaya matahari setelah menembus atmosfer, dihitung dengan rumus yang sama seperti shader langit. */
export function sunLight(): THREE.Color {
  const cosZ = SUN.y;
  const r = RE + 0.05;
  const len = -r * cosZ + Math.sqrt(r * r * (cosZ * cosZ - 1) + RA * RA);
  let dr = 0, dm = 0, dz = 0;
  for (let i = 0; i < 40; i++) {
    const t = ((i + 0.5) / 40) * len;
    const h = Math.sqrt(r * r + t * t + 2 * r * t * cosZ) - RE;
    dr += Math.exp(-h / HR); dm += Math.exp(-h / HM); dz += Math.max(0, 1 - Math.abs(h - 25) / 15);
  }
  const s = len / 40;
  const T = [0, 1, 2].map((i) => Math.exp(-(BR[i] * dr + BM * 1.1 * dm + OZ[i] * dz) * s));
  return new THREE.Color().setRGB(T[0] * 1.06, T[1] * 0.93, T[2] * 0.78, THREE.LinearSRGBColorSpace).multiplyScalar(E_SUN / Math.PI);
}

const ATMO = /* glsl */ `
  const float PI = 3.14159265;
  const float RE = 6360., RA = 6420.;
  const vec3 BR = vec3(${BR.join(',')}); const float BM = ${BM}; const vec3 OZ = vec3(${OZ.join(',')});
  float top(vec3 o, vec3 d, float R) { float b = dot(o, d), c = dot(o, o) - R * R, h = b * b - c; return h < 0. ? -1. : -b + sqrt(h); }
  float bottom(vec3 o, vec3 d) { float b = dot(o, d), c = dot(o, o) - RE * RE, h = b * b - c; return h < 0. || b > 0. ? -1. : -b - sqrt(h); }
  vec3 dens(float h) { return vec3(exp(-h / 8.), exp(-h / 1.2), max(0., 1. - abs(h - 25.) / 15.)); }
  vec3 atten(vec3 od) { return exp(-(BR * od.x + BM * 1.1 * od.y + OZ * od.z)); }
  // Hamburan Rayleigh + Mie satu kali, ditambah pendekatan hamburan berulang supaya biru langit tidak terlalu gelap
  vec3 scatter(vec3 d, vec3 sun) {
    vec3 o = vec3(0., RE + .05, 0.);
    float g = bottom(o, d), len = g > 0. ? g : top(o, d, RA);
    const int N = 28;
    float mu = dot(d, sun), dt = len / float(N);
    float pr = 3. / (16. * PI) * (1. + mu * mu);
    const float G = .78;
    float pm = 3. / (8. * PI) * ((1. - G * G) * (1. + mu * mu)) / ((2. + G * G) * pow(max(1e-4, 1. + G * G - 2. * G * mu), 1.5));
    vec3 od = vec3(0.), sum = vec3(0.);
    for (int i = 0; i < N; i++) {
      vec3 p = o + d * (float(i) + .5) * dt; float h = length(p) - RE;
      vec3 de = dens(h) * dt; od += de;
      float l = top(p, sun, RA); vec3 os = vec3(0.);
      for (int j = 0; j < 6; j++) { vec3 q = p + sun * (float(j) + .5) * l / 6.; os += dens(length(q) - RE) * l / 6.; }
      vec3 a = atten(od + os), ms = atten(od * .6 + os * .35);
      sum += a * (BR * de.x * pr + vec3(BM) * de.y * pm) + ms * (BR * de.x + BM * de.y * .7) * .055;
    }
    return sum * ${E_SUN.toFixed(1)};
  }
`;

/** Peta langit: u = azimut, v = elevasi dengan resolusi lebih rapat di cakrawala. */
export const SKYMAP_GLSL = /* glsl */ `
  vec2 skyUv(vec3 d) { float e = asin(clamp(d.y, -1., 1.)) / 1.5707963; return vec2(atan(d.x, d.z) / 6.2831853 + .5, .5 + .5 * sign(e) * sqrt(abs(e))); }
`;

const mixHex = (a: number, b: number, t: number): number => [16, 8, 0].reduce((o, sh) => o | (Math.round(((a >> sh) & 255) * (1 - t) + ((b >> sh) & 255) * t) << sh), 0);

export class SkySystem {
  readonly group = new THREE.Group();
  readonly lut: THREE.WebGLRenderTarget;
  readonly env: THREE.Texture;
  readonly envSize: number;
  readonly sun = sunLight();
  private dome: THREE.Mesh;

  constructor(r: THREE.WebGLRenderer, noise: THREE.Texture, uTime: { value: number }, mountains: THREE.Material) {
    this.lut = new THREE.WebGLRenderTarget(512, 256, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter });
    this.lut.texture.wrapS = THREE.RepeatWrapping;
    const pre = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { uSun: { value: SUN } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform vec3 uSun; ${ATMO}
        void main(){ float a = (vUv.x - .5) * 2. * PI, k = vUv.y * 2. - 1., e = sign(k) * k * k * PI * .5;
          vec3 d = vec3(sin(a) * cos(e), sin(e), cos(a) * cos(e)); vec3 c = scatter(normalize(vec3(d.x, max(d.y, .004), d.z)), uSun);
          if (e < 0.) { // tanah kabur di bawah cakrawala: dipakai sebagai pantulan cahaya dari bawah
            vec3 g = vec3(.22, .2, .12) * (uSun.y * ${(E_SUN / Math.PI).toFixed(3)} * vec3(.82, .62, .38) + vec3(.5, .62, .8)); c = mix(c, g, smoothstep(0., -.12, e)); }
          gl_FragColor = vec4(c, 1.); }`,
    });
    fullscreen(r, pre, this.lut);

    const mat = (disc: boolean): THREE.ShaderMaterial => new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uSky: { value: this.lut.texture }, uNoise: { value: noise }, uSun: { value: SUN }, uSunCol: { value: this.sun }, uTime },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 vD; uniform sampler2D uSky, uNoise; uniform vec3 uSun, uSunCol; uniform float uTime; ${SKYMAP_GLSL}
        float cloud(vec2 p) { float a = texture2D(uNoise, p * .055 + uTime * .0006).r, b = texture2D(uNoise, p * .17 + uTime * .0011).g, c = texture2D(uNoise, p * .61).b; return smoothstep(.5, .82, a * .68 + b * .28 + c * .13); }
        void main(){ vec3 d = normalize(vD); vec3 c = texture2D(uSky, skyUv(d)).rgb; float mu = dot(d, uSun);
          if (d.y > .015) { // lapisan awan datar; diterangi matahari dengan bayangan sendiri
            vec2 p = d.xz / (d.y + .09) * 2.2; float k = cloud(p);
            if (k > .002) { vec2 s = uSun.xz / (uSun.y + .2) * .22; float thick = cloud(p + s) * .6 + cloud(p + s * 2.4) * .4;
              float lit = exp(-thick * 2.6), edge = pow(max(mu, 0.), 9.) * exp(-k * 3.2);
              vec3 cc = uSunCol * (lit * .27 + edge * .9) + texture2D(uSky, vec2(.25, .93)).rgb * 1.25 + c * .25;
              c = mix(c, cc, k * .92 * smoothstep(.015, .16, d.y)); } }
          ${disc ? 'c += uSunCol * (smoothstep(.99955, .9998, mu) * 30. + pow(max(mu, 0.), 900.) * 2.5) * exp(-max(0., cloud(d.xz / (d.y + .09) * 2.2)) * 5.);' : ''}
          gl_FragColor = vec4(c, 1.); }`,
    });
    const geo = new THREE.SphereGeometry(500, 40, 20);
    this.dome = new THREE.Mesh(geo, mat(true));
    this.dome.renderOrder = 50; // setelah benda padat: hanya piksel kosong yang dihitung
    this.dome.frustumCulled = false;
    this.group.add(this.dome);

    // environment map untuk pantulan dan cahaya sekitar
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(geo, mat(false)));
    const gen = new THREE.PMREMGenerator(r);
    const rt = gen.fromScene(s, 0, 1, 1000, { size: 128 });
    this.env = rt.texture;
    this.envSize = rt.height;
    gen.dispose();

    // dua gunung kembar dengan matahari di tengah, pemandangan wajib gambar anak SD
    const m = new MeshBuf();
    const mount = (x: number, z: number, R: number, h: number, seed: number): void => {
      const n = 96, rows = 22;
      // lereng berpunggung: lembah aliran lahar melebar ke bawah
      const at = (i: number, j: number): [number, number, number] => {
        const t = i / rows, a = ((((j % n) + n) % n) / n) * Math.PI * 2;
        const ridge = Math.sin(a * 5 + seed) * 0.4 + Math.sin(a * 13 + seed * 2.3 + t * 2) * 0.32 + Math.sin(a * 29 + seed * 1.7 + t * 5) * 0.1;
        const rr = R * Math.pow(1 - t, 1.3) * (1 + 0.16 * ridge * (1 - t * 0.5)) + R * 0.03 * (1 + ridge * 0.3);
        return [x + Math.sin(a) * rr, h * t - 14 + ridge * h * 0.05 * (1 - t), z + Math.cos(a) * rr];
      };
      const nr = (i: number, j: number): [number, number, number] => {
        const A = at(Math.max(0, i - 1), j), B = at(Math.min(rows, i + 1), j), C = at(i, j - 1), D = at(i, j + 1);
        const u = new THREE.Vector3(D[0] - C[0], D[1] - C[1], D[2] - C[2]), v = new THREE.Vector3(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
        u.cross(v).normalize();
        return [u.x, u.y, u.z];
      };
      for (let i = 0; i < rows; i++) for (let j = 0; j < n; j++) {
        const t = i / rows, k = 0.95;
        const c = mixHex(mixHex(0x2f5424, 0x46613a, Math.min(1, t / 0.6)), 0x6a6454, Math.max(0, Math.min(1, (t - 0.72 + 0.08 * Math.sin(j * 1.7)) / 0.2)));
        m.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), c, { tex: 'dirt', uv: [j / 16, t * 4, (j + 1) / 16, t * 4, (j + 1) / 16, (t + 1 / rows) * 4, j / 16, (t + 1 / rows) * 4], shade: [k, k, k, k], nrm: [nr(i, j), nr(i, j + 1), nr(i + 1, j + 1), nr(i + 1, j)] });
      }
    };
    mount(-128, 400, 165, 142, 1);
    mount(118, 395, 175, 150, 2);
    mount(-360, 250, 150, 62, 3);
    mount(370, 215, 160, 68, 4);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.62 + (i / 8) * 0.76); mount(Math.sin(a) * 400, Math.cos(a) * 400, 120, 36 + (i % 3) * 12, i + 5); }
    const mm = new THREE.Mesh(m.geometry(), mountains);
    mm.frustumCulled = false;
    this.group.add(mm);
  }
}
