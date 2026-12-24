"use client";

import { useEffect, useId, useRef, useState } from "react";
import { fitCanvas } from "@/lib/canvas";
import { clamp, hash, mix } from "@/lib/math";
import { useFrames, useOnScreen, useStill } from "@/lib/motion";
import { Heading, Note, Section } from "@/components/ui/sections";
import { Segments } from "@/components/ui/Tabs";

const HOURS = 8; // hours of calls in one working day
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const shades = [
  [181, 163, 230],
  [196, 181, 236],
  [167, 147, 221],
];

/** Draws every first call as a block in a work calendar. `filled` goes from 0 (none) to 1 (all). */
function drawCalendar(canvas: HTMLCanvasElement, calls: number, minutes: number, filled: number, removed: boolean) {
  const { x, w, h } = fitCanvas(canvas);
  const font = getComputedStyle(canvas).fontFamily;
  const perDay = Math.floor((HOURS * 60) / minutes);
  const weeks = Math.max(1, Math.ceil(calls / perDay / 5));
  const gap = w < 620 ? 8 : 14;

  // The number of columns that keeps each week as large as possible.
  let cols = 1;
  let best = 0;
  for (let c = 1; c <= weeks; c++) {
    const rows = Math.ceil(weeks / c);
    const size = Math.min((w - gap * (c - 1)) / c / 1.25, (h - gap * (rows - 1)) / rows);
    if (size > best) [best, cols] = [size, c];
  }
  const rows = Math.ceil(weeks / cols);
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = (h - gap * (rows - 1)) / rows;
  const large = cw > 170 && ch > 150;
  const pad = large ? 14 : Math.max(4, cw * 0.06);
  const top = large ? 58 : pad;
  const shown = calls * (filled * filled * (3 - 2 * filled));
  const box = (bx: number, by: number, bw: number, bh: number, r: number, fill: string) => {
    x.fillStyle = fill;
    x.beginPath();
    x.roundRect(bx, by, bw, bh, r);
    x.fill();
  };
  const text = (value: string, tx: number, ty: number, weight: string, fill: string) => {
    x.fillStyle = fill;
    x.font = `${weight} ${font}`;
    x.fillText(value, tx, ty);
  };

  for (let k = 0; k < weeks; k++) {
    const X = (k % cols) * (cw + gap);
    const Y = Math.floor(k / cols) * (ch + gap);
    box(X, Y, cw, ch, large ? 16 : 8, "#fff");
    if (large) text(`Week ${k + 1}`, X + pad, Y + 25, "600 15px", "#1b1024");
    const dg = large ? 6 : 2;
    const dw = (cw - pad * 2 - dg * 4) / 5;
    const area = ch - top - pad;
    const bh = area / perDay;
    for (let d = 0; d < 5; d++) {
      const dx = X + pad + d * (dw + dg);
      box(dx, Y + top, dw, area, large ? 6 : 2, "#f6f3f8");
      if (large) text(days[d].slice(0, dw > 34 ? 3 : 1), dx + 2, Y + 48, "400 13px", "#655a6e");
      for (let i = 0; i < perDay; i++) {
        const n = (k * 5 + d) * perDay + i;
        if (n >= calls || n >= shown) break;
        const fresh = clamp((n - shown + 14) / 14) * (filled > 0 && filled < 1 ? 1 : 0);
        const c = shades[Math.floor(hash(n) * 3)].map((v, j) => Math.round(mix(v, [255, 128, 148][j], fresh)));
        box(dx, Y + top + i * bh + 0.6, dw, Math.max(1, bh - 1.4), Math.min(4, bh * 0.3), `rgb(${c})`);
        if (bh > 15.5 && dw > 56) text(`Call ${n + 1}`, dx + 6, Y + top + i * bh + bh / 2 + 4, "500 11.5px", "#2f1f55");
      }
    }
    if (removed && large && filled < 0.02) {
      x.textAlign = "center";
      text("No first calls", X + cw / 2, Y + top + area / 2, "400 15px", "#655a6e");
      x.textAlign = "left";
    }
  }
}

const number = (n: number) => n.toLocaleString("en-IN");

export function Calendar() {
  const still = useStill();
  const [hires, setHires] = useState(50);
  const [each, setEach] = useState(8);
  const [minutes, setMinutes] = useState(15);
  const [view, setView] = useState(0); // 0 today, 1 with GrowthYari
  const canvas = useRef<HTMLCanvasElement>(null);
  const auto = useRef(true); // changes the view by itself until the visitor picks one
  const waited = useRef(0);
  const filled = useRef(0);
  const seen = useOnScreen(canvas);
  const id = useId();
  const calls = hires * each;
  const hours = (calls * minutes) / 60;

  function step(dt: number) {
    filled.current = still ? 1 - view : clamp(filled.current + dt * (view ? -0.75 : 0.42));
    if (auto.current && !still) {
      waited.current += dt;
      if (waited.current > (view ? 4.2 : 6.2)) {
        waited.current = 0;
        setView(1 - view);
      }
    }
    if (canvas.current) drawCalendar(canvas.current, calls, minutes, filled.current, view === 1);
  }
  useFrames(seen && !still, step);
  useEffect(() => {
    if (!still || !canvas.current) return;
    const el = canvas.current;
    const draw = () => drawCalendar(el, calls, minutes, 1 - view, view === 1);
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [still, calls, minutes, view]);

  const dials = [
    { label: "People to hire", value: hires, set: setHires, min: 10, max: 100, step: 5 },
    { label: "Applicants for each hire", value: each, set: setEach, min: 3, max: 15, step: 1 },
    { label: "Minutes for each first call", value: minutes, set: setMinutes, min: 5, max: 30, step: 5 },
  ];

  return (
    <Section id="why">
      <Heading
        title={
          <>
            Hiring <span className="tabular-nums">{number(hires)}</span> people can mean <span className="tabular-nums">{number(calls)}</span> first calls.
          </>
        }
      >
        Here is what that does to your team’s calendar. Move the sliders to match your own hiring.
      </Heading>
      <div className="mt-[clamp(36px,5vw,64px)] rounded-[28px] bg-wash p-[clamp(16px,2.6vw,36px)]">
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-4">
          <Segments
            label="Calendar view"
            options={["Today", "With GrowthYari"]}
            value={view}
            onChange={(i) => {
              auto.current = false;
              setView(i);
            }}
          />
          <p className="flex flex-col gap-x-3.5 gap-y-0.5 text-mute sm:flex-row sm:items-baseline">
            <b className="font-display text-[clamp(42px,4.6vw,66px)] leading-none font-normal tracking-[-0.05em] whitespace-nowrap text-ink tabular-nums">
              {view ? "0" : number(hours < 10 ? Number(hours.toFixed(1)) : Math.round(hours))} hours
            </b>
            {view ? "of first calls. Applicants take the test instead" : `of first calls, at ${minutes} minutes each`}
          </p>
        </div>
        <canvas
          ref={canvas}
          role="img"
          aria-label={view ? "A work calendar with no first calls in it." : `A work calendar filled with ${number(calls)} first calls.`}
          className="mt-5.5 block h-[clamp(330px,34vw,460px)] w-full font-app"
        />
      </div>
      <div className="grid gap-x-[clamp(16px,3vw,44px)] gap-y-2 pt-7.5 sm:grid-cols-3 sm:gap-y-5 lg:px-[clamp(0px,3vw,44px)]">
        {dials.map((d, i) => (
          <div key={d.label} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[16px] text-mute">
            <label htmlFor={`${id}-${i}`}>{d.label}</label>
            <output htmlFor={`${id}-${i}`} className="font-semibold text-ink tabular-nums">
              {d.value}
            </output>
            <input
              id={`${id}-${i}`}
              type="range"
              min={d.min}
              max={d.max}
              step={d.step}
              value={d.value}
              onChange={(e) => d.set(Number(e.target.value))}
              className="col-span-2 h-11 w-full cursor-pointer accent-ink"
            />
          </div>
        ))}
      </div>
      <Note className="lg:px-[clamp(0px,3vw,44px)]">Based on one person calling for {HOURS} hours a day. You still review results and run the interviews.</Note>
    </Section>
  );
}
