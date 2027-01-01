import * as THREE from 'three';
import { hasDepth, U, white } from './lit';
import { fullscreen, QUAD_VS } from './pass';
import type { Quality } from './quality';
import type { ShadowRig } from './shadow';
import { LAYER } from './shadow';
import { SKYMAP_GLSL } from './sky';

const DEPTH_GLSL = /* glsl */ `
  uniform sampler2D uDepth; uniform mat4 uInvP; uniform vec2 uNF;
  float lin(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }
  vec3 viewPos(vec2 uv) { float d = texture2D(uDepth, uv).r; vec4 p = uInvP * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
  // pola acak 4x4 yang hilang setelah dihaluskan 4x4
  float dither4(vec2 p) { ivec2 i = ivec2(p) & 3; int k = i.x + i.y * 4; float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[k] + .5) / 16.; }
`;
/** Semua target layar tidak punya mipmap, jadi LOD dikunci ke 0: aman di dalam perulangan pada Direct3D (Windows). */
const quad = (src: string, uniforms: Record<string, THREE.IUniform>, defines: Record<string, string | number> = {}): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: QUAD_VS, fragmentShader: `#define TEX(s, u) textureLod(s, u, 0.)\n${src.replace(/\btexture2D\(/g, 'TEX(')}`, uniforms, defines });

/**
 * Urutan satu frame:
 *  1. kedalaman -> 2. ambient occlusion -> 3. gambar utama (HDR) -> 4. kabut volumetrik + berkas sinar -> 5. bloom -> 6. tone mapping filmik
 */
export class Pipeline {
  /** 1 = gaya PS1: piksel besar dan warna sedikit */
  retro = false;
  private w = 0;
  private h = 0;
  private main!: THREE.WebGLRenderTarget;
  private pre!: THREE.WebGLRenderTarget;
  private ao!: THREE.WebGLRenderTarget;
  private aoB!: THREE.WebGLRenderTarget;
  private fog!: THREE.WebGLRenderTarget;
  private fogB!: THREE.WebGLRenderTarget;
  private shaft!: THREE.WebGLRenderTarget;
  private shaftB!: THREE.WebGLRenderTarget;
  private ldr!: THREE.WebGLRenderTarget;
  private mid!: THREE.WebGLRenderTarget;
  private mips: THREE.WebGLRenderTarget[] = [];
  private ups: THREE.WebGLRenderTarget[] = [];
  private m: Record<string, THREE.ShaderMaterial> = {};
  private readonly d = { uDepth: { value: null as THREE.Texture | null }, uInvP: { value: new THREE.Matrix4() }, uNF: { value: new THREE.Vector2(0.3, 1200) } };
  private readonly invV = { value: new THREE.Matrix4() };
  private readonly sunUv = { value: new THREE.Vector3() };
  private readonly type: THREE.TextureDataType;
  readonly grade = { uExposure: { value: 0.6 }, uHurt: { value: 0 }, uFade: { value: 1 } };
  calls = 0;
  triangles = 0;

  constructor(private r: THREE.WebGLRenderer, public q: Quality, private shadow: ShadowRig, private depthMat: THREE.Material) {
    const ok = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float');
    this.type = ok ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.build();
  }

  setQuality(q: Quality): void {
    this.q = q;
    for (const m of Object.values(this.m)) m.dispose();
    this.build();
    const { w, h } = this;
    this.w = 0;
    if (w) this.resize(w, h);
  }

  private build(): void {
    const q = this.q, d = this.d, V = (): THREE.IUniform => ({ value: null });
    this.m = {};
    this.m.ao = quad(`varying vec2 vUv; uniform vec2 uPx; uniform float uProj; ${DEPTH_GLSL}
      vec3 nrm(vec2 uv, vec3 p) { vec3 l = p - viewPos(uv - vec2(uPx.x, 0.)), r = viewPos(uv + vec2(uPx.x, 0.)) - p, b = p - viewPos(uv - vec2(0., uPx.y)), t = viewPos(uv + vec2(0., uPx.y)) - p;
        vec3 dx = abs(l.z) < abs(r.z) ? l : r, dy = abs(b.z) < abs(t.z) ? b : t; return normalize(cross(dx, dy) + vec3(0., 0., 1e-6)); }
      void main(){
        float dz = texture2D(uDepth, vUv).r; if (dz >= 1.) { gl_FragColor = vec4(1.); return; }
        vec3 P = viewPos(vUv), N = nrm(vUv, P), Vd = normalize(-P); float R = 1.9, rad = clamp(R * uProj / -P.z, 3., 110.);
        float n0 = dither4(gl_FragCoord.xy), n1 = fract(n0 * 7.31 + .37), vis = 0.;
        for (int s = 0; s < SLICES; s++) {
          float ph = (float(s) + n0) * 3.14159 / float(SLICES); vec2 om = vec2(cos(ph), sin(ph)); vec3 D = vec3(om, 0.), O = D - dot(D, Vd) * Vd, ax = normalize(cross(D, Vd) + vec3(1e-6));
          vec3 pn = N - ax * dot(N, ax); float ln = max(length(pn), 1e-4), sg = sign(dot(O, pn)), cn = clamp(dot(pn, Vd) / ln, 0., 1.), n = sg * acos(cn), hz[2];
          for (int k = 0; k < 2; k++) { float side = float(k) * 2. - 1., lo = cos(side * 1.5708 + n), ch = lo;
            for (int j = 0; j < STEPS; j++) { float t = (float(j) + n1) / float(STEPS); t = t * t + .5 / rad; vec3 S = viewPos(vUv + side * t * rad * om * uPx) - P; float l2 = dot(S, S), fall = clamp(1.15 - l2 / (R * R), 0., 1.);
              ch = max(ch, mix(lo, dot(S, Vd) * inversesqrt(l2 + 1e-6), fall)); }
            hz[k] = n + clamp(side * acos(clamp(ch, -1., 1.)) - n, -1.5708, 1.5708); }
          vis += ln * (cn + 2. * hz[0] * sin(n) - cos(2. * hz[0] - n) + cn + 2. * hz[1] * sin(n) - cos(2. * hz[1] - n)) * .25; }
        vis = clamp(vis / float(SLICES), 0., 1.); vis = mix(vis, 1., smoothstep(70., 120., -P.z));
        gl_FragColor = vec4(pow(vis, 1.35), 0., 0., 1.); }`, { ...d, uPx: { value: new THREE.Vector2() }, uProj: { value: 1 } }, { SLICES: Math.max(1, q.aoSlices), STEPS: Math.max(1, q.aoSteps) });

    // penghalus 4x4 yang menghormati tepi benda; dipakai AO dan kabut
    const blur = `varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx; uniform float uTol; ${DEPTH_GLSL}
      void main(){ float z = lin(texture2D(uDepth, vUv).r), w = 0.; vec4 s = vec4(0.);
        for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = vUv + (vec2(x, y) + .5) * uTx; float k = exp(-abs(lin(texture2D(uDepth, u).r) - z) / (z * uTol + .05)) + 1e-4; s += texture2D(uSrc, u) * k; w += k; }
        gl_FragColor = s / w; }`;
    this.m.aoBlur = quad(blur, { ...d, uSrc: V(), uTx: { value: new THREE.Vector2() }, uTol: { value: 0.03 } });
    this.m.fogBlur = quad(blur, { ...d, uSrc: V(), uTx: { value: new THREE.Vector2() }, uTol: { value: 0.12 } });

    this.m.fog = quad(`varying vec2 vUv; precision highp sampler2DShadow; uniform sampler2DShadow uShS, uShD; uniform mat4 uShSM, uShDM, uInvV; uniform sampler2D uNoise, uSky; uniform vec3 uSun, uSunCol; uniform float uTime; uniform vec4 uLp[2]; uniform vec3 uLc[2]; ${DEPTH_GLSL} ${SKYMAP_GLSL}
      // kepadatan: tipis di mana-mana, tebal di kali dan sawah, bergerak bersama angin
      float dens(vec3 p) {
        float n = texture2D(uNoise, p.xz * .0125 + vec2(uTime * .006, p.y * .03)).r * .65 + texture2D(uNoise, p.xz * .043 - vec2(uTime * .011, p.y * .07)).g * .35; n = smoothstep(.36, .72, n);
        float river = exp(-pow((p.z + 58.5) / 11., 2.)) * exp(-max(0., p.y + 1.7) * .55), rice = smoothstep(28., 40., p.x) * smoothstep(90., 78., p.x) * smoothstep(22., 34., p.z) * smoothstep(90., 78., p.z) * exp(-max(0., p.y - .6) * .6);
        return (.0009 + .0024 * n) * exp(-max(0., p.y) * .06) + (river * .03 + rice * .016) * (.25 + n); }
      void main(){
        vec3 P = viewPos(vUv); float L = min(length(P), 150.); vec3 o = uInvV[3].xyz, rd = normalize(mat3(uInvV) * P);
        float j = dither4(gl_FragCoord.xy), T = 1., mu = dot(rd, uSun), prev = 0.; vec3 s = vec3(0.);
        const float g = .72; float ph = .25 * (1. - g * g) / pow(max(1e-3, 1. + g * g - 2. * g * mu), 1.5) * .62 + .25 * .38 * 1.4;
        vec3 amb = texture2D(uSky, vec2(.5, .86)).rgb * .26 + texture2D(uSky, skyUv(normalize(vec3(rd.x, .12, rd.z)))).rgb * .08;
        for (int i = 0; i < STEPS; i++) {
          float t = (float(i) + j) / float(STEPS); t = t * t * L; float dt = (float(i) + 1.) / float(STEPS); dt = dt * dt * L - prev; prev += dt; vec3 p = o + rd * t;
          float d = dens(p); vec3 a = (uShSM * vec4(p, 1.)).xyz, b = (uShDM * vec4(p, 1.)).xyz; float sh = textureLod(uShS, vec3(a.xy, a.z - .0005), 0.); vec3 q = abs(b - .5); if (max(q.x, max(q.y, q.z)) < .498) sh *= textureLod(uShD, vec3(b.xy, b.z - .0005), 0.);
          vec3 li = uSunCol * sh * ph * 1.35 + amb;
          for (int k = 0; k < 2; k++) { if (uLp[k].w > 0.) { vec3 v = uLp[k].xyz - p; li += uLc[k] * .5 / (1. + dot(v, v) * .16); } }
          float e = exp(-d * dt); s += T * li * (1. - e); T *= e; }
        gl_FragColor = vec4(s, T); }`, { ...d, uInvV: this.invV, uNoise: U.uNoise, uSky: U.uSky, uSun: U.uSun, uSunCol: U.uSunCol, uTime: U.uTime, uShS: U.uShS, uShD: U.uShD, uShSM: U.uShSM, uShDM: U.uShDM, uLp: U.uLp, uLc: U.uLc }, { STEPS: Math.max(1, q.fogSteps) });

    // kabut dipasang ke benda padat dulu, baru air dan partikel digambar di atasnya
    this.m.mid = quad(`varying vec2 vUv; uniform sampler2D uSrc, uFog; uniform vec2 uFogTx; uniform int uDebug; ${DEPTH_GLSL}
      vec4 fogUp(vec2 uv) { // pembesaran yang menghormati tepi: kabut tidak bocor melewati siluet
        float z = lin(texture2D(uDepth, uv).r), w = 0.; vec4 s = vec4(0.); vec2 b = floor(uv / uFogTx - .5), f = uv / uFogTx - .5 - b;
        for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1), u = (b + o + .5) * uFogTx, k2 = mix(1. - f, f, o); float k = (k2.x * k2.y + .001) / (abs(lin(texture2D(uDepth, u).r) - z) / (z * .08 + .1) + .05); s += texture2D(uFog, u) * k; w += k; } return s / w; }
      void main(){ vec3 c = texture2D(uSrc, vUv).rgb;
        #ifdef FOG
          vec4 f = fogUp(vUv); if (uDebug == 0) c = c * f.a + f.rgb; else if (uDebug == 7) c = f.rgb;
        #endif
        gl_FragColor = vec4(c, 1.); }`, { ...d, uSrc: V(), uFog: V(), uFogTx: { value: new THREE.Vector2(1, 1) }, uDebug: U.uDebug }, q.fogSteps ? { FOG: '' } : {});

    // berkas sinar di layar: langit terang di sekitar matahari ditarik menjauh dari matahari
    this.m.mask = quad(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec3 uSunUv; uniform float uAspect; ${DEPTH_GLSL}
      void main(){ float sky = step(1., texture2D(uDepth, vUv).r); vec2 d = (vUv - uSunUv.xy) * vec2(uAspect, 1.); vec3 c = min(texture2D(uSrc, vUv).rgb, vec3(14.)); gl_FragColor = vec4(c * sky * smoothstep(.62, .0, length(d)), 1.); }`, { ...d, uSrc: V(), uSunUv: this.sunUv, uAspect: { value: 1 } });
    this.m.shaft = quad(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec3 uSunUv; uniform float uLen;
      void main(){ vec2 d = (uSunUv.xy - vUv) * uLen; vec3 s = vec3(0.); float w = 1., t = 0.; ivec2 i = ivec2(gl_FragCoord.xy) & 3; float j = float((i.x * 5 + i.y * 7) & 15) / 16.;
        for (int k = 0; k < 12; k++) { s += texture2D(uSrc, vUv + d * (float(k) + j) / 12.).rgb * w; t += w; w *= .9; } gl_FragColor = vec4(s / t, 1.); }`, { uSrc: V(), uSunUv: this.sunUv, uLen: { value: 0.9 } });

    this.m.down = quad(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx; uniform float uFirst;
      vec3 s(vec2 o) { vec3 c = texture2D(uSrc, vUv + o * uTx).rgb; if (uFirst > .5) { c = min(c, vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .12; } return c; }
      void main(){ vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.))) * .125 + (s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.))) * .0625;
        if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.3, 4.2, l) * .92 + .03; } gl_FragColor = vec4(c, 1.); }`, { uSrc: V(), uTx: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.m.up = quad(`varying vec2 vUv; uniform sampler2D uSrc, uAdd; uniform vec2 uTx; uniform float uK;
      void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(uSrc, vUv + vec2(x, y) * uTx).rgb * float((2 - abs(x)) * (2 - abs(y))); gl_FragColor = vec4(c / 16. * uK + texture2D(uAdd, vUv).rgb, 1.); }`, { uSrc: V(), uAdd: V(), uTx: { value: new THREE.Vector2() }, uK: { value: 1 } });

    this.m.out = quad(`varying vec2 vUv; uniform sampler2D uSrc, uShaft, uBloom; uniform float uExposure, uHurt, uFade, uShaftK, uTime, uRetro; uniform int uDebug;
      // kurva filmik ACES (penyesuaian Stephen Hill): bayangan padat, sorotan lembut seperti film
      vec3 filmic(vec3 c) {
        c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c;
        c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081);
        return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c, 0., 1.); }
      float g(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv; vec3 c = texture2D(uSrc, uv).rgb;
        if (uDebug == 7) c += texture2D(uShaft, uv).rgb * uShaftK;
        if (uDebug == 0) { c += texture2D(uShaft, uv).rgb * uShaftK; c = c + texture2D(uBloom, uv).rgb * .042; }
        if (uDebug == 0 || uDebug == 6 || uDebug == 7) { c *= uExposure;
          vec2 v = uv - .5; c *= 1. - dot(v, v) * .62; c = filmic(c * 1.55); c = mix(c, c * c * (3. - 2. * c), .22); // kontras film
          float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.14); c = mix(c, c * vec3(1.05, 1., .9), .8) ; c += vec3(-.004, .0, .008) * (1. - l); // bayangan sedikit kebiruan, sorotan hangat
          c = mix(c, vec3(l) * vec3(1.1, .5, .45), uHurt * .45); }
        c *= uFade; c = clamp(c, 0., 1.); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
        if (uRetro > .5) { ivec2 p = ivec2(gl_FragCoord.xy) & 3; float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); c = floor(c * 31. + (m[p.x + p.y * 4] + .5) / 16.) / 31.; }
        else c += (g(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .018;
        gl_FragColor = vec4(c, 1.); }`, { uSrc: V(), uShaft: { value: white }, uBloom: V(), uShaftK: { value: 0 }, uTime: U.uTime, uRetro: { value: 0 }, uDebug: U.uDebug, ...this.grade });

    this.m.fxaa = quad(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx;
      float L(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
      void main(){ vec3 m = texture2D(uSrc, vUv).rgb; float a = L(texture2D(uSrc, vUv + vec2(-1., -1.) * uTx).rgb), b = L(texture2D(uSrc, vUv + vec2(1., -1.) * uTx).rgb), c = L(texture2D(uSrc, vUv + vec2(-1., 1.) * uTx).rgb), d = L(texture2D(uSrc, vUv + vec2(1., 1.) * uTx).rgb), e = L(m);
        float lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(.035, hi * .11)) { gl_FragColor = vec4(m, 1.); return; }
        vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * .03125, .0078); g = clamp(g / (min(abs(g.x), abs(g.y)) + r), -8., 8.) * uTx;
        vec3 A = .5 * (texture2D(uSrc, vUv + g * (1. / 3. - .5)).rgb + texture2D(uSrc, vUv + g * (2. / 3. - .5)).rgb), B = A * .5 + .25 * (texture2D(uSrc, vUv - g * .5).rgb + texture2D(uSrc, vUv + g * .5).rgb); float l = L(B);
        gl_FragColor = vec4(l < lo || l > hi ? A : B, 1.); }`, { uSrc: V(), uTx: { value: new THREE.Vector2() } });
  }

  resize(w: number, h: number): void {
    w = Math.max(8, Math.round(w)); h = Math.max(8, Math.round(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    const q = this.q, type = this.type;
    for (const t of [this.main, this.pre, this.ao, this.aoB, this.fog, this.fogB, this.shaft, this.shaftB, this.ldr, this.mid, ...this.mips, ...this.ups]) { t?.depthTexture?.dispose(); t?.dispose(); }
    const rt = (a: number, b: number, o: THREE.RenderTargetOptions = {}): THREE.WebGLRenderTarget => new THREE.WebGLRenderTarget(Math.max(2, Math.round(a)), Math.max(2, Math.round(b)), { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
    this.main = rt(w, h, { depthBuffer: true, samples: this.retro ? 0 : q.msaa });
    this.pre = rt(w, h, { type: THREE.UnsignedByteType, depthBuffer: true });
    this.pre.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.d.uDepth.value = this.pre.depthTexture;
    const half = w * h > 1e6 || q.aoSlices < 2 ? 2 : 1;
    this.ao = rt(w / half, h / half, { type: THREE.UnsignedByteType }); this.aoB = rt(w / half, h / half, { type: THREE.UnsignedByteType });
    this.fog = rt(w / q.fogDiv, h / q.fogDiv); this.fogB = rt(w / q.fogDiv, h / q.fogDiv);
    this.shaft = rt(w / 4, h / 4); this.shaftB = rt(w / 4, h / 4);
    this.ldr = rt(w, h, { type: THREE.UnsignedByteType });
    this.mid = rt(w, h);
    this.mips = []; this.ups = [];
    for (let i = 0; i < q.bloom; i++) { const k = 2 ** (i + 1); if (Math.min(w, h) / k < 6) break; this.mips.push(rt(w / k, h / k)); this.ups.push(rt(w / k, h / k)); }
    (U.uRes.value as THREE.Vector2).set(w, h);
  }

  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera): void {
    const { r, q, m } = this;
    const L = cam.layers.mask;
    this.calls = this.triangles = 0;
    const count = (): void => { this.calls += r.info.render.calls; this.triangles += r.info.render.triangles; };
    this.d.uInvP.value.copy(cam.projectionMatrixInverse);
    this.d.uNF.value.set(cam.near, cam.far);
    this.invV.value.copy(cam.matrixWorld);
    r.autoClear = true;

    // 1. kedalaman
    const needDepth = hasDepth(q);
    if (needDepth) {
      cam.layers.set(LAYER.static); cam.layers.enable(LAYER.dynamic);
      scene.overrideMaterial = this.depthMat;
      r.setRenderTarget(this.pre); r.render(scene, cam); count();
      scene.overrideMaterial = null;
    }
    // 2. ambient occlusion
    U.uAo.value = white;
    if (q.aoSlices > 0) {
      (m.ao.uniforms.uPx.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
      m.ao.uniforms.uProj.value = (this.h / 2) * cam.projectionMatrix.elements[5];
      fullscreen(r, m.ao, this.ao);
      m.aoBlur.uniforms.uSrc.value = this.ao.texture;
      (m.aoBlur.uniforms.uTx.value as THREE.Vector2).set(1 / this.ao.width, 1 / this.ao.height);
      fullscreen(r, m.aoBlur, this.aoB);
      U.uAo.value = this.aoB.texture;
    }
    // 3. gambar utama: benda padat
    const split = hasDepth(q), o = m.out.uniforms;
    cam.layers.enableAll();
    if (split) cam.layers.disable(LAYER.glass);
    r.setRenderTarget(this.main); r.render(scene, cam); count();
    let hdr = this.main;

    // 4. kabut volumetrik, lalu air dan partikel
    if (split) {
      const mid = m.mid.uniforms;
      if (q.fogSteps > 0) {
        fullscreen(r, m.fog, this.fog);
        m.fogBlur.uniforms.uSrc.value = this.fog.texture;
        (m.fogBlur.uniforms.uTx.value as THREE.Vector2).set(1 / this.fog.width, 1 / this.fog.height);
        fullscreen(r, m.fogBlur, this.fogB);
        mid.uFog.value = this.fogB.texture;
        (mid.uFogTx.value as THREE.Vector2).set(1 / this.fogB.width, 1 / this.fogB.height);
      }
      mid.uSrc.value = this.main.texture;
      fullscreen(r, m.mid, this.mid);
      U.uScene.value = this.main.texture;
      cam.layers.set(LAYER.glass);
      r.autoClear = false;
      if (U.uDebug.value === 0) { r.setRenderTarget(this.mid); r.render(scene, cam); count(); }
      r.autoClear = true;
      hdr = this.mid;
    }
    cam.layers.mask = L;
    o.uShaftK.value = 0;
    if (q.shafts) {
      const s = this.sunUv.value.copy(U.uSun.value as THREE.Vector3).multiplyScalar(400).add(cam.position).project(cam);
      const facing = cam.getWorldDirection(new THREE.Vector3()).dot(U.uSun.value as THREE.Vector3);
      const k = THREE.MathUtils.smoothstep(facing, 0.25, 0.75);
      s.x = s.x * 0.5 + 0.5; s.y = s.y * 0.5 + 0.5;
      if (k > 0.01) {
        m.mask.uniforms.uSrc.value = hdr.texture; m.mask.uniforms.uAspect.value = cam.aspect;
        fullscreen(r, m.mask, this.shaft);
        m.shaft.uniforms.uSrc.value = this.shaft.texture; m.shaft.uniforms.uLen.value = 0.92; fullscreen(r, m.shaft, this.shaftB);
        m.shaft.uniforms.uSrc.value = this.shaftB.texture; m.shaft.uniforms.uLen.value = 0.14; fullscreen(r, m.shaft, this.shaft);
        o.uShaft.value = this.shaft.texture; o.uShaftK.value = k * 0.02;
      }
    }
    // 5. bloom
    o.uBloom.value = black;
    if (this.mips.length) {
      let src: THREE.Texture = hdr.texture, sw = this.w, sh = this.h;
      this.mips.forEach((t, i) => {
        m.down.uniforms.uSrc.value = src; m.down.uniforms.uFirst.value = i === 0 ? 1 : 0; (m.down.uniforms.uTx.value as THREE.Vector2).set(1 / sw, 1 / sh);
        fullscreen(r, m.down, t); src = t.texture; sw = t.width; sh = t.height;
      });
      let up = this.mips[this.mips.length - 1];
      for (let i = this.mips.length - 2; i >= 0; i--) {
        m.up.uniforms.uSrc.value = up.texture; m.up.uniforms.uAdd.value = this.mips[i].texture; m.up.uniforms.uK.value = 0.85; (m.up.uniforms.uTx.value as THREE.Vector2).set(1 / up.width, 1 / up.height);
        fullscreen(r, m.up, this.ups[i]); up = this.ups[i];
      }
      o.uBloom.value = up.texture;
    }
    // 6. tone mapping filmik, gradasi warna, butiran film
    o.uSrc.value = hdr.texture; o.uRetro.value = this.retro ? 1 : 0;
    if (q.fxaa && !this.retro) {
      fullscreen(r, m.out, this.ldr);
      m.fxaa.uniforms.uSrc.value = this.ldr.texture; (m.fxaa.uniforms.uTx.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
      fullscreen(r, m.fxaa, null);
    } else fullscreen(r, m.out, null);
    void this.shadow;
  }
  get depth(): THREE.Texture | null { return hasDepth(this.q) ? this.d.uDepth.value : null; }
}
const black = ((): THREE.DataTexture => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); t.needsUpdate = true; return t; })();
