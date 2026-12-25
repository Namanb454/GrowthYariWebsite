/**
 * A voice, made from words.
 * Each word becomes syllables with their own strength, so every written line has its own shape.
 * Nothing here plays sound: it drives the pictures of calls.
 */
import { hash } from "./math";

/** `who` is 0 for the AI customer and 1 for the applicant. */
export type Turn = { who: 0 | 1; text: string };
/** Centre and width in seconds, and strength from 0 to 1. */
export type Syllable = { c: number; r: number; a: number };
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
        syllables.push({
          c: t + (d * (j + 0.5)) / n,
          r: (d / n) * 0.62,
          a: 0.55 + 0.45 * hash(k * 1.7),
        });
      }
      t += d + (/[.?!,।]$/.test(w) ? 0.24 : 0.045);
    }
    spans.push([start, t]);
    t += gap;
  }
  return { turns, syllables, words, spans, length: t + 0.6 };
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
