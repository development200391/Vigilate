import qrcode from 'qrcode-generator';
import { DIFFICULTY, VEHICLES } from '../core/defs';
import type { Payout, Progress } from '../meta/progress';
import { CHALLENGES, LINES, MAX_LEVEL } from '../meta/progress';
import type { World } from '../core/world';
import { QUALITY } from '../gfx/quality';
import type { JoinMode } from '../net/session';
import { ICON } from './icons';

export interface Settings {
  name: string;
  def: number;
  level: number;
  /** 0 ringan, 1 sedang, 2 tinggi */
  quality: number;
  /** 0 modern, 1 retro PS1 */
  style: number;
  volume: number;
  music: number;
  vibrate: boolean;
  server: string;
}
const KEY = 'vigilate-1';
export function loadSettings(touch: boolean): Settings {
  const d: Settings = { name: '', def: 0, level: 1, quality: touch ? 1 : 2, style: 0, volume: 0.8, music: 0.6, vibrate: true, server: '' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>;
    for (const k of Object.keys(d) as (keyof Settings)[]) if (typeof s[k] === typeof d[k]) (d[k] as unknown) = s[k];
  } catch { /* penyimpanan diblokir: pakai bawaan */ }
  d.def = Math.max(0, Math.min(VEHICLES.length - 1, d.def | 0));
  d.level = Math.max(0, Math.min(DIFFICULTY.length - 1, d.level | 0));
  d.quality = Math.max(0, Math.min(2, d.quality | 0));
  return d;
}
export function saveSettings(s: Settings): void {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* abaikan */ }
}

export interface MenuActions {
  play(): void;
  waves(): void;
  upgraded(): void;
  online(join: JoinMode, server: string): void;
  pick(def: number): void;
  changed(): void;
  resume(): void;
  quit(): void;
  again(): void;
  tap(kind: 'tap' | 'back' | 'go'): void;
  askPause(): void;
}
type Screen = 'menu' | 'garage' | 'goals' | 'online' | 'help' | 'settings' | 'pause' | 'result' | 'wait' | null;

const el = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
const num = (n: number): string => n.toLocaleString('id-ID');
const seg = (name: string, items: readonly string[]): string => `<div class="seg" role="group" data-seg="${name}">${items.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('')}</div>`;

export class Menu {
  current: Screen = null;
  private back: Screen = 'menu';
  private s: Record<Exclude<Screen, null>, HTMLElement>;
  private info: { port: number; lan: string[] } | null = null;

  constructor(private root: HTMLElement, private set: Settings, private act: MenuActions, private prog: Progress) {
    this.s = {
      menu: el(`<section class="screen menu" hidden>
        <div class="logo"><h1>Vigilate</h1><p>Rebutan trayek, rebutan nyawa.</p></div>
        <div class="purse" title="Rongsokan">${ICON.gear}<b></b></div>
        <div class="acts">
          ${seg('level', DIFFICULTY.map((d) => d.name))}
          <button type="button" class="btn main" data-a="play">Lawan bot</button>
          <div class="row"><button type="button" class="btn small" data-a="waves">Bertahan</button><button type="button" class="btn small" data-a="online">Main online</button></div>
          <div class="row"><button type="button" class="btn small" data-a="garage">Garasi<i class="dot" hidden></i></button><button type="button" class="btn small" data-a="goals">Tantangan</button></div>
          <div class="row"><button type="button" class="btn small" data-a="help">Cara main</button><button type="button" class="btn small" data-a="settings">Setelan</button></div>
        </div>
        <div class="card">
          <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${ICON.prev}</button><div><h2></h2><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${ICON.next}</button></div>
          <p class="blurb"></p>
          ${['Laju', 'Bodi', 'Jurus'].map((t) => `<div class="stat"><span>${t}</span><i>${'<u></u>'.repeat(5)}</i></div>`).join('')}
          <div class="jr">${ICON.special}<div><b></b><span></span></div></div>
          <div class="lockbox" hidden>${ICON.lock}<div><b></b><span></span><i class="meter"><u></u></i></div></div>
        </div></section>`),
      garage: el(`<section class="screen garage" hidden><div class="bench">
        <header><h2>Garasi</h2><div class="purse">${ICON.gear}<b></b></div></header>
        <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${ICON.prev}</button><div><h3></h3><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${ICON.next}</button></div>
        <div class="ups">${LINES.map((l) => `<div class="up" data-k="${l.key}"><div><b>${l.name}</b><span>${l.gain}</span></div><i class="pips">${'<u></u>'.repeat(MAX_LEVEL)}</i><button type="button" class="buy" data-a="buy" data-k="${l.key}"></button></div>`).join('')}</div>
        <div class="lockbox" hidden>${ICON.lock}<div><b></b><span></span><i class="meter"><u></u></i></div></div>
        <p class="note">Upgrade berlaku lawan bot dan di Bertahan. Di online semua mobil standar, biar adil.</p>
        <button type="button" class="btn" data-a="back">Kembali</button>
        </div></section>`),
      goals: el(`<section class="screen panel" hidden><div class="box wide">
        <header><h2>Tantangan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <ul class="goals"></ul></div></section>`),
      online: el(`<section class="screen panel" hidden><div class="box">
        <header><h2>Main online</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <div class="two">
          <div class="stack">
            <input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" aria-label="Nama kamu" />
            <button type="button" class="btn main" data-a="quick">Main cepat</button>
            <button type="button" class="btn" data-a="create">Bikin room</button>
            <div class="join"><input type="text" data-f="code" maxlength="4" placeholder="Kode" autocomplete="off" spellcheck="false" autocapitalize="characters" aria-label="Kode room" /><button type="button" class="btn small" data-a="join">Gabung</button></div>
            <p class="err" role="status"></p>
          </div>
          <div class="stack side"></div>
        </div></div></section>`),
      help: el(`<section class="screen panel" hidden><div class="box">
        <header><h2>Cara main</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <p><b>Lawan bot:</b> yang pertama dapat 10 poin menang, atau yang poinnya terbanyak saat 5 menit habis. <b>Bertahan:</b> tiga nyawa lawan gelombang musuh, tiap gelombang kelima ada bosnya.</p>
        <div class="two">
          <dl class="keys">
            <dt>W A S D / panah</dt><dd>Gas, rem, belok</dd>
            <dt>J / klik kiri</dt><dd>Senapan, otomatis membidik</dd>
            <dt>K / klik kanan</dt><dd>Tembak senjata</dd>
            <dt>L atau E</dt><dd>Jurus khas kendaraan</dd>
            <dt>Shift</dt><dd>Turbo</dd>
            <dt>Spasi</dt><dd>Rem tangan, buat drift</dd>
            <dt>Q / 1 2 3</dt><dd>Ganti senjata</dd>
            <dt>C, H, Esc</dt><dd>Lihat belakang, klakson, jeda</dd>
          </dl>
          <div class="stack note">
            <p><b>Di HP:</b> jempol kiri menyetir, gas jalan sendiri selama disentuh. Tarik ke bawah untuk mundur.</p>
            <p><b>Kotak putih</b> memperbaiki bodi. <b>Kotak kuning</b> mengisi turbo dan jurus.</p>
            <p><b>Pompa bensin, drum merah, dan truk tangki</b> meledak. Pancing musuh ke dekatnya.</p>
            <p><b>Mobil box</b> (titik kuning di peta) penuh rongsokan. Jebol, lalu pungut isinya.</p>
            <p><b>Meter jurus</b> terisi pelan-pelan, lebih cepat kalau kamu melukai musuh.</p>
            <p><b>Gir emas</b> dari mobil hancur adalah rongsokan. Lewati untuk memungut, lalu pakai di Garasi.</p>
            <p>Gamepad juga bisa: RT gas, LT rem, A senapan, X senjata, Y jurus, LB turbo.</p>
          </div>
        </div></div></section>`),
      settings: el(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Setelan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <label class="opt"><span>Nama</span><input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" /></label>
        <div class="opt"><span>Grafis</span>${seg('quality', QUALITY.map((q) => q.name))}</div>
        <div class="opt"><span>Gaya</span>${seg('style', ['Modern', 'Retro PS1'])}</div>
        <div class="opt"><span>Getar HP</span>${seg('vibrate', ['Mati', 'Nyala'])}</div>
        <label class="opt"><span>Suara</span><input type="range" min="0" max="1" step="0.05" data-f="volume" /></label>
        <label class="opt"><span>Musik</span><input type="range" min="0" max="1" step="0.05" data-f="music" /></label>
        </div></section>`),
      pause: el(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Ngopi dulu</h2></header><p class="note room"></p>
        <div class="stack"><button type="button" class="btn main" data-a="resume">Lanjut</button><button type="button" class="btn" data-a="share" hidden>Ajak teman</button><button type="button" class="btn" data-a="settings">Setelan</button><button type="button" class="btn" data-a="help">Cara main</button><button type="button" class="btn" data-a="quit">Keluar ke menu</button></div>
        </div></section>`),
      result: el(`<section class="screen panel" hidden><div class="box">
        <header><h2></h2></header><table><thead><tr><th></th><th>Sopir</th><th>Poin</th><th>Ringsek</th></tr></thead><tbody></tbody></table>
        <div class="pay"></div>
        <p class="note next"></p>
        <div class="three"><button type="button" class="btn main" data-a="again">Main lagi</button><button type="button" class="btn small" data-a="garage">Garasi<i class="dot" hidden></i></button><button type="button" class="btn small" data-a="quit">Ke menu</button></div>
        </div></section>`),
      wait: el(`<section class="screen panel" hidden><div class="box narrow"><header><h2>Menyambung...</h2></header><p class="note">Mencari room di server.</p><button type="button" class="btn" data-a="quit">Batal</button></div></section>`),
    };
    for (const s of Object.values(this.s)) root.append(s);
    if (import.meta.env.VITE_SOLO) this.s.menu.querySelector('[data-a="online"]')!.remove();
    root.addEventListener('click', (e) => this.click(e));
    root.addEventListener('input', (e) => this.input(e));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.target as HTMLElement).dataset?.f === 'code') this.tryJoin();
    });
    window.addEventListener('keydown', (e) => {
      if ((this.current !== 'menu' && this.current !== 'garage') || (e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.cycle(-1);
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') this.cycle(1);
      else if (e.code === 'Enter' && this.current === 'menu' && (e.target as HTMLElement).tagName !== 'BUTTON') this.start('play');
    });
    this.refresh();
    if (!import.meta.env.VITE_SOLO) void this.probe();
  }

  show(s: Screen): void {
    if (this.current) this.s[this.current].hidden = true;
    const sub = (x: Screen): boolean => x === 'settings' || x === 'help' || x === 'online' || x === 'garage' || x === 'goals';
    if (sub(s) && this.current && !sub(this.current)) this.back = this.current;
    else if (sub(s) && !this.current) this.back = 'menu';
    this.current = s;
    if (s) this.s[s].hidden = false;
    if (s === 'online') { this.error(''); this.side(); }
    if (s === 'goals') this.goals();
    this.refresh();
  }
  error(msg: string, info = false): void {
    const e = this.s.online.querySelector('.err')!;
    e.textContent = msg;
    e.classList.toggle('info', info);
  }

  // ---------- server ----------

  /** Cek apakah halaman ini dibuka dari server Vigilate (bukan dari file atau hosting statis). */
  private async probe(): Promise<void> {
    try {
      const r = await fetch('./info', { cache: 'no-store' });
      const j = (await r.json()) as { game?: string; port: number; lan: string[] };
      if (j.game === 'vigilate') this.info = { port: j.port, lan: j.lan };
    } catch { this.info = null; }
    if (this.current === 'online') this.side();
  }
  get serverUrl(): string {
    if (this.info) return location.host;
    return this.set.server.trim().replace(/^(wss?|https?):\/\//, '').replace(/\/.*$/, '');
  }
  private side(): void {
    const box = this.s.online.querySelector<HTMLElement>('.side')!;
    box.textContent = '';
    if (!this.info) {
      box.append(el('<p class="note"><b>Butuh server.</b> Jalankan <b>Main Vigilate.bat</b> di PC, lalu buka alamat yang muncul. Atau isi alamat servernya di sini:</p>'));
      const i = el('<input type="text" data-f="server" placeholder="192.168.1.5:8080" autocomplete="off" spellcheck="false" aria-label="Alamat server" />') as HTMLInputElement;
      i.value = this.set.server;
      box.append(i);
      return;
    }
    const local = /^(localhost|127\.|\[?::1)/.test(location.hostname);
    const host = local && this.info.lan[0] ? `${this.info.lan[0]}:${this.info.port}` : location.host;
    const url = `${local ? 'http:' : location.protocol}//${host}`;
    const home = this.info.lan.length > 0;
    box.append(el(home ? '<p class="note"><b>Ajak teman:</b> sambungkan HP ke WiFi yang sama, lalu pindai kode ini.</p>' : '<p class="note"><b>Ajak teman dari mana saja:</b> pindai kode ini, atau bikin room lalu bagikan linknya dari menu jeda.</p>'));
    const q = qrcode(0, 'M');
    q.addData(url);
    q.make();
    const d = el('<div class="qr"></div>');
    d.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    box.append(d);
    const a = el('<div class="lan"></div>');
    a.textContent = host;
    box.append(a);
    if (local && this.info.lan.length > 1) {
      const n = el('<p class="note"></p>');
      n.textContent = `Kalau tidak bisa dibuka, coba ${this.info.lan.slice(1, 3).map((x) => `${x}:${this.info!.port}`).join(' atau ')}.`;
      box.append(n);
    }
  }

  // ---------- kejadian ----------

  private click(e: Event): void {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!t) return;
    const sg = t.closest<HTMLElement>('[data-seg]');
    if (sg) {
      const i = Number(t.dataset.i);
      const k = sg.dataset.seg as 'level' | 'quality' | 'style' | 'vibrate';
      if (k === 'vibrate') this.set.vibrate = i === 1;
      else this.set[k] = i;
      this.act.tap('tap');
      this.commit();
      return;
    }
    const a = t.dataset.a;
    if (!a) return;
    this.act.tap(a === 'back' || a === 'quit' ? 'back' : a === 'play' || a === 'waves' || a === 'again' || a === 'quick' || a === 'create' || a === 'buy' ? 'go' : 'tap');
    switch (a) {
      case 'play': case 'waves': this.start(a); break;
      case 'garage': if (this.current === 'result') this.act.quit(); this.show(a); break;
      case 'online': if (this.prog.locked(this.set.def)) return this.nope(); this.show(a); break;
      case 'help': case 'settings': case 'goals': this.show(a); break;
      case 'buy': if (this.prog.buy(this.set.def, t.dataset.k as (typeof LINES)[number]['key'])) { this.act.upgraded(); this.refresh(); } break;
      case 'back': this.show(this.back); break;
      case 'prev': this.cycle(-1); break;
      case 'nextv': this.cycle(1); break;
      case 'quick': this.go({ mode: 'quick' }); break;
      case 'create': this.go({ mode: 'create', level: this.set.level }); break;
      case 'join': this.tryJoin(); break;
      case 'resume': this.act.resume(); break;
      case 'share': void this.share(); break;
      case 'quit': this.act.quit(); break;
      case 'again': this.act.again(); break;
      default:
    }
  }
  private start(a: 'play' | 'waves'): void {
    if (this.prog.locked(this.set.def)) return this.nope();
    if (a === 'play') this.act.play(); else this.act.waves();
  }
  /** Kendaraan terkunci dipakai main: goyangkan petunjuk cara membukanya. */
  private nope(): void {
    const b = this.s.menu.querySelector<HTMLElement>('.lockbox')!;
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
  }
  private goals(): void {
    const ul = this.s.goals.querySelector('.goals')!, sv = this.prog.save;
    ul.textContent = '';
    for (const c of CHALLENGES) {
      const done = sv.done.includes(c.id), n = Math.min(c.goal, sv.stats[c.stat]);
      const prize = c.unlock !== undefined ? `${num(c.prize)} + ${done ? VEHICLES[c.unlock].name : 'kendaraan rahasia'}` : num(c.prize);
      ul.append(el(`<li class="${done ? 'done' : ''}"><div><b>${c.name}</b><span>${c.what}</span></div><em>${ICON.gear}${prize}</em><i class="meter"><u style="transform:scaleX(${done ? 1 : n / c.goal})"></u></i><small>${done ? ICON.tick : `${num(n)}/${num(c.goal)}`}</small></li>`));
    }
  }
  private tryJoin(): void {
    const code = this.s.online.querySelector<HTMLInputElement>('[data-f="code"]')!.value.trim().toUpperCase();
    if (!/^[A-Z]{4}$/.test(code)) return this.error('Kode room terdiri dari 4 huruf.');
    this.go({ mode: 'join', code });
  }
  private go(j: JoinMode): void {
    if (!this.serverUrl) return this.error('Isi dulu alamat servernya.');
    this.act.online(j, this.serverUrl);
  }
  private input(e: Event): void {
    const t = e.target as HTMLInputElement;
    const f = t.dataset.f;
    if (f === 'name') this.set.name = t.value.slice(0, 14);
    else if (f === 'server') this.set.server = t.value;
    else if (f === 'volume') this.set.volume = Number(t.value);
    else if (f === 'music') this.set.music = Number(t.value);
    else return;
    this.commit(t);
  }
  private cycle(d: number): void {
    this.set.def = (this.set.def + d + VEHICLES.length) % VEHICLES.length;
    this.act.pick(this.set.def);
    this.commit();
  }
  private commit(skip?: HTMLInputElement): void {
    saveSettings(this.set);
    this.refresh(skip);
    this.act.changed();
  }

  refresh(skip?: HTMLInputElement): void {
    const d = VEHICLES[this.set.def], pr = this.prog, lock = pr.locked(this.set.def), key = pr.keyOf(this.set.def);
    const c = this.s.menu.querySelector<HTMLElement>('.card')!, gr = this.s.garage;
    this.root.querySelectorAll('.purse b').forEach((b) => (b.textContent = num(pr.save.scrap)));
    this.root.querySelectorAll<HTMLElement>('.dot').forEach((i) => (i.hidden = !VEHICLES.some((_, k) => pr.canBuy(k))));
    c.classList.toggle('locked', lock);
    gr.classList.toggle('locked', lock);
    for (const b of this.root.querySelectorAll<HTMLElement>('.lockbox')) {
      b.hidden = !lock;
      if (!lock || !key) continue;
      const n = Math.min(key.goal, pr.save.stats[key.stat]);
      b.querySelector('b')!.textContent = key.what;
      b.querySelector('span')!.textContent = `${n} dari ${key.goal}`;
      b.querySelector<HTMLElement>('.meter u')!.style.transform = `scaleX(${n / key.goal})`;
    }
    gr.querySelector('h3')!.textContent = lock ? 'Rahasia' : d.name;
    gr.querySelector('.driver')!.textContent = lock ? 'belum terbuka' : d.driver;
    const kit = pr.kit(this.set.def);
    for (const r of gr.querySelectorAll<HTMLElement>('.up')) {
      const k = r.dataset.k as (typeof LINES)[number]['key'], p = pr.price(this.set.def, k), b = r.querySelector('button')!;
      r.querySelectorAll('.pips u').forEach((u, i) => u.classList.toggle('on', i < kit[k]));
      b.innerHTML = p === null ? 'Penuh' : `${ICON.gear}${num(p)}`;
      b.disabled = p === null || p > pr.save.scrap;
      b.setAttribute('aria-label', p === null ? 'Sudah penuh' : `Naikkan seharga ${p} rongsokan`);
    }
    c.querySelector('h2')!.textContent = lock ? 'Rahasia' : d.name;
    c.querySelector('.driver')!.textContent = lock ? 'belum terbuka' : d.driver;
    c.querySelector('.blurb')!.textContent = lock ? 'Katanya ada di garasi ujung gang. Selesaikan tantangannya dulu.' : d.blurb;
    c.querySelector('.jr b')!.textContent = d.specialName;
    c.querySelector('.jr span')!.textContent = d.specialHint;
    [d.stats.speed, d.stats.armor, d.stats.power].forEach((n, i) => c.querySelectorAll('.stat')[i].querySelectorAll('u').forEach((u, k) => u.classList.toggle('on', k < n)));
    const val: Record<string, number> = { level: this.set.level, quality: this.set.quality, style: this.set.style, vibrate: Number(this.set.vibrate) };
    this.root.querySelectorAll<HTMLElement>('[data-seg]').forEach((g) => g.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === val[g.dataset.seg!]))));
    this.root.querySelectorAll<HTMLInputElement>('[data-f]').forEach((i) => {
      if (i === skip) return;
      if (i.dataset.f === 'name') i.value = this.set.name;
      if (i.dataset.f === 'volume') i.value = String(this.set.volume);
      if (i.dataset.f === 'music') i.value = String(this.set.music);
    });
  }

  /** Link yang langsung membuka layar gabung dengan kode room terisi. */
  private link(room: string): string {
    const local = /^(localhost|127\.|\[?::1)/.test(location.hostname), lan = local ? this.info?.lan[0] : undefined;
    return `${lan ? `http://${lan}:${this.info!.port}/` : location.origin + location.pathname}?room=${room}`;
  }
  private async share(): Promise<void> {
    const url = this.link(this.room), note = this.s.pause.querySelector('.room')!;
    try {
      if (navigator.share) await navigator.share({ title: 'Vigilate', text: `Ayo ribut di jalan. Kode room: ${this.room}`, url });
      else { await navigator.clipboard.writeText(url); note.textContent = `Link disalin: ${url}`; }
    } catch (e) {
      // dibatalkan pemain: diam saja. Ditolak browser: tampilkan supaya bisa disalin sendiri
      if ((e as Error).name !== 'AbortError') note.textContent = `Kirim link ini ke temanmu: ${url}`;
    }
  }
  /** Dibuka lewat link ajakan: kode sudah terisi, tinggal nama dan gabung. */
  invite(code: string): void {
    const c = code.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4), f = this.s.online.querySelector<HTMLInputElement>('[data-f="code"]')!;
    f.value = c;
    if (c.length === 4) this.error(`Kamu diajak ke room ${c}. Isi nama, lalu tekan Gabung.`, true);
  }

  private room = '';
  pause(room: string, ping = 0): void {
    this.room = room;
    this.s.pause.querySelector<HTMLElement>('[data-a="share"]')!.hidden = !room;
    this.s.pause.querySelector('.room')!.textContent = room ? `Room ${room}${ping ? `, ping ${ping} ms` : ''}. Game online tetap jalan selama kamu di sini.` : '';
    this.show('pause');
  }
  /** Rincian rongsokan yang didapat, lalu tantangan yang baru selesai. */
  private pay(p: Payout): void {
    const box = this.s.result.querySelector('.pay')!;
    box.textContent = '';
    box.append(el(`<div class="sum">${p.lines.map((l) => `<span>${l.label}<b>+${num(l.n)}</b></span>`).join('')}<em>${ICON.gear}${num(this.prog.save.scrap)}</em></div>`));
    for (const c of p.fresh) box.append(el(`<div class="won">${ICON.tick}<b>${c.name}</b><span>+${num(c.prize)}${c.unlock !== undefined ? `, ${VEHICLES[c.unlock].name} terbuka!` : ''}</span></div>`));
  }
  waveResult(wave: number, kills: number, best: number, p: Payout): void {
    const s = this.s.result;
    s.querySelector('h2')!.textContent = `Tumbang di gelombang ${wave}`;
    s.querySelector('table')!.hidden = true;
    s.querySelector('.next')!.textContent = `${kills} musuh hancur. ${p.record ? 'Rekor baru!' : `Rekormu gelombang ${Math.max(best, wave)}.`}`;
    s.querySelector<HTMLElement>('[data-a="again"]')!.hidden = false;
    this.pay(p);
    this.show('result');
  }
  result(w: World, id: number, online: boolean, p: Payout): void {
    const r = w.ranking();
    const pos = r.findIndex((v) => v.id === id) + 1;
    const s = this.s.result;
    s.querySelector('table')!.hidden = false;
    this.pay(p);
    s.querySelector('h2')!.textContent = pos === 1 ? 'Kamu juaranya!' : pos === 2 ? 'Nyaris juara' : `Peringkat ${pos}`;
    const b = s.querySelector('tbody')!;
    b.textContent = '';
    r.forEach((v, i) => {
      const tr = document.createElement('tr');
      if (v.id === id) tr.className = 'me';
      const cells = [String(i + 1), v.name, String(v.kills), String(v.deaths)].map((t) => { const td = document.createElement('td'); td.textContent = t; return td; });
      const sm = document.createElement('small');
      sm.textContent = v.def.name;
      cells[1].append(sm);
      tr.append(...cells);
      b.append(tr);
    });
    s.querySelector<HTMLElement>('[data-a="again"]')!.hidden = online;
    s.querySelector('.next')!.textContent = online ? 'Ronde berikutnya mulai otomatis.' : '';
    this.show('result');
  }
}
