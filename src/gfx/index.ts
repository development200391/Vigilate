import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { ArenaView } from '../view/arenaView';
import { setDetail } from '../view/meshbuf';
import { buildSigns } from '../view/signs';
import { Grass } from './grass';
import { bindPbr, depthMaterial, setEnvSize, setLitTier, U, white } from './lit';
import { initMaterials, MAT } from './mats';
import { Pipeline } from './post';
import type { Quality } from './quality';
import { QUALITY } from './quality';
import { buildSkyVisibility, LAYER, ShadowRig } from './shadow';
import { SkySystem, SUN } from './sky';
import { buildPbr } from './textures';

const ENV = 128;

/** Seluruh mesin gambar: tekstur, langit, bayangan, rumput, dan urutan render. */
export class Gfx {
  readonly scene = new THREE.Scene();
  readonly cam = new THREE.PerspectiveCamera(60, 1, 0.3, 1200);
  q: Quality;
  arenaView!: ArenaView;
  pipe!: Pipeline;
  sky!: SkySystem;
  shadow!: ShadowRig;
  grass!: Grass;
  /** Pengali resolusi yang turun otomatis saat perangkat kewalahan */
  scale = 1;
  private ratio = 1;
  /** Ada shader yang ditolak GPU ini: game menurunkan tingkat kualitas */
  broken = false;

  private constructor(readonly r: THREE.WebGLRenderer, readonly arena: Arena, tier: number) {
    this.q = QUALITY[tier];
  }

  static async create(canvas: HTMLCanvasElement, arena: Arena, tier: number, progress: (k: number, what: string) => void): Promise<Gfx> {
    const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = THREE.NoToneMapping;
    r.setPixelRatio(1);
    const g = new Gfx(r, arena, tier), q = g.q;
    r.debug.onShaderError = (gl, prog, vs, fs) => {
      g.broken = true;
      console.error('Shader gagal:', gl.getProgramInfoLog(prog), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs));
    };
    setDetail(q.detail);
    const pbr = await buildPbr(q.tex, Math.min(tier === 2 ? 8 : 4, r.capabilities.getMaxAnisotropy()), (k) => progress(k * 0.72, 'Mengecat angkot...'));
    bindPbr(pbr);
    setEnvSize(ENV * 4);
    setLitTier(q);
    U.uAo.value = white;
    initMaterials(buildSigns());
    progress(0.76, 'Menunggu matahari sore...');
    await new Promise((f) => setTimeout(f, 0));
    g.sky = new SkySystem(r, pbr.noise, U.uTime as { value: number }, MAT.far);
    if (g.sky.envSize !== ENV * 4) { setEnvSize(g.sky.envSize); setLitTier(q); }
    (U.uSun.value as THREE.Vector3).copy(SUN);
    (U.uSunCol.value as THREE.Color).copy(g.sky.sun);
    U.uSky.value = g.sky.lut.texture;
    U.uEnv.value = g.sky.env;
    g.sky.group.traverse((o) => o.layers.set(LAYER.sky));
    g.scene.add(g.sky.group);
    progress(0.82, 'Mendirikan kampung...');
    await new Promise((f) => setTimeout(f, 0));
    g.arenaView = new ArenaView(arena);
    g.scene.add(g.arenaView.group);
    const caster = depthMaterial();
    g.shadow = new ShadowRig(q.shadowStatic, q.shadowDynamic, caster, white);
    for (const [k, v] of Object.entries(g.shadow.uniforms)) if (k !== 'uOcc') U[k].value = v.value;
    g.arenaView.onChange = () => { g.shadow.dirty = true; };
    U.uOcc.value = buildSkyVisibility(r, g.scene, arena);
    progress(0.9, 'Menanam padi...');
    await new Promise((f) => setTimeout(f, 0));
    g.grass = new Grass(arena, q);
    g.scene.add(g.grass.group);
    g.pipe = new Pipeline(r, q, g.shadow, caster);
    progress(0.96, 'Memanaskan mesin...');
    return g;
  }

  /** Ganti tingkat kualitas tanpa memuat ulang (ukuran tekstur baru berlaku setelah muat ulang). */
  setQuality(tier: number): void {
    const q = QUALITY[tier];
    if (q === this.q) return;
    this.q = q;
    setLitTier(q);
    this.grass.dispose();
    this.grass = new Grass(this.arena, q);
    this.scene.add(this.grass.group);
    this.pipe.setQuality(q);
  }

  resize(cssW: number, cssH: number, retro: boolean, touch: boolean): void {
    const dpr = window.devicePixelRatio || 1, px = cssW * cssH;
    let k = Math.min(dpr, this.q.dpr) * this.scale;
    k = Math.min(k, Math.sqrt((this.q.msaa ? 3.2e6 : touch ? 0.95e6 : 1.7e6) / px));
    if (retro) k = Math.min(dpr, (touch ? 380 : 440) / Math.min(cssW, cssH));
    this.ratio = k;
    this.pipe.retro = retro;
    this.r.setSize(Math.round(cssW * k), Math.round(cssH * k), false);
    this.cam.aspect = cssW / cssH;
    this.cam.updateProjectionMatrix();
    this.pipe.resize(Math.round(cssW * k), Math.round(cssH * k));
    U.uDepth.value = this.pipe.depth;
  }
  get pixelRatio(): number { return this.ratio; }

  render(x: number, y: number, z: number): void {
    const c = this.cam;
    this.sky.group.position.set(c.position.x, 0, c.position.z);
    c.updateMatrixWorld();
    this.grass.update(c.position.x, c.position.z);
    this.shadow.update(this.r, this.scene, x, y, z);
    this.pipe.render(this.scene, c);
  }
}
