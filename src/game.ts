import * as THREE from 'three';
import { Music } from './audio/music';
import { Sfx } from './audio/sfx';
import type { Arena } from './core/arena';
import type { Kit, SimEvent } from './core/defs';
import { DT, EV, MAX_PLAYERS, tune } from './core/defs';
import { Q4, V3 } from './core/math';
import { CIV_EV, KIND } from './core/traffic';
import type { Gfx } from './gfx';
import { U } from './gfx/lit';
import { QUALITY } from './gfx/quality';
import { World } from './core/world';
import { Progress } from './meta/progress';
import type { JoinMode, Pose, Session, SocketLike } from './net/session';
import { LocalSession, NetSession } from './net/session';
import { Hud } from './ui/hud';
import { Input, TouchControls } from './ui/input';
import type { Settings } from './ui/menu';
import { Menu } from './ui/menu';
import type { ArenaView } from './view/arenaView';
import { ChaseCam } from './view/camera';
import { Fx } from './view/fx';
import { WorldView } from './view/worldView';

export const TOUCH = matchMedia('(pointer: coarse)').matches;
const STAGE_Z = 34.3; // di antara dua garis putus-putus jalan
const DEBUG = ['', 'Albedo', 'Normal map', 'Roughness', 'Ambient occlusion', 'Bayangan', 'Subsurface scattering', 'Kabut volumetrik + berkas sinar'];

export class Game {
  private readonly cam: THREE.PerspectiveCamera;
  private readonly arena: Arena;
  private readonly arenaView: ArenaView;
  private readonly view: WorldView;
  private readonly fx: Fx;
  private readonly chase: ChaseCam;
  private readonly sfx = new Sfx();
  private readonly music = new Music();
  private readonly progress = new Progress();
  private mode: 'duel' | 'waves' = 'duel';
  private bestWave = 0;
  /** 0-1: seberapa panas pertempuran di sekitar pemain, untuk musik */
  private heat = 0;
  private readonly input: Input;
  private readonly hud: Hud;
  private readonly menu: Menu;
  private readonly ui: HTMLElement;

  private session: Session | null = null;
  private stage: World;
  private stagePose: Pose[];
  private paused = false;
  private shownResult = false;
  private hitstop = 0;
  private stageT = 0;
  private stageAcc = 0;
  private stageShift = 0.25;
  private frame = 0;
  private elapsed = 0;
  private last = 0;
  private avg = 16;
  private slowT = 0;
  private frozen = false;
  private testSeed = 0;
  private wake: { release(): Promise<void> } | null = null;

  constructor(private readonly canvas: HTMLCanvasElement, ui: HTMLElement, private readonly gfx: Gfx, private readonly set: Settings) {
    this.ui = ui;
    this.cam = gfx.cam;
    this.arena = gfx.arena;
    this.arenaView = gfx.arenaView;
    this.fx = new Fx(this.arena, this.arenaView.puddles, gfx.q);
    this.view = new WorldView(this.arena, this.arenaView, this.fx, QUALITY.indexOf(gfx.q));
    this.view.crowd.onYell = (x, z, k) => this.sfx.yell(x, z, k);
    this.view.junk.cap = [5, 9, 16][this.view.tier];
    gfx.scene.add(this.view.group, this.fx.group);
    this.chase = new ChaseCam(this.cam);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.chase.shakeScale = 0;

    this.input = new Input(canvas);
    this.hud = new Hud(ui, this.arena);
    new TouchControls(this.hud.root, this.input, () => this.set.vibrate);
    this.hud.onCount = () => this.sfx.ui('count');
    this.input.onPause = () => this.togglePause();
    this.input.onWeapon = () => this.sfx.ui('tap');
    this.hud.root.querySelector('.pause')!.addEventListener('click', () => this.togglePause());

    this.stage = new World(3, this.arena);
    this.stage.pickupT.fill(1); // panggung menu tanpa kotak
    this.stage.traffic.closed = [0, 1]; // jalan tempat mobil dipajang
    this.stage.traffic.reset();
    this.stagePose = this.stage.vehicles.map(() => ({ p: new V3(), q: new Q4() }));
    this.setStage(this.set.def);

    this.sfx.onReady = (ctx) => void this.music.start(ctx);
    this.progress.onDone = (c) => {
      this.hud.toast(c.name, `+${c.prize}${c.unlock !== undefined ? ', kendaraan baru!' : ''}`);
      this.sfx.ui('goal');
    };
    this.menu = new Menu(ui, this.set, {
      play: () => this.startLocal(),
      waves: () => this.startLocal(false, 'waves'),
      upgraded: () => { this.setStage(this.set.def); this.sfx.ui('goal'); },
      online: (j, s) => this.startOnline(j, s),
      pick: (d) => this.setStage(d),
      changed: () => this.applySettings(),
      resume: () => this.togglePause(),
      quit: () => this.toMenu(),
      again: () => this.startLocal(false, this.mode),
      tap: (k) => { this.sfx.unlock(); this.sfx.ui(k); },
      askPause: () => this.togglePause(),
    }, this.progress);
    window.addEventListener('keydown', (e) => { if (e.code === 'F2') { e.preventDefault(); this.debugView(e.shiftKey ? -1 : 1); } });
    for (const t of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(t, () => this.sfx.unlock(), { passive: true });
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.ui.classList.add('touching'); });
    window.addEventListener('keydown', () => { if (!TOUCH) this.ui.classList.remove('touching'); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.session && !this.session.online && !this.paused && !this.shownResult) this.togglePause();
        this.sfx.suspend(true);
      } else this.sfx.suspend(false);
    });
    this.ui.classList.toggle('touching', TOUCH);
    this.applySettings();
    this.menu.show('menu');

    const q = new URLSearchParams(location.search);
    if (q.has('room')) { this.menu.show('online'); this.menu.invite(q.get('room') ?? ''); }
    if (q.has('test')) this.installHooks();
  }

  start(): void {
    this.last = performance.now();
    const loop = (t: number): void => {
      requestAnimationFrame(loop);
      const dt = Math.min(0.1, Math.max(0, (t - this.last) / 1000));
      this.last = t;
      this.tick(dt);
    };
    requestAnimationFrame(loop);
  }

  // ---------- alur ----------

  private applySettings(): void {
    this.sfx.setVolume(this.set.volume);
    this.music.setVolume(this.set.music);
    this.canvas.classList.toggle('retro', this.set.style === 1);
    if (this.gfx.q !== QUALITY[this.set.quality]) {
      this.gfx.scale = 1;
      this.slowT = 0;
      this.gfx.setQuality(this.set.quality);
    }
    this.fx.density = this.gfx.q.particles;
    this.resize();
  }

  private setStage(def: number, kit: Kit = this.progress.kit(def)): void {
    this.view.secret = this.progress.locked(def);
    const w = this.stage;
    w.phase = 1;
    w.phaseT = 1e9;
    for (const v of w.vehicles) v.active = false;
    const v = w.addPlayer(0, '', def, false, kit);
    v.shieldT = 0;
    v.p.set(0, this.arena.terrain(0, STAGE_Z) + v.def.ride, STAGE_Z);
    v.grounded = 4;
    this.stagePose[0].p.copy(v.p);
  }

  private get playerName(): string {
    return this.set.name.trim() || 'Kamu';
  }

  private begin(s: Session): void {
    this.session = s;
    this.progress.begin();
    this.bestWave = this.progress.save.stats.wave;
    this.heat = 0;
    this.view.secret = false;
    this.paused = this.shownResult = false;
    this.hitstop = 0;
    this.fx.clear();
    this.view.clear();
    this.menu.show(null);
    this.input.reset();
    this.input.cmd.weapon = 0;
    this.input.enabled = true;
    this.hud.root.hidden = false;
    this.hud.reset(s.world, s.localId);
    this.chase.snap(s.world.vehicles[s.localId], s.poses[s.localId]);
    this.immerse();
  }

  startLocal(spectate = false, mode: 'duel' | 'waves' = 'duel'): void {
    this.session?.dispose();
    this.mode = mode;
    const seed = this.testSeed || (Date.now() & 0x7fffffff);
    this.begin(new LocalSession({ seed, arena: this.arena, def: this.set.def, name: this.playerName, difficulty: this.set.level, bots: MAX_PLAYERS - 1, spectate, kit: this.progress.kit(this.set.def), waves: mode === 'waves' }));
  }

  private startOnline(join: JoinMode, server: string): void {
    this.session?.dispose();
    this.session = null;
    this.menu.show('wait');
    let s: NetSession;
    try {
      const open = (): SocketLike => new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${server}/ws`) as unknown as SocketLike;
      s = new NetSession(open, this.arena, this.set.name.trim() || 'Pemain', this.set.def, join);
    } catch {
      this.menu.show('online');
      this.menu.error('Alamat server tidak valid.');
      return;
    }
    s.onLost = (lost) => {
      if (this.session !== s) return;
      if (lost) this.hud.banner('Sinyal putus', 'menyambung lagi, mobilmu dijaga bot', 'red', 40);
      else { this.hud.banner('Tersambung lagi', '', 'green', 1.4); this.view.clear(); }
    };
    s.onReady = () => {
      if (this.pendingNet !== s) return;
      this.pendingNet = null;
      this.begin(s);
      this.hud.banner(`Room ${s.code}`, 'kasih kode ini ke temanmu', 'blue', 3.5);
    };
    s.onClose = (msg) => {
      if (this.pendingNet !== s && this.session !== s) return;
      this.pendingNet = null;
      this.toMenu();
      this.menu.show('online');
      this.menu.error(msg);
    };
    this.pendingNet = s;
  }
  private pendingNet: NetSession | null = null;

  toMenu(): void {
    this.pendingNet?.dispose();
    this.pendingNet = null;
    this.session?.dispose();
    this.session = null;
    this.paused = this.shownResult = false;
    this.input.enabled = false;
    this.hud.root.hidden = true;
    this.fx.clear();
    this.view.clear();
    this.arenaView.sync(this.stage.propAlive, 0);
    this.setStage(this.set.def);
    this.menu.show('menu');
    void this.wake?.release().catch(() => undefined);
    this.wake = null;
  }

  private togglePause(): void {
    const s = this.session;
    if (!s || this.shownResult) return;
    if (this.menu.current === 'settings' || this.menu.current === 'help') return this.menu.show('pause');
    this.paused = !this.paused;
    this.input.enabled = !this.paused;
    this.input.reset();
    if (this.paused) this.menu.pause(s.online ? (s as NetSession).code : '', s.online ? (s as NetSession).ping : 0);
    else this.menu.show(null);
  }

  /** Layar penuh, mendatar, dan layar tidak mati. Semua opsional; browser boleh menolak. */
  private immerse(): void {
    if (TOUCH && !document.fullscreenElement) {
      document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })
        .then(() => (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape'))
        .catch(() => undefined);
    }
    const nav = navigator as Navigator & { wakeLock?: { request(t: 'screen'): Promise<{ release(): Promise<void> }> } };
    nav.wakeLock?.request('screen').then((w) => (this.wake = w)).catch(() => undefined);
  }

  // ---------- gambar ----------

  private resize(): void {
    this.gfx.resize(Math.max(1, this.canvas.clientWidth), Math.max(1, this.canvas.clientHeight), this.set.style === 1, TOUCH);
  }

  /** Kalau perangkat kewalahan: turunkan resolusi dulu, baru tingkat kualitas. */
  private autoQuality(dt: number): void {
    this.avg += (dt * 1000 - this.avg) * 0.03;
    if (this.frozen || document.hidden || !this.session || this.paused) return;
    if (this.avg > 26) this.slowT += dt;
    else this.slowT = Math.max(0, this.slowT - dt * 0.5);
    if (this.slowT < 2.5) return;
    this.slowT = 0;
    this.avg = 17;
    if (this.gfx.scale > 0.66) { this.gfx.scale -= 0.12; this.resize(); } else if (this.set.quality > 0) {
      this.gfx.scale = 0.9;
      this.lighter();
      this.hud.banner('Grafis diringankan', 'supaya game tetap lancar', 'blue', 1.8);
    }
  }

  private lighter(): void {
    this.set.quality--;
    this.gfx.setQuality(this.set.quality);
    this.fx.density = this.gfx.q.particles;
    this.resize();
  }

  /** F2: lihat tiap lapisan gambar satu per satu. */
  private debugView(step: number): void {
    const n = ((U.uDebug.value as number) + step + DEBUG.length) % DEBUG.length;
    U.uDebug.value = n;
    let el = this.ui.querySelector<HTMLElement>('.dbg');
    if (!el) { el = document.createElement('div'); el.className = 'dbg'; this.ui.append(el); }
    el.textContent = n ? `${DEBUG[n]}  (F2: lapisan berikutnya)` : '';
    el.hidden = n === 0;
  }

  /** Catat hasil untuk tabungan dan tantangan, sekaligus mengukur panasnya pertempuran. */
  private tally(e: SimEvent, s: Session): void {
    const id = s.localId, pr = this.progress, w = s.world;
    if (e.t === EV.scrap && e.a === id) { pr.pick(Math.round(e.v)); this.hud.loot(pr.picked); }
    else if (e.t === EV.kill && e.a === id && e.b !== id) pr.kill(Math.round(e.v), w.vehicles[e.b]?.boss === true);
    else if (e.t === EV.wave && e.b !== 1) pr.wave(e.a);
    else if (e.t === EV.civ && e.b === CIV_EV.dead) { const k = Math.round(e.v); if (k >> 3 === id + 1 && (k & 7) === KIND.box) pr.box(); } else if (e.t === EV.smash) {
      const o = w.arena.props[e.a | (e.b << 8)], q = s.poses[id].p;
      if (o && (o.kind === 'stall' || o.kind === 'warung' || o.kind === 'cart') && w.vehicles[id].alive && Math.hypot(q.x - o.x, q.z - o.z) < 6.5) pr.lapak();
    }
    const p = s.poses[id].p, d = Math.hypot(e.x - p.x, e.z - p.z);
    if (e.t === EV.explode || e.t === EV.kill || e.t === EV.telolet || e.t === EV.fling) {
      if (d < 45) { this.heat = Math.min(1, this.heat + 0.13); this.music.duck((1 - d / 45) * Math.min(1, e.v / 7 + (e.t === EV.kill ? 1 : 0.2))); }
    } else if (e.t === EV.hit && (e.a === id || e.b === id)) this.heat = Math.min(1, this.heat + 0.018 + e.v * 0.004);
  }

  /** Pilih lagu dan keramaiannya sesuai keadaan. */
  private score(dt: number): void {
    const s = this.session, m = this.music;
    this.heat = Math.max(0, this.heat - dt * 0.055);
    if (!s) { if (!this.pendingNet || m.playing) m.play('menu'); m.level = 1; m.rush = false; m.dim(false); return; }
    if (this.shownResult) return;
    const w = s.world, v = w.vehicles[s.localId], wv = w.waves;
    m.play(wv?.boss ? 'bos' : 'tempur');
    const late = !wv && w.phase === 1 && w.phaseT < 60, calm = w.phase === 0 || (wv !== null && wv.restT > 0);
    m.rush = late;
    m.level = calm ? 0 : Math.min(3, Math.max(late || v.hp < v.def.hp * 0.3 ? 2 : 1, 1 + Math.round(this.heat * 2.4)));
    m.dim(this.paused);
  }

  private onEvent(e: SimEvent, s: Session): void {
    this.tally(e, s);
    this.fx.handle(e, s.world, s.localId, this.cam.position.x, this.cam.position.z);
    this.view.onEvent(e, s.localId);
    this.hud.handle(e, s.world, s.localId);
    this.sfx.handle(e, s.localId);
    if (e.t === EV.start) this.sfx.ui('start');
    if (e.t === EV.kill) {
      if (!s.online && (e.a === s.localId || e.b === s.localId)) this.hitstop = 0.085;
      if (this.set.vibrate && TOUCH && (e.a === s.localId || e.b === s.localId)) navigator.vibrate?.(e.b === s.localId ? [90, 40, 120] : 45);
    } else if (e.t === EV.hit && e.a === s.localId && e.v > 6 && this.set.vibrate && TOUCH) navigator.vibrate?.(Math.min(60, 12 + e.v));
    else if (e.t === EV.respawn && e.a === s.localId) this.chase.snap(s.world.vehicles[s.localId], s.poses[s.localId]);
    else if (e.t === EV.end) {
      this.shownResult = true;
      this.input.enabled = false;
      this.input.reset();
      const w = s.world, rank = w.ranking().findIndex((v) => v.id === s.localId) + 1, me = w.vehicles[s.localId], wv = w.waves;
      const won = wv ? wv.n > this.bestWave : rank === 1;
      if (this.music.ready && this.set.music > 0) this.music.sting(won); else this.sfx.ui(won ? 'win' : 'lose');
      const pay = wv ? this.progress.endWaves({ wave: wv.n, kills: me.kills, level: w.difficulty, best: this.bestWave }) : this.progress.endDuel({ rank, kills: me.kills, level: this.set.level, online: s.online });
      setTimeout(() => {
        if (this.session !== s || !this.shownResult) return;
        if (wv) this.menu.waveResult(wv.n, me.kills, this.bestWave, pay); else this.menu.result(w, s.localId, s.online, pay);
      }, this.testSeed ? 0 : 1500);
    }
  }

  private tick(rawDt: number): void {
    const dt = this.frozen ? 0 : rawDt;
    this.frame++;
    this.elapsed += dt;
    U.uTime.value = this.elapsed;
    this.autoQuality(rawDt);
    this.score(rawDt);
    if (this.frame % 5 === 0 && (!this.session || this.session.world.phase !== 1)) this.view.warmUp();
    if (this.gfx.broken) { this.gfx.broken = false; if (this.set.quality > 0) this.lighter(); }
    const s = this.session;
    let fxDt = dt;
    if (s) {
      const cmd = this.input.poll();
      let gameDt = dt;
      if (this.paused && !s.online) gameDt = fxDt = 0;
      if (this.hitstop > 0) { this.hitstop -= dt; gameDt *= 0.06; }
      if (gameDt > 0 || s.online) s.update(gameDt, cmd);
      for (const e of s.takeEvents()) this.onEvent(e, s);
      if (this.session !== s) return;
      if (s.online && this.shownResult && s.world.phase === 0) {
        // ronde baru dari server
        this.shownResult = false;
        this.progress.begin();
        this.view.clear();
        this.menu.show(null);
        this.input.enabled = true;
        this.hud.reset(s.world, s.localId);
        this.chase.snap(s.world.vehicles[s.localId], s.poses[s.localId]);
      }
      const v = s.world.vehicles[s.localId];
      if (fxDt > 0) {
        this.chase.addTrauma(this.fx.trauma);
        this.fx.trauma = 0;
        this.chase.update(v, s.poses[s.localId], this.arena, s.world.propAlive, fxDt, this.input.lookBack && v.alive);
        this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, fxDt);
      }
      this.sfx.listener(s.poses[s.localId].p.x, s.poses[s.localId].p.z, this.chase.yaw);
      this.sfx.engineTick(s.world, s.poses, s.localId, !(this.paused && !s.online) && !this.shownResult);
      this.view.update(s.world, s.poses, fxDt, s.civPoses, s.localId);
      this.cam.updateMatrixWorld();
      this.hud.update(s.world, s.localId, s.poses, this.cam, this.input.cmd.weapon, fxDt, cmd.btn);
      this.follow(s.poses[s.localId].p);
    } else {
      this.input.poll();
      this.stageT += dt;
      this.sfx.engineTick(this.stage, this.stagePose, 0, false);
      const v = this.stage.vehicles[0];
      const pose = this.stagePose[0];
      pose.q.setYaw(Math.PI - 0.62 + Math.sin(this.stageT * 0.32) * 0.5);
      v.p.copy(pose.p);
      v.q.copy(pose.q);
      v.fwdSpeed = 0;
      for (this.stageAcc = Math.min(0.1, this.stageAcc + dt); this.stageAcc >= DT; this.stageAcc -= DT) this.stage.traffic.step(DT);
      this.stage.events.length = 0;
      this.view.update(this.stage, this.stagePose, dt);
      const wide = this.cam.aspect;
      const dist = (wide < 1 ? 14 : 8.6) + v.def.hl * 1.1;
      const fov = wide < 1 ? 50 : 40;
      if (this.cam.fov !== fov) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); }
      const sway = Math.sin(this.stageT * 0.18) * 0.5;
      this.cam.position.set(0.6 + sway, 1.5 + v.def.hh * 0.45, STAGE_Z - dist);
      // di garasi mobil digeser ke kanan supaya tidak tertutup panel
      const want = wide < 1 ? 0 : this.menu.current === 'garage' ? 2.1 + v.def.hl * 0.25 : 0.25;
      this.stageShift += (want - this.stageShift) * (1 - Math.exp(-7 * dt));
      const shift = this.stageShift;
      this.cam.lookAt(shift, v.def.ride + (wide < 1 ? -3.1 : 0.55), STAGE_Z);
      this.follow(pose.p);
    }
    this.fx.update(fxDt);
    if (this.freeCam) {
      const c = this.freeCam;
      this.cam.position.set(c[0], c[1], c[2]);
      this.cam.lookAt(c[3], c[4], c[5]);
      if (this.cam.fov !== (c[6] ?? 55)) { this.cam.fov = c[6] ?? 55; this.cam.updateProjectionMatrix(); }
      this.focusAt.set(c[3], c[4], c[5]);
    }
    const f = this.focusAt;
    this.view.focus(f.x, f.z);
    this.gfx.render(f.x, f.y, f.z);
    this.diag();
  }

  /** Pusat peta bayangan kendaraan: sedikit di depan pemain. */
  private readonly focusAt = new THREE.Vector3();
  private follow(p: { x: number; y: number; z: number }): void {
    const k = this.session ? 15 : 0;
    this.focusAt.set(p.x + Math.sin(this.chase.yaw) * k, p.y, p.z + Math.cos(this.chase.yaw) * k);
  }

  // ---------- pemeriksaan otomatis (hanya dengan ?test) ----------

  private diagOn = false;
  private freeCam: number[] | null = null;
  private diag(): void {
    if (!this.diagOn) return;
    const i = this.gfx.r.info, pipe = this.gfx.pipe;
    const s = this.session;
    const v = s ? s.world.vehicles[s.localId] : this.stage.vehicles[0];
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame, elapsed: this.elapsed, score: v.kills, targetScore: 10, complete: s?.world.phase === 2,
      player: { position: { x: v.p.x, y: v.p.y, z: v.p.z }, speed: v.v.len() },
      renderer: { calls: pipe.calls, triangles: pipe.triangles, geometries: i.memory.geometries, textures: i.memory.textures },
      canvas: { clientWidth: this.canvas.clientWidth, clientHeight: this.canvas.clientHeight, width: this.canvas.width, height: this.canvas.height, dpr: devicePixelRatio },
      particles: this.fx.count, grass: this.gfx.grass.drawn, tier: this.gfx.q.name, frameMs: this.avg,
    };
  }
  private installHooks(): void {
    this.diagOn = true;
    window.__VIGILATE__ = this;
    const run = (sec: number, spectate = true): LocalSession => {
      this.startLocal(spectate);
      const s = this.session as LocalSession;
      const n = Math.round(sec * 60);
      for (let i = 0; i < n; i++) {
        s.update(1 / 60, this.input.cmd);
        const live = i > n - 200;
        for (const e of s.takeEvents()) if (live && e.t !== EV.end) { this.fx.handle(e, s.world, 0, s.poses[0].p.x, s.poses[0].p.z); this.view.onEvent(e); this.hud.handle(e, s.world, 0); }
        if (live) {
          this.chase.update(s.world.vehicles[0], s.poses[0], this.arena, s.world.propAlive, 1 / 60, false);
          this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
          this.fx.update(1 / 60);
          this.view.update(s.world, s.poses, 1 / 60, s.civPoses, 0);
        }
      }
      return s;
    };
    window.__THREE_GAME_TEST_HOOKS__ = {
      seed: (v) => { this.testSeed = v || 1; },
      setState: (name) => {
        if (!this.testSeed) this.testSeed = 42;
        if (name.startsWith('cam:')) { this.freeCam = name.slice(4).split(',').map(Number); return { state: name }; }
        if (name.startsWith('ui:')) { this.ui.style.visibility = name === 'ui:0' ? 'hidden' : ''; return { state: name }; }
        if (name.startsWith('debug:')) { U.uDebug.value = Number(name.slice(6)); return { state: name }; }
        if (name.startsWith('blast:')) {
          const [x, y, z, size, n] = name.slice(6).split(',').map(Number);
          this.fx.clear();
          this.fx.explosion(x, this.arena.terrain(x, z) + y, z, size);
          for (let i = 0; i < n; i++) this.fx.update(1 / 60);
          return { state: name };
        }
        if (name.startsWith('mobil:')) {
          // kendaraan di panggung menu: nomor, tingkat upgrade, lalu jumlah dan kerasnya pukulan acak
          const [def, k, hits, dmg] = name.slice(6).split(',').map(Number);
          if (this.session) this.toMenu();
          this.view.clear();
          this.setStage(def, { engine: k, body: k, gun: k, jurus: k });
          const v = this.stage.vehicles[0];
          this.view.update(this.stage, this.stagePose, 1 / 60);
          for (let i = 0; i < (hits || 0); i++) {
            const a = i * 2.4, e = { t: EV.hit, a: 0, b: 1, v: dmg, x: v.p.x, y: v.p.y, z: v.p.z, x2: v.p.x + Math.sin(a) * 9, y2: v.p.y + (i % 3) * 1.5, z2: v.p.z + Math.cos(a) * 9 };
            v.hp = Math.max(1, v.hp - dmg);
            this.view.onEvent(e);
            for (let j = 0; j < 20; j++) this.view.update(this.stage, this.stagePose, 1 / 60);
          }
          return { state: name };
        }
        if (name.startsWith('hancur:')) {
          // satu musuh dipukul lalu dihancurkan di depan pemain; n = langkah sesudahnya
          const [def, n, big] = name.slice(7).split(',').map(Number);
          this.freeCam = null;
          this.startLocal();
          const s = this.session as LocalSession, w = s.world, me = w.vehicles[0];
          w.phase = 1; w.phaseT = 200;
          for (const o of w.vehicles) if (o.id > 1) o.active = false;
          const foe = w.addPlayer(1, 'Ucok', def, true);
          if (big) foe.setDef(def, tune(foe.def, { scale: big }));
          me.spawn(0, 14, Math.PI, this.arena); foe.spawn(-1.5, 1, Math.PI - 0.5, this.arena);
          me.shieldT = foe.shieldT = 0; foe.isBot = false; foe.v.set(-2, 0, -7);
          this.chase.snap(me, { p: me.p, q: me.q });
          const go = (k: number): void => { for (let i = 0; i < k; i++) {
            s.update(1 / 60, { steer: 0, throttle: 0, btn: 0, weapon: 0 });
            for (const e of s.takeEvents()) { this.fx.handle(e, w, 0, me.p.x, me.p.z); this.view.onEvent(e); this.hud.handle(e, w, 0); }
            this.chase.update(me, s.poses[0], this.arena, w.propAlive, 1 / 60, false);
            this.fx.ambient(w, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
            this.view.update(w, s.poses, 1 / 60, s.civPoses, 0);
          } };
          go(20);
          for (let i = 0; i < 4; i++) { w.damage(foe, foe.def.hp * 0.2, 0, new V3(foe.p.x + Math.sin(i * 2) * 5, foe.p.y, foe.p.z + Math.cos(i * 2) * 5)); go(6); }
          if (n > 0) { w.damage(foe, 999, 0, me.p); go(n); }
          return { state: name };
        }
        if (name.startsWith('jurus:')) {
          const [def, n] = name.slice(6).split(',').map(Number);
          this.freeCam = null;
          this.startLocal();
          const s = this.session as LocalSession, w = s.world, me = w.addPlayer(0, 'Kamu', def, false);
          w.phase = 1; w.phaseT = 200;
          for (const o of w.vehicles) if (o.id > 3) o.active = false; else if (o.id) { o.isBot = false; o.spawn([0, -22, -30, -26][o.id], [0, 31, 38, 34][o.id], 0.4 * o.id, this.arena); o.shieldT = 0; }
          me.spawn(4, 34.5, -Math.PI / 2, this.arena); me.shieldT = 0; me.special = 100; me.v.set(-9, 0, 0);
          this.chase.snap(me, { p: me.p, q: me.q });
          for (let i = 0; i < n; i++) {
            s.update(1 / 60, { steer: 0, throttle: i < 30 ? 1 : 0, btn: i > 20 && i < 30 ? 4 : 0, weapon: 0 });
            for (const e of s.takeEvents()) { this.fx.handle(e, w, 0, me.p.x, me.p.z); this.view.onEvent(e); this.hud.handle(e, w, 0); }
            this.chase.update(me, s.poses[0], this.arena, w.propAlive, 1 / 60, false);
            this.fx.ambient(w, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
            this.view.update(w, s.poses, 1 / 60, s.civPoses, 0);
          }
          return { state: name };
        }
        if (name.startsWith('put:')) {
          // taruh kendaraan pemain di suatu tempat lalu jalankan n langkah dengan gas penuh
          const [x, z, yaw, speed, n, steer] = name.slice(4).split(',').map(Number);
          this.freeCam = null;
          this.startLocal();
          const s = this.session as LocalSession, v = s.world.vehicles[0];
          s.world.phase = 1; s.world.phaseT = 200;
          for (const o of s.world.vehicles) if (o.id) { o.active = false; }
          v.spawn(x, z, yaw, this.arena); v.shieldT = 0; v.v.set(Math.sin(yaw) * speed, 0, Math.cos(yaw) * speed);
          this.chase.snap(v, { p: v.p, q: v.q });
          for (let i = 0; i < n; i++) {
            s.update(1 / 60, { steer: steer || 0, throttle: 1, btn: 0, weapon: 0 });
            s.takeEvents();
            this.chase.update(v, s.poses[0], this.arena, s.world.propAlive, 1 / 60, false);
            this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
          }
          return { state: name };
        }
        this.freeCam = null;
        if (name === 'menu') this.toMenu();
        else if (name === 'active-play') run(21);
        else if (name === 'start') run(1, false);
        else if (name.startsWith('play-')) run(Number(name.slice(5)) || 20);
        else if (name.startsWith('boom-')) {
          // lanjutkan sampai ada ledakan besar di depan kamera, lalu berhenti beberapa frame sesudahnya
          const s = run(8 + parseInt(name.slice(5), 10) * 7);
          const after = Number(name.split(',')[1] ?? 0); // dengan angka kedua: tunggu sebanyak itu setelah ada yang hancur
          for (let i = 0, left = -1; i < 60 * 90 && left !== 0; i++) {
            s.update(1 / 60, this.input.cmd);
            for (const e of s.takeEvents()) {
              this.fx.handle(e, s.world, 0, s.poses[0].p.x, s.poses[0].p.z); this.view.onEvent(e); this.hud.handle(e, s.world, 0);
              const d = Math.hypot(e.x - s.poses[0].p.x, e.z - s.poses[0].p.z);
              const dot = (e.x - s.poses[0].p.x) * Math.sin(this.chase.yaw) + (e.z - s.poses[0].p.z) * Math.cos(this.chase.yaw);
              if (left < 0 && s.world.vehicles[0].alive && ((e.t === EV.kill && e.b !== 0) || (e.t === EV.explode && e.v > 4.9) || e.t === EV.telolet) && d < 34 && dot > d * 0.8 && (!after || e.t === EV.kill)) left = after || 7;
            }
            if (left > 0) left--;
            this.chase.update(s.world.vehicles[0], s.poses[0], this.arena, s.world.propAlive, 1 / 60, false);
            this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
            this.view.update(s.world, s.poses, 1 / 60, s.civPoses, 0);
          }
        } else if (name === 'result') { const s = run(60); this.shownResult = true; this.menu.result(s.world, 0, false, this.progress.endDuel({ rank: 2, kills: 6, level: 1, online: false })); }
        else if (name.startsWith('gelombang-')) {
          // langsung ke gelombang n dengan pemain dikendalikan bot
          this.startLocal(true, 'waves');
          const s = this.session as LocalSession, wv = s.world.waves!, [n, sec] = name.slice(10).split(',').map(Number);
          s.world.phase = 1; wv.n = n - 1; wv.restT = 0.01;
          s.world.vehicles[0].def = { ...s.world.vehicles[0].def, hp: 900 }; s.world.vehicles[0].hp = 900;
          for (let i = 0; i < (sec || 8) * 60; i++) {
            s.update(1 / 60, this.input.cmd);
            for (const e of s.takeEvents()) { this.fx.handle(e, s.world, 0, s.poses[0].p.x, s.poses[0].p.z); this.view.onEvent(e); this.hud.handle(e, s.world, 0); }
            this.chase.update(s.world.vehicles[0], s.poses[0], this.arena, s.world.propAlive, 1 / 60, false);
            this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
            this.view.update(s.world, s.poses, 1 / 60, s.civPoses, 0);
          }
        } else if (name === 'tumbang') { this.startLocal(true, 'waves'); this.shownResult = true; this.menu.waveResult(7, 31, 5, this.progress.endWaves({ wave: 7, kills: 31, level: 1, best: 5 })); }
        else if (name === 'online' || name === 'help' || name === 'settings' || name === 'garage' || name === 'goals') { this.toMenu(); this.menu.show(name); }
        else if (name === 'pause') { run(12); this.togglePause(); }
        else throw new Error(`state tidak dikenal: ${name}`);
        return { state: name };
      },
      setPausedForScreenshot: (p) => { this.frozen = p; },
      setReducedMotion: (on) => { this.chase.shakeScale = on ? 0 : 1; },
      hideDebugUi: () => { U.uDebug.value = 0; },
    };
  }
}
