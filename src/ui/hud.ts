import * as THREE from 'three';
import type { Arena } from '../core/arena';
import type { SimEvent } from '../core/defs';
import { BTN, CAUSE, EV, MAX_PLAYERS, PICKUP_NAMES, RULES, WAVE, WEAPONS } from '../core/defs';
import { KIND } from '../core/traffic';
import type { World } from '../core/world';
import type { Pose } from '../net/session';
import { PICKUP_COLORS } from '../view/vehicles';
import { ICON, WEAPON_ICONS } from './icons';

const html = `
<div class="hurt"></div>
<div class="tags"></div>
<div class="reticle" hidden><i></i><i></i><i></i><i></i></div>
<ol class="board"></ol>
<div class="lives" hidden>${ICON.wheel.repeat(WAVE.lives)}</div>
<div class="boss" hidden><b></b><i><u></u></i></div>
<div class="toast"></div>
<div class="clock"><b>5:00</b><span>Poin <em>0</em> dari ${RULES.killGoal}</span></div>
<div class="corner"><canvas class="radar" width="176" height="176"></canvas><button class="ico pause" type="button" aria-label="Jeda">${ICON.pause}</button></div>
<ul class="feed"></ul>
<div class="banner"><b></b><span></span></div>
<div class="count"></div>
<div class="vitals">
  <div class="plate"><strong></strong><span class="loot">${ICON.gear}<b>0</b></span><span class="hpn"></span></div>
  <div class="bar hp"><i></i><u></u></div>
  <div class="bar turbo"><i></i></div>
</div>
<div class="arms">
  <div class="slots">${WEAPONS.map((w, i) => `<div class="slot" data-w="${i}">${WEAPON_ICONS[i]}<b>0</b><small>${w.short}</small></div>`).join('')}</div>
  <div class="bar jurus"><i></i><span></span></div>
  <div class="bar heat"><i></i></div>
</div>
<div class="touch">
  <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
  <div class="pad">
    <button type="button" class="t gun" data-btn="gun" aria-label="Tembak senapan">${ICON.gun}</button>
    <button type="button" class="t fire" data-btn="fire" aria-label="Tembak senjata"><span class="wi">${WEAPON_ICONS[0]}</span><b>0</b></button>
    <button type="button" class="t special" data-btn="special" aria-label="Jurus">${ICON.special}</button>
    <button type="button" class="t turbo" data-btn="turbo" aria-label="Turbo">${ICON.turbo}</button>
    <button type="button" class="t hand" data-btn="handbrake" aria-label="Rem tangan">${ICON.brake}</button>
    <button type="button" class="t next" data-btn="next" aria-label="Ganti senjata">${ICON.next}</button>
  </div>
</div>`;

const tmp = new THREE.Vector3();
const KILL_TEXT = ['melibas', 'bikin mogok', 'menggilas'];
const BY: Record<number, string> = { [CAUSE.gun]: 'memberondong', [CAUSE.ram]: 'menyeruduk', [CAUSE.rocket]: 'memetasani', [CAUSE.homing]: 'mengejar habis', [CAUSE.mine]: 'menjebak', [CAUSE.special]: 'menjurusi', [CAUSE.boom]: 'membakar' };

export class Hud {
  readonly root: HTMLElement;
  private q: <T extends HTMLElement>(s: string) => T;
  private tags: HTMLElement[] = [];
  private map: HTMLCanvasElement;
  private radar: CanvasRenderingContext2D;
  private bannerT = 0;
  private hurtT = 0;
  private boardT = 0;
  private radarT = 0;
  private lastCount = -1;
  private cache = new Map<string, string>();
  private specialReady = false;
  private warned = false;
  onCount: ((n: number) => void) | null = null;

  constructor(parent: HTMLElement, arena: Arena) {
    this.root = document.createElement('div');
    this.root.id = 'hud';
    this.root.hidden = true;
    this.root.innerHTML = html;
    parent.append(this.root);
    this.q = (s) => this.root.querySelector(s)!;
    const box = this.q('.tags');
    for (let i = 0; i < MAX_PLAYERS; i++) {
      const t = document.createElement('div');
      t.className = 'tag';
      t.innerHTML = '<b></b><i><u></u></i>';
      t.hidden = true;
      box.append(t);
      this.tags.push(t);
    }
    this.radar = this.q<HTMLCanvasElement>('.radar').getContext('2d')!;
    this.map = drawMap(arena);
  }

  private set(key: string, v: string, fn: (v: string) => void): void {
    if (this.cache.get(key) === v) return;
    this.cache.set(key, v);
    fn(v);
  }

  reset(w: World, id: number): void {
    this.cache.clear();
    this.q('.feed').textContent = '';
    this.bannerT = this.hurtT = 0;
    this.q('.banner').classList.remove('on');
    this.lastCount = -1;
    this.specialReady = this.warned = false;
    const v = w.vehicles[id];
    this.q('.plate strong').textContent = v.def.name;
    this.wave = w.waves !== null;
    this.q('.board').hidden = this.wave;
    this.q('.lives').hidden = !this.wave;
    this.q('.clock').classList.toggle('wave', this.wave);
    this.q('.boss').hidden = true;
    this.q('.toast').classList.remove('on');
    this.loot(0);
  }
  private wave = false;

  /** Rongsokan yang dipungut di pertandingan ini. */
  loot(n: number): void {
    this.set('loot', String(n), (s) => { const e = this.q('.loot'); e.querySelector('b')!.textContent = s; e.classList.remove('up'); void e.offsetWidth; if (n) e.classList.add('up'); });
  }
  toast(title: string, sub: string): void {
    const t = this.q('.toast');
    t.innerHTML = ICON.tick;
    for (const [tag, x] of [['b', title], ['span', sub]] as const) { const e = document.createElement(tag); e.textContent = x; t.append(e); }
    t.classList.add('on');
    clearTimeout(this.toastT);
    this.toastT = window.setTimeout(() => t.classList.remove('on'), 4200);
  }
  private toastT = 0;

  banner(text: string, sub = '', tone = 'yellow', time = 1.6): void {
    const b = this.q('.banner');
    b.dataset.tone = tone;
    b.querySelector('b')!.textContent = text;
    b.querySelector('span')!.textContent = sub;
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    this.bannerT = time;
  }

  private feed(a: string, mid: string, b: string, mine: boolean): void {
    const li = document.createElement('li');
    if (mine) li.className = 'mine';
    for (const [tag, t] of [['b', a], ['span', mid], ['b', b]] as const) {
      const e = document.createElement(tag);
      e.textContent = t;
      li.append(e);
    }
    const f = this.q('.feed');
    f.append(li);
    while (f.children.length > 4) f.firstChild!.remove();
    setTimeout(() => li.remove(), 5200);
  }

  handle(e: SimEvent, w: World, id: number): void {
    if (e.t === EV.kill) {
      const a = w.vehicles[e.a]?.name;
      const b = w.vehicles[e.b]?.name ?? '?';
      if (!a) this.feed(b, 'celaka sendiri', '', e.b === id);
      else this.feed(a, BY[Math.round(e.v)] ?? KILL_TEXT[(e.a * 7 + e.b * 3 + w.tick) % KILL_TEXT.length], b, e.a === id || e.b === id);
      if (e.b === id) this.banner('Ringsek!', a && e.a !== id ? `oleh ${a}` : 'ulah sendiri', 'red', 2.6);
      else if (e.a === id) { if (w.vehicles[e.b]?.boss) this.banner('Bos tumbang!', b, 'yellow', 2.4); else if (!this.wave) this.banner('+1 poin', `${b} tamat`, 'yellow', 1.5); }
    } else if (e.t === EV.hit && e.a === id) {
      this.hurtT = Math.min(0.5, Math.max(this.hurtT, 0.12 + e.v / 50));
    } else if (e.t === EV.pickup && e.a === id) {
      const n = e.b < WEAPONS.length ? ` +${WEAPONS[e.b].pickup}` : e.b === 3 ? ` +${RULES.repair}` : '';
      this.banner(PICKUP_NAMES[e.b] + n, '', 'green', 0.9);
    } else if (e.t === EV.start) this.banner(this.wave ? 'Siap-siap!' : 'Tancap gas!', '', 'yellow', 1.1);
    else if (e.t === EV.wave) {
      if (e.b === 1) this.banner(`Gelombang ${e.a} beres`, 'bodi diperbaiki, peluru ditambah', 'green', 2.6);
      else if (e.b === 2) this.banner('Bos datang!', w.waves?.queue[0]?.name ?? w.waves?.boss?.name ?? '', 'red', 2.8);
      else this.banner(`Gelombang ${e.a}`, `${Math.round(e.v)} musuh`, 'yellow', 1.9);
    }
  }

  update(w: World, id: number, poses: readonly Pose[], cam: THREE.PerspectiveCamera, weapon: number, dt: number, btn: number): void {
    const v = w.vehicles[id];
    if (!v) return;
    this.bannerT -= dt;
    if (this.bannerT <= 0) this.q('.banner').classList.remove('on');
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.set('hurt', (this.hurtT * 1.8).toFixed(2), (s) => (this.q('.hurt').style.opacity = s));

    const wv = w.waves, t = Math.max(0, Math.ceil(w.phase === 1 ? w.phaseT : w.phase === 0 ? RULES.matchTime : 0));
    if (wv) {
      const rest = wv.restT > 0, n = Math.max(1, rest ? wv.n + 1 : wv.n);
      this.set('time', rest && wv.n > 0 ? `${Math.ceil(wv.restT)}` : `Gelombang ${n}`, (s) => (this.q('.clock b').textContent = s));
      this.set('sub', rest ? (wv.n > 0 ? `Istirahat, lalu gelombang ${n}` : 'Bersiap') : `Sisa ${wv.left} musuh`, (s) => (this.q('.clock span').textContent = s));
      this.set('lives', String(wv.lives), (s) => this.q('.lives').querySelectorAll('svg').forEach((x, i) => x.classList.toggle('off', i >= Number(s))));
      const b = wv.boss;
      this.set('boss', b ? b.name : '', (s) => { this.q('.boss').hidden = !s; this.q('.boss b').textContent = s; });
      if (b) this.set('bosshp', (b.hp / b.def.hp).toFixed(3), (s) => (this.q('.boss u').style.transform = `scaleX(${s})`));
    } else {
      this.set('time', `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, (s) => (this.q('.clock b').textContent = s));
      this.set('sub', String(v.kills), (s) => { this.q('.clock span').innerHTML = `Poin <em>${s}</em> dari ${RULES.killGoal}`; });
    }
    this.set('late', String(!wv && w.phase === 1 && t <= 30), (s) => this.q('.clock').classList.toggle('late', s === 'true'));
    if (!wv && w.phase === 1 && t === 60 && !this.warned) { this.warned = true; this.banner('Tinggal 1 menit', '', 'yellow', 1.5); }

    const c = w.phase === 0 ? Math.ceil(w.phaseT) : 0;
    if (c !== this.lastCount) {
      this.lastCount = c;
      const el = this.q('.count');
      el.textContent = c > 0 && c <= 3 ? String(c) : '';
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
      if (c > 0 && c <= 3) this.onCount?.(c);
    }

    const hp = Math.max(0, v.hp / v.def.hp);
    this.set('hp', hp.toFixed(3), (s) => {
      this.q('.hp i').style.transform = `scaleX(${s})`;
      this.q('.hp u').style.transform = `scaleX(${s})`;
      this.q('.hpn').textContent = String(Math.ceil(v.hp));
      this.q('.vitals').classList.toggle('low', hp < 0.3);
    });
    this.set('turbo', (v.turbo / 100).toFixed(2), (s) => { this.q('.turbo i').style.transform = `scaleX(${s})`; this.q('.t.turbo').style.setProperty('--k', s); });
    this.set('heat', `${v.heat.toFixed(2)}${v.overheated}`, () => {
      this.q('.heat i').style.transform = `scaleX(${v.heat.toFixed(2)})`;
      this.q('.heat').classList.toggle('over', v.overheated);
      this.q('.t.gun').style.setProperty('--k', v.heat.toFixed(2));
      this.q('.t.gun').classList.toggle('over', v.overheated);
    });
    const ready = v.special >= 100;
    this.set('special', `${Math.floor(v.special)}`, () => {
      this.q('.jurus i').style.transform = `scaleX(${(v.special / 100).toFixed(2)})`;
      this.q('.jurus span').textContent = v.def.specialName;
      for (const s of ['.jurus', '.t.special']) this.q(s).classList.toggle('ready', ready);
      this.q('.t.special').style.setProperty('--k', (v.special / 100).toFixed(2));
    });
    if (ready && !this.specialReady && v.alive && w.phase === 1) this.banner('Jurus siap', v.def.specialName, 'blue', 1.3);
    this.specialReady = ready;
    this.set('arms', `${v.ammo.join()}-${weapon}`, () => {
      this.root.querySelectorAll<HTMLElement>('.slot').forEach((el, i) => {
        el.classList.toggle('sel', i === weapon);
        el.classList.toggle('empty', v.ammo[i] === 0);
        el.querySelector('b')!.textContent = String(v.ammo[i]);
      });
      const f = this.q('.t.fire');
      f.querySelector('.wi')!.innerHTML = WEAPON_ICONS[weapon];
      f.querySelector('b')!.textContent = String(v.ammo[weapon]);
      f.classList.toggle('empty', v.ammo[weapon] === 0);
    });

    this.boardT -= dt;
    if (this.boardT <= 0 && !this.wave) { this.boardT = 0.3; this.board(w, id); }
    this.radarT -= dt;
    if (this.radarT <= 0) { this.radarT = 0.045; this.drawRadar(w, id, poses, cam); }
    this.placeTags(w, id, poses, cam, btn);
  }

  private board(w: World, id: number): void {
    const r = w.ranking();
    const key = r.map((v) => `${v.id}:${v.kills}:${v.name}`).join();
    this.set('board', key, () => {
      const ol = this.q('.board');
      ol.textContent = '';
      r.forEach((v, i) => {
        if (i > 2 && v.id !== id) return;
        const li = document.createElement('li');
        li.className = v.id === id ? 'me' : '';
        const n = document.createElement('i'), a = document.createElement('span'), k = document.createElement('b');
        n.textContent = String(i + 1);
        a.textContent = v.name;
        k.textContent = String(v.kills);
        li.append(n, a, k);
        ol.append(li);
      });
    });
  }

  private placeTags(w: World, id: number, poses: readonly Pose[], cam: THREE.PerspectiveCamera, btn: number): void {
    const W = innerWidth, H = innerHeight;
    const me = w.vehicles[id];
    const ret = this.q('.reticle');
    let locked = false;
    for (const v of w.vehicles) {
      const el = this.tags[v.id];
      const show = v.active && v.alive && v.id !== id && w.phase === 1;
      const p = poses[v.id].p;
      const d = Math.hypot(p.x - cam.position.x, p.z - cam.position.z);
      if (!show || d > 95) { if (!el.hidden) el.hidden = true; continue; }
      tmp.set(p.x, p.y + v.def.hh + 1.5, p.z).project(cam);
      if (tmp.z > 1 || Math.abs(tmp.x) > 1.1 || Math.abs(tmp.y) > 1.1) { if (!el.hidden) el.hidden = true; continue; }
      el.hidden = false;
      const s = Math.max(0.62, 1 - d / 190);
      el.style.transform = `translate(${((tmp.x + 1) * W) / 2}px, ${((1 - tmp.y) * H) / 2}px) translate(-50%, -100%) scale(${s.toFixed(2)})`;
      this.set(`n${v.id}`, v.name, (x) => (el.querySelector('b')!.textContent = x));
      this.set(`h${v.id}`, (v.hp / v.def.hp).toFixed(2), (x) => (el.querySelector('u')!.style.transform = `scaleX(${x})`));
      if (me?.alive && me.lockId === v.id) {
        locked = true;
        tmp.set(p.x, p.y, p.z).project(cam);
        const size = Math.max(34, Math.min(150, (v.def.hl + v.def.hw) * (H / 2.2 / Math.max(6, d)) * 1.7));
        ret.style.transform = `translate(${((tmp.x + 1) * W) / 2}px, ${((1 - tmp.y) * H) / 2}px) translate(-50%, -50%)`;
        ret.style.width = ret.style.height = `${size}px`;
      }
    }
    ret.hidden = !locked;
    this.set('fire', String((btn & BTN.gun) !== 0), (s) => ret.classList.toggle('hot', s === 'true'));
  }

  private drawRadar(w: World, id: number, poses: readonly Pose[], cam: THREE.PerspectiveCamera): void {
    const g = this.radar;
    const S = 176;
    const R = 62; // meter
    const k = S / 2 / R;
    const c = poses[id].p;
    const dir = cam.getWorldDirection(tmp);
    const l = Math.hypot(dir.x, dir.z) || 1;
    const sn = dir.x / l, cs = dir.z / l;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, S, S);
    g.save();
    g.beginPath();
    g.arc(S / 2, S / 2, S / 2 - 3, 0, 7);
    g.clip();
    g.fillStyle = '#3f5230';
    g.fillRect(0, 0, S, S);
    const m = 240 / this.map.width;
    g.setTransform(-cs * k, -sn * k, sn * k, -cs * k, S / 2, S / 2);
    g.translate(-c.x, -c.z);
    g.scale(m, m);
    g.imageSmoothingEnabled = false;
    g.drawImage(this.map, -this.map.width / 2, -this.map.height / 2);
    g.setTransform(1, 0, 0, 1, 0, 0);
    const at = (x: number, z: number): [number, number, number] => {
      const dx = x - c.x, dz = z - c.z;
      let sx = (-dx * cs + dz * sn) * k, sy = -(dx * sn + dz * cs) * k;
      const q = Math.hypot(sx, sy), lim = S / 2 - 12;
      if (q > lim) { sx *= lim / q; sy *= lim / q; }
      return [S / 2 + sx, S / 2 + sy, q];
    };
    for (let i = 0; i < w.pickupType.length; i++) {
      if (w.pickupT[i] > 0) continue;
      const p = w.arena.pickups[i];
      const [x, y, q] = at(p.x, p.z);
      if (q > S / 2 - 12) continue;
      g.fillStyle = `#${PICKUP_COLORS[w.pickupType[i]].toString(16).padStart(6, '0')}`;
      g.fillRect(x - 3, y - 3, 6, 6);
    }
    // warga: titik kecil; mobil box kuning (isinya banyak), tangki jingga (meledak)
    for (const c of w.traffic.list) {
      if (!c.on) continue;
      const [x, y, q] = at(c.v.p.x, c.v.p.z);
      if (q > S / 2 - 12) continue;
      const big = c.kind === KIND.box || c.kind === KIND.tangki;
      g.fillStyle = '#15131c';
      g.beginPath(); g.arc(x, y, big ? 5.5 : 4, 0, 7); g.fill();
      g.fillStyle = c.kind === KIND.box ? '#ffe27a' : c.kind === KIND.tangki ? '#ff8a1e' : '#aeb4bd';
      g.beginPath(); g.arc(x, y, big ? 4 : 2.6, 0, 7); g.fill();
    }
    for (const v of w.vehicles) {
      if (!v.active || !v.alive || v.id === id) continue;
      const [x, y] = at(poses[v.id].p.x, poses[v.id].p.z);
      g.fillStyle = '#15131c';
      g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      g.fillStyle = v.id === w.vehicles[id].lockId ? '#ffc914' : '#ff3b4e';
      g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    }
    g.restore();
    g.translate(S / 2, S / 2);
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#15131c';
    g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, -10); g.lineTo(7, 8); g.lineTo(0, 4); g.lineTo(-7, 8); g.closePath(); g.stroke(); g.fill();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.strokeStyle = '#15131c';
    g.lineWidth = 6;
    g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 3, 0, 7); g.stroke();
    g.strokeStyle = '#ffc914';
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 3, 0, 7); g.stroke();
  }
}

function drawMap(a: Arena): HTMLCanvasElement {
  const N = 240;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d')!;
  const col = { grass: '#5c7a38', road: '#8d8c97', dirt: '#8c6a42', paving: '#9a6a50', sawah: '#86a832', river: '#3f6f7a', concrete: '#77746c' };
  for (let z = -120; z < 120; z += 2) for (let x = -120; x < 120; x += 2) {
    g.fillStyle = Math.max(Math.abs(x), Math.abs(z)) > 107 ? '#33432a' : col[a.zone(x + 1, z + 1)];
    g.fillRect(x + 120, z + 120, 2, 2);
  }
  for (const p of a.props) {
    if (p.ghost || p.smash || p.kind === 'column') continue;
    g.save();
    g.translate(p.x + 120, p.z + 120);
    g.rotate(-p.yaw);
    g.fillStyle = p.kind === 'bridge' ? '#a9a8b2' : p.kind === 'ramp' ? '#ffc914' : p.kind === 'house' ? '#b5563a' : '#3a3742';
    g.fillRect(-p.hx, -p.hz, p.hx * 2, p.hz * 2);
    g.restore();
  }
  return c;
}
