import qrcode from 'qrcode-generator';
import { DIFFICULTY, VEHICLES } from '../core/defs';
import type { World } from '../core/world';
import type { JoinMode } from '../net/session';
import { ICON } from './icons';

export interface Settings {
  name: string;
  def: number;
  level: number;
  retro: boolean;
  shadow: boolean;
  volume: number;
  vibrate: boolean;
  server: string;
}
const KEY = 'vigilate-1';
export function loadSettings(touch: boolean): Settings {
  const d: Settings = { name: '', def: 0, level: 1, retro: true, shadow: !touch, volume: 0.8, vibrate: true, server: '' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>;
    for (const k of Object.keys(d) as (keyof Settings)[]) if (typeof s[k] === typeof d[k]) (d[k] as unknown) = s[k];
  } catch { /* penyimpanan diblokir: pakai bawaan */ }
  d.def = Math.max(0, Math.min(VEHICLES.length - 1, d.def | 0));
  d.level = Math.max(0, Math.min(DIFFICULTY.length - 1, d.level | 0));
  return d;
}
export function saveSettings(s: Settings): void {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* abaikan */ }
}

export interface MenuActions {
  play(): void;
  online(join: JoinMode, server: string): void;
  pick(def: number): void;
  changed(): void;
  resume(): void;
  quit(): void;
  again(): void;
  tap(kind: 'tap' | 'back' | 'go'): void;
  askPause(): void;
}
type Screen = 'menu' | 'online' | 'help' | 'settings' | 'pause' | 'result' | 'wait' | null;

const el = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
const seg = (name: string, items: readonly string[]): string => `<div class="seg" role="group" data-seg="${name}">${items.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('')}</div>`;

export class Menu {
  current: Screen = null;
  private back: Screen = 'menu';
  private s: Record<Exclude<Screen, null>, HTMLElement>;
  private info: { port: number; lan: string[] } | null = null;

  constructor(private root: HTMLElement, private set: Settings, private act: MenuActions) {
    this.s = {
      menu: el(`<section class="screen menu" hidden>
        <div class="logo"><h1>Vigilate</h1><p>Rebutan trayek, rebutan nyawa.</p></div>
        <div class="acts">
          ${seg('level', DIFFICULTY.map((d) => d.name))}
          <button type="button" class="btn main" data-a="play">Lawan bot</button>
          <button type="button" class="btn" data-a="online">Main online</button>
          <div class="row"><button type="button" class="btn small" data-a="help">Cara main</button><button type="button" class="btn small" data-a="settings">Setelan</button></div>
        </div>
        <div class="card">
          <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${ICON.prev}</button><div><h2></h2><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${ICON.next}</button></div>
          <p class="blurb"></p>
          ${['Laju', 'Bodi', 'Jurus'].map((t) => `<div class="stat"><span>${t}</span><i>${'<u></u>'.repeat(5)}</i></div>`).join('')}
          <div class="jr">${ICON.special}<div><b></b><span></span></div></div>
        </div></section>`),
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
        <p>Hancurkan kendaraan lain. Yang pertama dapat 10 poin menang, atau yang poinnya terbanyak saat 5 menit habis.</p>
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
            <p><b>Pompa bensin dan drum merah</b> meledak. Pancing musuh ke sana.</p>
            <p><b>Meter jurus</b> terisi pelan-pelan, lebih cepat kalau kamu melukai musuh.</p>
            <p>Gamepad juga bisa: RT gas, LT rem, A senapan, X senjata, Y jurus, LB turbo.</p>
          </div>
        </div></div></section>`),
      settings: el(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Setelan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <label class="opt"><span>Nama</span><input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" /></label>
        <div class="opt"><span>Gambar</span>${seg('retro', ['Tajam', 'Retro'])}</div>
        <div class="opt"><span>Bayangan</span>${seg('shadow', ['Ringan', 'Penuh'])}</div>
        <div class="opt"><span>Getar HP</span>${seg('vibrate', ['Mati', 'Nyala'])}</div>
        <label class="opt"><span>Suara</span><input type="range" min="0" max="1" step="0.05" data-f="volume" /></label>
        </div></section>`),
      pause: el(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Ngopi dulu</h2></header><p class="note room"></p>
        <div class="stack"><button type="button" class="btn main" data-a="resume">Lanjut</button><button type="button" class="btn" data-a="settings">Setelan</button><button type="button" class="btn" data-a="help">Cara main</button><button type="button" class="btn" data-a="quit">Keluar ke menu</button></div>
        </div></section>`),
      result: el(`<section class="screen panel" hidden><div class="box">
        <header><h2></h2></header><table><thead><tr><th></th><th>Sopir</th><th>Poin</th><th>Ringsek</th></tr></thead><tbody></tbody></table>
        <p class="note next"></p>
        <div class="two"><button type="button" class="btn main" data-a="again">Main lagi</button><button type="button" class="btn" data-a="quit">Ke menu</button></div>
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
      if (this.current !== 'menu' || (e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.cycle(-1);
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') this.cycle(1);
      else if (e.code === 'Enter' && (e.target as HTMLElement).tagName !== 'BUTTON') this.act.play();
    });
    this.refresh();
    if (!import.meta.env.VITE_SOLO) void this.probe();
  }

  show(s: Screen): void {
    if (this.current) this.s[this.current].hidden = true;
    if ((s === 'settings' || s === 'help' || s === 'online') && this.current && this.current !== 'settings' && this.current !== 'help') this.back = this.current === 'online' ? 'menu' : this.current;
    this.current = s;
    if (s) this.s[s].hidden = false;
    if (s === 'online') { this.error(''); this.side(); }
    this.refresh();
  }
  error(msg: string): void {
    this.s.online.querySelector('.err')!.textContent = msg;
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
    box.append(el('<p class="note"><b>Ajak teman:</b> sambungkan HP ke WiFi yang sama, lalu pindai kode ini.</p>'));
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
      const k = sg.dataset.seg as 'level' | 'retro' | 'shadow' | 'vibrate';
      if (k === 'level') this.set.level = i;
      else this.set[k] = i === 1;
      this.act.tap('tap');
      this.commit();
      return;
    }
    const a = t.dataset.a;
    if (!a) return;
    this.act.tap(a === 'back' || a === 'quit' ? 'back' : a === 'play' || a === 'again' || a === 'quick' || a === 'create' ? 'go' : 'tap');
    switch (a) {
      case 'play': this.act.play(); break;
      case 'online': case 'help': case 'settings': this.show(a); break;
      case 'back': this.show(this.back); break;
      case 'prev': this.cycle(-1); break;
      case 'nextv': this.cycle(1); break;
      case 'quick': this.go({ mode: 'quick' }); break;
      case 'create': this.go({ mode: 'create', level: this.set.level }); break;
      case 'join': this.tryJoin(); break;
      case 'resume': this.act.resume(); break;
      case 'quit': this.act.quit(); break;
      case 'again': this.act.again(); break;
      default:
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

  private refresh(skip?: HTMLInputElement): void {
    const d = VEHICLES[this.set.def];
    const c = this.s.menu.querySelector('.card')!;
    c.querySelector('h2')!.textContent = d.name;
    c.querySelector('.driver')!.textContent = d.driver;
    c.querySelector('.blurb')!.textContent = d.blurb;
    c.querySelector('.jr b')!.textContent = d.specialName;
    c.querySelector('.jr span')!.textContent = d.specialHint;
    [d.stats.speed, d.stats.armor, d.stats.power].forEach((n, i) => c.querySelectorAll('.stat')[i].querySelectorAll('u').forEach((u, k) => u.classList.toggle('on', k < n)));
    const val: Record<string, number> = { level: this.set.level, retro: Number(this.set.retro), shadow: Number(this.set.shadow), vibrate: Number(this.set.vibrate) };
    this.root.querySelectorAll<HTMLElement>('[data-seg]').forEach((g) => g.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === val[g.dataset.seg!]))));
    this.root.querySelectorAll<HTMLInputElement>('[data-f]').forEach((i) => {
      if (i === skip) return;
      if (i.dataset.f === 'name') i.value = this.set.name;
      if (i.dataset.f === 'volume') i.value = String(this.set.volume);
    });
  }

  pause(room: string): void {
    this.s.pause.querySelector('.room')!.textContent = room ? `Room ${room}. Game online tetap jalan selama kamu di sini.` : '';
    this.show('pause');
  }
  result(w: World, id: number, online: boolean): void {
    const r = w.ranking();
    const pos = r.findIndex((v) => v.id === id) + 1;
    const s = this.s.result;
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
