import * as THREE from 'three';
import type { Arena, PropKind } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { EV, MAX_PLAYERS, NO_KIT, PROJ, VEHICLES } from '../core/defs';
import { V3 } from '../core/math';
import type { Vehicle } from '../core/vehicle';
import type { World } from '../core/world';
import type { Pose } from '../net/session';
import type { Kit, VehicleDef } from '../core/defs';
import type { ArenaView } from './arenaView';
import { FRUIT, pieces } from './civil';
import { Crowd } from './crowd';
import type { CarGeo, Loosened } from './damage';
import { CarDamage } from './damage';
import { JunkYard } from './junk';
import { MeshBuf } from './meshbuf';
import { TrafficView } from './trafficView';
import type { Fx } from './fx';
import { dropLit, litMaterial, U } from '../gfx/lit';
import { MAT } from '../gfx/mats';
import { LAYER } from '../gfx/shadow';
import { buildPickups, buildProjectiles, buildVehicle, buildWheel, PICKUP_COLORS, SOLO_WHEEL, wheelViewX } from './vehicles';

interface Body {
  key: string;
  def: VehicleDef;
  group: THREE.Group;
  mat: THREE.ShaderMaterial;
  dmg: CarDamage;
  flash: number;
  spin: number;
  hp: number;
  alive: boolean;
  steer: number;
}
/** Panjang tepi pelat terbesar per tingkat grafis: makin kecil makin halus penyoknya. */
const EDGE = [0.95, 0.62, 0.46];
const geoKey = (def: number, livery: number, k: Kit, tier: number): string => `${def}-${livery}-${k.engine}${k.body}${k.gun}${k.jurus}-${tier}`;
const bodyCache = new Map<string, CarGeo>();
function vehicleGeo(key: string, def: number, livery: number, kit: Kit, tier: number): CarGeo {
  let g = bodyCache.get(key);
  if (!g) {
    const m = buildVehicle(def, livery, kit, EDGE[tier]);
    g = { body: m.geometry(), sign: m.signGeometry(), parts: m.parts };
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
/** Banyaknya corak berbeda tiap jenis barang, supaya potongannya bisa dipakai bersama */
const LOOKS: Partial<Record<PropKind, number>> = { warung: 3, stall: 4, cart: 2, motor: 4, kursi: 3, tong: 3, jemuran: 4 };

/** Menggambar kendaraan, roda, proyektil, dan kotak dari keadaan World. Tidak pernah mengubah simulasi. */
export class WorldView {
  readonly group = new THREE.Group();
  private bodies: (Body | null)[] = Array.from({ length: MAX_PLAYERS }, () => null);
  private wheels: THREE.InstancedMesh;
  private projs: THREE.InstancedMesh[];
  private picks: THREE.InstancedMesh[];
  private t = 0;
  readonly junk: JunkYard;
  readonly traffic: TrafficView;
  readonly crowd: Crowd;
  private civPoses: readonly Pose[] = [];
  private civs: World['traffic']['list'] = [];
  private junkMat: THREE.ShaderMaterial;
  private burntMat: THREE.ShaderMaterial;
  private poses: readonly Pose[] = [];
  /** Kendaraan terkunci tampil sebagai bayangan hitam di panggung menu */
  secret = false;
  constructor(private arena: Arena, private arenaView: ArenaView, private fx: Fx, /** Tingkat grafis saat model dibuat */ readonly tier: number) {
    const wheel = buildWheel().geometry();
    this.wheels = new THREE.InstancedMesh(wheel, MAT.solid, MAX_PLAYERS * 4);
    this.junk = new JunkYard(arena, wheel, MAT.solid);
    this.traffic = new TrafficView(this.junk, fx);
    this.traffic.tier = tier;
    this.crowd = new Crowd(arena, tier);
    this.traffic.onEject = (x, y, z, vx, vz, k) => this.crowd.eject(x, y, z, vx, vz, k);
    this.crowd.onPuff = (x, y, z, n) => fx.feathers(x, y, z, n);
    this.group.add(this.junk.group, this.traffic.group, this.crowd.group);
    this.junkMat = litMaterial('vehicle', { uFlash: { value: new THREE.Vector3() }, uHurt: { value: 0.12 }, uBrake: { value: 0 }, uShade: { value: 1 } });
    this.burntMat = litMaterial('vehicle', { uFlash: { value: new THREE.Vector3() }, uHurt: { value: 0.95 }, uBrake: { value: 0 }, uShade: { value: 1 } });
    this.projs = buildProjectiles().map((m) => new THREE.InstancedMesh(m.geometry(), MAT.solid, PROJ_CAP));
    this.picks = buildPickups().map((m) => new THREE.InstancedMesh(m.geometry(), MAT.solid, arena.pickups.length));
    for (const m of [this.wheels, ...this.projs, ...this.picks]) {
      m.frustumCulled = false;
      m.layers.set(LAYER.dynamic);
      m.count = 0;
      this.group.add(m);
    }
  }

  private warm: [number, number][] = VEHICLES.flatMap((_, d) => [[d, 0], [d, 1]] as [number, number][]);
  /** Siapkan satu model kendaraan di waktu santai, supaya musuh baru tidak membuat gambar tersendat. */
  warmUp(): void {
    if (this.warmTurn = !this.warmTurn) { if (this.traffic.warmUp()) return; if (this.warmPieces()) return; }
    const n = this.warm.pop();
    if (n) vehicleGeo(geoKey(n[0], n[1], NO_KIT, this.tier), n[0], n[1], NO_KIT, this.tier);
  }

  private body(v: Vehicle, livery: number): Body {
    const k = v.kit, key = geoKey(v.defIdx, livery, k, this.tier);
    const old = this.bodies[v.id];
    if (old?.key === key && old.def === v.def) return old;
    if (old) this.free(old);
    const g = vehicleGeo(key, v.defIdx, livery, k, this.tier);
    const mat = litMaterial('vehicle', { uFlash: { value: new THREE.Vector3() }, uHurt: { value: 0 }, uBrake: { value: 0 }, uShade: { value: 1 } });
    const group = new THREE.Group();
    const dmg = new CarDamage(g, v.def, (l) => this.loosen(b, l), (p, n) => { p.multiplyScalar(v.def.scale).applyQuaternion(group.quaternion).add(group.position); this.fx.shards(p.x, p.y, p.z, n, v.v.x, v.v.z); });
    const mesh = new THREE.Mesh(dmg.body, mat);
    mesh.frustumCulled = false; // bentuknya berubah-ubah
    mesh.layers.set(LAYER.dynamic);
    group.add(mesh);
    if (dmg.sign) {
      const sm = new THREE.Mesh(dmg.sign, MAT.sign);
      sm.frustumCulled = false;
      sm.layers.set(LAYER.dynamic);
      group.add(sm);
    }
    group.scale.setScalar(v.def.scale);
    this.group.add(group);
    const b: Body = { key, def: v.def, group, mat, dmg, flash: 0, spin: 0, hp: v.hp, alive: v.alive, steer: 0 };
    this.bodies[v.id] = b;
    return b;
  }
  private free(b: Body): void {
    b.group.removeFromParent();
    b.dmg.dispose();
    dropLit(b.mat);
  }

  /** Mulai pertandingan baru: semua bodi mulus, arena bersih dari rongsokan. */
  clear(): void {
    this.junk.clear();
    this.traffic.clear();
    this.crowd.clear();
    this.bodies.forEach((b, i) => { if (b) this.free(b); this.bodies[i] = null; });
  }

  private burning = false;
  /** Sebuah bagian copot: jadi rongsokan yang terpental dari posisinya sekarang. */
  private loosen(b: Body, l: Loosened): void {
    const g = b.group, s = b.def.scale, mat = this.burning ? this.burntMat : this.junkMat;
    const obj = new THREE.Group(), mesh = new THREE.Mesh(l.body, mat);
    mesh.frustumCulled = false;
    mesh.layers.set(LAYER.dynamic);
    obj.add(mesh);
    if (l.sign) { const m = new THREE.Mesh(l.sign, MAT.sign); m.frustumCulled = false; m.layers.set(LAYER.dynamic); obj.add(m); }
    const out = l.center.clone().setY(0).normalize().applyQuaternion(g.quaternion), p = l.center.clone().multiplyScalar(s).applyQuaternion(g.quaternion).add(g.position);
    const boom = this.burning ? 1 : 0, r = (k: number): number => (Math.random() - 0.5) * k, c = this.vel;
    this.junk.add({
      obj, wheel: null, p, q: g.quaternion.clone(), half: l.half.clone().max(MIN).multiplyScalar(s), scale: s, heavy: 0.1, life: 11 + Math.random() * 6,
      v: new THREE.Vector3(c.x * 0.75 + out.x * (2.5 + boom * 5) + r(2), c.y + 3 + boom * 5 + Math.random() * 3, c.z * 0.75 + out.z * (2.5 + boom * 5) + r(2)),
      w: new THREE.Vector3(r(12), r(8), r(12)),
      onEnd: () => { l.body.dispose(); l.sign?.dispose(); },
    });
    this.fx.sparks(p.x, p.y, p.z, 8, 5, c.x * 0.4, 1, c.z * 0.4);
  }
  /** Kecepatan kendaraan yang sedang melepas bagian */
  private readonly vel = new THREE.Vector3();

  /** Kendaraan hancur: modelnya terlempar jadi bangkai terbakar, rodanya menggelinding. */
  private wreck(id: number, e: SimEvent): void {
    const b = this.bodies[id];
    if (!b || !b.group.visible) return;
    const d = b.def, g = b.group, r = (k: number): number => (Math.random() - 0.5) * k;
    this.vel.set(e.x2, e.y2, e.z2);
    this.burning = true;
    b.dmg.wreck(Math.random);
    this.burning = false;
    (b.mat.uniforms.uFlash.value as THREE.Vector3).set(0, 0, 0);
    b.mat.uniforms.uHurt.value = 1;
    b.mat.uniforms.uBrake.value = 0;
    const solo = SOLO_WHEEL[this.defOf(b)];
    for (let i = 0; i < 4; i++) {
      const front = i < 2, one = solo === (front ? 'front' : 'back');
      if (one && i & 1) continue;
      const p = new THREE.Vector3(one ? 0 : (i & 1 ? 1 : -1) * wheelViewX(d), d.wheelR - d.ride, front ? d.wheelF : d.wheelB).applyQuaternion(g.quaternion);
      const out = p.clone().setY(0).normalize();
      this.junk.add({ obj: g, wheel: new THREE.Vector3(0.16 + d.wheelR * 0.32, d.wheelR, d.wheelR), p: p.add(g.position), q: g.quaternion.clone(), half: new THREE.Vector3(d.wheelR * 0.3, d.wheelR * 0.72, d.wheelR * 0.72), scale: 1, heavy: 0.15, life: 8 + Math.random() * 4, v: new THREE.Vector3(e.x2 * 0.6 + out.x * 7 + r(3), 5 + Math.random() * 6, e.z2 * 0.6 + out.z * 7 + r(3)), w: new THREE.Vector3(r(20), r(12), r(20)) });
    }
    this.bodies[id] = null;
    const size = Math.sqrt(d.hw * d.hl);
    this.junk.add({
      obj: g, wheel: null, p: g.position.clone(), q: g.quaternion.clone(), half: new THREE.Vector3(d.hw * 0.96, d.hh * 0.9, d.hl * 0.96), scale: d.scale, heavy: 0.85, life: 9,
      v: new THREE.Vector3(e.x2 * 0.45 + r(3), 7.5 + Math.random() * 2, e.z2 * 0.45 + r(3)), w: new THREE.Vector3(r(5), r(3), r(6)),
      onTick: (j, dt) => this.fx.burn(j.p.x, j.p.y + d.hh * 0.3, j.p.z, size, Math.max(0, 1 - j.age / (j.life + 1)), dt),
      onEnd: () => this.free(b),
    });
  }
  private defOf(b: Body): number { return Number(b.key.slice(0, b.key.indexOf('-'))); }

  // ---------- barang jalanan yang pecah ----------

  private warmTurn = false;
  private bits = new Map<string, { body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null }>();
  private toWarm: number[] | null = null;
  private bit(p: Arena['props'][number], k: number): { body: THREE.BufferGeometry; sign: THREE.BufferGeometry | null } {
    const key = `${p.kind}-${p.variant % (LOOKS[p.kind] ?? 1)}-${k}`;
    let g = this.bits.get(key);
    if (!g) { const m = new MeshBuf(); pieces(p)[k].make(m); g = { body: m.geometry(), sign: m.signGeometry() }; this.bits.set(key, g); }
    return g;
  }
  private warmPieces(): boolean {
    this.toWarm ??= this.arena.props.map((_, i) => i).filter((i) => pieces(this.arena.props[i]).length > 0);
    const i = this.toWarm.pop();
    if (i === undefined) return false;
    pieces(this.arena.props[i]).forEach((_, k) => this.bit(this.arena.props[i], k));
    return true;
  }
  /** Lapak dan perabot pecah jadi potongan yang terpental searah tabrakan; buahnya menggelinding. */
  private shatter(i: number, e: SimEvent): void {
    const p = this.arena.props[i], list = pieces(p), r = (k: number): number => (Math.random() - 0.5) * k, yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.yaw), sp = Math.hypot(e.x2, e.z2), light = list.length < 3 ? 1.05 : 0.7;
    list.forEach((q, k) => {
      const g = this.bit(p, k), obj = new THREE.Group(), at = new THREE.Vector3(q.at[0], q.at[1], q.at[2]).applyQuaternion(yaw);
      const mesh = new THREE.Mesh(g.body, MAT.solid);
      mesh.layers.set(LAYER.dynamic); obj.add(mesh);
      if (g.sign) { const s = new THREE.Mesh(g.sign, MAT.sign); s.layers.set(LAYER.dynamic); obj.add(s); }
      const sheet = q.half[1] < 0.08 && q.half[0] > 1.2;
      this.junk.add({
        obj, wheel: null, p: at.clone().add(new THREE.Vector3(p.x, p.y, p.z)), q: yaw.clone(), half: new THREE.Vector3(...q.half).max(MIN), scale: 1, heavy: 0.1, street: true, life: 7 + Math.random() * 5,
        v: new THREE.Vector3(e.x2 * light * (0.6 + Math.random() * 0.5) + at.x * 1.4 + r(3), 2.5 + sp * 0.12 + Math.random() * 3 + (sheet ? 1.2 : 0), e.z2 * light * (0.6 + Math.random() * 0.5) + at.z * 1.4 + r(3)),
        w: new THREE.Vector3(r(sheet ? 5 : 13), r(7), r(sheet ? 5 : 13)),
      });
    });
    const n = p.kind === 'stall' ? [8, 14, 20][this.tier] : p.kind === 'warung' ? 5 : 0, c = FRUIT[p.variant % FRUIT.length];
    for (let k = 0; k < n; k++) { const a = Math.random() * 6.28, d = Math.random() * 1.8; this.junk.ball(p.x + Math.sin(a) * d, p.y + 1.3, p.z + Math.cos(a) * d * 0.5, e.x2 * (0.3 + Math.random() * 0.7) + r(6), 2 + Math.random() * 5, e.z2 * (0.3 + Math.random() * 0.7) + r(6), 0.12 + Math.random() * 0.1, c[k % 3]); }
  }

  onEvent(e: SimEvent, localId = -1): void {
    this.crowd.onEvent(e, localId);
    if (e.t === EV.civ) { this.traffic.onEvent(e, this.civPoses, this.civs); return; }
    if (e.t === EV.hit) {
      const b = this.bodies[e.a];
      const q = this.poses[e.a]?.q;
      if (b && q) {
        b.flash = Math.max(b.flash, Math.min(1, 0.35 + e.v / 12));
        q.invRot(loc.set(e.x2 - e.x, e.y2 - e.y, e.z2 - e.z), wp);
        if (wp.len() < 0.05) wp.set(0, 0, 1);
        this.vel.set(b.group.userData.vx ?? 0, 0, b.group.userData.vz ?? 0);
        if (b.alive) b.dmg.hit(P.set(wp.x, wp.y, wp.z), e.v, Math.max(0, (b.hp - e.v) / b.def.hp), Math.random);
      }
    } else if (e.t === EV.kill) this.wreck(e.b, e);
    else if (e.t === EV.smash) {
      const i = e.a | (e.b << 8);
      this.arenaView.setFallDir(i, Math.atan2(e.x2, e.z2));
      if (this.arena.props[i]) this.shatter(i, e);
    }
  }

  private cx = 0;
  private cz = 0;
  /** Pusat peta bayangan dinamis. */
  focus(x: number, z: number): void {
    this.cx = x;
    this.cz = z;
  }

  update(w: World, poses: readonly Pose[], dt: number, civPoses: readonly Pose[] = w.traffic.list.map((c) => c.v), localId = -1, hideId = -1): void {
    this.t += dt;
    this.poses = poses;
    this.civPoses = civPoses;
    this.civs = w.traffic.list;
    this.traffic.update(w, civPoses, dt, this.cx, this.cz);
    this.crowd.update(w, poses, civPoses, dt, localId);
    const cars = U.uCars.value as THREE.Vector4[];
    w.vehicles.forEach((v, i) => { const q = poses[i].p; if (v.active && v.alive) cars[i].set(q.x, q.y - v.def.ride, q.z, Math.hypot(v.v.x, v.v.z)); else cars[i].set(0, -99, 0, -1); });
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
      if (!v.alive) { const b = this.bodies[v.id]; if (b) { b.group.visible = false; b.alive = false; } continue; }
      const b = this.body(v, livery);
      // muncul lagi = mulus; darah naik mendadak = habis diservis
      if (!b.alive) { b.dmg.reset(); b.alive = true; } else if (v.hp > b.hp + 8) b.dmg.repair(v.hp / v.def.hp);
      b.hp = v.hp;
      b.group.userData.vx = v.v.x; b.group.userData.vz = v.v.z;
      const blink = v.shieldT > 0 && w.phase === 1 && Math.sin(this.t * 32) > 0.2;
      b.group.visible = !blink && v.id !== hideId;
      const { p, q } = poses[v.id];
      b.group.position.set(p.x, p.y, p.z);
      b.group.quaternion.set(q.x, q.y, q.z, q.w);
      b.flash = Math.max(0, b.flash - dt * 7);
      const u = b.mat.uniforms;
      u.uHurt.value = Math.max(0, 0.36 - (v.hp / v.def.hp) * 0.44); // jelaga baru muncul di bawah 85%, sisanya dari penyok
      (u.uFlash.value as THREE.Vector3).set(b.flash * 1.5, b.flash * 0.8, b.flash * 0.4);
      u.uShade.value = this.secret ? 0.012 : 1;
      if (b.group.children[1]) b.group.children[1].visible = !this.secret;
      u.uBrake.value = (v.throttle < 0 && v.fwdSpeed > 1) || (Math.abs(v.throttle) < 0.05 && Math.abs(v.fwdSpeed) < 0.5) ? 1 : 0;
      this.vel.set(v.v.x, v.v.y, v.v.z);
      b.steer += (v.steer * Math.min(1, Math.abs(v.fwdSpeed) / 12) - b.steer) * Math.min(1, dt * 6);
      b.dmg.update(dt, b.steer, Math.abs(v.fwdSpeed), (h) => { h.applyQuaternion(b.group.quaternion).add(b.group.position); if (Math.random() < dt * 40) this.fx.sparks(h.x, h.y, h.z, 2, 2.5, v.v.x * 0.35, 1, v.v.z * 0.35); });
      const d = v.def;
      // di luar jangkauan peta bayangan dinamis
      if (Math.hypot(p.x - this.cx, p.z - this.cz) > 34) this.fx.shadow(p.x, p.z, p.y - d.ride, (d.hw + d.hl) * 1.9);
      if (!b.group.visible) continue;
      b.spin = (b.spin + (v.fwdSpeed * dt) / d.wheelR) % (Math.PI * 2);
      const solo = SOLO_WHEEL[v.defIdx];
      for (let i = 0; i < 4; i++) {
        const front = i < 2;
        const one = solo === (front ? 'front' : 'back');
        if (one && i & 1) continue;
        const sx = one ? 0 : i & 1 ? 1 : -1;
        const z = front ? d.wheelF : d.wheelB;
        const x = wheelViewX(d) * sx;
        q.rot(loc.set(x, 0, z), wp).add(p);
        const g = this.arena.ground(wp.x, wp.z, wp.y - d.ride + 0.9);
        const drop = Math.max(-0.32, Math.min(0.24, g + d.wheelR - (wp.y - d.ride + d.wheelR)));
        P.set(x, d.wheelR - d.ride + drop, z);
        Q.set(0, 0, 0, 1);
        if (front) Q.setFromAxisAngle(S.set(0, 1, 0), -v.steer * 0.5);
        Q.multiply(new THREE.Quaternion().setFromAxisAngle(X, b.spin));
        S.set(solo ? 0.18 : 0.16 + d.wheelR * 0.32, d.wheelR, d.wheelR);
        M.compose(P, Q, S).premultiply(b.group.matrix.compose(b.group.position, b.group.quaternion, ONE));
        this.wheels.setMatrixAt(wi++, M);
      }
    }
    this.wheels.count = wi;
    this.wheels.instanceMatrix.needsUpdate = true;
    this.junk.update(dt, w.vehicles, poses);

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
      else if (p.type === PROJ.scrap) Q.setFromEuler(new THREE.Euler(0, this.t * 4 + p.id, 0, 'YXZ'));
      else if (p.type === PROJ.rooster) Q.setFromEuler(new THREE.Euler(Math.max(-0.5, Math.min(0.5, -p.v.y * 0.08)), yaw, Math.sin(this.t * 22 + p.id) * 0.16, 'YXZ'));
      else Q.setFromEuler(new THREE.Euler(this.t * (p.type === PROJ.barrel ? 5 + Math.hypot(p.v.x, p.v.z) : 16) + p.id, yaw, 0, 'YXZ'));
      const s = p.type === PROJ.rocket || p.type === PROJ.homing ? 1.35 : 1;
      if (p.type === PROJ.scrap) { P.y += 0.35 + Math.sin(this.t * 5 + p.id) * 0.1; this.fx.glow(p.p.x, p.p.y - 0.25, p.p.z, 1.5, 0xffc914); }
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
const MIN = new THREE.Vector3(0.06, 0.06, 0.06);
