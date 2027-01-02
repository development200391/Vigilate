import * as THREE from 'three';
import type { Arena } from '../core/arena';
import type { Vehicle } from '../core/vehicle';
import type { Pose } from '../net/session';
import { RULES } from '../core/defs';
import { V3 } from '../core/math';
import { LAYER } from '../gfx/shadow';
import { MeshBuf } from './meshbuf';

export interface Junk {
  obj: THREE.Object3D;
  /** roda digambar lewat InstancedMesh bersama, bukan objek sendiri */
  wheel: THREE.Vector3 | null;
  p: THREE.Vector3; v: THREE.Vector3; w: THREE.Vector3; q: THREE.Quaternion;
  half: THREE.Vector3;
  life: number; age: number; rest: number;
  /** ketahanan terhadap tendangan: bangkai lebih berat daripada bumper */
  heavy: number;
  scale: number;
  /** potongan barang jalanan: jatahnya terpisah dari bagian mobil */
  street: boolean;
  onTick: ((j: Junk, dt: number) => void) | null;
  onEnd: () => void;
}
const C = new THREE.Vector3(), R = new THREE.Vector3(), F = new THREE.Vector3(), Qd = new THREE.Quaternion(), M = new THREE.Matrix4(), S = new THREE.Vector3(), L = new V3();
const WHEELS = 28, BALLS = 56;
interface Ball { p: THREE.Vector3; v: THREE.Vector3; r: number; age: number; life: number; spin: number; c: THREE.Color }

/** Bagian copot, roda lepas, dan bangkai: fisika ringan yang hanya ada di tampilan. Bisa ditendang mobil yang lewat. */
export class JunkYard {
  readonly group = new THREE.Group();
  private list: Junk[] = [];
  private wheels: THREE.InstancedMesh;
  cap = 14;
  private balls: Ball[] = [];
  private ballMesh: THREE.InstancedMesh;

  constructor(private arena: Arena, wheel: THREE.BufferGeometry, mat: THREE.Material) {
    this.wheels = new THREE.InstancedMesh(wheel, mat, WHEELS);
    this.wheels.frustumCulled = false;
    this.wheels.layers.set(LAYER.dynamic);
    this.wheels.count = 0;
    this.group.add(this.wheels);
    const fruit = new MeshBuf();
    fruit.ball(0, 0, 0, 1, 0xffffff, { seg: 8, tex: 'paint' });
    fruit.cyl(0, 1, 0, 0.1, 0.06, 0.3, 4, 0x3a4a1a);
    this.ballMesh = new THREE.InstancedMesh(fruit.geometry(), mat, BALLS);
    this.ballMesh.setColorAt(0, new THREE.Color(1, 1, 1)); // warna per buah harus ada sejak awal supaya shadernya tidak disusun ulang
    this.ballMesh.frustumCulled = false;
    this.ballMesh.layers.set(LAYER.dynamic);
    this.ballMesh.count = 0;
    this.group.add(this.ballMesh);
  }

  /** Buah menggelinding dari lapak yang pecah. */
  ball(x: number, y: number, z: number, vx: number, vy: number, vz: number, r: number, color: number): void {
    if (this.balls.length >= BALLS) this.balls.shift();
    this.balls.push({ p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(vx, vy, vz), r, age: 0, life: 9 + Math.random() * 5, spin: Math.random() * 6, c: new THREE.Color().setHex(color, THREE.SRGBColorSpace) });
  }
  private rollBalls(dt: number, cars: readonly Vehicle[], poses: readonly Pose[]): void {
    let n = 0;
    for (const b of this.balls) {
      b.age += dt;
      if (dt > 0 && b.age < b.life) {
        b.v.y -= RULES.gravity * dt;
        b.p.addScaledVector(b.v, dt);
        const g = this.arena.ground(b.p.x, b.p.z, b.p.y + 0.4) + b.r, gn = this.arena.gn;
        if (b.p.y < g) { b.p.y = g; if (b.v.y < 0) b.v.y = b.v.y < -1.6 ? -b.v.y * 0.42 : 0; b.v.x += gn.x * 9 * dt; b.v.z += gn.z * 9 * dt; const f = Math.exp(-0.75 * dt); b.v.x *= f; b.v.z *= f; }
        b.spin += (Math.hypot(b.v.x, b.v.z) * dt) / b.r;
        for (const c of cars) {
          if (!c.active || !c.alive) continue;
          const p = poses[c.id].p, sp = Math.hypot(c.v.x, c.v.z);
          if (sp < 2 || Math.hypot(b.p.x - p.x, b.p.z - p.z) > c.def.hw + 0.5 || Math.abs(b.p.y - p.y) > c.def.ride + 0.6) continue;
          b.v.set(c.v.x * 1.1 + (b.p.x - p.x) * 3, 2 + sp * 0.15, c.v.z * 1.1 + (b.p.z - p.z) * 3);
        }
      }
      const k = b.r * Math.max(0, Math.min(1, (b.life + 0.5 - b.age) * 2));
      Qd.setFromAxisAngle(C.set(b.v.z, 0, -b.v.x).lengthSq() > 1e-4 ? C.normalize() : C.set(1, 0, 0), b.spin);
      this.ballMesh.setMatrixAt(n, M.compose(b.p, Qd, S.set(k, k, k)));
      this.ballMesh.setColorAt(n++, b.c);
    }
    this.balls = this.balls.filter((b) => b.age < b.life + 0.5);
    this.ballMesh.count = n;
    if (n) { this.ballMesh.instanceMatrix.needsUpdate = true; this.ballMesh.instanceColor!.needsUpdate = true; }
  }
  get count(): number { return this.list.length; }

  add(j: Omit<Junk, 'age' | 'rest' | 'onTick' | 'onEnd' | 'street'> & { street?: boolean; onTick?: Junk['onTick']; onEnd?: () => void }): Junk {
    const n: Junk = { onTick: null, onEnd: () => undefined, street: false, ...j, age: 0, rest: 0 } as Junk;
    // terlalu banyak: bagian paling tua (bukan bangkai) menghilang duluan
    const same = this.list.filter((x) => (x.wheel !== null) === (n.wheel !== null) && x.street === n.street && x.heavy < 0.5);
    if (n.heavy < 0.5 && same.length >= (n.wheel ? WHEELS - 1 : n.street ? Math.round(this.cap * 1.3) : this.cap)) this.end(same[0]);
    this.list.push(n);
    if (!n.wheel) this.group.add(n.obj);
    return n;
  }
  private end(j: Junk): void {
    const i = this.list.indexOf(j);
    if (i >= 0) this.list.splice(i, 1);
    this.group.remove(j.obj);
    j.onEnd();
  }
  clear(): void { for (const j of [...this.list]) this.end(j); this.wheels.count = this.ballMesh.count = 0; this.balls = []; }

  update(dt: number, cars: readonly Vehicle[], poses: readonly Pose[]): void {
    let wi = 0;
    this.rollBalls(dt, cars, poses);
    for (const j of [...this.list]) {
      j.age += dt;
      if (j.age > j.life + 1.4) { this.end(j); continue; }
      const sink = Math.max(0, j.age - j.life) / 1.4;
      if (sink > 0) j.p.y -= dt * (j.half.y * 2 + 0.3);
      else if (dt > 0) { this.kick(j, cars, poses); if (j.rest < 0.5) this.step(j, Math.min(dt, 0.034)); }
      j.onTick?.(j, dt);
      if (j.wheel) {
        if (wi < WHEELS) this.wheels.setMatrixAt(wi++, M.compose(j.p, j.q, S.copy(j.wheel)));
      } else { j.obj.position.copy(j.p); j.obj.quaternion.copy(j.q); j.obj.scale.setScalar(j.scale); }
    }
    this.wheels.count = wi;
    this.wheels.instanceMatrix.needsUpdate = true;
  }

  /** Kotak kaku sederhana: delapan sudut melawan tanah. */
  private step(j: Junk, dt: number): void {
    j.v.y -= RULES.gravity * dt;
    j.p.addScaledVector(j.v, dt);
    const wl = j.w.length();
    if (wl > 1e-4) { Qd.setFromAxisAngle(C.copy(j.w).divideScalar(wl), wl * dt); j.q.premultiply(Qd).normalize(); }
    const h = j.half, I = (h.x * h.x + h.y * h.y + h.z * h.z) * 0.42 + 0.02;
    let touch = 0;
    for (let i = 0; i < 8; i++) {
      R.set(i & 1 ? h.x : -h.x, i & 2 ? h.y : -h.y, i & 4 ? h.z : -h.z).applyQuaternion(j.q);
      const g = this.arena.ground(j.p.x + R.x, j.p.z + R.z, j.p.y + R.y + 0.5), pen = g - (j.p.y + R.y);
      if (pen <= 0) continue;
      touch++;
      j.p.y += Math.min(pen, 0.3) * 0.5;
      C.crossVectors(j.w, R).add(j.v);
      if (C.y < 0) {
        // impuls tegak dengan pantulan kecil, lalu gesekan
        const rn = R.x * R.x + R.z * R.z, e = C.y < -3 ? 1.32 : 1, k = (-e * C.y) / (1 + rn / I);
        j.v.y += k;
        F.set(-C.x, 0, -C.z).multiplyScalar(0.16);
        j.v.add(F);
        j.w.x += (-R.z * k + R.y * F.z) / I; j.w.z += (R.x * k - R.y * F.x) / I; j.w.y += (R.z * F.x - R.x * F.z) / I;
      }
    }
    if (touch) { const f = Math.exp(-(touch > 2 ? 3 : 1.2) * dt); j.w.multiplyScalar(f); j.v.x *= f; j.v.z *= f; }
    const m = j.w.length(); if (m > 16) j.w.multiplyScalar(16 / m);
    j.rest = touch > 2 && j.v.lengthSq() < 0.12 && j.w.lengthSq() < 0.16 ? j.rest + dt : 0;
  }

  private kick(j: Junk, cars: readonly Vehicle[], poses: readonly Pose[]): void {
    for (const c of cars) {
      if (!c.active || !c.alive) continue;
      const sp = Math.hypot(c.v.x, c.v.z);
      if (sp < 2.5) continue;
      const p = poses[c.id].p, d = c.def, r = Math.max(j.half.x, j.half.z) * 0.7;
      L.set(j.p.x - p.x, j.p.y - p.y, j.p.z - p.z);
      if (L.len() > d.hl + r + 1.5) continue;
      poses[c.id].q.invRot(L, L);
      if (Math.abs(L.x) > d.hw + r || Math.abs(L.z) > d.hl + r || Math.abs(L.y) > d.hh + j.half.y + 0.4) continue;
      const k = 1 - j.heavy * 0.45, up = 1.5 + sp * 0.16;
      if (j.v.x * c.v.x + j.v.z * c.v.z > sp * sp * 0.8) continue;
      j.v.set(c.v.x * 1.12 * k + (j.p.x - p.x) * 1.2, up * k, c.v.z * 1.12 * k + (j.p.z - p.z) * 1.2);
      j.w.set((Math.random() - 0.5) * 9 * k, (Math.random() - 0.5) * 9 * k, (Math.random() - 0.5) * 9 * k);
      j.rest = 0;
    }
  }
}
