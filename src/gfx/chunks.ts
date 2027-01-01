import { SKYMAP_GLSL } from './sky';

const BLAST_GLSL = /* glsl */ `
  uniform vec4 uLp[2];
  uniform vec3 uLc[2];
  vec3 blastLight(vec3 p, vec3 n) {
    vec3 s = vec3(0.);
    #ifdef LIGHTS
      for (int i = 0; i < 2; i++) { if (uLp[i].w <= 0.) continue; vec3 d = uLp[i].xyz - p; float l2 = dot(d, d), q = clamp(1. - l2 / (uLp[i].w * uLp[i].w), 0., 1.);
        s += uLc[i] * q * q / (1. + l2 * .09) * clamp(dot(n, d) / sqrt(l2 + .01) * .8 + .2, 0., 1.); }
    #endif
    return s;
  }
`;

/**
 * Cahaya untuk vertex shader. Sengaja tanpa peta bayangan: Direct3D 11 (Chrome dan Edge di Windows) gagal membuat
 * vertex shader yang membaca sampler2DShadow, lalu mematikan seluruh konteks WebGL. Bayangan selalu dibaca di fragment.
 */
export const VERT_LIGHT_GLSL = /* glsl */ `
  uniform mat4 uShSM;
  uniform sampler2D uSky;
  uniform vec3 uSun, uSunCol;
  ${BLAST_GLSL}
`;
/** Pasangannya di fragment shader: q = posisi di peta bayangan statis yang dihitung vertex shader. */
export const PART_SHADOW_GLSL = /* glsl */ `
  float partShadow(vec3 q) { return textureLod(uShS, vec3(q.xy, q.z - .002), 0.); }
`;

/** Potongan GLSL bersama: dipakai material, air, rumput, dan partikel supaya semuanya tersinari sama. */
export const LIGHT_GLSL = /* glsl */ `
  precision highp sampler2DShadow;
  uniform sampler2DShadow uShS, uShD;
  uniform mat4 uShSM, uShDM;
  uniform vec2 uShTexel;
  uniform sampler2D uOcc, uSky, uEnv;
  uniform vec3 uSun, uSunCol;
  ${SKYMAP_GLSL}

  float tap(sampler2DShadow m, vec3 c, float t) {
    #ifdef SH_SOFT
      float s = 0.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(m, vec3(c.xy + vec2(x, y) * t * 1.25, c.z), 0.);
      return s / 9.;
    #else
      return (textureLod(m, vec3(c.xy + vec2(-.5, -.5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(.5, -.5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(-.5, .5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(.5, .5) * t, c.z), 0.)) * .25;
    #endif
  }
  float inside(vec3 c) { vec3 q = abs(c - .5); return step(max(q.x, max(q.y, q.z)), .498); }
  /** Cahaya matahari yang sampai: 0 = bayangan penuh. n menggeser titik supaya permukaan tidak membayangi dirinya. */
  float sunShadow(vec3 p, vec3 n) {
    float k = 1. - clamp(dot(n, uSun), 0., 1.);
    vec3 a = (uShSM * vec4(p + n * (.05 + .12 * k), 1.)).xyz; a.z -= .00035;
    vec3 b = (uShDM * vec4(p + n * (.03 + .07 * k), 1.)).xyz; b.z -= .0004;
    float s = inside(a) > 0. ? tap(uShS, a, uShTexel.x) : 1.;
    if (inside(b) > 0.) s = min(s, tap(uShD, b, uShTexel.y));
    return s;
  }
  float skyOpen(vec3 p) {
    vec2 uv = p.xz / ${(240).toFixed(1)} + .5;
    if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 1.;
    vec4 o = textureLod(uOcc, uv, 0.); float h = p.y - o.b;
    return h > 3.2 ? mix(o.g, 1., clamp((h - 3.2) / 2.4, 0., 1.)) : mix(o.r, o.g, clamp(h / 3.2, 0., 1.));
  }
  /** Perspektif udara: benda jauh memudar ke warna langit di arah yang sama. */
  vec3 aerial(vec3 c, vec3 p, vec3 cam) {
    vec3 d = p - cam; float l = length(d); d /= max(l, 1e-4);
    vec3 T = exp(-vec3(.0005, .0007, .00105) * max(0., l - 20.) * exp(-max(0., min(p.y, cam.y)) * .006));
    vec3 s = textureLod(uSky, skyUv(normalize(vec3(d.x, max(d.y, .03), d.z))), 0.).rgb; s /= 1. + max(s.r, max(s.g, s.b)) * .16; // silau dekat matahari diredam supaya lawan tetap terlihat
    return c * T + s * (1. - T) * .82;
  }
${BLAST_GLSL}`;

export const ENV_GLSL = /* glsl */ `
  #define ENVMAP_TYPE_CUBE_UV
  #include <common>
  #include <cube_uv_reflection_fragment>
  vec3 envAt(vec3 d, float rough) { return textureCubeUV(uEnv, d, rough).rgb; }
  vec3 envBrdf(vec3 f0, float rough, float nv) {
    vec4 r = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
    float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y; vec2 ab = vec2(-1.04, 1.04) * a + r.zw; return f0 * ab.x + ab.y; }
  float ggx(float nh, float nl, float nv, float rough) {
    float a = rough * rough, a2 = a * a, d = nh * nh * (a2 - 1.) + 1., k = a * .5;
    return a2 / (3.14159 * d * d + 1e-6) * .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); }
  vec3 bounceAo(float ao, vec3 alb) { vec3 a = 2.0404 * alb - .3324, b = -4.7951 * alb + .6417, c = 2.7552 * alb + .6903; return max(vec3(ao), ((ao * a + b) * ao + c) * ao); }
`;
