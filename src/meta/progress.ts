import type { Kit } from '../core/defs';
import { CAUSE, COMMON, NO_KIT, VEHICLES } from '../core/defs';

// Progres pemain: rongsokan, upgrade, tantangan, dan rekor. Tersimpan di perangkat, tidak pernah dikirim ke server.

export const LINES = [
  { key: 'engine', name: 'Mesin', gain: 'laju dan tarikan' },
  { key: 'body', name: 'Bodi', gain: 'ketahanan' },
  { key: 'gun', name: 'Senjata', gain: 'kerusakan dan peluru' },
  { key: 'jurus', name: 'Jurus', gain: 'isi meter lebih cepat' },
] as const satisfies readonly { key: keyof Kit; name: string; gain: string }[];
export const PRICE = [120, 300, 650] as const;
export const MAX_LEVEL = PRICE.length;

export interface Stats {
  kills: number; matches: number; wins: number; winsHard: number; ram: number; boom: number; jurus: number; scrap: number; bosses: number; wave: number; lapak: number; box: number;
}
export interface Save { v: 1; scrap: number; kits: Record<string, Kit>; done: string[]; stats: Stats }

export interface Challenge { id: string; name: string; what: string; stat: keyof Stats; goal: number; prize: number; unlock?: number }
/** Urutan di sini = urutan di layar. unlock = nomor kendaraan rahasia yang dibuka. */
export const CHALLENGES: readonly Challenge[] = [
  { id: 'penumpang', name: 'Penumpang pertama', what: 'Hancurkan 10 musuh', stat: 'kills', goal: 10, prize: 100 },
  { id: 'setoran', name: 'Setoran penuh', what: 'Menang 1 kali', stat: 'wins', goal: 1, prize: 150 },
  { id: 'banting', name: 'Tahan banting', what: 'Capai gelombang 5 di Bertahan', stat: 'wave', goal: 5, prize: 150, unlock: 5 },
  { id: 'seruduk', name: 'Tukang seruduk', what: 'Hancurkan 8 musuh dengan menabrak', stat: 'ram', goal: 8, prize: 200 },
  { id: 'rokok', name: 'Dilarang merokok', what: 'Hancurkan 5 musuh lewat pompa, drum, atau tangki', stat: 'boom', goal: 5, prize: 200 },
  { id: 'gantirugi', name: 'Ganti rugi', what: 'Tabrak 25 lapak, warung, atau gerobak', stat: 'lapak', goal: 25, prize: 150 },
  { id: 'langganan', name: 'Langganan juara', what: 'Menang 3 kali', stat: 'wins', goal: 3, prize: 250, unlock: 6 },
  { id: 'pamungkas', name: 'Jurus pamungkas', what: 'Hancurkan 20 musuh dengan jurus', stat: 'jurus', goal: 20, prize: 250 },
  { id: 'bajak', name: 'Paket nyasar', what: 'Jebol 6 mobil box', stat: 'box', goal: 6, prize: 250 },
  { id: 'pemulung', name: 'Raja pemulung', what: 'Pungut 800 rongsokan di jalan', stat: 'scrap', goal: 800, prize: 300 },
  { id: 'bos', name: 'Pembasmi juragan', what: 'Kalahkan 3 bos di Bertahan', stat: 'bosses', goal: 3, prize: 400 },
  { id: 'begadang', name: 'Begadang', what: 'Capai gelombang 10 di Bertahan', stat: 'wave', goal: 10, prize: 500 },
  { id: 'rajatrayek', name: 'Raja trayek', what: 'Menang di tingkat Ganas', stat: 'winsHard', goal: 1, prize: 500 },
  { id: 'veteran', name: 'Veteran aspal', what: 'Hancurkan 200 musuh', stat: 'kills', goal: 200, prize: 800 },
];

const KEY = 'vigilate-simpan';
const fresh = (): Save => ({ v: 1, scrap: 0, kits: {}, done: [], stats: { kills: 0, matches: 0, wins: 0, winsHard: 0, ram: 0, boom: 0, jurus: 0, scrap: 0, bosses: 0, wave: 0, lapak: 0, box: 0 } });
const int = (v: unknown, max = 1e7): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0);

/** Baca simpanan apa pun bentuknya; yang rusak diabaikan, yang benar dipertahankan. */
export function parseSave(text: string | null): Save {
  const s = fresh();
  try {
    const r = JSON.parse(text ?? '{}') as Partial<Save>;
    s.scrap = int(r.scrap);
    for (const k of Object.keys(s.stats) as (keyof Stats)[]) s.stats[k] = int(r.stats?.[k]);
    for (const i of VEHICLES.keys()) { const k = r.kits?.[i]; if (k) s.kits[i] = { engine: int(k.engine, MAX_LEVEL), body: int(k.body, MAX_LEVEL), gun: int(k.gun, MAX_LEVEL), jurus: int(k.jurus, MAX_LEVEL) }; }
    if (Array.isArray(r.done)) s.done = CHALLENGES.map((c) => c.id).filter((id) => r.done!.includes(id));
  } catch { /* simpanan rusak: mulai baru */ }
  return s;
}

/** Hasil satu pertandingan untuk layar penutup. */
export interface Payout { picked: number; bonus: number; lines: { label: string; n: number }[]; fresh: Challenge[]; record: boolean }

export class Progress {
  save: Save;
  /** Rongsokan yang dipungut dalam pertandingan berjalan */
  picked = 0;
  /** Tantangan yang baru selesai, untuk diumumkan saat bermain */
  onDone: ((c: Challenge) => void) | null = null;
  private news: Challenge[] = [];

  constructor() {
    let t: string | null = null;
    try { t = localStorage.getItem(KEY); } catch { /* penyimpanan diblokir */ }
    this.save = parseSave(t);
  }
  store(): void {
    try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* main tanpa simpanan */ }
  }

  kit(def: number): Kit { return this.save.kits[def] ?? NO_KIT; }
  locked(def: number): boolean { return def >= COMMON && !this.save.done.some((id) => CHALLENGES.find((c) => c.id === id)?.unlock === def); }
  keyOf(def: number): Challenge | undefined { return CHALLENGES.find((c) => c.unlock === def); }
  price(def: number, line: keyof Kit): number | null { return PRICE[this.kit(def)[line]] ?? null; }
  /** Ada upgrade yang sudah terjangkau untuk kendaraan ini. */
  canBuy(def: number): boolean { return !this.locked(def) && LINES.some((l) => { const p = this.price(def, l.key); return p !== null && p <= this.save.scrap; }); }

  buy(def: number, line: keyof Kit): boolean {
    const p = this.price(def, line);
    if (p === null || p > this.save.scrap || this.locked(def)) return false;
    this.save.scrap -= p;
    this.save.kits[def] = { ...this.kit(def), [line]: this.kit(def)[line] + 1 };
    this.store();
    return true;
  }

  begin(): void { this.picked = 0; this.news = []; }
  pick(n: number): void { this.picked += n; this.save.scrap += n; this.bump('scrap', n); }
  kill(cause: number, boss: boolean): void {
    this.bump('kills', 1);
    if (cause === CAUSE.ram) this.bump('ram', 1);
    else if (cause === CAUSE.boom) this.bump('boom', 1);
    else if (cause === CAUSE.special) this.bump('jurus', 1);
    if (boss) this.bump('bosses', 1);
  }
  lapak(): void { this.bump('lapak', 1); }
  box(): void { this.bump('box', 1); }
  wave(n: number): void { if (n > this.save.stats.wave) this.bump('wave', n - this.save.stats.wave); }

  private bump(k: keyof Stats, n: number): void {
    const s = this.save;
    s.stats[k] += n;
    for (const c of CHALLENGES) {
      if (c.stat !== k || s.stats[k] < c.goal || s.done.includes(c.id)) continue;
      s.done.push(c.id);
      s.scrap += c.prize;
      this.news.push(c);
      this.store();
      this.onDone?.(c);
    }
  }

  /** Tutup duel: bonus dari peringkat, poin, dan tingkat kesulitan. */
  endDuel(o: { rank: number; kills: number; level: number; online: boolean }): Payout {
    const mul = o.online ? 1.5 : [1, 1.5, 2][o.level];
    const place = Math.round([80, 45, 25, 10, 5, 0][o.rank - 1] * mul), kills = Math.round(o.kills * 8 * mul);
    this.bump('matches', 1);
    if (o.rank === 1) { this.bump('wins', 1); if (o.level === 2 && !o.online) this.bump('winsHard', 1); }
    return this.close([{ label: o.rank === 1 ? 'Juara' : `Peringkat ${o.rank}`, n: place }, { label: `${o.kills} poin`, n: kills }], false);
  }
  /** Tutup Bertahan: bonus makin besar di gelombang tinggi. best = rekor sebelum pertandingan ini. */
  endWaves(o: { wave: number; kills: number; level: number; best: number }): Payout {
    const mul = [1, 1.5, 2][o.level], w = Math.round(((o.wave * (o.wave + 1)) / 2) * 7 * mul), kills = Math.round(o.kills * 4 * mul);
    this.bump('matches', 1);
    return this.close([{ label: `Gelombang ${o.wave}`, n: w }, { label: `${o.kills} musuh`, n: kills }], o.wave > o.best);
  }
  private close(lines: { label: string; n: number }[], record: boolean): Payout {
    const bonus = lines.reduce((s, l) => s + l.n, 0);
    this.save.scrap += bonus;
    this.store();
    return { picked: this.picked, bonus, lines: [...(this.picked ? [{ label: 'Dipungut', n: this.picked }] : []), ...lines], fresh: this.news, record };
  }
}
