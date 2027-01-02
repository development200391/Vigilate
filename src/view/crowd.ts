import * as THREE from 'three';
import type { Arena, Prop } from '../core/arena';
import { PLAY_HALF } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { EV, RULES } from '../core/defs';
import { Rng } from '../core/math';
import { CIV_EV, KIND } from '../core/traffic';
import type { World } from '../core/world';
import { MAT } from '../gfx/mats';
import { LAYER } from '../gfx/shadow';
import type { Pose } from '../net/session';
import { limbs } from './civil';
import { MeshBuf } from './meshbuf';
import { rooster } from './vehicles';

type Mode = 'rumah' | 'pulang' | 'jalan' | 'lari' | 'lompat' | 'jatuh' | 'hilang';
interface Spot { x: number; z: number; yaw: number; y: number; sit: boolean; to: { x: number; z: number } | null; prop: number; look: number }
interface Man {
  spot: Spot | null; mode: Mode; t: number;
  x: number; y: number; z: number; vx: number; vy: number; vz: number; yaw: number;
  phase: number; arms: number; tip: number; sit: number; cheer: number; wave: number;
  head: number; size: number; shirt: THREE.Color; pants: THREE.Color; fast: number; leg: 0 | 1;
  /** 1 = tampil penuh; yang numpang lari mengecil lalu hilang di kejauhan */
  fade: number; age: number;
}
interface Hen { hx: number; hz: number; x: number; y: number; z: number; vx: number; vy: number; vz: number; yaw: number; t: number; fear: number; peck: number }

const SHIRTS = [0xd7263d, 0x1f6fd1, 0xffc914, 0x17a05e, 0xf4f4f0, 0xe07a2a, 0x7a4fa3, 0x2aa7b8, 0xb5526a, 0x5a6b3a];
const PANTS = [0x2b3446, 0x4a3a2c, 0x23232c, 0x6a5a44, 0x3a5a6a, 0x7a2f3a];
const COUNT = [12, 22, 32], RUNNERS = 6, HENS = [3, 6, 9];
const OJEK = 0x17a05e;

const M = new THREE.Matrix4(), B = new THREE.Matrix4(), L = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), E = new THREE.Euler(0, 0, 0, 'YXZ'), ONE = new THREE.Vector3(1, 1, 1);
const HIP = 0.82;
const col = (h: number): THREE.Color => new THREE.Color().setHex(h, THREE.SRGBColorSpace);

/**
 * Warga di pinggir jalan. Hanya tampilan, tidak ikut simulasi: mereka selalu sempat melompat menghindar,
 * jadi tidak pernah tertabrak dan tidak memengaruhi pertandingan.
 */
export class Crowd {
  readonly group = new THREE.Group();
  private men: Man[] = [];
  private hens: Hen[] = [];
  private parts: { torso: THREE.InstancedMesh; sleeve: THREE.InstancedMesh; arm: THREE.InstancedMesh; leg: THREE.InstancedMesh; heads: THREE.InstancedMesh[] };
  private henMesh: THREE.InstancedMesh;
  private rng = new Rng(9119);
  private t = 0;
  private yellT = 0;
  onYell: (x: number, z: number, kind: 0 | 1 | 2) => void = () => undefined;
  onPuff: (x: number, y: number, z: number, n: number) => void = () => undefined;

  constructor(private arena: Arena, tier: number) {
    const g = limbs(), cap = COUNT[tier] + RUNNERS + 4;
    const mesh = (m: MeshBuf, n: number, tint: boolean): THREE.InstancedMesh => {
      const q = new THREE.InstancedMesh(m.geometry(), MAT.solid, n);
      if (tint) q.setColorAt(0, new THREE.Color(1, 1, 1));
      q.frustumCulled = false; q.count = 0; q.layers.set(LAYER.dynamic);
      this.group.add(q);
      return q;
    };
    this.parts = { torso: mesh(g.torso, cap, true), sleeve: mesh(g.sleeve, cap * 2, true), arm: mesh(g.arm, cap * 2, false), leg: mesh(g.leg, cap * 2, true), heads: g.heads.map((h) => mesh(h, cap, false)) };
    const hen = new MeshBuf();
    rooster(hen, 0, 0, 0, 1, 0);
    this.henMesh = mesh(hen, HENS[tier], false);
    const spots = this.spots();
    for (let i = 0; i < COUNT[tier] && i < spots.length; i++) this.men.push(this.person(spots[i]));
    for (let i = 0; i < RUNNERS; i++) this.men.push({ ...this.person(null), mode: 'hilang' });
    const coops = [[-60, 64], [-56.5, 66], [-38, 68.5], [-32, 65], [-66, 60], [27, 66], [-48, 63], [12, 40], [-20, 62]];
    for (let i = 0; i < HENS[tier]; i++) { const [x, z] = coops[i % coops.length]; this.hens.push({ hx: x, hz: z, x, z, y: arena.terrain(x, z), vx: 0, vy: 0, vz: 0, yaw: this.rng.range(0, 6), t: this.rng.range(0, 3), fear: 0, peck: 0 }); }
  }

  private person(spot: Spot | null): Man {
    const r = this.rng, h = spot && spot.look >= 0 ? spot.look : r.int(4);
    return {
      spot, mode: spot?.to ? 'jalan' : 'rumah', t: r.range(0, 4), x: spot?.x ?? 0, y: spot?.y ?? 0, z: spot?.z ?? 0, vx: 0, vy: 0, vz: 0, yaw: spot?.yaw ?? 0,
      phase: r.range(0, 6), arms: 0, tip: 0, sit: spot?.sit ? 1 : 0, cheer: 0, wave: 0, head: h, size: r.range(0.94, 1.08) * (r.next() < 0.12 ? 0.72 : 1), shirt: col(r.pick(SHIRTS)), pants: col(r.pick(PANTS)), fast: r.range(0.85, 1.15), leg: 0, fade: 1, age: 0,
    };
  }

  /** Tempat orang biasa berada: penjual, pembeli, penumpang, tetangga, dan pejalan kaki. */
  private spots(): Spot[] {
    const A = this.arena, out: Spot[] = [], first: Spot[] = [], r = this.rng;
    const at = (p: Prop, i: number, lx: number, lz: number, yaw: number, o: { sit?: number; look?: number } = {}): Spot => {
      const x = p.x + lx * p.cos + lz * p.sin, z = p.z - lx * p.sin + lz * p.cos;
      return { x, z, yaw: p.yaw + yaw, y: A.terrain(x, z) + (o.sit ?? 0), sit: o.sit !== undefined, to: null, prop: i, look: o.look ?? -1 };
    };
    A.props.forEach((p, i) => {
      if (p.kind === 'warung') first.push(at(p, i, -0.8, 1.8, Math.PI, { sit: 0.49 }), at(p, i, 0.9, 1.8, Math.PI, { sit: 0.49 }), at(p, i, 2.1, 2.9, Math.PI + 0.5));
      else if (p.kind === 'stall') { out.push(at(p, i, 0.6, -2.05, 0, { look: [0, 2, 3][i % 3] })); if (i % 2) out.push(at(p, i, r.range(-1.4, 1.4), 2.35, Math.PI, { look: i % 4 === 1 ? 2 : -1 })); }
      else if (p.kind === 'cart') out.push(at(p, i, 1.3, 0.2, -Math.PI / 2, { look: 1 }));
      else if (p.kind === 'halte') first.push(at(p, i, -3.2, 1.05, Math.PI, { sit: 0.67 }), at(p, i, 1.4, 1.05, Math.PI, { sit: 0.67 }), at(p, i, 4, -2.5, Math.PI));
      else if (p.kind === 'house' && p.variant % 2 === 0) out.push(at(p, i, p.variant % 4 ? 1.8 : -2, 5.1, r.range(-0.6, 0.6)));
      else if (p.kind === 'pos') first.push(at(p, i, 0.4, 2.3, 0.3, { look: 0 }));
      else if (p.kind === 'shop') out.push(at(p, i, -1.8, 5.4, 0.2), at(p, i, 2.4, 5.6, -0.4, { look: 2 }));
    });
    for (const s of [...first, ...out]) if (s.prop >= 0 && !A.props[s.prop].smash) s.prop = -1;
    const walk = (x0: number, z0: number, x1: number, z1: number): Spot => ({ x: x0, z: z0, yaw: Math.atan2(x1 - x0, z1 - z0), y: A.terrain(x0, z0), sit: false, to: { x: x1, z: z1 }, prop: -1, look: -1 });
    const walks = [walk(-10.4, 25, -10.4, 44), walk(10.6, 50, 10.6, 78), walk(-22, 10.4, -56, 10.4), walk(24, 9.6, 78, 9.6), walk(22, -9.8, 44, -9.8), walk(-10.4, 78, -10.4, 54), walk(20, -23, 74, -23.6), walk(74, -35, 22, -35.4), walk(-20, -10.6, -60, -10.6), walk(-78, 48.4, -30, 48.4)];
    // urutan: yang paling kelihatan dari jalan lebih dulu
    const mix: Spot[] = [];
    for (let i = 0; i < 40; i++) { for (const l of [walks, first, out]) { const k = l === out ? (i * 7) % Math.max(1, out.length) : i; if (i < l.length && l[k]) mix.push(l[k]); } }
    return [...new Set(mix)];
  }

  clear(): void {
    for (const m of this.men) {
      if (!m.spot) { m.mode = 'hilang'; continue; }
      Object.assign(m, { x: m.spot.x, y: m.spot.y, z: m.spot.z, yaw: m.spot.yaw, mode: m.spot.to ? 'jalan' : 'rumah', vx: 0, vy: 0, vz: 0, tip: 0, arms: 0, cheer: 0, sit: m.spot.sit ? 1 : 0 });
    }
    for (const h of this.hens) Object.assign(h, { x: h.hx, z: h.hz, fear: 0 });
  }

  /** Penumpang atau pengemudi melompat keluar dari kendaraan yang hancur, lalu kabur. */
  eject(x: number, y: number, z: number, vx: number, vz: number, kind: number): void {
    const n = kind === KIND.mpv ? 2 : 1, a0 = Math.random() * 6.28;
    for (let i = 0; i < n; i++) {
      const m = this.men.find((q) => !q.spot && q.mode === 'hilang');
      if (!m) return;
      const a = a0 + i * 2.6;
      Object.assign(m, { mode: 'lompat', t: 0.75, x: x + Math.sin(a) * 1.2, y: y + 0.4, z: z + Math.cos(a) * 1.2, vx: Math.sin(a) * 6.5 + vx * 0.25, vy: 8.5, vz: Math.cos(a) * 6.5 + vz * 0.25, yaw: a, tip: 0, sit: 0, cheer: 0, arms: 1, fade: 1, age: 0, head: kind === KIND.motor ? 4 : Math.floor(Math.random() * 4), shirt: col(kind === KIND.motor ? OJEK : SHIRTS[Math.floor(Math.random() * SHIRTS.length)]) });
    }
    this.yell(x, z, 0, true);
  }

  private yell(x: number, z: number, kind: 0 | 1 | 2, force = false): void {
    if (this.yellT > 0 && !force) return;
    this.yellT = 0.35;
    this.onYell(x, z, kind);
  }

  onEvent(e: SimEvent, localId: number): void {
    const r = e.t === EV.explode ? 7 + e.v * 1.4 : e.t === EV.telolet ? 24 : e.t === EV.kill ? 14 : e.t === EV.smash ? 5 : e.t === EV.clang && e.v > 9 ? 8 : e.t === EV.civ && e.b !== CIV_EV.horn ? 9 : e.t === EV.horn ? 4 : 0;
    if (r) for (const m of this.men) {
      if (m.mode === 'hilang' || m.mode === 'lompat' || m.mode === 'jatuh') continue;
      const dx = m.x - e.x, dz = m.z - e.z, d = Math.hypot(dx, dz);
      if (d > r) continue;
      if (d < r * 0.45 && e.t !== EV.horn) this.dive(m, dx / (d || 1), dz / (d || 1), 1);
      else this.flee(m, dx / (d || 1), dz / (d || 1));
    }
    if (r) for (const h of this.hens) if (Math.hypot(h.x - e.x, h.z - e.z) < r + 3) this.flap(h, h.x - e.x, h.z - e.z);
    // sorak saat pemain menang duel atau gelombang beres
    const win = (e.t === EV.kill && e.a === localId && e.b !== localId) || (e.t === EV.wave && e.b === 1);
    if (win) for (const m of this.men) if ((m.mode === 'rumah' || m.mode === 'jalan') && (e.t === EV.wave || Math.hypot(m.x - e.x, m.z - e.z) < 60)) m.cheer = 1.6 + Math.random();
  }

  private flee(m: Man, nx: number, nz: number): void {
    const sp = 5.4 * m.fast, a = (Math.random() - 0.5) * 0.8, c = Math.cos(a), s = Math.sin(a);
    m.vx = (nx * c - nz * s) * sp; m.vz = (nz * c + nx * s) * sp;
    if (m.mode !== 'lari') this.yell(m.x, m.z, Math.random() < 0.5 ? 0 : 1);
    m.mode = 'lari';
    m.t = 2 + Math.random() * 1.8;
    m.cheer = 0;
  }

  private dive(m: Man, nx: number, nz: number, k = 1): void {
    // kalau sisi itu tembok, lompat ke sisi sebaliknya
    if (this.solid(m.x + nx * 2.6, m.z + nz * 2.6, 0.3) && !this.solid(m.x - nx * 2.6, m.z - nz * 2.6, 0.3)) { nx = -nx; nz = -nz; }
    m.mode = 'lompat'; m.t = 0.5; m.cheer = 0;
    m.vx = nx * 7.4 * k; m.vz = nz * 7.4 * k; m.vy = 4.6;
    m.yaw = Math.atan2(nx, nz);
    this.yell(m.x, m.z, 0);
  }

  private solid(x: number, z: number, r: number): boolean {
    for (const i of this.arena.near(x, z)) {
      const p = this.arena.props[i];
      if (p.walk && p.h < 1) continue;
      if (p.kind === 'canopy' || p.kind === 'slab' || p.kind === 'bridge' || p.smash) continue;
      const dx = x - p.x, dz = z - p.z;
      if (p.round ? Math.hypot(dx, dz) < p.hx + r : Math.abs(dx * p.cos - dz * p.sin) < p.hx + r && Math.abs(dx * p.sin + dz * p.cos) < p.hz + r) return true;
    }
    return false;
  }
  /** Geser keluar dari tembok. */
  private slide(m: Man, alive: Uint8Array): void {
    for (const i of this.arena.near(m.x, m.z)) {
      const p = this.arena.props[i];
      if (!alive[i] || p.kind === 'canopy' || p.kind === 'slab' || p.kind === 'bridge' || p.kind === 'ramp') continue;
      const dx = m.x - p.x, dz = m.z - p.z, r = 0.24;
      if (p.round) { const d = Math.hypot(dx, dz), k = p.hx + r - d; if (k > 0 && d > 1e-3) { m.x += (dx / d) * k; m.z += (dz / d) * k; } continue; }
      const lx = dx * p.cos - dz * p.sin, lz = dx * p.sin + dz * p.cos, px = p.hx + r - Math.abs(lx), pz = p.hz + r - Math.abs(lz);
      if (px <= 0 || pz <= 0) continue;
      const ex = px < pz ? Math.sign(lx) * px : 0, ez = px < pz ? 0 : Math.sign(lz) * pz;
      m.x += ex * p.cos + ez * p.sin; m.z += -ex * p.sin + ez * p.cos;
    }
  }

  /** Kendaraan yang akan lewat di titik ini sebentar lagi? Kalau ya, lompat ke samping. */
  private danger(m: Man, px: number, pz: number, vx: number, vz: number, hw: number, hl: number): boolean {
    const sp = Math.hypot(vx, vz), dx = m.x - px, dz = m.z - pz, d = Math.hypot(dx, dz);
    if (sp < 3) return false;
    const fx = vx / sp, fz = vz / sp, al = dx * fx + dz * fz, la = dx * fz - dz * fx; // la > 0 = di sisi kanan arah laju
    if (al < -hl || al > hl + 2 + sp * 0.62 || Math.abs(la) > hw + 0.95 || d > 40) return false;
    const s = la >= 0 ? 1 : -1;
    if (m.mode !== 'lompat' && m.mode !== 'jatuh') this.dive(m, fz * s, -fx * s, 1 + Math.max(0, hw + 0.9 - Math.abs(la)) * 0.22);
    else {
      // sudah melompat tapi masih di jalur: dipastikan keluar dari lebar kendaraan
      const need = hw + 0.5 - Math.abs(la);
      if (need > 0 && al < hl + 1.2) { m.x += fz * s * need; m.z -= fx * s * need; }
    }
    return true;
  }

  private clear1(m: Man, o: Pose, hw: number, hl: number, hh: number): void {
    const dx = m.x - o.p.x, dz = m.z - o.p.z, R = hw + hl + 1;
    if (Math.abs(dx) > R || Math.abs(dz) > R || Math.abs(m.y + 0.8 - o.p.y) > hh + 1.6) return;
    const yaw = o.q.yaw(), c = Math.cos(yaw), s = Math.sin(yaw), lx = dx * c - dz * s, lz = dx * s + dz * c, X = hw + 0.32, Z = hl + 0.32;
    if (Math.abs(lx) >= X || Math.abs(lz) >= Z) return;
    const put = (x: number, z: number): void => { m.x = o.p.x + x * c + z * s; m.z = o.p.z - x * s + z * c; };
    const free = (x: number, z: number): boolean => !this.solid(o.p.x + x * c + z * s, o.p.z - x * s + z * c, 0.15);
    // minggir ke sisi terdekat; kalau tembok, ke sisi sebaliknya; kalau terjepit, ke belakang mobil
    const near = lx >= 0 ? X : -X;
    if (free(near, lz)) put(near, lz); else if (free(-near, lz)) put(-near, lz); else put(lx, -Z);
    if (m.mode === 'rumah' || m.mode === 'jalan' || m.mode === 'pulang') this.flee(m, (near > 0 ? 1 : -1) * c, (near > 0 ? -1 : 1) * s);
  }

  private flap(h: Hen, dx: number, dz: number): void {
    const d = Math.hypot(dx, dz) || 1, a = (Math.random() - 0.5) * 1.2;
    const nx = (dx * Math.cos(a) - dz * Math.sin(a)) / d, nz = (dz * Math.cos(a) + dx * Math.sin(a)) / d;
    if (h.fear <= 0) { this.onPuff(h.x, h.y + 0.4, h.z, 5); this.yell(h.x, h.z, 2); }
    h.vx = nx * 6; h.vz = nz * 6; h.vy = 4.5; h.fear = 1.8; h.yaw = Math.atan2(nx, nz);
  }

  update(w: World, poses: readonly Pose[], civPoses: readonly Pose[], dt: number, localId: number): void {
    this.t += dt;
    this.yellT -= dt;
    const me = localId >= 0 && w.vehicles[localId]?.alive ? w.vehicles[localId] : null;
    if (dt > 0) {
      for (const m of this.men) if (m.mode !== 'hilang') this.stepMan(m, w, poses, civPoses, dt, me ? poses[localId] : null, me ? Math.hypot(me.v.x, me.v.z) : 99);
      for (const h of this.hens) this.stepHen(h, w, poses, dt);
    }
    this.draw(w, civPoses);
  }

  private stepMan(m: Man, w: World, poses: readonly Pose[], civPoses: readonly Pose[], dt: number, me: Pose | null, meSpeed: number): void {
    const A = this.arena, sp0 = m.spot;
    for (const v of w.vehicles) if (v.active && v.alive) { const p = poses[v.id].p; if (Math.abs(p.y - m.y) < 4) this.danger(m, p.x, p.z, v.v.x, v.v.z, v.def.hw, v.def.hl); }
    for (const c of w.traffic.list) if (c.on) { const p = civPoses[c.id].p; if (Math.abs(p.y - m.y) < 4) this.danger(m, p.x, p.z, c.v.v.x, c.v.v.z, c.v.def.hw, c.v.def.hl); }
    m.t -= dt;
    m.cheer = Math.max(0, m.cheer - dt);
    let speed = 0, arms = 0, tip = 0, sit = 0, face = NaN;
    const broken = sp0 !== null && sp0.prop >= 0 && !w.propAlive[sp0.prop];
    if (m.mode === 'lompat') {
      m.vy -= RULES.gravity * 0.75 * dt;
      m.x += m.vx * dt; m.y += m.vy * dt; m.z += m.vz * dt;
      arms = 1; tip = 1.15;
      const g = A.ground(m.x, m.z, m.y + 0.8);
      if (m.y <= g && m.vy < 0) { m.y = g; m.mode = 'jatuh'; m.t = 0.45 + Math.random() * 0.3; }
    } else if (m.mode === 'jatuh') {
      const f = Math.exp(-5 * dt);
      m.vx *= f; m.vz *= f; m.x += m.vx * dt; m.z += m.vz * dt;
      tip = m.t > 0.18 ? 1.5 : 0.5; arms = 0.6;
      if (m.t <= 0) { const l = Math.hypot(m.vx, m.vz) || 1; this.flee(m, m.vx / l, m.vz / l); }
    } else if (m.mode === 'lari') {
      m.x += m.vx * dt; m.z += m.vz * dt;
      speed = Math.hypot(m.vx, m.vz); arms = 1; face = Math.atan2(m.vx, m.vz);
      m.age += dt;
      if (m.t <= 0 && sp0) m.mode = 'pulang';
      if (!sp0 && m.age > 7) { m.fade -= dt * 2.5; if (m.fade <= 0) m.mode = 'hilang'; }
    } else if (m.mode === 'pulang' || m.mode === 'jalan') {
      const goal = m.mode === 'jalan' && sp0?.to && m.leg === 0 ? sp0.to : sp0!;
      const dx = goal.x - m.x, dz = goal.z - m.z, d = Math.hypot(dx, dz);
      speed = (m.mode === 'pulang' ? 2.3 : 1.25) * m.fast;
      if (broken && d < 5) speed = 0; // menunggu lapaknya dibangun lagi
      if (d < 0.35) { if (m.mode === 'jalan') { m.leg = m.leg ? 0 : 1; } else { m.mode = sp0!.to ? 'jalan' : 'rumah'; m.leg = 0; } } else if (speed > 0) { face = Math.atan2(dx, dz); m.x += (dx / d) * speed * dt; m.z += (dz / d) * speed * dt; }
      if (m.cheer > 0) { speed = 0; arms = 1; }
    } else {
      // di tempatnya
      if (broken) { this.flee(m, Math.sin(m.yaw + Math.PI), Math.cos(m.yaw + Math.PI)); return; }
      sit = sp0?.sit && m.cheer <= 0 ? 1 : 0;
      face = sp0?.yaw ?? m.yaw;
      if (me) {
        // pemain lewat pelan di dekatnya: menoleh dan melambai
        const dx = me.p.x - m.x, dz = me.p.z - m.z, d = Math.hypot(dx, dz);
        m.wave = Math.max(0, Math.min(1, m.wave + (d < 13 && meSpeed < 5 ? dt * 3 : -dt * 3)));
        if (d < 15 && !sit) face = Math.atan2(dx, dz);
      }
      if (m.cheer > 0) arms = 1;
    }
    const grounded = m.mode !== 'lompat';
    if (grounded) {
      if (m.mode !== 'rumah') this.slide(m, w.propAlive);
      const g = m.mode === 'rumah' && sp0 ? sp0.y : A.ground(m.x, m.z, m.y + 0.8);
      m.y += (g - m.y) * Math.min(1, dt * 14);
    }
    // penjaga terakhir: di keadaan apa pun orang tidak boleh ada di dalam bodi kendaraan
    for (const v of w.vehicles) if (v.active && v.alive) this.clear1(m, poses[v.id], v.def.hw, v.def.hl, v.def.hh);
    for (const c of w.traffic.list) if (c.on) this.clear1(m, civPoses[c.id], c.v.def.hw, c.v.def.hl, c.v.def.hh);
    m.x = Math.max(-PLAY_HALF, Math.min(PLAY_HALF, m.x)); m.z = Math.max(-PLAY_HALF, Math.min(PLAY_HALF, m.z));
    if (!Number.isNaN(face)) { let a = face - m.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); m.yaw += a * Math.min(1, dt * 8); }
    const e = (v: number, to: number, k: number): number => v + (to - v) * Math.min(1, dt * k);
    m.phase += dt * (speed > 0 ? 3 + speed * 1.9 : 1.4);
    m.arms = e(m.arms, arms, 12); m.tip = e(m.tip, tip, 14); m.sit = e(m.sit, sit, 9);
    m.vx = m.mode === 'rumah' ? 0 : m.vx;
    this.gait.set(m, speed);
  }
  private gait = new WeakMap<Man, number>();

  private stepHen(h: Hen, w: World, poses: readonly Pose[], dt: number): void {
    for (const v of w.vehicles) {
      if (!v.active || !v.alive) continue;
      const p = poses[v.id].p, dx = h.x - p.x, dz = h.z - p.z, sp = Math.hypot(v.v.x, v.v.z);
      if (Math.hypot(dx, dz) < v.def.hl + 2 + sp * 0.35 && sp > 2) { const s = dx * v.v.z - dz * v.v.x >= 0 ? 1 : -1; this.flap(h, v.v.z * s + dx * 0.3, -v.v.x * s + dz * 0.3); h.x += (v.v.z / sp) * s * dt * 5; h.z -= (v.v.x / sp) * s * dt * 5; }
    }
    h.fear -= dt; h.t -= dt;
    const g = this.arena.ground(h.x, h.z, h.y + 0.8);
    if (h.fear > 0) { h.vy -= 9 * dt; h.y = Math.max(g, h.y + h.vy * dt); if (h.y <= g && h.vy < 0) h.vy = 2.2; } else {
      h.y += (g - h.y) * Math.min(1, dt * 10); h.vy = 0;
      if (h.t <= 0) {
        h.t = this.rng.range(0.8, 3);
        if (this.rng.next() < 0.5) { const back = Math.hypot(h.x - h.hx, h.z - h.hz) > 3.5, a = back ? Math.atan2(h.hx - h.x, h.hz - h.z) : this.rng.range(0, 6.28); h.vx = Math.sin(a) * 0.8; h.vz = Math.cos(a) * 0.8; h.yaw = a; h.peck = 0; } else { h.vx = h.vz = 0; h.peck = 1; }
      }
    }
    h.x += h.vx * dt; h.z += h.vz * dt;
  }

  private draw(w: World, civPoses: readonly Pose[]): void {
    const { torso, sleeve, arm, leg, heads } = this.parts, n = { t: 0, s: 0, a: 0, l: 0 }, hc = heads.map(() => 0);
    const limb = (mesh: THREE.InstancedMesh, k: number, x: number, y: number, z: number, rx: number, rz: number): void => { L.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, 0, rz)), ONE); mesh.setMatrixAt(k, L.premultiply(B)); };
    const body = (head: number, shirt: THREE.Color, pants: THREE.Color, sit: number, swing: number, arms: number, wave: number, ride: number, nod: number): void => {
      const k = n.t++;
      const hip = HIP - sit * 0.78;
      torso.setMatrixAt(k, L.compose(P.set(0, hip, 0), Q.setFromEuler(E.set(ride * 0.22 + nod * 0.5, 0, 0)), ONE).premultiply(B)); torso.setColorAt(k, shirt);
      heads[head].setMatrixAt(hc[head]++, L.compose(P.set(0, hip + 0.53, ride * 0.12), Q.setFromEuler(E.set(nod, 0, 0)), ONE).premultiply(B));
      for (const s of [-1, 1]) {
        const up = arms * (2.7 + Math.sin(this.t * 13 + s + swing) * 0.3), wv = s > 0 ? wave * (2.5 + Math.sin(this.t * 9) * 0.35) : 0, hold = ride * 1.15 + sit * (1 - ride) * 0.7;
        const rx = -Math.max(up, hold) + (arms > 0.5 ? 0 : -Math.sin(swing) * 0.55 * s * (1 - sit)), rz = s * (0.1 + arms * 0.2) + (wv ? wv : 0);
        limb(sleeve, n.s, 0.215 * s, hip + 0.47, ride * 0.1, rx, rz); sleeve.setColorAt(n.s++, shirt);
        limb(arm, n.a++, 0.215 * s, hip + 0.47, ride * 0.1, rx, rz);
        limb(leg, n.l, 0.095 * s, hip + 0.02, 0, Math.sin(swing) * 0.62 * s * (1 - sit) - sit * (ride > 0 ? 1.0 : 1.35), ride * s * 0.16); leg.setColorAt(n.l++, pants);
      }
    };
    for (const m of this.men) {
      if (m.mode === 'hilang') continue;
      const sp = this.gait.get(m) ?? 0, hop = (m.cheer > 0 && m.mode !== 'lompat' ? Math.abs(Math.sin(this.t * 9 + m.phase)) * 0.22 : 0) + (sp > 3 ? Math.abs(Math.sin(m.phase)) * 0.06 : 0);
      B.compose(P.set(m.x, m.y + hop + m.tip * 0.1, m.z), Q.setFromEuler(E.set(m.tip, m.yaw, 0)), S.setScalar(m.size * m.fade));
      body(m.head, m.shirt, m.pants, m.sit, sp > 0 ? m.phase : 0, m.arms, m.mode === 'rumah' ? m.wave : 0, 0, sp > 0 ? 0.06 : Math.sin(m.phase) * 0.05);
    }
    // pengendara motor menempel ke motornya
    for (const c of w.traffic.list) {
      if (!c.on || c.kind !== KIND.motor || n.t >= torso.instanceMatrix.count) continue;
      const p = civPoses[c.id];
      M.compose(P.set(p.p.x, p.p.y, p.p.z), Q.set(p.q.x, p.q.y, p.q.z, p.q.w), ONE);
      B.makeTranslation(0, 0.22 - 0.04 - (HIP - 0.78), -0.32).premultiply(M);
      body(4, GREEN, DARKS, 1, 0, 0, 0, 1, 0.1);
    }
    for (const [mesh, k] of [[torso, n.t], [sleeve, n.s], [arm, n.a], [leg, n.l], ...heads.map((h, i) => [h, hc[i]] as const)] as const) { mesh.count = k; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
    this.hens.forEach((h, i) => this.henMesh.setMatrixAt(i, M.compose(P.set(h.x, h.y, h.z), Q.setFromEuler(E.set(h.fear > 0 ? -0.2 : h.peck ? Math.max(0, Math.sin(this.t * 7 + i * 2)) * 0.9 : 0, h.yaw, h.fear > 0 ? Math.sin(this.t * 34 + i) * 0.3 : 0)), S.setScalar(0.78))));
    this.henMesh.count = this.hens.length;
    this.henMesh.instanceMatrix.needsUpdate = true;
  }
}
const GREEN = col(OJEK), DARKS = col(0x23283a);
