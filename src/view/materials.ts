import * as THREE from 'three';
import { Rng } from '../core/math';

/** Lapisan tekstur 64x64. Semuanya abu-abu; warna datang dari vertex color, seperti di game PS1. */
export const TEX = {
  plain: 0, asphalt: 1, grass: 2, dirt: 3, brick: 4, plaster: 5, roof: 6, wood: 7, metal: 8, concrete: 9, paving: 10,
  leaf: 11, tarp: 12, paint: 13, crate: 14, rice: 15, iRocket: 16, iHoming: 17, iMine: 18, iRepair: 19, iTurbo: 20, thatch: 21,
} as const;
export type TexName = keyof typeof TEX;
const LAYERS = 22;
const S = 64;

type Put = (x: number, y: number, v: number) => void;

function buildLayers(): THREE.DataArrayTexture {
  const data = new Uint8Array(S * S * LAYERS * 4);
  const rng = new Rng(4242);
  const layer = (i: number, fn: (put: Put, r: () => number) => void): void => {
    const base = i * S * S * 4;
    const put: Put = (x, y, v) => {
      const k = base + ((((y % S) + S) % S) * S + (((x % S) + S) % S)) * 4;
      const c = Math.max(0, Math.min(255, v * 255));
      data[k] = data[k + 1] = data[k + 2] = c;
      data[k + 3] = 255;
    };
    fn(put, () => rng.next());
  };
  const noise = (put: Put, r: () => number, lo: number, hi: number, cell = 2): void => {
    for (let y = 0; y < S; y += cell)
      for (let x = 0; x < S; x += cell) {
        const v = lo + (hi - lo) * r();
        for (let b = 0; b < cell; b++) for (let a = 0; a < cell; a++) put(x + a, y + b, v);
      }
  };
  layer(TEX.plain, (p) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p(x, y, 1); });
  layer(TEX.asphalt, (p, r) => {
    noise(p, r, 0.8, 0.98);
    for (let i = 0; i < 26; i++) { const x = r() * S; const y = r() * S; p(x | 0, y | 0, 0.62); p((x + 1) | 0, y | 0, 0.66); }
    let cx = r() * S; for (let y = 0; y < 40; y++) { cx += r() * 2 - 1; p(cx | 0, y, 0.6); }
  });
  layer(TEX.grass, (p, r) => {
    noise(p, r, 0.76, 0.94);
    for (let i = 0; i < 130; i++) { const x = (r() * S) | 0; const y = (r() * S) | 0; const v = r() < 0.5 ? 1 : 0.66; p(x, y, v); p(x, y + 1, v); p(x, y + 2, v * 0.95); }
  });
  layer(TEX.dirt, (p, r) => { noise(p, r, 0.8, 1); for (let i = 0; i < 40; i++) p((r() * S) | 0, (r() * S) | 0, 0.6); });
  layer(TEX.brick, (p, r) => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const row = y >> 3; const off = row & 1 ? 8 : 0;
      const mortar = (y & 7) === 0 || ((x + off) & 15) === 0;
      p(x, y, mortar ? 0.62 : 0.84 + ((((x + off) >> 4) * 7 + row * 13) % 5) * 0.035 + r() * 0.03);
    }
  });
  layer(TEX.plaster, (p, r) => { noise(p, r, 0.92, 1, 4); for (let i = 0; i < 7; i++) { const x = (r() * S) | 0; const l = 6 + r() * 16; for (let y = 0; y < l; y++) p(x, y, 0.84); } });
  layer(TEX.roof, (p) => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const row = y >> 3; const u = (x + (row & 1) * 4) & 7; const e = y & 7;
      p(x, y, (e === 0 ? 0.55 : 0.78 + e * 0.025) * (u === 0 ? 0.74 : 0.9 + Math.sin((u / 7) * Math.PI) * 0.1));
    }
  });
  layer(TEX.wood, (p, r) => {
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) { const b = x >> 4; p(x, y, (x & 15) === 0 ? 0.5 : 0.82 + ((b * 5) % 3) * 0.06 + Math.sin(y * 0.35 + b * 9 + Math.sin(x)) * 0.04 + r() * 0.03); }
  });
  layer(TEX.metal, (p, r) => { for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) p(x, y, 0.82 + Math.sin((x / 8) * Math.PI * 2) * 0.16 + r() * 0.02); });
  layer(TEX.concrete, (p, r) => { noise(p, r, 0.88, 1); for (let i = 0; i < S; i++) { p(i, 0, 0.7); p(0, i, 0.7); } });
  layer(TEX.paving, (p, r) => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const row = y >> 3; const g = (y & 7) === 0 || ((x + (row & 1) * 8) & 15) === 0;
      p(x, y, g ? 0.66 : 0.88 + r() * 0.1);
    }
  });
  layer(TEX.leaf, (p, r) => { noise(p, r, 0.7, 1, 4); for (let i = 0; i < 70; i++) p((r() * S) | 0, (r() * S) | 0, 0.55); });
  layer(TEX.tarp, (p) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p(x, y, (x >> 4) & 1 ? 1 : 0.52); });
  layer(TEX.paint, (p, r) => { noise(p, r, 0.95, 1, 4); for (let i = 0; i < 14; i++) p((r() * S) | 0, (r() * S) | 0, 0.72); });
  const crate = (p: Put, r: () => number): void => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const e = Math.min(x, y, S - 1 - x, S - 1 - y);
      p(x, y, e < 5 ? (e === 4 ? 0.3 : 0.62) : 0.3 + ((x >> 3) & 1) * 0.03 + r() * 0.02);
    }
  };
  layer(TEX.crate, crate);
  layer(TEX.rice, (p, r) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p(x, y, (x & 7) < 3 ? 0.66 + r() * 0.1 : 0.88 + r() * 0.12); });
  layer(TEX.thatch, (p, r) => { for (let x = 0; x < S; x++) { let v = 0.7 + r() * 0.3; for (let y = 0; y < S; y++) { if (r() < 0.08) v = 0.65 + r() * 0.35; p(x, y, (y & 15) === 0 ? 0.5 : v); } } });

  // ikon kotak senjata, digambar dari piksel 11x11 supaya tegas dari jauh
  const icons: [number, string[]][] = [
    [TEX.iRocket, ['.....#.....', '....###....', '....###....', '...#####...', '...#####...', '...#####...', '...#####...', '..#######..', '.##.###.##.', '.#..#.#..#.', '....#.#....']],
    [TEX.iHoming, ['....###....', '..##.#.##..', '.#...#...#.', '.#...#...#.', '#.........#', '####.#.####', '#.........#', '.#...#...#.', '.#...#...#.', '..##.#.##..', '....###....']],
    [TEX.iMine, ['...#####...', '...#...#...', '....###....', '..#######..', '.#########.', '.#########.', '.#########.', '.#########.', '..#######..', '..#######..', '...#####...']],
    [TEX.iRepair, ['.##.....##.', '.###...###.', '..###.###..', '...#####...', '....###....', '...#####...', '..###.###..', '.###...###.', '###.....###', '##.......##', '...........']],
    [TEX.iTurbo, ['......##...', '.....##....', '....##.....', '...###.....', '..#######..', '.....###...', '.....##....', '....##.....', '...##......', '..##.......', '...........']],
  ];
  for (const [i, rows] of icons) {
    layer(i, (p, r) => {
      crate(p, r);
      rows.forEach((row, y) => [...row].forEach((c, x) => {
        if (c !== '#') return;
        for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) p(10 + x * 4 + a, 53 - y * 4 - b, 1);
      }));
    });
  }
  const t = new THREE.DataArrayTexture(data, S, S, LAYERS);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

/** Uniform bersama untuk gaya retro: getar titik sudut dan warna 15-bit dengan dither. */
export const retro = {
  uRes: { value: new THREE.Vector2(640, 360) },
  uRetro: { value: 1 },
  uTime: { value: 0 },
};

export const DITHER_GLSL = /* glsl */ `
  uniform float uRetro;
  vec3 retroColor(vec3 c) {
    if (uRetro < 0.5) return c;
    ivec2 p = ivec2(gl_FragCoord.xy) & 3;
    int i = p.x + p.y * 4;
    float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
    return floor(c * 40.0 + (m[i] + 0.5) / 16.0) / 40.0;
  }
`;
export const SNAP_GLSL = /* glsl */ `
  uniform vec2 uRes;
  uniform float uRetroV;
  vec4 retroSnap(vec4 p) {
    if (uRetroV < 0.5 || p.w <= 0.0) return p;
    vec2 g = uRes * 0.5;
    p.xy = floor(p.xy / p.w * g + 0.5) / g * p.w;
    return p;
  }
`;

const tiles = buildLayers();

function patch(m: THREE.Material, tiled: boolean): void {
  m.onBeforeCompile = (s) => {
    s.uniforms.uTiles = { value: tiles };
    s.uniforms.uRes = retro.uRes;
    s.uniforms.uRetro = retro.uRetro;
    s.uniforms.uRetroV = retro.uRetro;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${SNAP_GLSL}\n${tiled ? 'attribute float layer; attribute vec2 tuv; varying vec2 vTuv; flat varying float vLayer;' : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n gl_Position = retroSnap(gl_Position);\n${tiled ? 'vTuv = tuv; vLayer = layer;' : ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${DITHER_GLSL}\n${tiled ? 'precision mediump sampler2DArray; uniform sampler2DArray uTiles; varying vec2 vTuv; flat varying float vLayer;' : ''}`)
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.rgb = retroColor(gl_FragColor.rgb);');
    if (tiled) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= texture(uTiles, vec3(vTuv, floor(vLayer + 0.5))).rgb;');
  };
  m.customProgramCacheKey = () => `vg-${tiled ? 1 : 0}`;
}

/** Bahan utama untuk hampir semua benda: satu material, banyak tekstur. */
export function makeWorldMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  patch(m, true);
  return m;
}
export const worldMat = makeWorldMaterial();

// ---------- papan tulisan ----------

export interface SignRect { u0: number; v0: number; u1: number; v1: number }
const SIGN_W = 2048;
const SIGN_H = 1024;
export const signs: Record<string, SignRect> = {};
let signTex: THREE.CanvasTexture | null = null;

interface SignSpec { text: string; w: number; h: number; bg: string; fg: string; sub?: string; edge?: string; style?: 'stripe' | 'check' | 'plain' }
const SIGNS: Record<string, SignSpec> = {
  warung: { text: 'WARUNG BU TINI', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'nasi rames - es teh - kopi', edge: '#ffc914' },
  warung2: { text: 'PECEL LELE', w: 512, h: 96, bg: '#ffc914', fg: '#b3152b', sub: 'ayam - bebek - sambal gila', edge: '#17a05e' },
  warung3: { text: 'TAMBAL BAN', w: 512, h: 96, bg: '#1b1b24', fg: '#ffc914', sub: '24 jam - tubles - isi angin', edge: '#d7263d' },
  spbu: { text: 'POM BENSIN', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffffff', sub: 'mulai dari nol ya', edge: '#ffc914' },
  toko: { text: 'TOKO SUMBER REJO', w: 512, h: 96, bg: '#17a05e', fg: '#fff6c9', sub: 'sembako - pulsa - petasan', edge: '#ffc914' },
  pasar: { text: 'PASAR SIMPANG 4', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffc914', edge: '#ffffff' },
  terminal: { text: 'TERMINAL', w: 512, h: 96, bg: '#17a05e', fg: '#ffffff', sub: 'hati-hati calo', edge: '#ffffff' },
  kampung: { text: 'KAMPUNG RUKUN', w: 512, h: 96, bg: '#d7263d', fg: '#ffffff', sub: 'ngebut benjol', edge: '#ffffff' },
  angkot: { text: '08', w: 128, h: 64, bg: '#ffffff', fg: '#b3152b', sub: 'PASAR-PP' },
  angkotBack: { text: 'DOA IBU', w: 256, h: 64, bg: '#101018', fg: '#ffc914' },
  truk1: { text: 'PULANG MALU', w: 512, h: 96, bg: '#1f4e9e', fg: '#ffc914', sub: 'tak pulang rindu', edge: '#d7263d', style: 'stripe' },
  truk2: { text: 'UTAMAKAN SELAMAT', w: 512, h: 64, bg: '#d7263d', fg: '#ffffff' },
  bus: { text: 'MALAM JAYA', w: 512, h: 96, bg: '#00000000', fg: '#ffc914' },
  busTop: { text: 'LINTAS MALAM', w: 256, h: 48, bg: '#0c0c12', fg: '#ff9f1c' },
  pikap: { text: 'SAYUR SEGAR', w: 256, h: 64, bg: '#17a05e', fg: '#ffffff' },
  plate: { text: 'B 1945 VG', w: 128, h: 48, bg: '#f4f4f0', fg: '#14141a' },
  kaki5: { text: 'BAKSO', w: 256, h: 64, bg: '#1f4e9e', fg: '#ffffff' },
  ad0: { text: 'JAMU KUAT', w: 512, h: 256, bg: '#17a05e', fg: '#ffc914', sub: 'sekali teguk, turbo!', edge: '#ffffff', style: 'stripe' },
  ad1: { text: 'KERUPUK RAJA', w: 512, h: 256, bg: '#d7263d', fg: '#ffffff', sub: 'kriuknya sampai tetangga', edge: '#ffc914', style: 'stripe' },
  ad2: { text: 'SERVIS TV', w: 512, h: 256, bg: '#1f4e9e', fg: '#ffffff', sub: 'rusak dikit jadi rusak banget', edge: '#ffc914' },
  zebra: { text: '', w: 128, h: 128, bg: '#00000000', fg: '#e9e7dc', style: 'check' },
};

export function buildSigns(): void {
  const c = document.createElement('canvas');
  c.width = SIGN_W;
  c.height = SIGN_H;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, SIGN_W, SIGN_H);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let x = 0;
  let y = 0;
  let row = 0;
  const order = Object.entries(SIGNS).sort((a, b) => b[1].h - a[1].h);
  for (const [name, s] of order) {
    if (x + s.w > SIGN_W) { x = 0; y += row; row = 0; }
    row = Math.max(row, s.h);
    g.save();
    g.beginPath();
    g.rect(x, y, s.w, s.h);
    g.clip();
    g.fillStyle = s.bg;
    g.fillRect(x, y, s.w, s.h);
    if (s.style === 'stripe') {
      g.fillStyle = 'rgba(255,255,255,0.10)';
      for (let k = -s.h; k < s.w; k += 48) { g.beginPath(); g.moveTo(x + k, y + s.h); g.lineTo(x + k + 24, y + s.h); g.lineTo(x + k + 24 + s.h, y); g.lineTo(x + k + s.h, y); g.fill(); }
    }
    if (s.style === 'check') {
      g.fillStyle = s.fg;
      for (let k = 0; k < s.w; k += 32) g.fillRect(x + k, y, 18, s.h);
    }
    if (s.edge) { g.strokeStyle = s.edge; g.lineWidth = s.h * 0.1; g.strokeRect(x + s.h * 0.03, y + s.h * 0.03, s.w - s.h * 0.06, s.h - s.h * 0.06); }
    if (s.text) {
      let size = s.h * (s.sub ? 0.5 : 0.66);
      g.font = `${size}px Bungee, Impact, sans-serif`;
      const w = g.measureText(s.text).width;
      const max = s.w * 0.88;
      if (w > max) { size *= max / w; g.font = `${size}px Bungee, Impact, sans-serif`; }
      const ty = y + s.h * (s.sub ? 0.4 : 0.54);
      g.fillStyle = 'rgba(0,0,0,0.45)';
      g.fillText(s.text, x + s.w / 2 + size * 0.06, ty + size * 0.07);
      g.fillStyle = s.fg;
      g.fillText(s.text, x + s.w / 2, ty);
    }
    if (s.sub) {
      g.font = `700 ${s.h * 0.2}px "Barlow Condensed", Arial, sans-serif`;
      g.fillStyle = s.fg;
      g.fillText(s.sub, x + s.w / 2, y + s.h * 0.78);
    }
    g.restore();
    // v dibalik karena kanvas mulai dari atas
    signs[name] = { u0: (x + 0.5) / SIGN_W, u1: (x + s.w - 0.5) / SIGN_W, v0: 1 - (y + s.h - 0.5) / SIGN_H, v1: 1 - (y + 0.5) / SIGN_H };
    x += s.w;
  }
  if (!signTex) {
    signTex = new THREE.CanvasTexture(c);
    signTex.colorSpace = THREE.SRGBColorSpace;
    signTex.magFilter = THREE.NearestFilter;
    signTex.minFilter = THREE.LinearMipmapLinearFilter;
    signTex.anisotropy = 4;
    signMat.map = signTex;
    signMat.needsUpdate = true;
  }
}
export const signMat = new THREE.MeshLambertMaterial({ alphaTest: 0.4, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
patch(signMat, false);
