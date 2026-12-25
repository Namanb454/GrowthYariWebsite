/**
 * A voice, made from words.
 * Each word becomes syllables with their own pitch and strength, so every written line has its own shape.
 * Nothing here plays sound: it drives the pictures of calls.
 */
import { hash } from "./math";

/** `who` is 0 for the AI customer and 1 for the applicant. */
export type Turn = { who: 0 | 1; text: string };
export type Syllable = { c: number; r: number; a: number; f1: number; f2: number; f3: number; s: number; who: 0 | 1 };
export type Voice = {
  turns: Turn[];
  syllables: Syllable[];
  words: { t: number; text: string }[];
  /** Start and end of each turn, in seconds. */
  spans: [number, number][];
  length: number;
};

export function speak(turns: Turn[], gap = 0.45): Voice {
  let t = 0.35;
  let k = 0;
  const syllables: Syllable[] = [];
  const words: Voice["words"] = [];
  const spans: Voice["spans"] = [];
  for (const turn of turns) {
    const start = t;
    for (const w of turn.text.split(" ")) {
      const d = 0.13 + 0.052 * Math.min(w.length, 9);
      const n = Math.max(1, Math.round(w.length / 3));
      words.push({ t, text: w });
      for (let j = 0; j < n; j++) {
        k++;
        const h = hash(k + w.length * 3.1 + w.charCodeAt(0) * 0.37);
        syllables.push({
          c: t + (d * (j + 0.5)) / n,
          r: (d / n) * 0.62,
          a: 0.55 + 0.45 * hash(k * 1.7),
          f1: 0.07 + 0.13 * h,
          f2: 0.22 + 0.28 * hash(k * 2.3),
          f3: 0.55 + 0.16 * hash(k * 3.1),
          s: hash(k * 5.3) > 0.72 ? 1 : 0,
          who: turn.who,
        });
      }
      t += d + (/[.?!,।]$/.test(w) ? 0.24 : 0.045);
    }
    spans.push([start, t]);
    t += gap;
  }
  return { turns, syllables, words, spans, length: t + 0.6 };
}

/** Strength of one syllable at time `t` and pitch `f` (0 low, 1 high). */
export function energy(s: Syllable, t: number, f: number) {
  const x = (t - s.c) / s.r;
  if (x * x > 9) return 0;
  const bump = (c: number, w: number) => Math.exp(-(((f - c) / w) ** 2));
  const comb = 0.72 + 0.28 * Math.cos((f / (s.who ? 0.05 : 0.04)) * 6.283);
  const vowels = bump(s.f1, 0.055) + 0.62 * bump(s.f2, 0.06) + 0.4 * bump(s.f3, 0.055) + 0.16 * bump(0.12, 0.2);
  return Math.exp(-x * x) * s.a * (vowels * comb + (s.s ? 0.34 * bump(0.86, 0.12) : 0));
}

/** How loud the voice is at time `t`, 0 to 1. */
export function loudness(v: Voice, t: number) {
  let e = 0;
  for (const s of v.syllables) {
    const q = (t - s.c) / s.r;
    if (q * q < 9) e += s.a * Math.exp(-q * q);
  }
  return Math.min(1, e);
}

/** The turn being spoken at time `t`. */
export function turnAt(v: Voice, t: number) {
  const i = v.spans.findIndex((s) => t < s[1] + 0.3);
  return i < 0 ? v.spans.length - 1 : i;
}

/** A spectrogram as RGBA bytes: red is strength, green says who is speaking. */
export function spectrogram(v: Voice, cols: number, rows: number) {
  const d = new Uint8Array(cols * rows * 4);
  for (const s of v.syllables) {
    const a = Math.max(0, Math.floor(((s.c - 3 * s.r) / v.length) * cols));
    const b = Math.min(cols - 1, Math.ceil(((s.c + 3 * s.r) / v.length) * cols));
    for (let x = a; x <= b; x++)
      for (let y = 0; y < rows; y++) {
        const o = (y * cols + x) * 4;
        d[o] = Math.min(255, d[o] + energy(s, (x / cols) * v.length, y / rows) * 215);
      }
  }
  for (let x = 0; x < cols; x++) {
    const t = (x / cols) * v.length;
    let near = 0;
    let best = Infinity;
    v.spans.forEach((q, i) => {
      const away = t < q[0] ? q[0] - t : t > q[1] ? t - q[1] : 0;
      if (away < best) [best, near] = [away, i];
    });
    for (let y = 0; y < rows; y++) {
      const o = (y * cols + x) * 4;
      d[o + 1] = v.turns[near].who ? 255 : 0;
      d[o + 3] = 255;
    }
  }
  return d;
}

