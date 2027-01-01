import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { ENV_GLSL, LIGHT_GLSL } from './chunks';
import { addGlass, envDef, SOFT_GLSL, U } from './lit';
import { LAYER } from './shadow';

export const WATER_Y = -1.75;

/** Permukaan kali: riak dua arah, pantulan langit Fresnel, warna menurut kedalaman, buih di tepi dan di sekitar kendaraan. */
export function buildWater(arena: Arena): THREE.Mesh {
  const g = new THREE.PlaneGeometry(206, 15, 206, 24);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, depth = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) depth[i] = WATER_Y - arena.terrain(p.getX(i), p.getZ(i) - 58.5);
  g.setAttribute('depth', new THREE.BufferAttribute(depth, 1));
  const m = new THREE.ShaderMaterial({
    name: 'air', transparent: true, depthWrite: false, defines: { ...envDef() },
    uniforms: U,
    vertexShader: 'attribute float depth; varying float vDp; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vDp = depth; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying float vDp; varying vec3 vP; uniform sampler2D uNoise; uniform float uTime; uniform vec4 uCars[6]; uniform vec2 uRes; uniform sampler2D uScene;
      ${LIGHT_GLSL} ${ENV_GLSL} ${SOFT_GLSL}
      float hgt(vec2 p) { return texture(uNoise, p * vec2(.07, .13) + vec2(uTime * .045, 0.)).g * .55 + texture(uNoise, p * vec2(.19, .27) + vec2(uTime * .07, uTime * .02)).b * .3 + texture(uNoise, p * .55 - vec2(uTime * .05, uTime * .04)).b * .15; }
      void main(){
        if (vDp < 0.) discard; float vz = -(viewMatrix * vec4(vP, 1.)).z;
        #ifdef SOFT
          float sz = sceneZ(); if (vz > sz + .02) discard;
        #endif
        vec2 p = vP.xz; float e = .12, h = hgt(p); vec2 gr = vec2(hgt(p + vec2(e, 0.)) - h, hgt(p + vec2(0., e)) - h) / e;
        float foam = smoothstep(.1, .0, vDp + (h - .5) * .16) * .6;
        for (int i = 0; i < 6; i++) { vec2 d = p - uCars[i].xz; float l = length(d), on = step(uCars[i].y, ${(WATER_Y + 2.4).toFixed(2)}) * step(-20., uCars[i].y); if (l > 9. || on < .5) continue;
          float sp = clamp(uCars[i].w / 14., .12, 1.), w = sin(l * 4.2 - uTime * 9.) * exp(-l * .42) * sp; gr += d / max(l, .1) * w * .55; foam = max(foam, smoothstep(3.1, 1.2, l) * sp * (.25 + h * .8)); }
        vec3 N = normalize(vec3(-gr.x * .42, 1., -gr.y * .42)), V = normalize(cameraPosition - vP); float nv = clamp(dot(N, V), .02, 1.);
        float sh = sunShadow(vP, vec3(0., 1., 0.)), op = skyOpen(vP + vec3(0., .2, 0.));
        vec3 deep = vec3(.05, .075, .035), shal = vec3(.2, .17, .075), body = mix(shal, deep, smoothstep(0., 1.1, vDp));
        vec3 c = body * (uSunCol * sh * (.3 + .7 * uSun.y) + envAt(vec3(0., 1., 0.), 1.) * op);
        #ifdef SOFT
          // pembiasan: dasar kali dan roda terlihat bergoyang lewat air keruh
          vec2 su = gl_FragCoord.xy / uRes, of = gr * vec2(.05, .05) / (1. + vz * .12); float z2 = textureLod(uDepth, su + of, 0.).r; z2 = .3 * 1200. / (1200. - z2 * 1199.7); if (z2 < vz) { of = vec2(0.); z2 = sz; }
          float path = max(0., z2 - vz); vec3 bed = textureLod(uScene, su + of, 0.).rgb; c = mix(c, bed * vec3(.62, .66, .5), exp(-path * 1.15));
        #endif
        vec3 R = reflect(-V, N); R.y = abs(R.y); float F = .02 + .98 * pow(1. - nv, 5.);
        c = mix(c, envAt(R, .05) * mix(.35, 1., op), F);
        vec3 H = normalize(uSun + V); c += uSunCol * sh * min(ggx(clamp(dot(N, H), 0., 1.), clamp(dot(N, uSun), 0., 1.), nv, .13), 60.) * .06 * 3.14159;
        foam *= smoothstep(.42, .7, texture(uNoise, p * .45 + uTime * .03).b * .6 + texture(uNoise, p * 1.3 - uTime * .05).b * .4 + foam * .22);
        c = mix(c, vec3(.78, .76, .68) * (uSunCol * sh * .6 + envAt(vec3(0., 1., 0.), 1.)), foam * .8);
        float al = max(foam, smoothstep(0., .5, vDp) * .5 + .42 + F * .4);
        #ifdef SOFT
          al = 1.;
        #endif
        gl_FragColor = vec4(aerial(c, vP, cameraPosition), al); }`,
  });
  const w = new THREE.Mesh(g, addGlass(m));
  w.position.set(0, WATER_Y, -58.5);
  w.layers.set(LAYER.glass);
  w.renderOrder = 1;
  w.name = 'kali';
  return w;
}
