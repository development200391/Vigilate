// Semua angka keseimbangan game ada di sini. Ubah file ini untuk menyetel rasa game.

export const MAX_PLAYERS = 6;
export const DT = 1 / 60;

export const RULES = {
  gravity: 20,
  countdown: 3.5,
  matchTime: 300,
  killGoal: 10,
  endTime: 12,
  respawn: 3,
  spawnShield: 2.5,
  gunRange: 75,
  gunDamage: 1.7,
  gunInterval: 0.1,
  gunCone: 0.24,
  gunHeat: 0.042,
  gunCool: 0.24,
  pickupRespawn: 12,
  repair: 35,
  specialPerSec: 3.2,
  specialPerDamage: 0.7,
  turboDrain: 30,
  turboRegen: 11,
} as const;

export const WEAPON = { rocket: 0, homing: 1, mine: 2 } as const;
export const WEAPONS = [
  { name: 'Roket petasan', short: 'Roket', pickup: 5, max: 15, start: 3, cooldown: 0.45 },
  { name: 'Petasan kejar', short: 'Kejar', pickup: 3, max: 9, start: 1, cooldown: 0.7 },
  { name: 'Tabung melon', short: 'Ranjau', pickup: 3, max: 9, start: 1, cooldown: 0.6 },
] as const;

export const PICKUP = { rocket: 0, homing: 1, mine: 2, repair: 3, turbo: 4 } as const;
export const PICKUP_NAMES = ['Roket petasan', 'Petasan kejar', 'Tabung melon', 'Servis bengkel', 'Jamu kuat'];

export const PROJ = { rocket: 0, homing: 1, mine: 2, tire: 3, barrel: 4, durian: 5, smoke: 6, scrap: 7, rooster: 8 } as const;
/** Penyebab hancurnya kendaraan; dikirim di EV.kill untuk teks dan tantangan. */
export const CAUSE = { none: 0, gun: 1, ram: 2, rocket: 3, homing: 4, mine: 5, special: 6, boom: 7, crash: 8 } as const;

export type SpecialKind = 'tire' | 'smoke' | 'barrels' | 'telolet' | 'durian' | 'rooster' | 'vortex';

export interface VehicleDef {
  name: string;
  driver: string;
  blurb: string;
  special: SpecialKind;
  specialName: string;
  specialHint: string;
  mass: number;
  hp: number;
  accel: number;
  maxSpeed: number;
  turn: number;
  grip: number;
  /** Setengah ukuran bodi: lebar, tinggi, panjang */
  hw: number;
  hh: number;
  hl: number;
  /** Tinggi titik pusat dari tanah saat diam */
  ride: number;
  wheelR: number;
  wheelX: number;
  wheelF: number;
  wheelB: number;
  pitch: number;
  stats: { speed: number; armor: number; power: number };
  /** Pengali dari upgrade atau bos; 1 = standar */
  dmg: number;
  charge: number;
  /** Amunisi tambahan saat muncul */
  ammo: number;
  /** Ukuran tampilan; bos lebih besar */
  scale: number;
}
type BaseDef = Omit<VehicleDef, 'dmg' | 'charge' | 'ammo' | 'scale'>;

const BASE: readonly BaseDef[] = [
  {
    name: 'Angkot', driver: 'Bang Jali',
    blurb: 'Serba bisa. Ngetem di mana saja, nyerang dari mana saja.',
    special: 'tire', specialName: 'Ban serep', specialHint: 'Ban menggelinding mengejar musuh',
    mass: 1.5, hp: 123, accel: 19, maxSpeed: 31, turn: 2.35, grip: 6.5,
    hw: 0.95, hh: 0.95, hl: 2.1, ride: 1.05, wheelR: 0.38, wheelX: 0.82, wheelF: 1.3, wheelB: -1.3,
    pitch: 1, stats: { speed: 3, armor: 3, power: 3 },
  },
  {
    name: 'Bajaj', driver: 'Mpok Siti',
    blurb: 'Kecil dan lincah. Beloknya cuma dia dan Tuhan yang tahu.',
    special: 'smoke', specialName: 'Asap knalpot', specialHint: 'Jejak asap yang melukai dan memperlambat',
    mass: 0.8, hp: 114, accel: 25, maxSpeed: 36, turn: 3, grip: 7.5,
    hw: 0.72, hh: 0.88, hl: 1.4, ride: 0.98, wheelR: 0.3, wheelX: 0.6, wheelF: 0.95, wheelB: -0.85,
    pitch: 1.55, stats: { speed: 5, armor: 1, power: 3 },
  },
  {
    name: 'Truk oleng', driver: 'Cak Ndut',
    blurb: 'Berat dan bandel. Muatannya sering jatuh ke muka orang.',
    special: 'barrels', specialName: 'Muatan tumpah', specialHint: 'Menjatuhkan drum peledak ke belakang',
    mass: 3.1, hp: 134, accel: 15, maxSpeed: 27.5, turn: 1.95, grip: 5.2,
    hw: 1.25, hh: 1.45, hl: 3.5, ride: 1.5, wheelR: 0.52, wheelX: 1.06, wheelF: 2.25, wheelB: -2,
    pitch: 0.68, stats: { speed: 2, armor: 4, power: 5 },
  },
  {
    name: 'Bus malam', driver: 'Uda Rizal',
    blurb: 'Raja jalur lintas. Sekali klakson, satu kampung minggir.',
    special: 'telolet', specialName: 'Klakson telolet', specialHint: 'Gelombang suara yang melempar musuh di sekitar',
    mass: 3.6, hp: 133, accel: 14, maxSpeed: 29, turn: 1.75, grip: 5.6,
    hw: 1.3, hh: 1.5, hl: 4.5, ride: 1.55, wheelR: 0.52, wheelX: 1.1, wheelF: 3, wheelB: -2.6,
    pitch: 0.6, stats: { speed: 2, armor: 5, power: 3 },
  },
  {
    name: 'Pikap sayur', driver: 'Kang Dadang',
    blurb: 'Berangkat subuh bawa durian, pulang bawa kemenangan.',
    special: 'durian', specialName: 'Hujan durian', specialHint: 'Lima durian jatuh di sekitar target',
    mass: 1.8, hp: 143, accel: 20, maxSpeed: 32.5, turn: 2.25, grip: 5.9,
    hw: 0.95, hh: 0.9, hl: 2.35, ride: 1, wheelR: 0.4, wheelX: 0.84, wheelF: 1.5, wheelB: -1.4,
    pitch: 0.9, stats: { speed: 4, armor: 3, power: 4 },
  },
  // --- kendaraan rahasia, dibuka lewat tantangan ---
  {
    name: 'Bentor', driver: 'Mbah Karto',
    blurb: 'Becak pakai mesin motor. Kandang ayamnya ikut dibawa perang.',
    special: 'rooster', specialName: 'Ayam jago', specialHint: 'Tiga ayam aduan mengejar musuh masing-masing',
    mass: 0.95, hp: 110, accel: 24, maxSpeed: 35, turn: 2.8, grip: 7,
    hw: 0.78, hh: 0.86, hl: 1.7, ride: 0.98, wheelR: 0.38, wheelX: 0.68, wheelF: 1.05, wheelB: -1.2,
    pitch: 1.35, stats: { speed: 5, armor: 2, power: 4 },
  },
  {
    name: 'Odong-odong', driver: 'Teh Ninih',
    blurb: 'Lagunya bikin anak senang, putarannya bikin lawan muntah.',
    special: 'vortex', specialName: 'Komidi putar', specialHint: 'Menyedot musuh sekitar, memutar, lalu melempar',
    mass: 2.3, hp: 128, accel: 17.5, maxSpeed: 30, turn: 2.1, grip: 5.8,
    hw: 1.08, hh: 1.25, hl: 2.7, ride: 1.3, wheelR: 0.42, wheelX: 0.92, wheelF: 1.75, wheelB: -1.6,
    pitch: 0.8, stats: { speed: 3, armor: 4, power: 5 },
  },
];
export const VEHICLES: readonly VehicleDef[] = BASE.map((d) => ({ ...d, dmg: 1, charge: 1, ammo: 0, scale: 1 }));
/** Lima pertama selalu terbuka; sisanya kendaraan rahasia. */
export const COMMON = 5;

/** Tingkat upgrade per kendaraan, 0-3. Hanya dipakai di luar mode online. */
export interface Kit { engine: number; body: number; gun: number; jurus: number }
export const NO_KIT: Kit = { engine: 0, body: 0, gun: 0, jurus: 0 };
export const KIT_STEP = { accel: 0.06, speed: 0.035, hp: 0.1, dmg: 0.08, charge: 0.15, ammo: 1 } as const;

/** Turunan definisi kendaraan: hasil upgrade pemain, atau musuh yang dilemahkan, dikuatkan, dan dibesarkan. */
export function tune(d: VehicleDef, o: { kit?: Kit; hp?: number; dmg?: number; scale?: number }): VehicleDef {
  const k = o.kit ?? NO_KIT, s = o.scale ?? 1;
  return {
    ...d,
    hp: Math.round(d.hp * (1 + k.body * KIT_STEP.hp) * (o.hp ?? 1)),
    accel: d.accel * (1 + k.engine * KIT_STEP.accel),
    maxSpeed: d.maxSpeed * (1 + k.engine * KIT_STEP.speed),
    dmg: (1 + k.gun * KIT_STEP.dmg) * (o.dmg ?? 1),
    charge: 1 + k.jurus * KIT_STEP.charge,
    ammo: k.gun * KIT_STEP.ammo,
    mass: d.mass * s * s,
    hw: d.hw * s, hh: d.hh * s, hl: d.hl * s, ride: d.ride * s,
    wheelR: d.wheelR * s, wheelX: d.wheelX * s, wheelF: d.wheelF * s, wheelB: d.wheelB * s,
    scale: s,
  };
}

/** Aturan rongsokan dan mode Bertahan. */
export const SCRAP = { value: 5, drop: 4, bossDrop: 10, ttl: 18, pull: 7 } as const;
export const WAVE = { lives: 3, first: 3, rest: 7, boss: 5, maxFoes: 5, respawn: 3 } as const;

export const BTN = { gun: 1, fire: 2, special: 4, turbo: 8, handbrake: 16, horn: 32 } as const;

export interface InputCmd {
  steer: number; // -1 kiri .. 1 kanan
  throttle: number; // -1 mundur .. 1 maju
  btn: number;
  weapon: number;
}

export const emptyCmd = (): InputCmd => ({ steer: 0, throttle: 0, btn: 0, weapon: 0 });
export const packAxis = (v: number): number => (Number.isFinite(v) ? Math.round(Math.max(-1, Math.min(1, v)) * 127) : 0);
/** Dibulatkan persis seperti saat dikirim lewat jaringan, supaya prediksi klien cocok dengan server. */
export const quantize = (c: InputCmd): InputCmd => ({
  steer: packAxis(c.steer) / 127,
  throttle: packAxis(c.throttle) / 127,
  btn: c.btn & 255,
  weapon: c.weapon >= 0 && c.weapon < WEAPONS.length ? c.weapon | 0 : 0,
});

export const EV = {
  shot: 0, launch: 1, explode: 2, hit: 3, kill: 4, pickup: 5, smash: 6, telolet: 7,
  respawn: 8, land: 9, clang: 10, special: 11, horn: 12, empty: 13, start: 14, end: 15,
  scrap: 16, wave: 17, fling: 18, civ: 19,
} as const;

/** Kejadian dari simulasi untuk efek, suara, dan HUD. Arti a/b/v tergantung jenis. */
export interface SimEvent {
  t: number;
  a: number;
  b: number;
  v: number;
  x: number;
  y: number;
  z: number;
  x2: number;
  y2: number;
  z2: number;
}

export const DIFFICULTY = [
  { name: 'Santai', aim: 0.16, react: 0.9, damage: 0.55, fireRate: 0.45 },
  { name: 'Jago', aim: 0.09, react: 0.5, damage: 0.8, fireRate: 0.75 },
  { name: 'Ganas', aim: 0.04, react: 0.25, damage: 1, fireRate: 1 },
] as const;

export const BOT_NAMES = ['Mas Bro', 'Pakde Kumis', 'Neng Ayu', 'Ucok', 'Daeng', 'Mbah Gas', 'Aa Gondrong', 'Cik Lela'];
export const BOSS_NAMES = ['Juragan Truk', 'Raja Telolet', 'Mandor Odong', 'Preman Pasar', 'Bandar Durian'];
