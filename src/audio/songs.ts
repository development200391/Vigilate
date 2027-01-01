import type { Inst } from './band';

// Lagu karangan sendiri untuk Vigilate. Satu birama = 16 langkah. Nada memakai nomor MIDI (69 = A4).

export interface Note {
  inst: Inst;
  /** langkah 0-16 di dalam birama */
  at: number;
  midi: number;
  /** panjang dalam langkah; 0 = biarkan habis sendiri */
  len: number;
  vel: number;
  /** cengkok: mulai dari selisih nada ini lalu meluncur ke nada utama */
  slide?: number;
}
type Mel = readonly (readonly [number, number, number])[]; // [langkah, nada, panjang]
interface Section { chords: readonly string[]; lead?: readonly Mel[]; riff?: readonly Mel[]; drop?: boolean }
export interface Song { bpm: number; order: readonly number[]; parts: readonly Section[]; kind: 'santai' | 'tempur' | 'bos' }

/** Akor: nada bas lalu susunan nadanya. */
const CHORD: Record<string, { root: number; v: readonly number[] }> = {
  Am: { root: 33, v: [60, 64, 69] }, Dm: { root: 38, v: [62, 65, 69] }, E: { root: 40, v: [59, 64, 68] }, F: { root: 41, v: [60, 65, 69] }, G: { root: 43, v: [59, 62, 67] }, C: { root: 36, v: [60, 64, 67] },
  Gm: { root: 43, v: [62, 67, 70] }, A: { root: 45, v: [61, 64, 69] }, Bb: { root: 46, v: [62, 65, 70] },
};

const GOYANG: readonly Mel[] = [
  [[0, 76, 3], [3, 74, 1], [4, 72, 2], [6, 71, 2], [8, 69, 4], [12, 72, 2], [14, 71, 2]],
  [[0, 69, 6], [8, 64, 2], [10, 69, 2], [12, 71, 2], [14, 72, 2]],
  [[0, 74, 3], [3, 72, 1], [4, 74, 2], [6, 76, 2], [8, 77, 4], [12, 74, 2], [14, 72, 2]],
  [[0, 72, 4], [4, 71, 2], [6, 69, 6]],
  [[0, 69, 2], [2, 72, 2], [4, 77, 4], [8, 76, 2], [10, 74, 2], [12, 72, 4]],
  [[0, 71, 2], [2, 74, 2], [4, 79, 4], [8, 77, 2], [10, 76, 2], [12, 74, 4]],
  [[0, 76, 3], [3, 77, 1], [4, 76, 2], [6, 74, 2], [8, 72, 2], [10, 71, 2], [12, 68, 4]],
  [[0, 71, 9]],
];
const SENGGOL: readonly Mel[] = [
  [[0, 81, 4], [4, 79, 2], [6, 76, 2], [8, 81, 4], [12, 79, 2], [14, 76, 2]],
  [[0, 74, 2], [2, 76, 2], [4, 79, 6], [12, 71, 2], [14, 74, 2]],
  [[0, 72, 2], [2, 74, 2], [4, 77, 4], [8, 76, 2], [10, 74, 2], [12, 72, 2], [14, 69, 2]],
  [[0, 71, 2], [2, 72, 1], [3, 71, 1], [4, 68, 4], [8, 64, 4], [12, 68, 2], [14, 71, 2]],
  [[0, 74, 3], [3, 76, 1], [4, 77, 4], [8, 81, 4], [12, 77, 2], [14, 74, 2]],
  [[0, 76, 3], [3, 77, 1], [4, 76, 2], [6, 72, 2], [8, 69, 6]],
  [[0, 68, 2], [2, 71, 2], [4, 74, 2], [6, 77, 2], [8, 76, 4], [12, 74, 2], [14, 71, 2]],
  [[0, 69, 9]],
];
const TIUP: readonly Mel[] = [
  [[0, 69, 2], [3, 69, 1], [6, 72, 2]], [[10, 67, 2], [12, 69, 3]], [[0, 74, 2], [3, 74, 1], [6, 77, 2]], [[10, 72, 2], [12, 69, 3]],
  [[0, 72, 2], [3, 72, 1], [6, 69, 2]], [[0, 74, 2], [3, 74, 1], [6, 71, 2]], [[0, 68, 2], [3, 71, 1], [6, 76, 2]], [[8, 76, 1], [10, 76, 1], [12, 76, 3]],
];
const NGOPI: readonly Mel[] = [
  [[0, 74, 6], [6, 76, 2], [8, 77, 6], [14, 76, 2]],
  [[0, 74, 4], [4, 70, 4], [8, 67, 6]],
  [[0, 73, 4], [4, 76, 4], [8, 79, 4], [12, 77, 2], [14, 76, 2]],
  [[0, 74, 12]],
  [[0, 77, 6], [6, 74, 2], [8, 70, 4], [12, 74, 4]],
  [[0, 76, 6], [6, 72, 2], [8, 67, 4], [12, 72, 4]],
  [[0, 73, 3], [3, 74, 1], [4, 73, 2], [6, 70, 2], [8, 69, 8]],
  [[0, 69, 4], [8, 73, 4], [12, 76, 4]],
];
const BOS: readonly Mel[] = [
  [[0, 64, 2], [3, 64, 1], [4, 65, 2], [6, 64, 2], [8, 68, 2], [10, 65, 2], [12, 64, 3]],
  [[0, 64, 2], [3, 64, 1], [4, 65, 2], [6, 68, 2], [8, 69, 2], [10, 68, 2], [12, 65, 3]],
  [[0, 65, 2], [3, 65, 1], [4, 69, 2], [6, 72, 2], [8, 69, 2], [10, 65, 2], [12, 69, 3]],
  [[0, 64, 2], [3, 68, 1], [4, 71, 2], [6, 74, 2], [8, 72, 2], [10, 71, 2], [12, 68, 3]],
];
const BOS_AM: Mel = [[0, 69, 2], [3, 69, 1], [4, 71, 2], [6, 72, 2], [8, 76, 2], [10, 74, 2], [12, 72, 3]];

export const SONGS = {
  /** Menu: santai di warung kopi */
  menu: { bpm: 98, kind: 'santai', order: [0, 1], parts: [{ chords: ['Dm', 'Gm', 'A', 'Dm', 'Bb', 'C', 'A', 'A'], lead: NGOPI }, { chords: ['Dm', 'Dm', 'Gm', 'Gm', 'Bb', 'C', 'A', 'A'] }] },
  /** Tempur: koplo di A minor */
  tempur: {
    bpm: 138, kind: 'tempur', order: [0, 0, 1, 2, 0, 1],
    parts: [
      { chords: ['Am', 'Am', 'Dm', 'Am', 'F', 'G', 'E', 'E'], lead: GOYANG, riff: TIUP },
      { chords: ['Am', 'G', 'F', 'E', 'Dm', 'Am', 'E', 'Am'], lead: SENGGOL },
      { chords: ['Am', 'Am', 'F', 'E'], riff: [TIUP[0], TIUP[1], TIUP[4], TIUP[7]], drop: true },
    ],
  },
  /** Bos: gelap dan ngotot di E */
  bos: { bpm: 150, kind: 'bos', order: [0, 1], parts: [{ chords: ['E', 'E', 'F', 'E'], riff: BOS }, { chords: ['Am', 'F', 'E', 'E'], riff: [BOS_AM, BOS[2], BOS[0], BOS[3]], lead: [SENGGOL[0], SENGGOL[2], GOYANG[6], GOYANG[7]] }] },
} as const satisfies Record<string, Song>;
export type SongName = keyof typeof SONGS;

// Kendang: D dut, T tung, k tak, t ket
const KOPLO = ['D.ktT.ktk.TkD.TD', 'D.ktT.ktkTk.DDTk', 'D.kTt.kTk.TkD.TD', 'D.ktTkt.kkT.DDTD'];
const PEREDAM = ['D...t.k.T...D.t.', 'D..tt.k.T.k.D.T.'];
const ISIAN = ['kkTTkkDDkTkTDDDD', 'k.kTk.kTDkTDkTDD', 'DDTTkkTTDDkkTkDD'];
const HIT: Record<string, Inst> = { D: 'dut', T: 'tung', k: 'tak', t: 'ket' };

/** Berapa birama dalam satu putaran lagu. */
export const bars = (s: Song): number => s.order.reduce((n, p) => n + s.parts[p].chords.length, 0);

/**
 * Susun satu birama. level 0-3 = seberapa ramai pertempurannya: makin tinggi makin banyak pemain musik yang ikut.
 * Birama yang sama dengan level yang sama selalu menghasilkan nada yang sama.
 */
export function arrange(song: Song, bar: number, level: number, shift = 0): Note[] {
  const out: Note[] = [];
  let b = bar % bars(song), k = 0;
  while (b >= song.parts[song.order[k]].chords.length) { b -= song.parts[song.order[k]].chords.length; k++; }
  const sec = song.parts[song.order[k]] as Section, n = sec.chords.length, last = b === n - 1, c = CHORD[sec.chords[b]], next = CHORD[sec.chords[(b + 1) % n]];
  const calm = song.kind === 'santai', boss = song.kind === 'bos';
  const add = (inst: Inst, at: number, vel: number, midi = 0, len = 0, slide?: number): void => { out.push({ inst, at, vel, midi: midi ? midi + shift : 0, len, slide }); };
  const pat = (s: string, v: number): void => { for (let i = 0; i < 16; i++) { const h = HIT[s[i]]; if (h) add(h, i, v * (i % 4 === 0 ? 1 : 0.84)); } };

  // --- kendang dan kecrek ---
  if (last && !calm) pat(ISIAN[(bar >> 2) % ISIAN.length], 1);
  else pat(calm ? PEREDAM[b & 1] : KOPLO[(b + (bar >> 3)) % KOPLO.length], calm ? 0.72 : 1);
  if (b === 0 && !calm) add('gong', 0, 0.8);
  if (!calm || b % 2) for (let i = 0; i < 16; i += calm ? 4 : level > 1 ? 1 : 2) add('kecrek', i, (i % 4 === 2 ? 1 : i % 2 ? 0.45 : 0.7) * (calm ? 0.6 : 1));
  if (!calm && level > 0) for (const i of [2, 6, 10, 14]) add('hat', i, 0.8);
  if (!calm && !(last && level < 3)) for (const i of level > 2 || boss ? [0, 4, 8, 12] : [0, 8]) add('kick', i, 1);
  if (!calm && level > 1) for (const i of [4, 12]) add('clap', i, 0.9);

  // --- bas: pokok, kuint, dan nada lintas ke akor berikutnya ---
  const r = c.root, five = r + 7 > 47 ? r - 5 : r + 7, step = next.root === r ? five : next.root > r ? next.root - 1 : next.root + 2;
  if (calm) { add('bass', 0, 0.9, r, 6); add('bass', 8, 0.75, five, 4); add('bass', 12, 0.7, r, 3); }
  else if (boss) for (const i of [0, 2, 3, 6, 8, 10, 11, 14]) add('bass', i, i % 8 === 0 ? 1 : 0.8, i === 6 || i === 14 ? r + 12 : r, 1.6);
  else { add('bass', 0, 1, r, 2.6); add('bass', 3, 0.8, r, 1.6); add('bass', 6, 0.9, five, 1.8); add('bass', 8, 0.95, r, 1.8); add('bass', 10, 0.8, r + 12 > 52 ? r : r + 12, 1.6); add('bass', 12, 0.9, five, 1.8); add('bass', 14, 0.85, step, 1.8); }

  // --- pengiring ---
  if (calm) for (let i = 0; i < 16; i += 2) add('mandolin', i, i % 8 ? 0.55 : 0.8, c.v[[0, 1, 2, 1, 0, 2, 1, 2][i / 2]] + 12, 4);
  else if (!sec.drop || level > 2) for (const i of [2, 6, 10, 14]) for (const m of c.v) add('organ', i, 0.85, m, 1.3);
  if (!calm && level > 1) for (let i = 0; i < 16; i++) if (i % 4 !== 0) add('mandolin', i, i % 2 ? 0.34 : 0.6, c.v[(i * 5 + b) % 3] + 12, 2);

  /** Suara dua: nada akor terdekat di bawah melodi, minimal terts. */
  const under = (m: number): number | undefined => [-12, 0, 12].flatMap((o) => c.v.map((x) => x + o)).filter((x) => x <= m - 3).sort((x, y) => y - x)[0];

  // --- melodi, dengan cengkok di nada panjang ---
  const mel = sec.lead?.[b % sec.lead.length];
  const voice: Inst = calm || song.order.slice(0, k).filter((x) => x === song.order[k]).length % 2 === 0 ? 'suling' : 'orgen';
  if (mel && (calm || boss || level > 0)) for (const [at, m, len] of mel) {
    add(voice, at, at % 4 === 0 ? 1 : 0.86, m, len * 0.94, len >= 4 ? (at % 8 ? 2 : -1) : undefined);
    if (!calm && level > 2 && len > 1) { const h = under(m); if (h) add('orgen', at, 0.5, h, len * 0.9); }
  }
  const riff = sec.riff?.[b % sec.riff.length];
  if (riff && (boss || level > 1 || sec.drop)) for (const [at, m, len] of riff) for (const q of [m, boss ? m - 12 : (under(m) ?? m)]) add('tiup', at, 0.9, q, len);

  // --- sorakan ---
  if (!calm && (sec.drop || (level > 1 && b % 4 === 3)) && !last) { add('hok', 8, 0.9); add('hok', 10, 0.9); add('ya', 12, 1); }
  if (!calm && last && level > 0) { add('hok', 12, 1); add('ya', 14, 1); }
  return out;
}
