import * as THREE from 'three';
import type { TexName } from '../gfx/textures';
import { TEX } from '../gfx/textures';
import { signs } from './signs';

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
  /** daya goyang angin (0 = kaku) */
  wind?: number;
}
type V3n = readonly [number, number, number];

/** Bagian kendaraan yang bisa menggantung lalu copot: rentang titik di dalam geometri yang sama. */
export interface PartRange {
  name: string;
  /** sisi bodi: depan, belakang, kiri (+x), kanan (-x), atas */
  zone: 'f' | 'b' | 'l' | 'r' | 't';
  hinge: P;
  axis: 'x' | 'y' | 'z';
  /** sudut saat menggantung */
  droop: number;
  v0: number; v1: number; // titik bodi
  s0: number; s1: number; // titik papan tulisan
}

/** Kehalusan bentuk bulat; dinaikkan oleh tingkat kualitas. */
let detail = 1;
export function setDetail(k: number): void { detail = k; }
const segs = (n: number): number => (n <= 4 ? n : Math.round(n * detail));

// Bagian polos dikenali dari warnanya: krom, ban, plastik hitam, kaca, dan lampu dapat bahan masing-masing
const AUTO = new Map<number, TexName>([
  [0xc9ccd2, 'chrome'], [0xb9bcc4, 'chrome'], [0x25252b, 'rubber'], [0x2e2e35, 'trim'], [0x1a1a20, 'trim'], [0x101014, 'trim'], [0x0e0e12, 'trim'], [0x24262b, 'trim'], [0x3b3f46, 'trim'],
  [0xfff3c4, 'lampW'], [0xe0263a, 'lampR'], [0xff9f1c, 'lampW'], [0xfff8dc, 'lampW'], [0x6dff8a, 'lampW'], [0x36566b, 'glass'], [0x35505e, 'glass'], [0x182028, 'glass'],
]);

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
  private win: number[] = [];
  private sway = 0;
  private sPos: number[] = [];
  private sNor: number[] = [];
  private sUv: number[] = [];
  readonly parts: PartRange[] = [];
  /** Semua bentuk yang dibuat di dalam fn menjadi satu bagian yang bisa copot. */
  part(name: string, zone: PartRange['zone'], hinge: P, axis: PartRange['axis'], droop: number, fn: () => void): void {
    const v0 = this.pos.length / 3, s0 = this.sPos.length / 3;
    fn();
    va.set(...hinge).applyMatrix4(this.m);
    this.parts.push({ name, zone, hinge: [va.x, va.y, va.z], axis, droop, v0, v1: this.pos.length / 3, s0, s1: this.sPos.length / 3 });
  }

  /** Belah segitiga besar supaya pelatnya bisa penyok. Tepi yang dipakai bersama selalu terbelah sama, jadi tidak retak. */
  tessellate(max: number): void {
    const split = (src: number[][], dim: number[], ranges: 'v' | 's'): number[][] => {
      const out: number[][] = src.map(() => []);
      const n = src[0].length / 9, start = this.parts.map((p) => (ranges === 'v' ? p.v0 : p.s0) / 3), end = this.parts.map((p) => (ranges === 'v' ? p.v1 : p.s1) / 3);
      type Vt = number[][];
      const mid = (a: Vt, b: Vt): Vt => a.map((x, k) => x.map((v, i) => (v + b[k][i]) / 2));
      const long = (a: Vt, b: Vt): boolean => Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1], a[0][2] - b[0][2]) > max;
      const emit = (...t: Vt[]): void => { for (const v of t) v.forEach((x, k) => out[k].push(...x)); };
      const rec = (a: Vt, b: Vt, c: Vt, depth: number): void => {
        const ab = depth < 6 && long(a, b), bc = depth < 6 && long(b, c), ca = depth < 6 && long(c, a), d = depth + 1;
        if (ab && bc && ca) { const p = mid(a, b), q = mid(b, c), r = mid(c, a); rec(a, p, r, d); rec(p, b, q, d); rec(r, q, c, d); rec(p, q, r, d); }
        else if (ab && bc) { const p = mid(a, b), q = mid(b, c); rec(p, b, q, d); rec(a, p, q, d); rec(a, q, c, d); }
        else if (bc && ca) { const q = mid(b, c), r = mid(c, a); rec(r, q, c, d); rec(a, b, q, d); rec(a, q, r, d); }
        else if (ca && ab) { const p = mid(a, b), r = mid(c, a); rec(a, p, r, d); rec(p, b, c, d); rec(p, c, r, d); }
        else if (ab) { const p = mid(a, b); rec(a, p, c, d); rec(p, b, c, d); }
        else if (bc) { const q = mid(b, c); rec(a, b, q, d); rec(a, q, c, d); }
        else if (ca) { const r = mid(c, a); rec(a, b, r, d); rec(r, b, c, d); }
        else emit(a, b, c);
      };
      for (let t = 0; t < n; t++) {
        this.parts.forEach((p, i) => { if (start[i] === t) { if (ranges === 'v') p.v0 = out[0].length / 3; else p.s0 = out[0].length / 3; } });
        const v = [0, 1, 2].map((k) => src.map((a, j) => a.slice((t * 3 + k) * dim[j], (t * 3 + k + 1) * dim[j])));
        rec(v[0], v[1], v[2], 0);
        this.parts.forEach((p, i) => { if (end[i] === t + 1) { if (ranges === 'v') p.v1 = out[0].length / 3; else p.s1 = out[0].length / 3; } });
      }
      this.parts.forEach((p, i) => { if (start[i] === end[i]) { if (ranges === 'v') p.v1 = p.v0 = 0; else p.s1 = p.s0 = 0; } });
      return out;
    };
    [this.pos, this.nor, this.col, this.uv, this.lay, this.win] = split([this.pos, this.nor, this.col, this.uv, this.lay, this.win], [3, 3, 3, 2, 1, 1], 'v');
    if (this.sPos.length) [this.sPos, this.sNor, this.sUv] = split([this.sPos, this.sNor, this.sUv], [3, 3, 2], 's');
    else for (const p of this.parts) p.s0 = p.s1 = 0;
  }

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
  quad(a: P, b: P, c: P, d: P, color: number, o: FaceOpts & { shade?: readonly [number, number, number, number]; uv?: readonly number[]; nrm?: readonly [V3n, V3n, V3n, V3n] } = {}): void {
    this.sway = o.wind ?? 0;
    va.set(...a).applyMatrix4(this.m);
    vb.set(...b).applyMatrix4(this.m);
    vc.set(...c).applyMatrix4(this.m);
    vd.set(...d).applyMatrix4(this.m);
    const s = 1 / (o.scale ?? 2);
    const w = Math.max(va.distanceTo(vb), vd.distanceTo(vc)) * s;
    const h = Math.max(va.distanceTo(vd), vb.distanceTo(vc)) * s;
    const u = o.uv ?? [0, 0, w, 0, w, h, 0, h];
    const k = o.shade ?? [1, 1, 1, 1];
    const L = TEX[o.tex ?? AUTO.get(color) ?? 'plain'];
    if (o.nrm) this.smooth = [o.nrm[0], o.nrm[1], o.nrm[2]];
    this.tri(va, vb, vc, color, L, u[0], u[1], u[2], u[3], u[4], u[5], k[0], k[1], k[2]);
    if (o.nrm) this.smooth = [o.nrm[0], o.nrm[2], o.nrm[3]];
    this.tri(va, vc, vd, color, L, u[0], u[1], u[4], u[5], u[6], u[7], k[0], k[2], k[3]);
    this.smooth = null;
    this.sway = 0;
  }
  private smooth: V3n[] | null = null;

  private tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, color: number, L: number, u0: number, v0: number, u1: number, v1: number, u2: number, v2: number, s0: number, s1: number, s2: number): void {
    n1.subVectors(b, a);
    n2.subVectors(c, a);
    n1.cross(n2);
    if (n1.lengthSq() < 1e-12) return;
    n1.normalize();
    tmpC.setHex(color, THREE.SRGBColorSpace);
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < 3; i++) {
      if (this.smooth) { n2.set(...this.smooth[i]).transformDirection(this.m); this.nor.push(n2.x, n2.y, n2.z); } else this.nor.push(n1.x, n1.y, n1.z);
    }
    this.win.push(this.sway, this.sway, this.sway);
    for (const s of [s0, s1, s2]) this.col.push(tmpC.r * s, tmpC.g * s, tmpC.b * s);
    this.uv.push(u0, v0, u1, v1, u2, v2);
    this.lay.push(L, L, L);
  }

  triangle(a: P, b: P, c: P, color: number, tex: TexName = AUTO.get(color) ?? 'plain', scale = 2, wind: readonly [number, number, number] | null = null): void {
    va.set(...a).applyMatrix4(this.m);
    vb.set(...b).applyMatrix4(this.m);
    vc.set(...c).applyMatrix4(this.m);
    const w = va.distanceTo(vb) / scale;
    const h = va.distanceTo(vc) / scale;
    this.tri(va, vb, vc, color, TEX[tex], 0, 0, w, 0, w / 2, h, 1, 1, 1);
    if (wind) this.win.splice(-3, 3, ...wind);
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
    seg = segs(seg);
    const nl = Math.hypot(h, r0 - r1) || 1, ny = (r0 - r1) / nl, nr = h / nl;
    const s = 1 / (o.scale ?? 2), rep = Math.max(1, Math.round((Math.PI * (r0 + r1)) * s)) / seg, hv = Math.max(h, Math.abs(r0 - r1)) * s;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const s0 = Math.sin(a0), c0 = Math.cos(a0), s1 = Math.sin(a1), c1 = Math.cos(a1);
      this.quad([s0 * r0, -h / 2, c0 * r0], [s1 * r0, -h / 2, c1 * r0], [s1 * r1, h / 2, c1 * r1], [s0 * r1, h / 2, c0 * r1], color, {
        ...o, shade: [b, b, 1, 1], uv: seg < 5 ? undefined : [i * rep, 0, (i + 1) * rep, 0, (i + 1) * rep, hv, i * rep, hv],
        nrm: seg < 5 ? undefined : [[s0 * nr, ny, c0 * nr], [s1 * nr, ny, c1 * nr], [s1 * nr, ny, c1 * nr], [s0 * nr, ny, c0 * nr]],
      });
      if (o.caps !== false) {
        if (r1 > 0.01) this.triangle([0, h / 2, 0], [s0 * r1, h / 2, c0 * r1], [s1 * r1, h / 2, c1 * r1], o.top ?? color, o.tex, o.scale);
        if (r0 > 0.01) this.triangle([0, -h / 2, 0], [s1 * r0, -h / 2, c1 * r0], [s0 * r0, -h / 2, c0 * r0], color, o.tex, o.scale);
      }
    }
    return this.pop();
  }

  /** Bola kasar (segi banyak), sedikit tak beraturan kalau rough > 0. */
  ball(x: number, y: number, z: number, r: number, color: number, o: { tex?: TexName; sy?: number; seg?: number; rough?: number; seed?: number; wind?: number } = {}): void {
    const seg = segs(o.seg ?? 6);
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
        const q = [at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), at(i, j)] as const;
        const nn = q.map((v): V3n => { const a = v[0] - x, b = (v[1] - y) / (sy * sy), c = v[2] - z, l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; });
        this.quad(...q, color, { tex: o.tex, wind: o.wind, shade: [s1, s1, s0, s0], nrm: o.rough && o.rough > 0.2 ? undefined : [nn[0], nn[1], nn[2], nn[3]] });
      }
  }

  /**
   * Bodi dari profil samping. pts = [z, y, setengahLebar], berurutan berlawanan jarum jam dilihat dari sisi +x
   * (bawah-belakang, bawah-depan, lalu naik ke depan-atas dan kembali ke belakang).
   */
  hull(pts: readonly (readonly [number, number, number])[], color: number, o: FaceOpts & { colors?: readonly (number | null)[]; bevel?: number } = {}): void {
    const n = pts.length;
    const tris = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[0], p[1])), []);
    const minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
    const b = o.ao ?? 0.72;
    const sh = (y: number): number => b + (1 - b) * ((y - minY) / Math.max(0.01, maxY - minY));
    const L = TEX[o.tex ?? 'paint'], sc = 1 / (o.scale ?? 2), R = o.bevel ?? 0.05;
    // normal tiap ruas profil (arah luar), lalu dihaluskan di sudut tumpul
    const en = pts.map((A, i) => { const B = pts[(i + 1) % n], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(B[1] - A[1]) / l, -(B[0] - A[0]) / l] as const; });
    const vn = (i: number, e: number): readonly [number, number] => {
      const q = en[(i + n - 1) % n], w = en[i], d = q[0] * w[0] + q[1] * w[1];
      if (d < 0.55) return en[e];
      const l = Math.hypot(q[0] + w[0], q[1] + w[1]) || 1;
      return [(q[0] + w[0]) / l, (q[1] + w[1]) / l];
    };
    // sisi samping ditarik masuk sejauh R supaya ada tepi miring yang menangkap cahaya
    const inner = pts.map((p, i) => {
      const q = en[(i + n - 1) % n], w = en[i], d = Math.max(0.35, 1 + q[0] * w[0] + q[1] * w[1]);
      return [p[0] - ((q[0] + w[0]) / d) * R, p[1] - ((q[1] + w[1]) / d) * R, p[2]] as const;
    });
    for (const t of tris) for (const side of [1, -1]) {
      const idx = side > 0 ? [t[0], t[2], t[1]] : [t[0], t[1], t[2]];
      const [A, B, C] = idx.map((i) => inner[i]);
      va.set(A[2] * side, A[1], A[0]).applyMatrix4(this.m);
      vb.set(B[2] * side, B[1], B[0]).applyMatrix4(this.m);
      vc.set(C[2] * side, C[1], C[0]).applyMatrix4(this.m);
      this.tri(va, vb, vc, color, L, A[0] * sc, A[1] * sc, B[0] * sc, B[1] * sc, C[0] * sc, C[1] * sc, sh(A[1]), sh(B[1]), sh(C[1]));
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, A = pts[i], B = pts[j], c = o.colors?.[i];
      const s0 = sh(A[1]), s1 = sh(B[1]), na = vn(i, i), nb = vn(j, i), wa = A[2] - R, wb = B[2] - R;
      const NA: V3n = [0, na[1], na[0]], NB: V3n = [0, nb[1], nb[0]];
      const tex = o.tex ?? 'paint';
      if (c !== null) this.quad([-wa, A[1], A[0]], [wa, A[1], A[0]], [wb, B[1], B[0]], [-wb, B[1], B[0]], c ?? color, { ...o, tex, shade: [s0, s0, s1, s1], nrm: [NA, NA, NB, NB] });
      const P = inner[i], Q = inner[j], X: V3n = [1, 0, 0], Y: V3n = [-1, 0, 0];
      const col = c ?? color;
      this.quad([wa, A[1], A[0]], [P[2], P[1], P[0]], [Q[2], Q[1], Q[0]], [wb, B[1], B[0]], col, { ...o, tex, shade: [s0, s0, s1, s1], nrm: [NA, X, X, NB] });
      this.quad([-P[2], P[1], P[0]], [-wa, A[1], A[0]], [-wb, B[1], B[0]], [-Q[2], Q[1], Q[0]], col, { ...o, tex, shade: [s0, s0, s1, s1], nrm: [Y, NA, NB, Y] });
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
    g.setAttribute('tint', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('tuv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('layer', new THREE.Float32BufferAttribute(this.lay, 1));
    g.setAttribute('wind', new THREE.Float32BufferAttribute(this.win, 1));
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
