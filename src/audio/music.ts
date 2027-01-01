import { build, INSTRUMENTS, MIX, RATE, type Inst } from './band';
import { arrange, bars, SONGS, type SongName } from './songs';

interface Loaded { buf: AudioBuffer; root: number }
const AHEAD = 0.32; // detik nada dijadwalkan lebih dulu, supaya frame yang tersendat tidak membuat musik putus

/** Orkes yang mengikuti permainan: lagu, keramaian, dan tempo berubah di batas birama tanpa terputus. */
export class Music {
  private ctx: AudioContext | null = null;
  private bus!: GainNode;
  private duckNode!: GainNode;
  private echo!: GainNode;
  private chan = new Map<Inst, { dry: GainNode }>();
  private kit = new Map<Inst, Loaded[]>();
  private song: SongName | null = null;
  private want: SongName | null = null;
  private bar = 0;
  private next = 0;
  private volume = 0.6;
  private timer = 0;
  private live = new Set<{ src: AudioBufferSourceNode; g: GainNode; at: number }>();
  /** 0-3: seberapa ramai */
  level = 1;
  private shown = 1;
  /** Menit terakhir: lebih cepat dan naik dua setengah nada */
  rush = false;
  ready = false;

  async start(ctx: AudioContext): Promise<void> {
    if (this.ctx) return;
    this.ctx = ctx;
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -12; limit.ratio.value = 8; limit.attack.value = 0.004; limit.release.value = 0.16;
    this.bus = ctx.createGain();
    this.bus.gain.value = 0;
    this.duckNode = ctx.createGain();
    this.bus.connect(this.duckNode).connect(limit).connect(ctx.destination);
    // gema panggung: dua pantulan pendek yang digelapkan
    this.echo = ctx.createGain();
    this.echo.gain.value = 0.2;
    const d = ctx.createDelay(0.5), fb = ctx.createGain(), f = ctx.createBiquadFilter();
    d.delayTime.value = 0.19; fb.gain.value = 0.34; f.type = 'lowpass'; f.frequency.value = 2600;
    this.echo.connect(d).connect(f).connect(this.bus);
    f.connect(fb).connect(d);
    // dibuat satu per satu di sela gambar supaya menu tidak tersendat
    for (const i of INSTRUMENTS) {
      await new Promise((r) => setTimeout(r, 0));
      this.kit.set(i, build(i).map((s) => { const buf = ctx.createBuffer(1, s.data.length, RATE); buf.getChannelData(0).set(s.data); return { buf, root: s.root }; }));
      const dry = ctx.createGain(), pan = ctx.createStereoPanner();
      dry.gain.value = MIX[i].g; pan.pan.value = MIX[i].pan;
      dry.connect(pan).connect(this.bus);
      if (i === 'suling' || i === 'orgen' || i === 'tak' || i === 'hok' || i === 'ya' || i === 'mandolin') pan.connect(this.echo);
      this.chan.set(i, { dry });
    }
    this.ready = true;
    this.setVolume(this.volume);
    this.timer = window.setInterval(() => this.pump(), 70);
  }

  setVolume(v: number): void {
    this.volume = v;
    if (this.ctx && this.ready) this.bus.gain.setTargetAtTime(v * v * (this.dimmed ? 0.3 : 0.95), this.ctx.currentTime, 0.1);
  }
  /** Jeda: musik tetap jalan tapi jauh lebih pelan. */
  dim(on: boolean): void {
    if (on === this.dimmed || !this.ctx || !this.ready) return;
    this.dimmed = on;
    this.setVolume(this.volume);
  }
  private dimmed = false;
  play(s: SongName | null): void { this.want = s; }
  get playing(): SongName | null { return this.song; }

  /** Kecilkan sebentar saat ada ledakan dekat, biar ledakannya terasa. */
  duck(k: number): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, g = this.duckNode.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(1 - 0.62 * Math.min(1, k), t, 0.012);
    g.setTargetAtTime(1, t + 0.1 + k * 0.16, 0.24);
  }

  /** Ganti lagu: nada yang belum bunyi dibatalkan, yang sedang bunyi diredupkan. */
  private cut(fade: number): void {
    const t = this.ctx!.currentTime;
    for (const n of this.live) {
      if (n.at > t) { try { n.src.stop(); } catch { /* sudah berhenti */ } } else n.g.gain.setTargetAtTime(0, t, fade);
    }
  }

  private pump(): void {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.volume <= 0.001) return;
    const now = c.currentTime;
    if (this.want !== this.song) {
      this.cut(0.12);
      this.song = this.want;
      this.bar = 0;
      this.next = now + 0.18;
      this.shown = this.level;
    }
    if (!this.song) return;
    if (this.next < now - 0.05) this.next = now + 0.05; // baru kembali dari latar belakang
    const s = SONGS[this.song];
    while (this.next < now + AHEAD) {
      const step = 60 / (s.bpm * (this.rush ? 1.1 : 1)) / 4;
      this.shown += Math.sign(this.level - this.shown) * Math.min(1, Math.abs(this.level - this.shown));
      for (const q of arrange(s, this.bar, Math.round(this.shown), this.rush ? 2 : 0)) this.note(q.inst, this.next + q.at * step, q.midi, q.len * step, q.vel, q.slide);
      this.next += step * 16;
      this.bar = (this.bar + 1) % (bars(s) * 6);
    }
  }

  private note(i: Inst, t: number, midi: number, dur: number, vel: number, slide?: number): void {
    const c = this.ctx!, set = this.kit.get(i)!;
    let s = set[0];
    if (midi) for (const x of set) if (Math.abs(x.root - midi) < Math.abs(s.root - midi)) s = x;
    const src = c.createBufferSource(), g = c.createGain(), rate = midi ? 2 ** ((midi - s.root) / 12) : 0.985 + Math.random() * 0.03;
    src.buffer = s.buf;
    if (slide) { src.playbackRate.setValueAtTime(rate * 2 ** (slide / 12), t); src.playbackRate.exponentialRampToValueAtTime(rate, t + 0.075); } else src.playbackRate.value = rate;
    g.gain.setValueAtTime(vel, t);
    const end = dur ? Math.min(t + dur, t + s.buf.duration / rate) : t + s.buf.duration / rate;
    if (dur) g.gain.setTargetAtTime(0, end, 0.036);
    src.connect(g).connect(this.chan.get(i)!.dry);
    src.start(t);
    src.stop(end + (dur ? 0.2 : 0.02));
    const n = { src, g, at: t };
    this.live.add(n);
    src.onended = () => { this.live.delete(n); g.disconnect(); };
  }

  /** Jingle penutup: kendang habis-habisan lalu satu akor terang atau gelap. */
  sting(win: boolean): void {
    if (!this.ready || !this.ctx || this.ctx.state !== 'running') return;
    this.play(null);
    this.song = null;
    this.cut(0.05);
    const t = this.ctx.currentTime + 0.1, st = win ? 0.1 : 0.15, v = 1;
    const p = win ? 'kkTTkkDDTTDDTDTD' : 'D...T...D..T....';
    for (let i = 0; i < p.length; i++) { const h = ({ D: 'dut', T: 'tung', k: 'tak' } as Record<string, Inst>)[p[i]]; if (h) this.note(h, t + i * st, 0, 0, v); }
    const mel = win ? [[0, 69], [2, 73], [4, 76], [6, 81], [8, 78], [10, 81], [12, 83], [14, 80]] : [[0, 72], [4, 71], [8, 69], [12, 68]];
    for (const [a, m] of mel) this.note(win ? 'orgen' : 'suling', t + a * st, m, st * (win ? 1.8 : 3.8), 1, a % 4 ? undefined : 2);
    const e = t + 16 * st;
    for (const m of win ? [57, 61, 64, 69] : [57, 60, 64]) { this.note('tiup', e, m, 0, 1); this.note('organ', e, m + 12, 0, 1); }
    for (const i of ['gong', 'kick', 'hat', 'dut'] as const) this.note(i, e, 0, 0, 1);
    this.note('bass', e, 33, 1.2, 1);
    if (win) { this.note('hok', e + st * 2, 0, 0, 1); this.note('ya', e + st * 4, 0, 0, 1); }
  }
  stop(): void { clearInterval(this.timer); }
}
