import * as THREE from 'three';
import type { Arena } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { EV, MAX_PLAYERS, PROJ } from '../core/defs';
import { V3 } from '../core/math';
import type { World } from '../core/world';
import type { Pose } from '../net/session';
import type { ArenaView } from './arenaView';
import type { Fx } from './fx';
import { makeWorldMaterial, signMat, worldMat } from './materials';
import { buildPickups, buildProjectiles, buildVehicle, buildWheel, PICKUP_COLORS, wheelViewX } from './vehicles';

interface Body {
  key: string;
  group: THREE.Group;
  mat: THREE.MeshLambertMaterial;
  flash: number;
  spin: number;
}
const bodyCache = new Map<string, { body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null }>();
function vehicleGeo(def: number, livery: number): { body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null } {
  const key = `${def}-${livery}`;
  let g = bodyCache.get(key);
  if (!g) {
    const m = buildVehicle(def, livery);
    g = { body: m.geometry(), sign: m.signGeometry() };
    bodyCache.set(key, g);
  }
  return g;
}

const M = new THREE.Matrix4();
const P = new THREE.Vector3();
const Q = new THREE.Quaternion();
const S = new THREE.Vector3(1, 1, 1);
const X = new THREE.Vector3(1, 0, 0);
const loc = new V3();
const wp = new V3();
const PROJ_CAP = 36;

/** Menggambar kendaraan, roda, proyektil, dan kotak dari keadaan World. Tidak pernah mengubah simulasi. */
export class WorldView {
  readonly group = new THREE.Group();
  private bodies: (Body | null)[] = Array.from({ length: MAX_PLAYERS }, () => null);
  private wheels: THREE.InstancedMesh;
  private projs: THREE.InstancedMesh[];
  private picks: THREE.InstancedMesh[];
  private t = 0;
  blobShadows = true;

  constructor(private arena: Arena, private arenaView: ArenaView, private fx: Fx) {
    this.wheels = new THREE.InstancedMesh(buildWheel().geometry(), worldMat, MAX_PLAYERS * 4);
    this.projs = buildProjectiles().map((m) => new THREE.InstancedMesh(m.geometry(), worldMat, PROJ_CAP));
    this.picks = buildPickups().map((m) => new THREE.InstancedMesh(m.geometry(), worldMat, arena.pickups.length));
    for (const m of [this.wheels, ...this.projs, ...this.picks]) {
      m.frustumCulled = false;
      m.castShadow = true;
      m.count = 0;
      this.group.add(m);
    }
  }

  private body(id: number, def: number, livery: number): Body {
    const key = `${def}-${livery}`;
    const old = this.bodies[id];
    if (old?.key === key) return old;
    if (old) {
      this.group.remove(old.group);
      old.mat.dispose();
    }
    const g = vehicleGeo(def, livery);
    const mat = makeWorldMaterial();
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(g.body, mat);
    mesh.castShadow = true;
    group.add(mesh);
    if (g.sign) group.add(new THREE.Mesh(g.sign, signMat));
    this.group.add(group);
    const b: Body = { key, group, mat, flash: 0, spin: 0 };
    this.bodies[id] = b;
    return b;
  }

  onEvent(e: SimEvent): void {
    if (e.t === EV.hit) {
      const b = this.bodies[e.a];
      if (b) b.flash = Math.max(b.flash, Math.min(1, 0.35 + e.v / 12));
    } else if (e.t === EV.smash) {
      this.arenaView.setFallDir(e.a | (e.b << 8), Math.atan2(e.x2, e.z2));
    }
  }

  update(w: World, poses: readonly Pose[], dt: number, hideId = -1): void {
    this.t += dt;
    this.arenaView.sync(w.propAlive, dt);
    const seen = new Map<number, number>();
    let wi = 0;
    for (const v of w.vehicles) {
      const livery = seen.get(v.defIdx) ?? 0;
      if (v.active) seen.set(v.defIdx, livery + 1);
      if (!v.active) {
        const b = this.bodies[v.id];
        if (b) b.group.visible = false;
        continue;
      }
      const b = this.body(v.id, v.defIdx, livery);
      const blink = v.shieldT > 0 && w.phase === 1 && Math.sin(this.t * 32) > 0.2;
      b.group.visible = v.alive && !blink && v.id !== hideId;
      if (!v.alive) continue;
      const { p, q } = poses[v.id];
      b.group.position.set(p.x, p.y, p.z);
      b.group.quaternion.set(q.x, q.y, q.z, q.w);
      b.flash = Math.max(0, b.flash - dt * 7);
      const worn = 0.55 + 0.45 * Math.min(1, (v.hp / v.def.hp) * 1.6);
      b.mat.color.setRGB(worn, worn, worn);
      b.mat.emissive.setRGB(b.flash * 0.9, b.flash * 0.55, b.flash * 0.35);
      const d = v.def;
      if (this.blobShadows) this.fx.shadow(p.x, p.z, p.y - d.ride, (d.hw + d.hl) * 1.9);
      if (!b.group.visible) continue;
      b.spin = (b.spin + (v.fwdSpeed * dt) / d.wheelR) % (Math.PI * 2);
      const bajaj = v.defIdx === 1;
      for (let i = 0; i < 4; i++) {
        const front = i < 2;
        if (bajaj && front && i === 1) continue;
        const sx = bajaj && front ? 0 : i & 1 ? 1 : -1;
        const z = front ? d.wheelF : d.wheelB;
        const x = wheelViewX(d) * sx;
        q.rot(loc.set(x, 0, z), wp).add(p);
        const g = this.arena.ground(wp.x, wp.z, wp.y - d.ride + 0.9);
        const drop = Math.max(-0.32, Math.min(0.24, g + d.wheelR - (wp.y - d.ride + d.wheelR)));
        P.set(x, d.wheelR - d.ride + drop, z);
        Q.set(0, 0, 0, 1);
        if (front) Q.setFromAxisAngle(S.set(0, 1, 0), -v.steer * 0.5);
        Q.multiply(new THREE.Quaternion().setFromAxisAngle(X, b.spin));
        S.set(bajaj ? 0.18 : 0.16 + d.wheelR * 0.32, d.wheelR, d.wheelR);
        M.compose(P, Q, S).premultiply(b.group.matrix.compose(b.group.position, b.group.quaternion, ONE));
        this.wheels.setMatrixAt(wi++, M);
      }
    }
    this.wheels.count = wi;
    this.wheels.instanceMatrix.needsUpdate = true;

    const counts = this.projs.map(() => 0);
    for (const p of w.projectiles) {
      if (p.type === PROJ.smoke) continue;
      const m = this.projs[p.type];
      const n = counts[p.type];
      if (!m || n >= PROJ_CAP) continue;
      P.set(p.p.x, p.p.y, p.p.z);
      const yaw = Math.atan2(p.v.x, p.v.z);
      if (p.type === PROJ.rocket || p.type === PROJ.homing) Q.setFromEuler(new THREE.Euler(-Math.atan2(p.v.y, Math.hypot(p.v.x, p.v.z)), yaw, this.t * 9, 'YXZ'));
      else if (p.type === PROJ.mine) Q.identity();
      else Q.setFromEuler(new THREE.Euler(this.t * (p.type === PROJ.barrel ? 5 + Math.hypot(p.v.x, p.v.z) : 16) + p.id, yaw, 0, 'YXZ'));
      const s = p.type === PROJ.rocket || p.type === PROJ.homing ? 1.35 : 1;
      M.compose(P, Q, S.set(s, s, s));
      m.setMatrixAt(n, M);
      counts[p.type]++;
    }
    this.projs.forEach((m, i) => {
      m.count = counts[i];
      m.instanceMatrix.needsUpdate = true;
    });

    const pc = this.picks.map(() => 0);
    for (let i = 0; i < w.pickupType.length; i++) {
      if (w.pickupT[i] > 0) continue;
      const k = this.arena.pickups[i];
      const t = w.pickupType[i];
      P.set(k.x, k.y + 1.15 + Math.sin(this.t * 2.4 + i) * 0.16, k.z);
      Q.setFromAxisAngle(S.set(0, 1, 0), this.t * 1.5 + i);
      M.compose(P, Q, ONE);
      this.picks[t].setMatrixAt(pc[t]++, M);
      this.fx.glow(k.x, k.y + 0.02, k.z, 2.6 + Math.sin(this.t * 3 + i) * 0.3, PICKUP_COLORS[t]);
    }
    this.picks.forEach((m, i) => {
      m.count = pc[i];
      m.instanceMatrix.needsUpdate = true;
    });
  }
}
const ONE = new THREE.Vector3(1, 1, 1);
