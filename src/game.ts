import * as THREE from 'three';
import { Sfx } from './audio/sfx';
import { Arena } from './core/arena';
import type { SimEvent } from './core/defs';
import { EV, MAX_PLAYERS } from './core/defs';
import { Q4, V3 } from './core/math';
import { World } from './core/world';
import type { JoinMode, Pose, Session, SocketLike } from './net/session';
import { LocalSession, NetSession } from './net/session';
import { Hud } from './ui/hud';
import { Input, TouchControls } from './ui/input';
import type { Settings } from './ui/menu';
import { loadSettings, Menu } from './ui/menu';
import { ArenaView, Sky } from './view/arenaView';
import { ChaseCam } from './view/camera';
import { Fx } from './view/fx';
import { retro } from './view/materials';
import { WorldView } from './view/worldView';

const TOUCH = matchMedia('(pointer: coarse)').matches;
const FOG = 0xf0c592;

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly cam = new THREE.PerspectiveCamera(60, 1, 0.25, 900);
  private readonly sun = new THREE.DirectionalLight(0xffd6a0, 2.9);
  private readonly arena = new Arena();
  private readonly arenaView: ArenaView;
  private readonly view: WorldView;
  private readonly fx: Fx;
  private readonly chase: ChaseCam;
  private readonly sky = new Sky();
  private readonly sfx = new Sfx();
  private readonly input: Input;
  private readonly hud: Hud;
  private readonly menu: Menu;
  private readonly set: Settings;
  private readonly ui: HTMLElement;

  private session: Session | null = null;
  private stage: World;
  private stagePose: Pose[];
  private paused = false;
  private shownResult = false;
  private hitstop = 0;
  private stageT = 0;
  private frame = 0;
  private elapsed = 0;
  private last = 0;
  private avg = 16;
  private slowT = 0;
  private quality = 1; // turun otomatis kalau perangkat kewalahan
  private frozen = false;
  private testSeed = 0;
  private wake: { release(): Promise<void> } | null = null;

  constructor(private readonly canvas: HTMLCanvasElement, ui: HTMLElement) {
    this.ui = ui;
    this.set = loadSettings(TOUCH);
    const r = new THREE.WebGLRenderer({ canvas, antialias: !TOUCH, powerPreference: 'high-performance' });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.02;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.renderer = r;

    this.scene.fog = new THREE.Fog(FOG, 70, 320);
    this.scene.background = new THREE.Color(FOG);
    const sh = this.sun.shadow;
    sh.mapSize.set(TOUCH ? 1024 : 2048, TOUCH ? 1024 : 2048);
    sh.camera.left = sh.camera.bottom = -52;
    sh.camera.right = sh.camera.top = 52;
    sh.camera.near = 20;
    sh.camera.far = 210;
    sh.bias = -0.0006;
    sh.normalBias = 0.05;
    this.scene.add(this.sun, this.sun.target, new THREE.HemisphereLight(0xc2d6e8, 0xa89468, 2.55));

    this.arenaView = new ArenaView(this.arena);
    this.fx = new Fx(this.arena, TOUCH ? 0 : 2);
    this.fx.density = TOUCH ? 0.6 : 1;
    this.view = new WorldView(this.arena, this.arenaView, this.fx);
    this.scene.add(this.arenaView.group, this.view.group, this.fx.group, this.sky.group);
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
    this.stagePose = this.stage.vehicles.map(() => ({ p: new V3(), q: new Q4() }));
    this.setStage(this.set.def);

    this.menu = new Menu(ui, this.set, {
      play: () => this.startLocal(),
      online: (j, s) => this.startOnline(j, s),
      pick: (d) => this.setStage(d),
      changed: () => this.applySettings(),
      resume: () => this.togglePause(),
      quit: () => this.toMenu(),
      again: () => this.startLocal(),
      tap: (k) => { this.sfx.unlock(); this.sfx.ui(k); },
      askPause: () => this.togglePause(),
    });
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
    if (q.has('room')) this.menu.show('online');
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
    retro.uRetro.value = this.set.retro ? 1 : 0;
    this.canvas.classList.toggle('retro', this.set.retro);
    const sh = this.set.shadow && this.quality > 0.6;
    if (this.renderer.shadowMap.enabled !== sh) {
      this.renderer.shadowMap.enabled = sh;
      this.sun.castShadow = sh;
      this.scene.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.Material | undefined;
        if (m && 'needsUpdate' in m) m.needsUpdate = true;
      });
    }
    this.view.blobShadows = !sh;
    this.resize();
  }

  private setStage(def: number): void {
    const w = this.stage;
    w.phase = 1;
    w.phaseT = 1e9;
    for (const v of w.vehicles) v.active = false;
    const v = w.addPlayer(0, '', def, false);
    v.shieldT = 0;
    v.p.set(0, this.arena.terrain(0, 31) + v.def.ride, 31);
    v.grounded = 4;
    this.stagePose[0].p.copy(v.p);
  }

  private get playerName(): string {
    return this.set.name.trim() || 'Kamu';
  }

  private begin(s: Session): void {
    this.session = s;
    this.paused = this.shownResult = false;
    this.hitstop = 0;
    this.fx.clear();
    this.menu.show(null);
    this.input.reset();
    this.input.cmd.weapon = 0;
    this.input.enabled = true;
    this.hud.root.hidden = false;
    this.hud.reset(s.world, s.localId);
    this.chase.snap(s.world.vehicles[s.localId], s.poses[s.localId]);
    this.immerse();
  }

  startLocal(spectate = false): void {
    this.session?.dispose();
    const seed = this.testSeed || (Date.now() & 0x7fffffff);
    this.begin(new LocalSession({ seed, arena: this.arena, def: this.set.def, name: this.playerName, difficulty: this.set.level, bots: MAX_PLAYERS - 1, spectate }));
  }

  private startOnline(join: JoinMode, server: string): void {
    this.session?.dispose();
    this.session = null;
    this.menu.show('wait');
    let ws: WebSocket;
    try {
      ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${server}/ws`);
    } catch {
      this.menu.show('online');
      this.menu.error('Alamat server tidak valid.');
      return;
    }
    const s = new NetSession(ws as unknown as SocketLike, this.arena, this.set.name.trim() || 'Pemain', this.set.def, join);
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
    if (this.paused) this.menu.pause(s.online ? (s as NetSession).code : '');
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
    const w = Math.max(1, this.canvas.clientWidth);
    const h = Math.max(1, this.canvas.clientHeight);
    const dpr = window.devicePixelRatio || 1;
    let ratio: number;
    if (this.set.retro) {
      // sisi pendek layar selalu sekitar 400 piksel: tajam cukup untuk membidik, kasar cukup untuk bernuansa PS1
      ratio = Math.min(dpr, (TOUCH ? 380 : 440) / Math.min(w, h));
    } else ratio = Math.min(dpr, TOUCH ? 1.5 : 2);
    ratio *= this.quality;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
    retro.uRes.value.set(w * ratio, h * ratio);
  }

  private autoQuality(dt: number): void {
    this.avg += (dt * 1000 - this.avg) * 0.03;
    if (this.frozen || document.hidden || !this.session) return;
    if (this.avg > 27) this.slowT += dt;
    else this.slowT = Math.max(0, this.slowT - dt * 0.5);
    if (this.slowT > 2.5 && this.quality > 0.56) {
      this.slowT = 0;
      this.avg = 18;
      this.quality = Math.max(0.55, this.quality - 0.15);
      this.fx.density = Math.max(0.4, this.fx.density - 0.15);
      this.applySettings();
    }
  }

  private onEvent(e: SimEvent, s: Session): void {
    this.fx.handle(e, s.world, s.localId, this.cam.position.x, this.cam.position.z);
    this.view.onEvent(e);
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
      const won = s.world.ranking()[0]?.id === s.localId;
      this.sfx.ui(won ? 'win' : 'lose');
      setTimeout(() => { if (this.session === s && this.shownResult) this.menu.result(s.world, s.localId, s.online); }, this.testSeed ? 0 : 1300);
    }
  }

  private tick(rawDt: number): void {
    const dt = this.frozen ? 0 : rawDt;
    this.frame++;
    this.elapsed += dt;
    retro.uTime.value = this.elapsed;
    this.autoQuality(rawDt);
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
      this.view.update(s.world, s.poses, fxDt);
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
      this.view.update(this.stage, this.stagePose, dt);
      const wide = this.cam.aspect;
      const dist = (wide < 1 ? 14 : 8.6) + v.def.hl * 1.1;
      const fov = wide < 1 ? 50 : 40;
      if (this.cam.fov !== fov) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); }
      const sway = Math.sin(this.stageT * 0.18) * 0.5;
      this.cam.position.set(0.6 + sway, 1.5 + v.def.hh * 0.45, 31 - dist);
      const shift = wide < 1 ? 0 : 0.25;
      this.cam.lookAt(shift, v.def.ride + (wide < 1 ? -3.1 : 0.55), 31);
      this.follow(pose.p);
    }
    this.fx.update(fxDt);
    this.sky.group.position.copy(this.cam.position);
    this.sky.group.position.y = Math.min(this.cam.position.y, 6);
    this.renderer.render(this.scene, this.cam);
    this.diag();
  }

  /** Matahari mengikuti pemain supaya peta bayangan kecil tetap tajam. */
  private follow(p: { x: number; y: number; z: number }): void {
    const g = 2;
    const fx = this.session ? Math.sin(this.chase.yaw) * 20 : 0;
    const fz = this.session ? Math.cos(this.chase.yaw) * 20 : 0;
    const x = Math.round((p.x + fx) / g) * g, z = Math.round((p.z + fz) / g) * g;
    this.sun.target.position.set(x, 0, z);
    this.sun.position.set(x - 52, 74, z + 58);
  }

  // ---------- pemeriksaan otomatis (hanya dengan ?test) ----------

  private diagOn = false;
  private diag(): void {
    if (!this.diagOn) return;
    const i = this.renderer.info;
    const s = this.session;
    const v = s ? s.world.vehicles[s.localId] : this.stage.vehicles[0];
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame, elapsed: this.elapsed, score: v.kills, targetScore: 10, complete: s?.world.phase === 2,
      player: { position: { x: v.p.x, y: v.p.y, z: v.p.z }, speed: v.v.len() },
      renderer: { calls: i.render.calls, triangles: i.render.triangles, geometries: i.memory.geometries, textures: i.memory.textures },
      canvas: { clientWidth: this.canvas.clientWidth, clientHeight: this.canvas.clientHeight, width: this.canvas.width, height: this.canvas.height, dpr: devicePixelRatio },
      particles: this.fx.count, frameMs: this.avg,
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
          this.arenaView.sync(s.world.propAlive, 1 / 60);
        }
      }
      return s;
    };
    window.__THREE_GAME_TEST_HOOKS__ = {
      seed: (v) => { this.testSeed = v || 1; },
      setState: (name) => {
        if (!this.testSeed) this.testSeed = 42;
        if (name === 'menu') this.toMenu();
        else if (name === 'active-play') run(21);
        else if (name === 'start') run(1, false);
        else if (name.startsWith('play-')) run(Number(name.slice(5)) || 20);
        else if (name.startsWith('boom-')) {
          // lanjutkan sampai ada ledakan besar di depan kamera, lalu berhenti beberapa frame sesudahnya
          const s = run(8 + Number(name.slice(5)) * 7);
          for (let i = 0, left = -1; i < 60 * 90 && left !== 0; i++) {
            s.update(1 / 60, this.input.cmd);
            for (const e of s.takeEvents()) {
              this.fx.handle(e, s.world, 0, s.poses[0].p.x, s.poses[0].p.z); this.view.onEvent(e); this.hud.handle(e, s.world, 0);
              const d = Math.hypot(e.x - s.poses[0].p.x, e.z - s.poses[0].p.z);
              const dot = (e.x - s.poses[0].p.x) * Math.sin(this.chase.yaw) + (e.z - s.poses[0].p.z) * Math.cos(this.chase.yaw);
              if (left < 0 && s.world.vehicles[0].alive && ((e.t === EV.kill && e.b !== 0) || (e.t === EV.explode && e.v > 4.9) || e.t === EV.telolet) && d < 34 && dot > d * 0.8) left = 7;
            }
            if (left > 0) left--;
            this.chase.update(s.world.vehicles[0], s.poses[0], this.arena, s.world.propAlive, 1 / 60, false);
            this.fx.ambient(s.world, s.poses, this.cam.position.x, this.cam.position.z, 1 / 60);
            this.fx.update(1 / 60);
            this.arenaView.sync(s.world.propAlive, 1 / 60);
          }
        } else if (name === 'result') { const s = run(60); this.shownResult = true; this.menu.result(s.world, 0, false); }
        else if (name === 'online' || name === 'help' || name === 'settings') { this.toMenu(); this.menu.show(name); }
        else if (name === 'pause') { run(12); this.togglePause(); }
        else throw new Error(`state tidak dikenal: ${name}`);
        return { state: name };
      },
      setPausedForScreenshot: (p) => { this.frozen = p; },
      setReducedMotion: (on) => { this.chase.shakeScale = on ? 0 : 1; },
      hideDebugUi: () => undefined,
    };
  }
}
