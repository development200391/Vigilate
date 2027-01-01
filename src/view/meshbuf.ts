import * as THREE from 'three';
import type { TexName } from './materials';
import { signs, TEX } from './materials';

type P = readonly [number, number, number];
export interface FaceOpts {
  tex?: TexName;
  /** meter per satu ulangan tekstur */
  scale?: number;
  /** gelapkan bagian bawah (bayangan kontak palsu) */
  ao?: number;
  top?: number;
  /** penyempitan sisi atas: 1 = lurus */
  tx?: number;
  tz?: number;
  /** geser sisi atas sepanjang z */
  shear?: number;
  skip?: string; // huruf sisi yang dilewati: t b n s e w
}

const tmpC = new THREE.Color();
const va = new THREE.Vector3();
const vb = new THREE.Vector3();
const vc = new THREE.Vector3();
const vd = new THREE.Vector3();
const n1 = new THREE.Vector3();
const n2 = new THREE.Vector3();

/** Penyusun mesh low-poly: bentuk dasar + warna per titik + nomor tekstur, lalu digabung jadi satu geometri. */
export class MeshBuf {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private uv: number[] = [];
  private lay: number[] = [];
  private sPos: number[] = [];
  private sNor: number[] = [];
  private sUv: number[] = [];
  private m = new THREE.Matrix4();
  private stack: THREE.Matrix4[] = [];

  push(x: number, y: number, z: number, yaw = 0, pitch = 0, roll = 0, scale = 1): this {
    this.stack.push(this.m.clone());
    const t = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ')), new THREE.Vector3(scale, scale, scale));
    this.m.multiply(t);
    return this;
  }
  pop(): this {
    this.m = this.stack.pop() ?? new THREE.Matrix4();
    return this;
  }

  /** Segi empat a-b-c-d berlawanan jarum jam dilihat dari depan. */
  quad(a: P, b: P, c: P, d: P, color: number, o: FaceOpts & { shade?: readonly [number, number, number, number]; uv?: readonly number[] } = {}): void {
    va.set(...a).applyMatrix4(this.m);
    vb.set(...b).applyMatrix4(this.m);
    vc.set(...c).applyMatrix4(this.m);
    vd.set(...d).applyMatrix4(this.m);
    const s = 1 / (o.scale ?? 2);
    const w = Math.max(va.distanceTo(vb), vd.distanceTo(vc)) * s;
    const h = Math.max(va.distanceTo(vd), vb.distanceTo(vc)) * s;
    const u = o.uv ?? [0, 0, w, 0, w, h, 0, h];
    const k = o.shade ?? [1, 1, 1, 1];
    const L = TEX[o.tex ?? 'plain'];
    this.tri(va, vb, vc, color, L, u[0], u[1], u[2], u[3], u[4], u[5], k[0], k[1], k[2]);
    this.tri(va, vc, vd, color, L, u[0], u[1], u[4], u[5], u[6], u[7], k[0], k[2], k[3]);
  }

  private tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, color: number, L: number, u0: number, v0: number, u1: number, v1: number, u2: number, v2: number, s0: number, s1: number, s2: number): void {
    n1.subVectors(b, a);
    n2.subVectors(c, a);
    n1.cross(n2);
    if (n1.lengthSq() < 1e-12) return;
    n1.normalize();
    tmpC.setHex(color, THREE.SRGBColorSpace);
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < 3; i++) this.nor.push(n1.x, n1.y, n1.z);
    for (const s of [s0, s1, s2]) this.col.push(tmpC.r * s, tmpC.g * s, tmpC.b * s);
    this.uv.push(u0, v0, u1, v1, u2, v2);
    this.lay.push(L, L, L);
  }

  triangle(a: P, b: P, c: P, color: number, tex: TexName = 'plain', scale = 2): void {
    va.set(...a).applyMatrix4(this.m);
    vb.set(...b).applyMatrix4(this.m);
    vc.set(...c).applyMatrix4(this.m);
    const w = va.distanceTo(vb) / scale;
    const h = va.distanceTo(vc) / scale;
    this.tri(va, vb, vc, color, TEX[tex], 0, 0, w, 0, w / 2, h, 1, 1, 1);
  }

  /** Segitiga dengan warna per titik (untuk tanah). Koordinat sudah dunia. */
  rawTri(p: readonly number[], n: readonly number[], c: readonly number[], uv: readonly number[], tex: TexName): void {
    this.pos.push(...p);
    this.nor.push(...n);
    this.col.push(...c);
    this.uv.push(...uv);
    this.lay.push(TEX[tex], TEX[tex], TEX[tex]);
  }

  /** Kotak berpusat di (x, y, z). */
  box(x: number, y: number, z: number, sx: number, sy: number, sz: number, color: number, o: FaceOpts = {}): this {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const tx = hx * (o.tx ?? 1), tz = hz * (o.tz ?? 1), sh = o.shear ?? 0;
    const b = o.ao ?? 0.8;
    const v: P[] = [
      [x - hx, y - hy, z - hz], [x + hx, y - hy, z - hz], [x + hx, y - hy, z + hz], [x - hx, y - hy, z + hz],
      [x - tx, y + hy, z - tz + sh], [x + tx, y + hy, z - tz + sh], [x + tx, y + hy, z + tz + sh], [x - tx, y + hy, z + tz + sh],
    ];
    const side: readonly [number, number, number, number] = [b, b, 1, 1];
    const sk = o.skip ?? '';
    const top = o.top ?? color;
    if (!sk.includes('n')) this.quad(v[3], v[2], v[6], v[7], color, { ...o, shade: side }); // +z
    if (!sk.includes('s')) this.quad(v[1], v[0], v[4], v[5], color, { ...o, shade: side }); // -z
    if (!sk.includes('e')) this.quad(v[2], v[1], v[5], v[6], color, { ...o, shade: side }); // +x
    if (!sk.includes('w')) this.quad(v[0], v[3], v[7], v[4], color, { ...o, shade: side }); // -x
    if (!sk.includes('t')) this.quad(v[7], v[6], v[5], v[4], top, o);
    if (!sk.includes('b')) this.quad(v[0], v[1], v[2], v[3], color, { ...o, shade: [b * 0.8, b * 0.8, b * 0.8, b * 0.8] });
    return this;
  }

  /** Tabung tegak; r0 bawah, r1 atas. axis 'x' atau 'z' untuk rebah. */
  cyl(x: number, y: number, z: number, r0: number, r1: number, h: number, seg: number, color: number, o: FaceOpts & { axis?: 'x' | 'y' | 'z'; caps?: boolean } = {}): this {
    this.push(x, y, z, 0, o.axis === 'z' ? Math.PI / 2 : 0, o.axis === 'x' ? -Math.PI / 2 : 0);
    const b = o.ao ?? 0.85;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const s0 = Math.sin(a0), c0 = Math.cos(a0), s1 = Math.sin(a1), c1 = Math.cos(a1);
      this.quad([s0 * r0, -h / 2, c0 * r0], [s1 * r0, -h / 2, c1 * r0], [s1 * r1, h / 2, c1 * r1], [s0 * r1, h / 2, c0 * r1], color, { ...o, shade: [b, b, 1, 1] });
      if (o.caps !== false) {
        if (r1 > 0.01) this.triangle([0, h / 2, 0], [s0 * r1, h / 2, c0 * r1], [s1 * r1, h / 2, c1 * r1], o.top ?? color, o.tex, o.scale);
        if (r0 > 0.01) this.triangle([0, -h / 2, 0], [s1 * r0, -h / 2, c1 * r0], [s0 * r0, -h / 2, c0 * r0], color, o.tex, o.scale);
      }
    }
    return this.pop();
  }

  /** Bola kasar (segi banyak), sedikit tak beraturan kalau rough > 0. */
  ball(x: number, y: number, z: number, r: number, color: number, o: { tex?: TexName; sy?: number; seg?: number; rough?: number; seed?: number } = {}): void {
    const seg = o.seg ?? 6;
    const rings = Math.max(3, (seg / 2) | 0);
    const sy = o.sy ?? 1;
    const at = (i: number, j: number): P => {
      const th = (i / rings) * Math.PI;
      const ph = ((j % seg) / seg) * Math.PI * 2 + (i & 1) * (Math.PI / seg);
      const w = 1 + (o.rough ?? 0) * Math.sin((j % seg) * 12.9 + i * 78.2 + (o.seed ?? 0) * 3.1);
      return [x + Math.sin(th) * Math.sin(ph) * r * w, y + Math.cos(th) * r * sy * w, z + Math.sin(th) * Math.cos(ph) * r * w];
    };
    for (let i = 0; i < rings; i++)
      for (let j = 0; j < seg; j++) {
        const s0 = 0.72 + 0.28 * (1 - i / rings);
        const s1 = 0.72 + 0.28 * (1 - (i + 1) / rings);
        this.quad(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), at(i, j), color, { tex: o.tex, shade: [s1, s1, s0, s0] });
      }
  }

  /**
   * Bodi dari profil samping. pts = [z, y, setengahLebar], berurutan berlawanan jarum jam dilihat dari sisi +x
   * (bawah-belakang, bawah-depan, lalu naik ke depan-atas dan kembali ke belakang).
   */
  hull(pts: readonly (readonly [number, number, number])[], color: number, o: FaceOpts & { colors?: readonly (number | null)[] } = {}): void {
    const n = pts.length;
    const contour = pts.map((p) => new THREE.Vector2(p[0], p[1]));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    const minY = Math.min(...pts.map((p) => p[1]));
    const maxY = Math.max(...pts.map((p) => p[1]));
    const b = o.ao ?? 0.72;
    const sh = (y: number): number => b + (1 - b) * ((y - minY) / Math.max(0.01, maxY - minY));
    const L = TEX[o.tex ?? 'paint'];
    const sc = 1 / (o.scale ?? 2);
    for (const t of tris) {
      for (const side of [1, -1]) {
        // sisi +x: putaran (z,y) berlawanan jarum jam menghasilkan normal -x, jadi dibalik
        const idx = side > 0 ? [t[0], t[2], t[1]] : [t[0], t[1], t[2]];
        const [A, B, C] = idx.map((i) => pts[i]);
        va.set(A[2] * side, A[1], A[0]).applyMatrix4(this.m);
        vb.set(B[2] * side, B[1], B[0]).applyMatrix4(this.m);
        vc.set(C[2] * side, C[1], C[0]).applyMatrix4(this.m);
        this.tri(va, vb, vc, color, L, A[0] * sc, A[1] * sc, B[0] * sc, B[1] * sc, C[0] * sc, C[1] * sc, sh(A[1]), sh(B[1]), sh(C[1]));
      }
    }
    for (let i = 0; i < n; i++) {
      const A = pts[i];
      const B = pts[(i + 1) % n];
      const c = o.colors?.[i];
      if (c === null) continue;
      const s0 = sh(A[1]);
      const s1 = sh(B[1]);
      this.quad([-A[2], A[1], A[0]], [A[2], A[1], A[0]], [B[2], B[1], B[0]], [-B[2], B[1], B[0]], c ?? color, { ...o, tex: o.tex ?? 'paint', shade: [s0, s0, s1, s1] });
    }
  }

  /** Papan tulisan, menghadap +z lokal dari push() saat ini. */
  sign(name: string, x: number, y: number, z: number, w: number, h: number, yaw = 0, pitch = 0): void {
    const r = signs[name];
    if (!r) return;
    this.push(x, y, z, yaw, pitch);
    const p: P[] = [[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]];
    const t = [[r.u0, r.v0], [r.u1, r.v0], [r.u1, r.v1], [r.u0, r.v1]];
    va.set(0, 0, 1).transformDirection(this.m);
    for (const i of [0, 1, 2, 0, 2, 3]) {
      vb.set(...p[i]).applyMatrix4(this.m);
      this.sPos.push(vb.x, vb.y, vb.z);
      this.sNor.push(va.x, va.y, va.z);
      this.sUv.push(t[i][0], t[i][1]);
    }
    this.pop();
  }

  get triangles(): number {
    return this.pos.length / 9 + this.sPos.length / 9;
  }

  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('tuv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('layer', new THREE.Float32BufferAttribute(this.lay, 1));
    return g;
  }
  signGeometry(): THREE.BufferGeometry | null {
    if (!this.sPos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.sPos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.sNor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.sUv, 2));
    return g;
  }
}
