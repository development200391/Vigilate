import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { CELL, GRID_N, MAP_HALF } from '../core/arena';
import { Rng } from '../core/math';
import { litMaterial } from './lit';

export interface Puddle { x: number; z: number; rx: number; rz: number; a: number }

/** Genangan sisa hujan di jalan, terminal, dan pasar. Posisinya juga dipakai efek cipratan. */
export function makePuddles(arena: Arena): Puddle[] {
  const r = new Rng(2024), out: Puddle[] = [];
  for (let k = 0; k < 900 && out.length < 46; k++) {
    const x = r.range(-98, 98), z = r.range(-98, 98), zn = arena.zone(x, z);
    if (!(zn === 'road' || zn === 'concrete' || (zn === 'paving' && r.next() < 0.4) || (zn === 'dirt' && r.next() < 0.5))) continue;
    if (Math.hypot(x, z) < 8 || Math.abs(z + 58.5) < 14 || Math.abs(arena.terrain(x, z)) > 0.3) continue;
    if (arena.near(x, z).some((i) => { const p = arena.props[i]; return Math.hypot(p.x - x, p.z - z) < Math.max(p.hx, p.hz) + 2 && !p.round; })) continue;
    if (out.some((q) => Math.hypot(q.x - x, q.z - z) < 11)) continue;
    out.push({ x, z, rx: r.range(2.4, 5.2), rz: r.range(1.8, 3.4), a: r.range(0, 3.14) });
  }
  return out;
}
/** 0 di luar, mendekati 1 di tengah genangan. */
export function puddleAt(list: readonly Puddle[], x: number, z: number): number {
  let m = 0;
  for (const p of list) {
    const dx = x - p.x, dz = z - p.z;
    if (dx * dx + dz * dz > 40) continue;
    const c = Math.cos(p.a), s = Math.sin(p.a), u = (dx * c + dz * s) / p.rx, v = (-dx * s + dz * c) / p.rz;
    m = Math.max(m, 1 - Math.hypot(u, v));
  }
  return m;
}

/** Peta campuran permukaan tanah: 7 bobot + kelembapan, 0.47 m per piksel. */
function splat(arena: Arena, puddles: readonly Puddle[]): [THREE.DataTexture, THREE.DataTexture] {
  const S = 512, k = (MAP_HALF * 2) / S;
  const w = new Float32Array(S * S * 8);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const x = -MAP_HALF + (i + 0.5) * k, z = -MAP_HALF + (j + 0.5) * k, o = (j * S + i) * 8, zn = arena.zone(x, z), y = arena.terrain(x, z);
    const put = (c: number, v: number): void => { w[o + c] += v; };
    if (zn === 'road') put(1, 1);
    else if (zn === 'dirt') { put(2, 0.8); put(0, 0.2); }
    else if (zn === 'paving') put(3, 1);
    else if (zn === 'concrete') put(6, 1);
    else if (zn === 'river') { if (y < -0.35) put(5, 1); else { put(0, 0.75); put(2, 0.25); } if (y < -1.1) w[o + 7] = 0.42; }
    else if (zn === 'sawah') {
      const dike = (x - 36) % 9 < 1.5 || (z - 30) % 15 < 1.5;
      if (dike) { put(0, 0.7); put(2, 0.3); } else { put(4, 1); w[o + 7] = 0.58; }
    } else {
      // tanah terinjak di pinggir jalan
      let edge = 0;
      for (const [a, b] of [[1.7, 0], [-1.7, 0], [0, 1.7], [0, -1.7]]) { const q = arena.zone(x + a, z + b); if (q !== 'grass' && q !== 'sawah') edge = 1; }
      put(2, edge ? 0.6 : 0.04); put(0, edge ? 0.4 : 0.96);
    }
    const p = puddleAt(puddles, x, z);
    if (p > 0) w[o + 7] = Math.max(w[o + 7], Math.min(1, p * 1.25));
  }
  const mk = (off: number): THREE.DataTexture => {
    const d = new Uint8Array(S * S * 4);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) for (let c = 0; c < 4; c++) {
      let s = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) s += w[(Math.min(S - 1, Math.max(0, j + b)) * S + Math.min(S - 1, Math.max(0, i + a))) * 8 + off + c];
      d[(j * S + i) * 4 + c] = Math.min(255, (s / 9) * 255);
    }
    const t = new THREE.DataTexture(d, S, S);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  };
  return [mk(0), mk(4)];
}

export function buildGround(arena: Arena, puddles: readonly Puddle[]): THREE.Mesh {
  const N = GRID_N, pos = new Float32Array(N * N * 3), nor = new Float32Array(N * N * 3), idx: number[] = [];
  const H = (i: number, j: number): number => arena.heights[Math.min(N - 1, Math.max(0, j)) * N + Math.min(N - 1, Math.max(0, i))];
  const v = new THREE.Vector3();
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = (j * N + i) * 3;
    pos.set([-MAP_HALF + i * CELL, H(i, j), -MAP_HALF + j * CELL], k);
    v.set(H(i - 1, j) - H(i + 1, j), 2 * CELL, H(i, j - 1) - H(i, j + 1)).normalize();
    nor.set([v.x, v.y, v.z], k);
    if (i < N - 1 && j < N - 1) { const a = j * N + i; idx.push(a, a + N, a + 1, a + N + 1, a + 1, a + N); } // segitiga sama dengan Arena.terrain()
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(idx);
  const [a, b] = splat(arena, puddles);
  const m = new THREE.Mesh(g, litMaterial('ground', { uSplA: { value: a }, uSplB: { value: b } }));
  m.name = 'tanah';
  return m;
}
