import * as THREE from 'three';
import { ENV_GLSL, LIGHT_GLSL } from './chunks';
import type { Quality } from './quality';
import type { Pbr } from './textures';
import { TEX } from './textures';

/** Uniform yang dipakai bersama oleh semua material. Diubah sekali, berlaku untuk semua. */
export const U: Record<string, THREE.IUniform> = {
  uTime: { value: 0 },
  uRes: { value: new THREE.Vector2(1, 1) },
  uAo: { value: null },
  uDebug: { value: 0 },
  uAlb: { value: null }, uNor: { value: null }, uOrm: { value: null }, uNoise: { value: null },
  uSun: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() },
  uSky: { value: null }, uEnv: { value: null },
  uShS: { value: null }, uShD: { value: null }, uShSM: { value: new THREE.Matrix4() }, uShDM: { value: new THREE.Matrix4() }, uShTexel: { value: new THREE.Vector2() },
  uOcc: { value: null },
  uDepth: { value: null }, uScene: { value: null },
  uLp: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uLc: { value: [new THREE.Vector3(), new THREE.Vector3()] },
  uCars: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 0)) },
};
export const white = ((): THREE.DataTexture => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t; })();

export function bindPbr(p: Pbr): void {
  U.uAlb.value = p.albedo; U.uNor.value = p.normal; U.uOrm.value = p.orm; U.uNoise.value = p.noise;
}

const envDefines = { h: 256 };
/** Ukuran peta PMREM menentukan konstanta pembacanya. */
export function setEnvSize(h: number): void { envDefines.h = h; }
export function envDef(): Record<string, string> {
  const max = Math.log2(envDefines.h) - 2;
  return { CUBEUV_TEXEL_WIDTH: (1 / (3 * Math.max(2 ** max, 112))).toFixed(10), CUBEUV_TEXEL_HEIGHT: (1 / envDefines.h).toFixed(10), CUBEUV_MAX_MIP: `${max.toFixed(1)}` };
}

const WIND = /* glsl */ `
  uniform float uTime;
  vec3 sway(vec3 w, float k) { float a = uTime * 1.7 + w.x * .22 + w.z * .17; return w + k * vec3(sin(a) * .16 + sin(a * 2.7 + w.y) * .05, sin(a * 1.9 + w.x) * .05, cos(a * .83) * .12); }
`;
const VS = /* glsl */ `
  attribute vec3 tint; attribute vec2 tuv; attribute float layer; attribute float wind;
  varying vec3 vP, vN, vC; varying vec2 vT; flat varying float vL;
  ${WIND}
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 w = m * vec4(position, 1.);
    if (wind > 0.) w.xyz = sway(w.xyz, wind);
    vP = w.xyz; vN = mat3(m) * normal; vC = tint; vL = layer;
    #ifdef USE_INSTANCING_COLOR
      vC *= instanceColor;
    #endif
    #ifdef SIGN
      vT = uv;
    #else
      vT = tuv;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const FS = /* glsl */ `
  precision highp sampler2DArray;
  uniform sampler2DArray uAlb, uNor, uOrm;
  uniform sampler2D uNoise, uAo, uMap, uSplA, uSplB;
  uniform vec2 uRes; uniform int uDebug; uniform float uTime;
  uniform vec3 uFlash; uniform float uHurt, uBrake, uShade;
  varying vec3 vP, vN, vC; varying vec2 vT; flat varying float vL;
  ${LIGHT_GLSL}
  ${ENV_GLSL}
  struct Surf { vec3 alb; vec3 n; float rough, metal, ao, sss, glow, coat; };

  vec3 bump(vec3 n, vec2 uv, vec2 t) {
    vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 a = dFdx(uv), b = dFdy(uv);
    vec3 p0 = cross(q1, n), p1 = cross(n, q0); vec3 T = p0 * a.x + p1 * b.x, B = p0 * a.y + p1 * b.y;
    float d = max(dot(T, T), dot(B, B)); if (d < 1e-20) return n;
    float s = inversesqrt(d); return normalize(T * (t.x * s) + B * (t.y * s) + n * sqrt(max(.05, 1. - dot(t, t)))); }

  #ifdef GROUND
  const float LY[7] = float[7](${[TEX.grass, TEX.asphalt, TEX.dirt, TEX.paving, TEX.rice, TEX.mud, TEX.concrete].map((n) => `${n}.`).join(',')});
  const float SC[7] = float[7](.36, .52, .31, .42, .25, .3, .25);
  const vec3 CO[7] = vec3[7](vec3(.12,.19,.035), vec3(.1,.099,.108), vec3(.175,.108,.06), vec3(.42,.2,.115), vec3(.12,.08,.04), vec3(.15,.088,.042), vec3(.33,.315,.28));
  void ground(inout Surf s) {
    vec2 g = vP.xz, dx = dFdx(g), dy = dFdy(g);
    vec3 n1 = texture(uNoise, g * .021).rgb, n2 = texture(uNoise, g * .17).rgb;
    vec2 j = (n2.rg - .5) * 2.2 + (texture(uNoise, g * .9).gb - .5) * .7;
    vec2 uv = (g + j) / 240. + .5; vec4 A = texture(uSplA, uv), B = texture(uSplB, uv);
    float w[7]; w[0] = A.r; w[1] = A.g; w[2] = A.b; w[3] = A.a; w[4] = B.r; w[5] = B.g; w[6] = B.b;
    vec3 alb = vec3(0.); vec2 nt = vec2(0.); vec3 orm = vec3(0.); float sum = 0., hh = 0., sss = 0.;
    for (int i = 0; i < 7; i++) {
      if (w[i] < .02) continue;
      vec3 q = vec3(g * SC[i], LY[i]); vec2 ddx = dx * SC[i], ddy = dy * SC[i];
      vec4 o = textureGrad(uOrm, q, ddx, ddy);
      float k = w[i] * w[i] * (.15 + o.a * o.a * 1.6); // campur menurut tinggi: kerikil menyembul, rumput menyelip
      vec3 a = textureGrad(uAlb, q, ddx, ddy).rgb * 1.72 * CO[i];
      vec2 t = textureGrad(uNor, q, ddx, ddy).rg * 2. - 1.;
      alb += a * k; nt += t * k; orm += o.rgb * k; hh += o.a * k; sss += (i == 0 ? .3 : 0.) * k; sum += k;
    }
    sum = 1. / max(sum, 1e-4); alb *= sum; nt *= sum; orm *= sum; hh *= sum; sss *= sum;
    alb *= mix(vec3(.74, .78, .8), vec3(1.24, 1.16, 1.04), n1.r) * (.82 + .36 * n2.g);
    // genangan: tempat rendah terisi air, sekitarnya lembap
    float wet = texture(uSplB, g / 240. + .5).a;
    float damp = smoothstep(.1, .55, wet), pool = smoothstep(.53, .6, wet + (.5 - hh) * .34 + (n2.b - .5) * .5 + (n2.r - .5) * .3);
    alb *= mix(1., .42, damp); alb = mix(alb, alb * .45, pool);
    orm.g = mix(orm.g, orm.g * .8, damp); orm.g = mix(orm.g, .035, pool); nt *= 1. - pool * .96;
    nt += pool * (texture(uNoise, g * .5 + uTime * .02).rg - texture(uNoise, g * .5 - uTime * .017 + .3).rg) * .05;
    s.alb = alb; s.n = normalize(s.n + vec3(nt.x, 0., nt.y)); s.ao = mix(orm.r, 1., pool); s.rough = orm.g; s.sss = sss * (1. - pool);
  }
  #endif

  void main() {
    Surf s; s.n = normalize(vN); s.metal = 0.; s.ao = 1.; s.sss = 0.; s.glow = 0.; s.coat = 0.; s.rough = .5;
    #ifdef DOUBLE
      if (!gl_FrontFacing) s.n = -s.n;
    #endif
    vec3 gn = s.n; float alpha = 1.;
    #if defined(GROUND)
      ground(s);
    #elif defined(SIGN)
      vec4 t = texture(uMap, vT); if (t.a < .4) discard; s.alb = t.rgb * .68; s.rough = .6;
    #else
      vec3 q = vec3(vT, floor(vL + .5)); vec4 a = texture(uAlb, q), nn = texture(uNor, q), o = texture(uOrm, q);
      a.rgb *= 1.72; // kebalikan skala penyimpanan
      #ifdef CUT
        bool cut = vL > ${TEX.leafs - 0.5} && vL < ${TEX.roadpaint + 0.5};
        if (cut) {
          vec2 ts = vT * float(textureSize(uAlb, 0).x); float mip = max(0., .5 * log2(max(dot(dFdx(ts), dFdx(ts)), dot(dFdy(ts), dFdy(ts)))));
          alpha = a.a * (1. + mip * .22); // daun jauh tidak menipis
          #ifdef A2C
            alpha = clamp((alpha - .5) / max(fwidth(alpha), 1e-4) + .5, 0., 1.); if (alpha < .02) discard;
          #else
            if (alpha < .5) discard;
          #endif
          a.a = 1.;
        }
      #endif
      s.alb = a.rgb * mix(vec3(1.), vC, a.a); s.n = bump(s.n, vT, nn.rg * 2. - 1.); s.sss = nn.b; s.glow = nn.a; s.ao = o.r; s.rough = o.g; s.metal = o.b;
      #ifdef FAR
        // hutan di lereng gunung: gumpalan tajuk pohon, makin halus makin jauh
        vec4 f1 = texture(uNoise, vT * .5), f2 = texture(uNoise, vT * 1.7 + .3); float cr = f2.b * .6 + f1.b * .4;
        s.alb = vC * (.55 + .5 * cr + .35 * f1.r); s.n = normalize(vN); s.ao = .55 + .45 * smoothstep(.2, .7, cr); s.sss = 0.; s.glow = 0.; s.metal = 0.;
      #endif
      #ifdef VEHICLE
        s.coat = abs(vL - ${TEX.paint}.) < .5 || abs(vL - ${TEX.glass}.) < .5 ? 1. : 0.;
        float soot = smoothstep(.62 - uHurt * .5, .78 - uHurt * .42, texture(uNoise, vT * .31 + vL * .13).r + (.5 - o.a) * .15) * step(.01, uHurt);
        s.alb = mix(s.alb, vec3(.018, .016, .015), soot * .9); s.rough = mix(s.rough, .95, soot); s.coat *= 1. - soot; s.glow *= 1. - soot;
        if (abs(vL - ${TEX.lampR}.) < .5) s.glow *= .5 + uBrake * 5.;
      #endif
    #endif
    vec3 N = s.n, V = normalize(cameraPosition - vP); float nv = clamp(abs(dot(N, V)), 1e-3, 1.);
    #ifdef FAR
      float sh = 1., open = 1., ssao = 1.;
    #else
      float sh = sunShadow(vP, gn), open = skyOpen(vP + gn * .15), ssao = textureLod(uAo, gl_FragCoord.xy / uRes, 0.).r;
    #endif
    float ao = s.ao * ssao * open;
    vec3 f0 = mix(vec3(.04), s.alb, s.metal), dif = s.alb * (1. - s.metal); s.rough = clamp(s.rough, .03, 1.);
    #ifdef FAR
      f0 = vec3(0.); s.rough = 1.;
    #endif
    // matahari
    vec3 L = uSun, Hv = normalize(L + V); float nl = clamp(dot(N, L), 0., 1.), nh = clamp(dot(N, Hv), 0., 1.), vh = clamp(dot(V, Hv), 0., 1.);
    vec3 F = f0 + (1. - f0) * pow(1. - vh, 5.);
    vec3 col = uSunCol * sh * nl * (dif + F * min(ggx(nh, nl, nv, max(s.rough, .07)), 40.) * 3.14159 * min(1., s.ao * 1.4));
    // subsurface: cahaya menembus daun, terpal, dan bendera dari belakang
    if (s.sss > .01) {
      float back = pow(clamp(dot(V, -normalize(L + N * .35)), 0., 1.), 3.) * .95 + clamp((-dot(N, L) + .45) / 1.45, 0., 1.) * .5;
      vec3 through = dif * (.55 + .75 * dif / max(max(dif.r, max(dif.g, dif.b)), .02));
      col += uSunCol * through * back * s.sss * mix(sh, 1., .22) * mix(.5, 1., s.ao);
    }
    // langit
    vec3 R = reflect(-V, N); R = normalize(mix(R, N, s.rough * s.rough * .6));
    vec3 irr = envAt(N, 1.), spc = envAt(R, s.rough);
    col += irr * dif * bounceAo(ao, dif);
    float so = clamp(pow(nv + ao, exp2(-16. * s.rough - 1.)) - 1. + ao, 0., 1.) * mix(1., smoothstep(-.5, .25, dot(R, gn)), .8) * mix(open, 1., .25);
    col += spc * envBrdf(f0, s.rough, nv) * so;
    #ifdef VEHICLE
      if (s.coat > .01) { // pernis bening di atas cat
        float fc = (.04 + .96 * pow(1. - nv, 5.)) * s.coat; vec3 Rc = reflect(-V, gn);
        col = col * (1. - fc) + envAt(Rc, .05) * fc * mix(open, 1., .3) * ssao + uSunCol * sh * min(ggx(clamp(dot(gn, Hv), 0., 1.), clamp(dot(gn, L), 0., 1.), nv, .1), 60.) * .04 * 3.14159 * s.coat * clamp(dot(gn, L), 0., 1.);
      }
    #endif
    col += dif * blastLight(vP, N);
    #if !defined(GROUND) && !defined(SIGN)
      col += s.glow * s.alb * 4.2;
    #endif
    #ifdef VEHICLE
      col = (col + uFlash) * uShade;
    #endif
    vec3 pre = col; col = aerial(col, vP, cameraPosition);
    if (uDebug > 0) {
      if (uDebug == 1) col = s.alb; else if (uDebug == 2) col = pow(N * .5 + .5, vec3(2.2)); else if (uDebug == 3) col = vec3(s.rough * s.rough); else if (uDebug == 4) col = vec3(ao * ao); else if (uDebug == 5) col = vec3(sh);
      else if (uDebug == 6) col = vec3(.02) + (s.sss > .01 ? uSunCol * s.alb * s.sss * .5 * clamp((-dot(N, L) + .45) / 1.45 + pow(clamp(dot(V, -L), 0., 1.), 3.), 0., 1.) : vec3(0.)); }
    gl_FragColor = vec4(min(col, vec3(90.)), alpha);
  }
`;

export type LitKind = 'solid' | 'cut' | 'ground' | 'sign' | 'vehicle' | 'far';
let tier: Quality | null = null;
const made: THREE.ShaderMaterial[] = [];

const defs = (kind: LitKind, q: Quality): Record<string, string> => ({
  ...envDef(),
  ...(q.shadowStatic > 2048 ? { SH_SOFT: '' } : {}),
  ...(q.lights ? { LIGHTS: '' } : {}),
  ...(kind === 'cut' ? { CUT: '', DOUBLE: '', ...(q.msaa ? { A2C: '' } : {}) } : {}),
  ...(kind === 'ground' ? { GROUND: '' } : {}),
  ...(kind === 'sign' ? { SIGN: '' } : {}),
  ...(kind === 'vehicle' ? { VEHICLE: '' } : {}),
  ...(kind === 'far' ? { FAR: '' } : {}),
});

export function litMaterial(kind: LitKind, own: Record<string, THREE.IUniform> = {}): THREE.ShaderMaterial {
  const q = tier!;
  const m = new THREE.ShaderMaterial({
    name: `lit-${kind}`, defines: defs(kind, q), uniforms: { ...U, ...own }, vertexShader: VS, fragmentShader: FS,
    side: kind === 'cut' ? THREE.DoubleSide : THREE.FrontSide, alphaToCoverage: kind === 'cut' && q.msaa > 0,
  });
  m.userData.kind = kind;
  if (kind === 'sign') { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
  made.push(m);
  return m;
}
/** Ganti tingkat kualitas saat game berjalan. */
export function setLitTier(q: Quality): void {
  tier = q;
  for (const m of made) { m.defines = defs(m.userData.kind as LitKind, q); m.alphaToCoverage = m.userData.kind === 'cut' && q.msaa > 0; m.needsUpdate = true; }
  for (const m of glass) glassTier(m, q);
}
export function dropLit(m: THREE.ShaderMaterial): void { const i = made.indexOf(m); if (i >= 0) made.splice(i, 1); m.dispose(); }

/**
 * Material tembus pandang (air, partikel). Di tingkat Sedang dan Tinggi digambar setelah kabut ke target tanpa
 * kedalaman, jadi pengujian kedalaman dilakukan di shader (SOFT); di Ringan memakai pengujian biasa.
 */
const glass: THREE.ShaderMaterial[] = [];
export function addGlass(m: THREE.ShaderMaterial): THREE.ShaderMaterial { glass.push(m); glassTier(m, tier!); return m; }
function glassTier(m: THREE.ShaderMaterial, q: Quality): void {
  const d = { ...m.defines } as Record<string, string>;
  const soft = hasDepth(q);
  if (soft) d.SOFT = ''; else delete d.SOFT;
  if (q.lights) d.LIGHTS = ''; else delete d.LIGHTS;
  m.defines = d; m.depthTest = !soft; m.needsUpdate = true;
}
export const hasDepth = (q: Quality): boolean => q.aoSlices > 0 || q.fogSteps > 0;
export const SOFT_GLSL = /* glsl */ `
  #ifdef SOFT
    uniform sampler2D uDepth;
    float sceneZ() { float z = textureLod(uDepth, gl_FragCoord.xy / uRes, 0.).r; return .3 * 1200. / (1200. - z * 1199.7); }
  #endif
`;

/** Hanya kedalaman: dipakai peta bayangan dan pra-pass AO. Daun tetap berlubang. */
export function depthMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    name: 'kedalaman', side: THREE.DoubleSide, uniforms: { uAlb: U.uAlb, uTime: U.uTime },
    vertexShader: `attribute vec2 tuv; attribute float layer; attribute float wind; varying vec2 vT; flat varying float vL; ${WIND}
      void main(){ mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec4 w = m * vec4(position, 1.); if (wind > 0.) w.xyz = sway(w.xyz, wind); vT = tuv; vL = layer; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `precision highp sampler2DArray; uniform sampler2DArray uAlb; varying vec2 vT; flat varying float vL;
      void main(){ if (vL > ${TEX.leafs - 0.5} && vL < ${TEX.roadpaint + 0.5} && texture(uAlb, vec3(vT, vL)).a < .4) discard; gl_FragColor = vec4(1.); }`,
  });
}
