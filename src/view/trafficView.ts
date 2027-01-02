import * as THREE from 'three';
import type { SimEvent } from '../core/defs';
import { V3 } from '../core/math';
import { CIV_COUNT, CIV_EV, CIVIL, KIND } from '../core/traffic';
import type { Civ } from '../core/traffic';
import type { World } from '../core/world';
import { dropLit, litMaterial } from '../gfx/lit';
import { MAT } from '../gfx/mats';
import { LAYER } from '../gfx/shadow';
import type { Pose } from '../net/session';
import { buildCivil } from './civil';
import type { CarGeo, Loosened } from './damage';
import { CarDamage } from './damage';
import type { Fx } from './fx';
import type { JunkYard } from './junk';
import { buildWheel, wheelViewX } from './vehicles';

interface CivBody { key: string; life: number; kind: number; group: THREE.Group; body: THREE.Mesh; sign: THREE.Mesh | null; geo: CarGeo; dmg: CarDamage | null; mat: THREE.ShaderMaterial; own: boolean; spin: number; hurt: number; flash: number }

const geos = new Map<string, CarGeo>();
const EDGE = [1.6, 1.0, 0.7];
function civGeo(kind: number, livery: number, tier: number): CarGeo {
  const key = `${kind}-${livery}-${tier}`;
  let g = geos.get(key);
  if (!g) {
    const m = buildCivil(kind, livery, EDGE[tier]);
    g = { body: m.geometry(), sign: m.signGeometry(), parts: m.parts };
    g.body.computeBoundingSphere(); g.sign?.computeBoundingSphere();
    geos.set(key, g);
  }
  return g;
}
const P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), M = new THREE.Matrix4(), ONE = new THREE.Vector3(1, 1, 1), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
const loc = new V3(), wp = new V3();
const own = (): THREE.ShaderMaterial => litMaterial('vehicle', { uFlash: { value: new THREE.Vector3() }, uHurt: { value: 0 }, uBrake: { value: 0 }, uShade: { value: 1 } });

/** Menggambar kendaraan warga. Selama mulus memakai model bersama; begitu kena pukul baru dapat salinan yang bisa penyok. */
export class TrafficView {
  readonly group = new THREE.Group();
  private bodies: (CivBody | null)[] = Array.from({ length: CIV_COUNT }, () => null);
  private wheels: THREE.InstancedMesh;
  private intact = own();
  private burnt = own();
  tier = 2;
  private warm: [number, number][] = CIVIL.flatMap((_, k) => [0, 1, 2, 3].map((l) => [k, l] as [number, number]));
  /** Dipanggil saat orangnya harus melompat keluar: letak, arah laju, jenis kendaraan. */
  onEject: (x: number, y: number, z: number, vx: number, vz: number, kind: number) => void = () => undefined;

  constructor(private junk: JunkYard, private fx: Fx) {
    this.wheels = new THREE.InstancedMesh(buildWheel().geometry(), MAT.solid, CIV_COUNT * 4);
    this.wheels.frustumCulled = false;
    this.wheels.layers.set(LAYER.dynamic);
    this.wheels.count = 0;
    this.group.add(this.wheels);
    this.burnt.uniforms.uHurt.value = 0.95;
  }

  warmUp(): boolean { const n = this.warm.pop(); if (n) civGeo(n[0], n[1], this.tier); return !!n; }

  private make(c: Civ): CivBody {
    const livery = (c.id + c.life) % 4, geo = civGeo(c.kind, livery, this.tier), group = new THREE.Group(), body = new THREE.Mesh(geo.body, this.intact);
    body.layers.set(LAYER.dynamic);
    group.add(body);
    let sign: THREE.Mesh | null = null;
    if (geo.sign) { sign = new THREE.Mesh(geo.sign, MAT.sign); sign.layers.set(LAYER.dynamic); group.add(sign); }
    this.group.add(group);
    const b: CivBody = { key: `${c.kind}`, life: c.life, kind: c.kind, group, body, sign, geo, dmg: null, mat: this.intact, own: false, spin: 0, hurt: 0, flash: 0 };
    this.bodies[c.id] = b;
    return b;
  }
  private free(b: CivBody): void { b.group.removeFromParent(); b.dmg?.dispose(); if (b.own) dropLit(b.mat); }

  clear(): void { this.bodies.forEach((b, i) => { if (b) this.free(b); this.bodies[i] = null; }); this.wheels.count = 0; }

  private vel = new THREE.Vector3();
  private fire = false;
  private loosen(b: CivBody, l: Loosened): void {
    const g = b.group, obj = new THREE.Group(), mesh = new THREE.Mesh(l.body, this.fire ? this.burnt : this.intact), r = (k: number): number => (Math.random() - 0.5) * k, boom = this.fire ? 1 : 0, c = this.vel;
    mesh.frustumCulled = false; mesh.layers.set(LAYER.dynamic); obj.add(mesh);
    if (l.sign) { const m = new THREE.Mesh(l.sign, MAT.sign); m.frustumCulled = false; m.layers.set(LAYER.dynamic); obj.add(m); }
    const out = l.center.clone().setY(0).normalize().applyQuaternion(g.quaternion), p = l.center.clone().applyQuaternion(g.quaternion).add(g.position);
    this.junk.add({
      obj, wheel: null, p, q: g.quaternion.clone(), half: l.half.clone().max(MIN), scale: 1, heavy: 0.1, life: 8 + Math.random() * 4,
      v: new THREE.Vector3(c.x * 0.75 + out.x * (2.5 + boom * 5) + r(2), c.y + 3 + boom * 5 + Math.random() * 3, c.z * 0.75 + out.z * (2.5 + boom * 5) + r(2)),
      w: new THREE.Vector3(r(12), r(8), r(12)), onEnd: () => { l.body.dispose(); l.sign?.dispose(); },
    });
  }

  /** Pukulan pertama: ganti ke salinan sendiri yang bisa penyok. */
  private damaged(b: CivBody): CarDamage {
    if (b.dmg) return b.dmg;
    const d = CIVIL[b.kind], dmg = new CarDamage(b.geo, d, (l) => this.loosen(b, l), (p, n) => { p.applyQuaternion(b.group.quaternion).add(b.group.position); this.fx.shards(p.x, p.y, p.z, n, this.vel.x, this.vel.z); });
    b.dmg = dmg; b.mat = own(); b.own = true;
    b.body.geometry = dmg.body; b.body.material = b.mat; b.body.frustumCulled = false;
    if (b.sign && dmg.sign) { b.sign.geometry = dmg.sign; b.sign.frustumCulled = false; }
    return dmg;
  }

  onEvent(e: SimEvent, poses: readonly Pose[], civs: readonly Civ[]): void {
    const b = this.bodies[e.a];
    if (!b || e.b === CIV_EV.horn) return;
    const d = CIVIL[b.kind], q = poses[e.a]?.q, cv = civs[e.a]?.v.v;
    if (!q) return;
    if (e.b === CIV_EV.hit) {
      const dmg = this.damaged(b);
      q.invRot(loc.set(e.x2 - e.x, e.y2 - e.y, e.z2 - e.z), wp);
      if (wp.len() < 0.05) wp.set(0, 0, 1);
      this.vel.set(cv?.x ?? 0, 0, cv?.z ?? 0);
      b.hurt = Math.min(1, b.hurt + e.v / d.hp);
      b.flash = Math.min(1, 0.35 + e.v / 12);
      dmg.hit(P.set(wp.x, wp.y, wp.z), Math.max(e.v, 3), Math.max(0, 1 - b.hurt), Math.random);
      return;
    }
    // hancur: jadi bangkai, orangnya melompat keluar
    const g = b.group, r = (k: number): number => (Math.random() - 0.5) * k, bike = b.kind === KIND.motor;
    this.bodies[e.a] = null;
    this.onEject(g.position.x, g.position.y, g.position.z, e.x2, e.z2, b.kind);
    this.vel.set(e.x2, e.y2, e.z2);
    if (!bike) {
      const dmg = this.damaged(b);
      this.fire = true; dmg.wreck(Math.random); this.fire = false;
      (b.mat.uniforms.uFlash.value as THREE.Vector3).set(0, 0, 0);
      b.mat.uniforms.uHurt.value = 1;
    }
    for (let i = 0; i < 4; i++) {
      const front = i < 2;
      if (bike && i & 1) continue;
      const p = new THREE.Vector3(bike ? 0 : (i & 1 ? 1 : -1) * wheelViewX(d), d.wheelR - d.ride, front ? d.wheelF : d.wheelB);
      if (bike) { const w = new THREE.Mesh(this.wheels.geometry, MAT.solid); w.position.copy(p); w.scale.set(0.1, d.wheelR, d.wheelR); w.layers.set(LAYER.dynamic); w.frustumCulled = false; g.add(w); continue; }
      const out = p.applyQuaternion(g.quaternion).clone().setY(0).normalize();
      this.junk.add({ obj: g, wheel: new THREE.Vector3(0.16 + d.wheelR * 0.3, d.wheelR, d.wheelR), p: p.add(g.position), q: g.quaternion.clone(), half: new THREE.Vector3(d.wheelR * 0.3, d.wheelR * 0.72, d.wheelR * 0.72), scale: 1, heavy: 0.15, life: 6 + Math.random() * 4, v: new THREE.Vector3(e.x2 * 0.6 + out.x * 6 + r(3), 4 + Math.random() * 5, e.z2 * 0.6 + out.z * 6 + r(3)), w: new THREE.Vector3(r(20), r(12), r(20)) });
    }
    b.body.frustumCulled = false; if (b.sign) b.sign.frustumCulled = false;
    const size = Math.sqrt(d.hw * d.hl), sp = Math.hypot(e.x2, e.z2);
    this.junk.add({
      obj: g, wheel: null, p: g.position.clone(), q: g.quaternion.clone(), half: new THREE.Vector3(d.hw * 0.96, d.hh * 0.9, d.hl * 0.96), scale: 1, heavy: bike ? 0.45 : 0.8, life: bike ? 7 : 8, street: bike,
      v: new THREE.Vector3(e.x2 * (bike ? 0.95 : 0.5) + r(3), bike ? 3 + sp * 0.12 : 6.5 + Math.random() * 2, e.z2 * (bike ? 0.95 : 0.5) + r(3)), w: new THREE.Vector3(r(bike ? 9 : 5), r(bike ? 12 : 3), r(bike ? 9 : 6)),
      onTick: bike ? undefined : (j, dt) => this.fx.burn(j.p.x, j.p.y + d.hh * 0.3, j.p.z, size, Math.max(0, 1 - j.age / (j.life + 1)), dt),
      onEnd: () => this.free(b),
    });
  }

  update(w: World, poses: readonly Pose[], dt: number, cx: number, cz: number): void {
    let wi = 0;
    for (const c of w.traffic.list) {
      let b = this.bodies[c.id];
      if (!c.on) { if (b) { this.free(b); this.bodies[c.id] = null; } continue; }
      if (b && (b.life !== c.life || b.kind !== c.kind)) { this.free(b); b = null; }
      b ??= this.make(c);
      const { p, q } = poses[c.id], d = CIVIL[c.kind], g = b.group;
      g.position.set(p.x, p.y, p.z);
      g.quaternion.set(q.x, q.y, q.z, q.w);
      if (b.own) {
        b.flash = Math.max(0, b.flash - dt * 7);
        (b.mat.uniforms.uFlash.value as THREE.Vector3).set(b.flash * 1.5, b.flash * 0.8, b.flash * 0.4);
        b.mat.uniforms.uHurt.value = b.hurt * 0.3;
        b.mat.uniforms.uBrake.value = c.v.throttle < 0 ? 1 : 0;
        b.dmg!.update(dt, 0, c.v.fwdSpeed, () => undefined);
      }
      const far = Math.hypot(p.x - cx, p.z - cz);
      if (far > 34) this.fx.shadow(p.x, p.z, p.y - d.ride, (d.hw + d.hl) * 1.9);
      b.spin = (b.spin + (c.v.fwdSpeed * dt) / d.wheelR) % (Math.PI * 2);
      const bike = c.kind === KIND.motor;
      M.compose(g.position, g.quaternion, ONE);
      for (let i = 0; i < 4; i++) {
        if (bike && i & 1) continue;
        const front = i < 2, z = front ? d.wheelF : d.wheelB, x = bike ? 0 : wheelViewX(d) * (i & 1 ? 1 : -1);
        Q.identity();
        if (front) Q.setFromAxisAngle(Y, -c.v.steer * 0.45);
        Q.multiply(Q2.setFromAxisAngle(X, b.spin));
        this.wheels.setMatrixAt(wi++, M2.compose(P.set(x, d.wheelR - d.ride, z), Q, S.set(bike ? 0.1 : 0.14 + d.wheelR * 0.28, d.wheelR, d.wheelR)).premultiply(M));
      }
    }
    this.wheels.count = wi;
    this.wheels.instanceMatrix.needsUpdate = true;
  }
}
const Q2 = new THREE.Quaternion(), M2 = new THREE.Matrix4(), MIN = new THREE.Vector3(0.06, 0.06, 0.06);
