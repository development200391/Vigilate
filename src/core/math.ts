// Matematika kecil tanpa dependensi, supaya simulasi bisa jalan di browser maupun di server Node.
// Koordinat: Y ke atas, kendaraan menghadap +Z lokal saat yaw = 0 (sama dengan three.js, tangan kanan).

export const DEG = Math.PI / 180;
export const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);
export const clamp01 = (v: number): number => clamp(v, 0, 1);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (t: number): number => {
  const k = clamp01(t);
  return k * k * (3 - 2 * k);
};
export const approach = (v: number, target: number, step: number): number =>
  v < target ? Math.min(v + step, target) : Math.max(v - step, target);
export const wrapPi = (a: number): number => {
  let r = a;
  while (r > Math.PI) r -= Math.PI * 2;
  while (r < -Math.PI) r += Math.PI * 2;
  return r;
};

export class V3 {
  constructor(
    public x = 0,
    public y = 0,
    public z = 0,
  ) {}
  set(x: number, y: number, z: number): this {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }
  copy(a: V3): this {
    return this.set(a.x, a.y, a.z);
  }
  clone(): V3 {
    return new V3(this.x, this.y, this.z);
  }
  add(a: V3): this {
    return this.set(this.x + a.x, this.y + a.y, this.z + a.z);
  }
  sub(a: V3): this {
    return this.set(this.x - a.x, this.y - a.y, this.z - a.z);
  }
  addS(a: V3, s: number): this {
    return this.set(this.x + a.x * s, this.y + a.y * s, this.z + a.z * s);
  }
  mul(s: number): this {
    return this.set(this.x * s, this.y * s, this.z * s);
  }
  dot(a: V3): number {
    return this.x * a.x + this.y * a.y + this.z * a.z;
  }
  len(): number {
    return Math.hypot(this.x, this.y, this.z);
  }
  norm(): this {
    const l = this.len();
    return l > 1e-6 ? this.mul(1 / l) : this;
  }
  /** this = a x b (aman kalau a atau b adalah this) */
  cross(a: V3, b: V3): this {
    return this.set(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  }
  dist(a: V3): number {
    return Math.hypot(this.x - a.x, this.y - a.y, this.z - a.z);
  }
  flatDist(a: V3): number {
    return Math.hypot(this.x - a.x, this.z - a.z);
  }
}

export class Q4 {
  x = 0;
  y = 0;
  z = 0;
  w = 1;
  set(x: number, y: number, z: number, w: number): this {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
    return this;
  }
  copy(q: Q4): this {
    return this.set(q.x, q.y, q.z, q.w);
  }
  setYaw(yaw: number): this {
    return this.set(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2));
  }
  norm(): this {
    const l = Math.hypot(this.x, this.y, this.z, this.w) || 1;
    return this.set(this.x / l, this.y / l, this.z / l, this.w / l);
  }
  /** Putar dengan kecepatan sudut dunia w selama dt detik. */
  integrate(w: V3, dt: number): this {
    const h = dt * 0.5;
    const { x, y, z, w: s } = this;
    this.x += h * (w.x * s + w.y * z - w.z * y);
    this.y += h * (w.y * s + w.z * x - w.x * z);
    this.z += h * (w.z * s + w.x * y - w.y * x);
    this.w += h * (-w.x * x - w.y * y - w.z * z);
    return this.norm();
  }
  rot(v: V3, out: V3): V3 {
    const { x, y, z, w } = this;
    const tx = 2 * (y * v.z - z * v.y);
    const ty = 2 * (z * v.x - x * v.z);
    const tz = 2 * (x * v.y - y * v.x);
    return out.set(
      v.x + w * tx + y * tz - z * ty,
      v.y + w * ty + z * tx - x * tz,
      v.z + w * tz + x * ty - y * tx,
    );
  }
  invRot(v: V3, out: V3): V3 {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    this.rot(v, out);
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return out;
  }
  fwd(out: V3): V3 {
    const { x, y, z, w } = this;
    return out.set(2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y));
  }
  up(out: V3): V3 {
    const { x, y, z, w } = this;
    return out.set(2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x));
  }
  yaw(): number {
    const { x, y, z, w } = this;
    return Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y));
  }
  nlerp(b: Q4, t: number): this {
    const s = this.x * b.x + this.y * b.y + this.z * b.z + this.w * b.w < 0 ? -1 : 1;
    return this.set(
      lerp(this.x, b.x * s, t),
      lerp(this.y, b.y * s, t),
      lerp(this.z, b.z * s, t),
      lerp(this.w, b.w * s, t),
    ).norm();
  }
}

/** Acak deterministik; semua keacakan gameplay lewat sini supaya pertandingan bisa diulang persis. */
export class Rng {
  private s: number;
  constructor(seed: number) {
    this.s = seed >>> 0 || 0x9e3779b9;
  }
  next(): number {
    let s = this.s;
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    this.s = s >>> 0;
    return (this.s & 0xffffff) / 0x1000000;
  }
  range(a: number, b: number): number {
    return a + (b - a) * this.next();
  }
  int(n: number): number {
    return Math.floor(this.next() * n);
  }
  pick<T>(list: readonly T[]): T {
    return list[this.int(list.length)];
  }
}
