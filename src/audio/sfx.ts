import type { SimEvent } from '../core/defs';
import { EV, PROJ, VEHICLES } from '../core/defs';
import { CIV_EV } from '../core/traffic';
import type { World } from '../core/world';
import type { Pose } from '../net/session';

/** Semua suara disintesis langsung, tanpa file audio. */
export class Sfx {
  ctx: AudioContext | null = null;
  /** Dipanggil sekali saat suara mulai boleh bunyi */
  onReady: ((ctx: AudioContext) => void) | null = null;
  private master!: GainNode;
  private noise!: AudioBuffer;
  private engines = new Map<number, { o1: OscillatorNode; o2: OscillatorNode; f: BiquadFilterNode; g: GainNode; pan: StereoPannerNode }>();
  private skid: { g: GainNode } | null = null;
  private lastShot = 0;
  private lastTink = 0;
  private volume = 0.8;
  private lx = 0;
  private lz = 0;
  private rx = 1;
  private rz = 0;

  /** Browser hanya mengizinkan suara setelah sentuhan atau klik pertama. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      const ctx = new AudioContext();
      this.ctx = ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      this.master = ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(comp).connect(ctx.destination);
      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.onReady?.(ctx);
    } catch {
      this.ctx = null;
    }
  }
  setVolume(v: number): void {
    this.volume = v;
    if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }
  suspend(on: boolean): void {
    if (!this.ctx) return;
    if (on) void this.ctx.suspend();
    else void this.ctx.resume();
  }

  private out(vol: number, pan: number): AudioNode {
    const c = this.ctx!;
    const g = c.createGain();
    g.gain.value = vol;
    const p = c.createStereoPanner();
    p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
    g.connect(p).connect(this.master);
    return g;
  }
  private burst(dur: number, from: number, to: number, vol: number, pan: number, type: BiquadFilterType = 'lowpass', q = 0.8, at = 0): void {
    const c = this.ctx!;
    const t = c.currentTime + at;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const f = c.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.out(vol, pan));
    s.start(t, Math.random() * 0.8);
    s.stop(t + dur + 0.02);
  }
  private tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, pan = 0, at = 0, attack = 0.005): void {
    const c = this.ctx!;
    const t = c.currentTime + at;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(1, t + attack);
    g.gain.setValueAtTime(1, t + Math.max(attack, dur * 0.55));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.out(vol, pan));
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  listener(x: number, z: number, yaw: number): void {
    this.lx = x;
    this.lz = z;
    this.rx = -Math.cos(yaw);
    this.rz = Math.sin(yaw);
  }
  private place(x: number, z: number, range: number): { v: number; p: number } {
    const dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz);
    return { v: Math.max(0, 1 - d / range) ** 1.7, p: d < 3 ? 0 : (dx * this.rx + dz * this.rz) / d };
  }

  ui(kind: 'tap' | 'back' | 'go' | 'count' | 'start' | 'win' | 'lose' | 'goal'): void {
    if (!this.ctx) return;
    if (kind === 'tap') this.tone('square', 520, 620, 0.06, 0.12);
    else if (kind === 'back') this.tone('square', 420, 300, 0.07, 0.12);
    else if (kind === 'go') [392, 523, 659].forEach((f, i) => this.tone('square', f, f, 0.1, 0.12, 0, i * 0.06));
    else if (kind === 'goal') [784, 988, 1175, 1568].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.2, 0, i * 0.07));
    else if (kind === 'count') this.tone('square', 440, 440, 0.16, 0.2);
    else if (kind === 'start') this.tone('square', 880, 880, 0.42, 0.22);
    else if (kind === 'win') [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone('square', f, f, 0.15, 0.16, 0, i * 0.13));
    else [392, 370, 349, 311].forEach((f, i) => this.tone('triangle', f, f * 0.98, 0.26, 0.25, 0, i * 0.2));
  }

  /** Seruan warga yang menghindar: 0 teriak kaget, 1 mengomel, 2 ayam. Suara dibentuk dari dua formant. */
  yell(x: number, z: number, kind: 0 | 1 | 2): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const { v, p } = this.place(x, z, 42);
    if (v < 0.05) return;
    if (kind === 2) { for (let i = 0; i < 4; i++) this.tone('sawtooth', 900 + Math.random() * 300, 620, 0.06, 0.07 * v, p, i * 0.09, 0.005); return; }
    const t = c.currentTime, pitch = (Math.random() < 0.5 ? 165 : 270) * (0.9 + Math.random() * 0.25), syl = kind === 0 ? 1 : 2;
    for (let i = 0; i < syl; i++) {
      const at = t + i * 0.19, d = kind === 0 ? 0.34 : 0.15, o = c.createOscillator(), g = c.createGain(), pan = c.createStereoPanner();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(pitch * (kind === 0 ? 1.15 : 1.05), at);
      o.frequency.linearRampToValueAtTime(pitch * (kind === 0 ? 1.7 : 0.9), at + d * 0.4);
      o.frequency.linearRampToValueAtTime(pitch * 0.85, at + d);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.5 * v, at + 0.025); g.gain.setTargetAtTime(0, at + d * 0.6, d * 0.18);
      for (const [f0, f1, q, k] of kind === 0 ? [[420, 820, 7, 0.8], [900, 1250, 9, 0.45]] : [[520, 400, 7, 0.8], [1000, 820, 9, 0.35]]) {
        const f = c.createBiquadFilter(), a = c.createGain();
        f.type = 'bandpass'; f.Q.value = q; a.gain.value = k;
        f.frequency.setValueAtTime(f0, at); f.frequency.linearRampToValueAtTime(f1, at + d * 0.6);
        o.connect(f).connect(a).connect(g);
      }
      pan.pan.value = p;
      g.connect(pan).connect(this.master);
      o.start(at); o.stop(at + d + 0.25);
    }
  }

  handle(e: SimEvent, localId: number): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const { v, p } = this.place(e.x, e.z, e.t === EV.explode || e.t === EV.kill || e.t === EV.telolet ? 130 : 75);
    if (v < 0.015 && e.t !== EV.start && e.t !== EV.end && e.t !== EV.wave) return;
    const r = 0.92 + Math.random() * 0.16;
    switch (e.t) {
      case EV.shot:
        if (now - this.lastShot < 0.03) return;
        this.lastShot = now;
        this.burst(0.07, 3800 * r, 700, 0.34 * v, p, 'bandpass', 0.7);
        this.tone('square', 190 * r, 70, 0.05, 0.16 * v, p);
        break;
      case EV.launch:
        if (e.b === PROJ.mine) { this.tone('triangle', 620, 380, 0.1, 0.35 * v, p); this.tone('triangle', 540, 330, 0.12, 0.3 * v, p, 0.09); }
        else { this.burst(0.5, 900 * r, 3600, 0.4 * v, p, 'bandpass', 1.6); this.tone('sawtooth', 240, 760 * r, 0.35, 0.09 * v, p); }
        break;
      case EV.explode: {
        const big = Math.min(1.5, e.v / 5);
        this.burst(0.75 * big, 2400 * r, 70, 0.85 * v * big, p);
        this.tone('sine', 120 * r, 34, 0.5 * big, 0.8 * v, p);
        this.burst(0.14, 6000, 1800, 0.3 * v, p, 'highpass');
        break;
      }
      case EV.kill:
        this.burst(1.5, 1800, 50, 1 * v, p);
        this.tone('sine', 90, 26, 1.1, 0.9 * v, p);
        if (e.a === localId && e.b !== localId) [659, 880, 1319].forEach((f, i) => this.tone('square', f, f, 0.11, 0.14, 0, 0.12 + i * 0.08));
        break;
      case EV.hit:
        if (e.a === localId && e.v > 1) this.burst(0.09, 1500 * r, 400, Math.min(0.4, 0.14 + e.v * 0.02), 0, 'bandpass', 2);
        else if (e.b === localId) this.tone('triangle', 1350 * r, 1100, 0.035, 0.12);
        break;
      case EV.clang:
        this.burst(0.2, 1500 * r, 260, Math.min(0.75, e.v / 22) * v, p, 'bandpass', 1.3);
        this.tone('triangle', 240 * r, 110, 0.15, Math.min(0.5, e.v / 30) * v, p);
        break;
      case EV.smash:
        this.burst(0.3, 2600 * r, 500, 0.5 * v, p, 'bandpass', 0.8);
        this.burst(0.18, 900, 220, 0.5 * v, p, 'lowpass', 1, 0.06);
        break;
      case EV.pickup:
        if (e.a === localId) [523, 784, 1047].forEach((f, i) => this.tone('square', f * (e.b === 3 ? 0.84 : 1), f, 0.08, 0.14, 0, i * 0.055));
        break;
      case EV.scrap:
        if (e.a === localId) { const f = 1180 + Math.random() * 120; this.tone('triangle', f, f, 0.05, 0.2); this.tone('triangle', f * 1.5, f * 1.5, 0.12, 0.18, 0, 0.05); }
        break;
      case EV.fling:
        this.burst(0.7, 300, 2600, 0.6 * v, p, 'bandpass', 1); this.tone('sine', 90, 36, 0.5, 0.7 * v, p);
        break;
      case EV.wave:
        if (e.b === 1) [523, 659, 784].forEach((f, i) => this.tone('square', f, f, 0.12, 0.12, 0, i * 0.1));
        else if (e.b === 2) for (let i = 0; i < 3; i++) this.tone('sawtooth', 220, 165, 0.34, 0.16, 0, i * 0.42, 0.03);
        break;
      case EV.land:
        this.burst(0.18, 420, 90, Math.min(0.7, e.v / 16) * v, p);
        break;
      case EV.horn: {
        const f = [420, 620, 260, 230, 380, 700, 520][Math.round(e.b)] ?? 400;
        for (const q of [f, f * 1.26]) this.tone('sawtooth', q, q, 0.34, 0.13 * v, p, 0, 0.02);
        break;
      }
      case EV.civ:
        if (e.b === CIV_EV.horn) {
          // klakson warga: motor cempreng dobel, truk berat panjang
          const k = Math.round(e.v), f = [460, 510, 690, 380, 250][k] ?? 440, twice = k === 2 || k === 1;
          for (let i = 0; i < (twice ? 2 : 1); i++) for (const q of [f, f * 1.19]) this.tone('square', q, q, twice ? 0.1 : 0.38, 0.07 * v, p, i * 0.17, 0.008);
        } else if (e.b === CIV_EV.hit) { if (now - this.lastTink > 0.06) { this.lastTink = now; this.burst(0.08, 2600 * r, 900, Math.min(0.35, 0.08 + e.v * 0.02) * v, p, 'bandpass', 2.5); } }
        else { this.burst(0.35, 2200 * r, 300, 0.6 * v, p, 'bandpass', 1); this.tone('triangle', 300 * r, 90, 0.2, 0.35 * v, p); }
        break;
      case EV.telolet: {
        // melodi klakson karangan sendiri
        const seq = [587, 740, 880, 740, 587, 880, 988, 740];
        seq.forEach((f, i) => { for (const q of [f, f * 1.498]) this.tone('sawtooth', q, q * 1.01, 0.13, 0.17 * v, p, i * 0.12, 0.012); });
        this.tone('sine', 70, 40, 0.6, 0.8 * v, p);
        break;
      }
      case EV.special:
        if (e.b === 1) this.burst(1.1, 500, 1800, 0.45 * v, p, 'lowpass', 2);
        else if (e.b === 5) for (let i = 0; i < 2; i++) { // kukuruyuk
          [[620, 900, 0.1], [900, 880, 0.1], [860, 1180, 0.16], [1180, 640, 0.34]].reduce((at, [a, b, d]) => { this.tone('sawtooth', a * r, b * r, d, 0.13 * v, p, at, 0.01); return at + d * 0.92; }, i * 0.9);
        } else if (e.b === 6) { const s = [784, 988, 880, 1175, 988, 1319, 1175, 1568, 1319, 1568, 1760, 1568]; s.forEach((f, i) => { this.tone('triangle', f, f, 0.2, 0.2 * v, p, i * 0.2); this.tone('sine', f * 2, f * 2, 0.1, 0.08 * v, p, i * 0.2); }); }
        else if (e.b !== 3) { this.tone('sawtooth', 180, 520, 0.3, 0.2 * v, p); this.burst(0.3, 600, 2000, 0.35 * v, p, 'bandpass', 1); }
        break;
      case EV.empty:
        if (e.a === localId) { this.tone('square', 210, 190, 0.04, 0.14); this.tone('square', 190, 170, 0.04, 0.12, 0, 0.07); }
        break;
      case EV.respawn:
        if (e.a === localId) [330, 494, 659].forEach((f, i) => this.tone('triangle', f, f * 1.02, 0.14, 0.24, 0, i * 0.08));
        break;
      default:
    }
  }

  /** Mesin: pemain sendiri + dua kendaraan terdekat. */
  engineTick(w: World, poses: readonly Pose[], localId: number, active: boolean): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const want = new Map<number, number>();
    if (active) {
      const me = poses[localId]?.p;
      if (me) {
        const list = w.vehicles.filter((v) => v.active && v.alive).map((v) => ({ id: v.id, d: v.id === localId ? -1 : Math.hypot(poses[v.id].p.x - me.x, poses[v.id].p.z - me.z) })).sort((a, b) => a.d - b.d).slice(0, 3);
        for (const q of list) if (q.d < 50) want.set(q.id, q.d);
      }
    }
    for (const [id, e] of this.engines) {
      if (want.has(id)) continue;
      e.g.gain.setTargetAtTime(0, c.currentTime, 0.06);
      e.o1.stop(c.currentTime + 0.4);
      e.o2.stop(c.currentTime + 0.4);
      this.engines.delete(id);
    }
    for (const [id, d] of want) {
      let e = this.engines.get(id);
      if (!e) {
        const o1 = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), pan = c.createStereoPanner();
        o1.type = 'sawtooth';
        o2.type = 'square';
        f.type = 'lowpass';
        g.gain.value = 0;
        o1.connect(f);
        o2.connect(f);
        f.connect(g).connect(pan).connect(this.master);
        o1.start();
        o2.start();
        e = { o1, o2, f, g, pan };
        this.engines.set(id, e);
      }
      const v = w.vehicles[id];
      const sp = Math.abs(v.fwdSpeed);
      // perpindahan gigi: nada naik lalu turun tiap 11 m/s
      const gear = Math.min(3, Math.floor(sp / 11));
      const rev = v.grounded > 1 ? 0.35 + (((sp - gear * 11) / 11) * 0.65 + gear * 0.12) : 1.05;
      const base = (34 + rev * 62) * VEHICLES[v.defIdx].pitch * (v.turboOn ? 1.25 : 1);
      const pl = d < 0 ? { v: 1, p: 0 } : this.place(poses[id].p.x, poses[id].p.z, 50);
      const t = c.currentTime;
      e.o1.frequency.setTargetAtTime(base, t, 0.05);
      e.o2.frequency.setTargetAtTime(base * 0.502, t, 0.05);
      e.f.frequency.setTargetAtTime(260 + rev * 620 + Math.abs(v.throttle) * 420, t, 0.06);
      e.g.gain.setTargetAtTime((d < 0 ? 0.13 : 0.1 * pl.v) * (0.55 + 0.45 * Math.abs(v.throttle)), t, 0.06);
      e.pan.pan.setTargetAtTime(pl.p * 0.7, t, 0.08);
    }
    // decit ban
    if (!this.skid) {
      const s = c.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      const f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1700;
      f.Q.value = 5;
      const g = c.createGain();
      g.gain.value = 0;
      s.connect(f).connect(g).connect(this.master);
      s.start();
      this.skid = { g };
    }
    const me = w.vehicles[localId];
    const k = active && me?.alive && me.grounded > 1 ? Math.max(0, Math.min(1, (me.slip - 4) / 9)) : 0;
    this.skid.g.gain.setTargetAtTime(k * 0.2, c.currentTime, 0.05);
  }
}
