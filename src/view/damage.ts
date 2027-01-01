import * as THREE from 'three';
import type { VehicleDef } from '../core/defs';
import { TEX } from '../gfx/textures';
import type { PartRange } from './meshbuf';

export interface CarGeo { body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null; parts: readonly PartRange[] }
type Zone = PartRange['zone'];
export interface Loosened { part: PartRange; body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null; center: THREE.Vector3; half: THREE.Vector3 }

interface PartState { r: PartRange; stage: 0 | 1 | 2; ang: number; vel: number; t: number; shown: number }

const A = new THREE.Vector3(), B = new THREE.Vector3(), N0 = new THREE.Vector3(), N1 = new THREE.Vector3(), V = new THREE.Vector3();
const Q = new THREE.Quaternion();
const AXIS = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };
const MAX_DENT = 0.34;

const arr = (g: THREE.BufferGeometry, n: string): Float32Array => g.getAttribute(n).array as Float32Array;
const own = (g: THREE.BufferGeometry, changing: string[]): THREE.BufferGeometry => {
  const o = new THREE.BufferGeometry();
  for (const k of Object.keys(g.attributes)) {
    const s = g.getAttribute(k) as THREE.BufferAttribute, a = new THREE.BufferAttribute((s.array as Float32Array).slice(), s.itemSize);
    if (changing.includes(k)) a.setUsage(THREE.DynamicDrawUsage);
    o.setAttribute(k, a);
  }
  return o;
};

/**
 * Kerusakan satu kendaraan: pelat penyok di titik yang kena, kaca retak lalu pecah, lampu mati, bagian menggantung
 * lalu copot. Hanya tampilan; dihitung di CPU dari kejadian EV.hit, jadi berlaku sama saat online.
 */
export class CarDamage {
  readonly body: THREE.BufferGeometry;
  readonly sign: THREE.BufferGeometry | null;
  private zone: Record<Zone, number> = { f: 0, b: 0, l: 0, r: 0, t: 0 };
  private parts: PartState[];
  /** geseran tiap titik dari bentuk asli */
  private dent: Float32Array;
  private gun = 0;
  private gunAt = new THREE.Vector3();
  private touched = false;
  private frac = 1;

  constructor(private base: CarGeo, private def: VehicleDef, private onDrop: (l: Loosened) => void, private onGlass: (p: THREE.Vector3, n: number) => void) {
    this.body = own(base.body, ['position', 'normal', 'tint', 'layer']);
    this.sign = base.sign ? own(base.sign, ['position']) : null;
    this.dent = new Float32Array(arr(base.body, 'position').length);
    this.parts = base.parts.map((r) => ({ r, stage: 0, ang: 0, vel: 0, t: 0, shown: 0 }));
  }

  dispose(): void {
    for (const g of [this.body, this.sign]) g?.dispose();
  }

  reset(): void {
    if (this.touched) {
      for (const k of ['position', 'normal', 'tint', 'layer']) this.copy(this.body, this.base.body, k);
      if (this.sign) this.copy(this.sign, this.base.sign!, 'position');
      this.dent.fill(0);
    }
    this.zone = { f: 0, b: 0, l: 0, r: 0, t: 0 };
    for (const p of this.parts) { p.stage = 0; p.ang = p.vel = p.shown = 0; }
    this.gun = 0;
    this.frac = 1;
    this.touched = false;
  }
  private copy(to: THREE.BufferGeometry, from: THREE.BufferGeometry, k: string): void {
    arr(to, k).set(arr(from, k));
    to.getAttribute(k).needsUpdate = true;
  }

  /** dir: arah datangnya serangan di ruang lokal kendaraan (dari pusat ke penyerang). */
  hit(dir: THREE.Vector3, dmg: number, hpFrac: number, rnd: () => number): void {
    const d = this.def, s = d.scale;
    this.frac = Math.min(this.frac, hpFrac);
    A.copy(dir).divideScalar(s);
    const hx = d.hw / s, hy = d.hh / s, hz = d.hl / s;
    const k = Math.min(hx / Math.max(Math.abs(A.x), 1e-3), hy / Math.max(Math.abs(A.y), 1e-3), hz / Math.max(Math.abs(A.z), 1e-3));
    A.multiplyScalar(k);
    // titik acak di sisi yang sama, supaya penyoknya tidak menumpuk di satu tempat
    const nx = Math.abs(A.x) / hx, ny = Math.abs(A.y) / hy, nz = Math.abs(A.z) / hz;
    const z: Zone = ny > nx && ny > nz && A.y > 0 ? 't' : nz >= nx ? (A.z > 0 ? 'f' : 'b') : A.x > 0 ? 'l' : 'r';
    const j = (h: number): number => (rnd() - 0.5) * h * 1.1;
    if (z === 'f' || z === 'b') { A.x = THREE.MathUtils.clamp(A.x + j(hx), -hx, hx); A.y = THREE.MathUtils.clamp(A.y * 0.3 - hy * 0.15 + j(hy), -hy * 0.7, hy * 0.5); A.z = z === 'f' ? hz : -hz; }
    else if (z === 't') { A.x += j(hx); A.z += j(hz); A.y = hy; }
    else { A.z = THREE.MathUtils.clamp(A.z + j(hz * 0.8), -hz, hz); A.y = THREE.MathUtils.clamp(A.y * 0.3 + j(hy), -hy * 0.6, hy * 0.6); A.x = z === 'l' ? hx : -hx; }
    this.zone[z] += dmg / d.hp;
    if (dmg < 3.5) {
      // tembakan senapan dikumpulkan dulu, baru jadi penyok kecil
      this.gun += dmg;
      this.gunAt.copy(A);
      if (this.gun < 7) { this.loosen(z, rnd); return; }
      this.bend(this.gunAt, 0.42, 0.075, rnd);
      this.gun = 0;
    } else this.bend(A, THREE.MathUtils.clamp(0.5 + dmg * 0.028, 0.5, 1.5), THREE.MathUtils.clamp(0.05 + dmg * 0.0095, 0.06, 0.3), rnd);
    this.loosen(z, rnd);
  }

  private bend(at: THREE.Vector3, rad: number, depth: number, rnd: () => number): void {
    this.touched = true;
    const g = this.body, base = this.base.body;
    const pos = arr(g, 'position'), p0 = arr(base, 'position'), nor = arr(g, 'normal'), n0 = arr(base, 'normal'), tint = arr(g, 'tint'), lay = arr(g, 'layer'), dent = this.dent;
    // dorong ke arah pusat, sedikit ke bawah
    V.copy(at).multiplyScalar(-1); V.y *= 0.35; V.normalize();
    const f0 = 6 + rnd() * 5, f1 = 7 + rnd() * 5, ph = rnd() * 6, r2 = rad * rad;
    let glassX = 0, glassY = 0, glassZ = 0, glassN = 0;
    for (let t = 0; t < pos.length; t += 9) {
      let moved = false;
      for (let i = t; i < t + 9; i += 3) {
        const x = p0[i] - at.x, y = p0[i + 1] - at.y, z = p0[i + 2] - at.z, q = x * x + y * y + z * z;
        if (q > r2) continue;
        const w = (1 - q / r2) ** 1.5;
        const crumple = 0.62 + 0.38 * Math.sin(p0[i] * f0 + p0[i + 1] * 5 + ph) * Math.sin(p0[i + 2] * f1 - p0[i + 1] * 7);
        const k = depth * w * crumple;
        let dx = dent[i] + V.x * k + Math.sin(p0[i + 2] * 11 + ph) * k * 0.22, dy = dent[i + 1] + V.y * k + Math.sin(p0[i] * 9 + ph) * k * 0.22, dz = dent[i + 2] + V.z * k + Math.sin(p0[i + 1] * 12 + ph) * k * 0.22;
        const l = Math.hypot(dx, dy, dz);
        if (l > MAX_DENT) { dx *= MAX_DENT / l; dy *= MAX_DENT / l; dz *= MAX_DENT / l; }
        dent[i] = dx; dent[i + 1] = dy; dent[i + 2] = dz;
        pos[i] = p0[i] + dx; pos[i + 1] = p0[i + 1] + dy; pos[i + 2] = p0[i + 2] + dz;
        // cat tergores sampai pelatnya kelihatan
        const c = Math.min(0.55, w * depth * 3.2);
        const g1 = (tint[i] + tint[i + 1] + tint[i + 2]) / 3 * 0.4 + 0.17;
        for (let m = 0; m < 3; m++) tint[i + m] += (g1 - tint[i + m]) * c;
        moved = true;
      }
      if (!moved) continue;
      this.reface(pos, p0, nor, n0, t);
      const L = lay[t / 3];
      if (L === TEX.glass || L === TEX.cracked) {
        const next = L === TEX.glass && depth < 0.2 ? TEX.cracked : TEX.trim;
        for (let m = 0; m < 3; m++) lay[t / 3 + m] = next;
        if (next === TEX.trim) { for (let m = 0; m < 9; m++) tint[t + m] = 0.012; glassX += pos[t]; glassY += pos[t + 1]; glassZ += pos[t + 2]; glassN++; }
      } else if ((L === TEX.lampW || L === TEX.lampR) && depth > 0.07) {
        for (let m = 0; m < 3; m++) lay[t / 3 + m] = TEX.trim;
        for (let m = 0; m < 9; m++) tint[t + m] *= 0.12;
      }
    }
    if (glassN) this.onGlass(B.set(glassX / glassN, glassY / glassN, glassZ / glassN), Math.min(16, 4 + glassN));
    for (const k of ['position', 'normal', 'tint', 'layer']) g.getAttribute(k).needsUpdate = true;
    if (this.sign) {
      const sp = arr(this.sign, 'position'), s0 = arr(this.base.sign!, 'position');
      for (let i = 0; i < sp.length; i += 3) {
        const q = (s0[i] - at.x) ** 2 + (s0[i + 1] - at.y) ** 2 + (s0[i + 2] - at.z) ** 2;
        if (q > r2) continue;
        const k = depth * (1 - q / r2) ** 1.5 * 0.62;
        sp[i] += V.x * k; sp[i + 1] += V.y * k; sp[i + 2] += V.z * k;
      }
      this.sign.getAttribute('position').needsUpdate = true;
    }
    for (const p of this.parts) if (p.stage === 1) p.shown = NaN; // posisi dasar berubah: gambar ulang putarannya
  }

  /** Putar normal asli sebesar perubahan arah bidangnya, jadi lipatan pelat menangkap cahaya. */
  private reface(pos: Float32Array, p0: Float32Array, nor: Float32Array, n0: Float32Array, t: number): void {
    face(p0, t, N0); face(pos, t, N1);
    if (N1.lengthSq() < 1e-14 || N0.lengthSq() < 1e-14) return;
    Q.setFromUnitVectors(N0.normalize(), N1.normalize());
    for (let i = t; i < t + 9; i += 3) { B.set(n0[i], n0[i + 1], n0[i + 2]).applyQuaternion(Q); nor[i] = B.x; nor[i + 1] = B.y; nor[i + 2] = B.z; }
  }

  private loosen(z: Zone, rnd: () => number): void {
    let i = 0;
    for (const p of this.parts) {
      if (p.r.zone !== z) continue;
      const at = 0.1 + i++ * 0.1;
      if (p.stage === 0 && this.zone[z] > at) { p.stage = 1; p.vel = (p.r.droop > 0 ? 1 : -1) * 3; p.t = 2.5 + rnd() * 7; }
      if (p.stage === 1 && this.zone[z] > at + 0.13) this.drop(p);
    }
    // makin sekarat makin banyak yang lepas, dari sisi mana pun
    if (this.frac < 0.55 && rnd() < 0.3) { const q = this.parts[(rnd() * this.parts.length) | 0]; if (q?.stage === 0) { q.stage = 1; q.t = 2 + rnd() * 6; } }
  }

  /** Lepaskan sebuah bagian: titiknya dikempiskan dan salinannya diserahkan ke rongsokan berfisika. */
  private drop(p: PartState): void {
    if (p.stage === 2) return;
    p.stage = 2;
    this.touched = true;
    const r = p.r, l = this.slice(r);
    if (l) this.onDrop(l);
    const pos = arr(this.body, 'position');
    pos.fill(0, r.v0 * 3, r.v1 * 3);
    this.body.getAttribute('position').needsUpdate = true;
    if (this.sign && r.s1 > r.s0) { arr(this.sign, 'position').fill(0, r.s0 * 3, r.s1 * 3); this.sign.getAttribute('position').needsUpdate = true; }
  }
  private slice(r: PartRange): Loosened | null {
    if (r.v1 <= r.v0) return null;
    const cut = (g: THREE.BufferGeometry, a: number, b: number): THREE.BufferGeometry => {
      const o = new THREE.BufferGeometry();
      for (const k of Object.keys(g.attributes)) { const s = g.getAttribute(k) as THREE.BufferAttribute; o.setAttribute(k, new THREE.BufferAttribute((s.array as Float32Array).slice(a * s.itemSize, b * s.itemSize), s.itemSize)); }
      return o;
    };
    const body = cut(this.body, r.v0, r.v1);
    body.computeBoundingBox();
    const center = body.boundingBox!.getCenter(new THREE.Vector3()), half = body.boundingBox!.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    body.translate(-center.x, -center.y, -center.z);
    let sign: THREE.BufferGeometry | null = null;
    if (this.sign && r.s1 > r.s0) { sign = cut(this.sign, r.s0, r.s1); sign.translate(-center.x, -center.y, -center.z); }
    return { part: r, body, sign, center, half };
  }

  /** Bagian yang menggantung: bandul kecil yang ikut berayun, lalu copot sendiri. Mengembalikan titik yang terseret di tanah. */
  update(dt: number, sway: number, speed: number, drag: (p: THREE.Vector3) => void): void {
    for (const p of this.parts) {
      if (p.stage !== 1) continue;
      p.t -= dt * (speed > 10 ? 1.6 : speed > 3 ? 0.7 : 0.15);
      if (p.t <= 0) { this.drop(p); continue; }
      const want = p.r.droop;
      p.vel += ((want - p.ang) * 70 - p.vel * 5 + sway * 9 * Math.sign(want || 1)) * dt;
      p.ang += p.vel * dt;
      const lim = Math.abs(want) * 1.35;
      if (Math.abs(p.ang) > lim) { p.ang = Math.sign(p.ang) * lim; p.vel *= -0.3; }
      if (Math.sign(p.ang) === -Math.sign(want)) { p.ang = 0; p.vel = Math.abs(p.vel) * Math.sign(want) * 0.4; }
      if (Math.abs(p.ang - p.shown) < 0.012) continue;
      p.shown = p.ang;
      this.swing(p.r, p.ang);
      if (p.r.axis === 'z' && (p.r.zone === 'f' || p.r.zone === 'b') && speed > 6) {
        V.set(-p.r.hinge[0], p.r.hinge[1] - 0.25, p.r.hinge[2]).multiplyScalar(this.def.scale);
        drag(V);
      }
    }
  }
  private swing(r: PartRange, ang: number): void {
    this.touched = true;
    Q.setFromAxisAngle(AXIS[r.axis], ang);
    const turn = (g: THREE.BufferGeometry, from: THREE.BufferGeometry, a: number, b: number, dent: Float32Array | null): void => {
      const pos = arr(g, 'position'), p0 = arr(from, 'position'), nor = arr(g, 'normal'), n0 = arr(from, 'normal');
      for (let i = a * 3; i < b * 3; i += 3) {
        B.set(p0[i] + (dent?.[i] ?? 0) - r.hinge[0], p0[i + 1] + (dent?.[i + 1] ?? 0) - r.hinge[1], p0[i + 2] + (dent?.[i + 2] ?? 0) - r.hinge[2]).applyQuaternion(Q);
        pos[i] = B.x + r.hinge[0]; pos[i + 1] = B.y + r.hinge[1]; pos[i + 2] = B.z + r.hinge[2];
        if (!dent) continue;
        B.set(n0[i], n0[i + 1], n0[i + 2]).applyQuaternion(Q);
        nor[i] = B.x; nor[i + 1] = B.y; nor[i + 2] = B.z;
      }
      g.getAttribute('position').needsUpdate = true;
      if (dent) g.getAttribute('normal').needsUpdate = true;
    };
    turn(this.body, this.base.body, r.v0, r.v1, this.dent);
    if (this.sign && r.s1 > r.s0) turn(this.sign, this.base.sign!, r.s0, r.s1, null);
  }

  /** Kotak servis: bagian yang menggantung dipasang lagi dan penyok diketok. Hampir penuh = seperti baru. */
  repair(frac: number): void {
    if (frac > 0.9) { this.reset(); return; }
    this.frac = frac;
    for (const k of Object.keys(this.zone) as Zone[]) this.zone[k] *= 0.45;
    for (const p of this.parts) if (p.stage === 1) { p.stage = 0; p.ang = p.vel = p.shown = 0; }
    this.touched = true;
    const g = this.body, base = this.base.body, pos = arr(g, 'position'), p0 = arr(base, 'position'), nor = arr(g, 'normal'), n0 = arr(base, 'normal'), tint = arr(g, 'tint'), t0 = arr(base, 'tint');
    const gone = this.parts.filter((p) => p.stage === 2).map((p) => [p.r.v0 * 3, p.r.v1 * 3] as const);
    for (let t = 0; t < pos.length; t += 9) {
      if (gone.some(([a, b]) => t >= a && t < b)) continue;
      for (let i = t; i < t + 9; i++) { this.dent[i] *= 0.4; pos[i] = p0[i] + this.dent[i]; tint[i] += (t0[i] - tint[i]) * 0.5; }
      this.reface(pos, p0, nor, n0, t);
    }
    for (const k of ['position', 'normal', 'tint']) g.getAttribute(k).needsUpdate = true;
  }

  /** Hancur: hampir semua yang masih menempel ikut terlempar. */
  wreck(rnd: () => number): void {
    for (let i = 0; i < 4; i++) { V.set(rnd() - 0.5, rnd() * 0.6, rnd() - 0.5); A.set(V.x * 2 * this.def.hw, V.y * this.def.hh, V.z * 2 * this.def.hl).divideScalar(this.def.scale); this.bend(A.clone(), 1.5, 0.26, rnd); }
    for (const p of this.parts) if (p.stage === 1 || (p.stage === 0 && rnd() < 0.72)) this.drop(p);
  }
}

function face(p: Float32Array, t: number, out: THREE.Vector3): void {
  const ax = p[t + 3] - p[t], ay = p[t + 4] - p[t + 1], az = p[t + 5] - p[t + 2], bx = p[t + 6] - p[t], by = p[t + 7] - p[t + 1], bz = p[t + 8] - p[t + 2];
  out.set(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx);
}
