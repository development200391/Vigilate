import * as THREE from 'three';
import type { Arena } from '../core/arena';
import { clamp01, V3, wrapPi } from '../core/math';
import type { Vehicle } from '../core/vehicle';
import type { Pose } from '../net/session';

const a = new V3();
const b = new V3();
const noise = (t: number, s: number): number => {
  const x = Math.sin(t * 12.9898 + s * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

export class ChaseCam {
  yaw = 0;
  shakeScale = 1;
  private trauma = 0;
  private fov = 62;
  private t = 0;
  private y = 0;
  private near = 1;
  private deadT = 0;
  readonly look = new THREE.Vector3();

  constructor(readonly cam: THREE.PerspectiveCamera) {}

  snap(v: Vehicle, pose: Pose): void {
    this.yaw = pose.q.yaw();
    this.y = pose.p.y;
    this.near = 1;
    this.deadT = 0;
    void v;
  }
  addTrauma(x: number): void {
    this.trauma = Math.min(1, Math.max(this.trauma, x));
  }

  update(v: Vehicle, pose: Pose, arena: Arena, alive: Uint8Array, dt: number, back: boolean): void {
    this.t += dt;
    const p = pose.p;
    const d = v.def;
    const speed = Math.hypot(v.v.x, v.v.z);
    if (!v.alive) {
      // setelah hancur: memutar pelan di sekitar bangkai
      this.deadT += dt;
      this.yaw += dt * 0.5;
    } else {
      this.deadT = 0;
      let want = pose.q.yaw();
      // ikut arah gerak saat menikung atau drift, kecuali sedang mundur
      if (speed > 8 && v.fwdSpeed > 4) want += wrapPi(Math.atan2(v.v.x, v.v.z) - want) * 0.35;
      this.yaw += wrapPi(want - this.yaw) * (1 - Math.exp(-5.2 * dt));
    }
    const portrait = this.cam.aspect < 1;
    const k = clamp01(speed / 40);
    const dist = (5 + d.hl * 1.35 + k * 1.6) * (portrait ? 1.3 : 1) + Math.min(3, this.deadT * 2);
    const high = 2.1 + d.hh * 1.15 + (portrait ? 1.6 : 0);
    this.y += (p.y - this.y) * (1 - Math.exp(-9 * dt));
    const yaw = this.yaw + (back ? Math.PI : 0);
    const sx = Math.sin(yaw);
    const sz = Math.cos(yaw);
    a.set(p.x, this.y + d.hh + 0.7, p.z);
    b.set(p.x - sx * dist, this.y + high, p.z - sz * dist);
    b.y = Math.max(b.y, arena.terrain(b.x, b.z) + 1);
    const t = arena.raycast(a, b, alive, true);
    const want = t < 1 ? Math.max(0.42, t - 0.06) : 1;
    this.near = want < this.near ? want : this.near + (want - this.near) * (1 - Math.exp(-3 * dt));
    const n = this.near;
    const cam = this.cam;
    cam.position.set(a.x + (b.x - a.x) * n, a.y + (b.y - a.y) * n + (1 - n) * 2.6, a.z + (b.z - a.z) * n);
    const ahead = 7 + k * 5;
    this.look.set(p.x + sx * ahead, this.y + 0.55 + d.hh * 0.35, p.z + sz * ahead);
    cam.lookAt(this.look);
    const fov = (portrait ? 74 : 60) + k * 9 + (v.turboOn && v.alive ? 9 : 0);
    this.fov += (fov - this.fov) * (1 - Math.exp(-5 * dt));
    if (Math.abs(cam.fov - this.fov) > 0.02) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }
    this.trauma = Math.max(0, this.trauma - 1.5 * dt);
    const s = this.trauma * this.trauma * this.shakeScale;
    if (s > 0) {
      const f = this.t * 31;
      cam.position.x += 0.55 * s * noise(f, 1);
      cam.position.y += 0.55 * s * noise(f, 2);
      cam.rotateZ(0.09 * s * noise(f, 3));
    }
  }
}
