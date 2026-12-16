"use client";

import * as React from "react";
import { useInView, useLoop, useStillness } from "@/components/iso/react/live";
import type { Flat } from "@/components/iso/iso-kit";
import {
  CARD_IN,
  CARD_OUT,
  CHECK_LAMPS,
  DEVICES,
  HEIGHT,
  HUB_CAP,
  HUB_RING,
  LABEL,
  LAMP_RINGS,
  LAMPS,
  ROUTES,
  STATIC,
  WIDTH,
  barsSvg,
  callDot,
  cardSvg,
  gaugeNeedle,
  lampPath,
  screenRoute,
  sheetSvg,
  soundRing,
} from "./geometry";

/* ---------- The tour: one 12 second loop, every moment a pure function of t ---------- */

export const LOOP = 12;
const T = {
  cardIn: [0.2, 1.4],
  lamps: 1.5,
  role: [2.3, 3.1],
  hub: 3.1,
  calls: [3.1, 3.9],
  talk: [3.9, 6.6],
  results: [6.6, 7.3],
  checks: [7.3, 7.65],
  print: [7.65, 8.0],
  feed: [8.0, 9.6],
  reset: [11.0, 11.9],
} as const;
/** Where reduced motion holds the figure: everything lit, the scorecard out. */
const STILL_AT = 10;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (t: number, [a, b]: readonly [number, number]) => clamp((t - a) / (b - a));
const ease = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

/** Which of the three steps is happening at t. */
export const stepAt = (t: number) => (t < T.role[1] - 0.5 ? 0 : t < T.checks[0] ? 1 : 2);

const SCREEN = {
  role: screenRoute(ROUTES.role),
  calls: ROUTES.calls.map(screenRoute),
  results: [screenRoute(ROUTES.results[0]), [...screenRoute(ROUTES.results[1]), ...screenRoute(ROUTES.results[0]).slice(2)], [...screenRoute(ROUTES.results[2]), ...screenRoute(ROUTES.results[0]).slice(2)]],
  print: screenRoute(ROUTES.print),
};

/** A point a fraction `v` of the way along a screen polyline (the camera is affine, so this is exact). */
function along(points: Flat[], v: number): Flat {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let left = clamp(v) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const k = lengths[i] ? Math.min(1, left / lengths[i]) : 0;
      return [points[i][0] + (points[i + 1][0] - points[i][0]) * k, points[i][1] + (points[i + 1][1] - points[i][1]) * k];
    }
    left -= lengths[i];
  }
  return points[points.length - 1];
}

const packet = ([x, y]: Flat, alpha = 1) =>
  `<g opacity="${alpha.toFixed(2)}"><circle class="hb-packet-glow" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/><circle class="hb-packet" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2"/></g>`;

/** A packet that runs a route in a window, fading in and out at its ends. */
function runs(points: Flat[], t: number, w: readonly [number, number]) {
  if (t < w[0] || t > w[1] + 0.15) return "";
  const v = span(t, w);
  return packet(along(points, ease(v)), Math.min(1, v * 6, (w[1] + 0.15 - t) / 0.15));
}

const BARS = 9;

/**
 * The hiring bench: the hero illustration. Loops by itself while on screen and reports which step
 * (0 role, 1 calls, 2 evidence) is showing. Under reduced motion it holds the finished state.
 */
export function HiringBench({ onStep, className }: { onStep?: (step: number) => void; className?: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const card = React.useRef<SVGGElement>(null);
  const lamps = React.useRef<SVGGElement>(null);
  const hub = React.useRef<SVGPathElement>(null);
  const rings = React.useRef<SVGGElement>(null);
  const packets = React.useRef<SVGGElement>(null);
  const bars = React.useRef<Array<SVGGElement | null>>([]);
  const dots = React.useRef<SVGGElement>(null);
  const checks = React.useRef<SVGGElement>(null);
  const needle = React.useRef<SVGGElement>(null);
  const sheet = React.useRef<SVGGElement>(null);
  const clock = React.useRef(0);
  const said = React.useRef(-1);
  const inView = useInView(root);
  const still = useStillness();

  const draw = React.useCallback(
    (t: number, calm: boolean) => {
      // 1. the role card drops in, then lifts out at the end of the loop
      const down = ease(span(t, T.cardIn));
      const up = ease(span(t, T.reset));
      const bottom = CARD_OUT + (CARD_IN - CARD_OUT) * down + (CARD_OUT - CARD_IN) * up;
      const reset = t >= T.reset[0];
      if (card.current) card.current.innerHTML = cardSvg(bottom, down > 0.98 && !reset);
      lamps.current?.querySelectorAll("[data-lamp]").forEach((el, i) => el.setAttribute("data-on", !reset && t >= T.lamps + i * 0.2 ? "1" : "0"));

      // 2. the hub lights, rings rise, calls run to the devices and their voice bars talk
      const hubOn = t >= T.hub && !reset;
      hub.current?.setAttribute("data-on", hubOn ? "1" : "0");
      if (rings.current) {
        let html = "";
        if (t >= T.hub && t < T.results[1]) {
          for (let k = 0; k < 3; k++) {
            const phase = (((t - T.hub) / 1.6 + k / 3) % 1 + 1) % 1;
            const r = soundRing(phase);
            const fade = Math.min(1, (t - T.hub) / 0.4, (T.results[1] - t) / 0.4);
            html += `<path class="hb-ring" d="${r.d}" opacity="${(r.alpha * fade).toFixed(2)}"/>`;
          }
        }
        rings.current.innerHTML = html;
      }
      let html = runs(SCREEN.role, t, T.role);
      SCREEN.calls.forEach((route, i) => (html += runs(route, t, [T.calls[0] + i * 0.1, T.calls[1] + i * 0.1])));
      SCREEN.results.forEach((route, i) => (html += runs(route, t, [T.results[0] + i * 0.08, T.results[1]])));
      html += runs(SCREEN.print, t, T.print);
      if (packets.current) packets.current.innerHTML = html;

      DEVICES.forEach((device, i) => {
        const on = t >= T.talk[0] + i * 0.15 && t < T.results[0] && !reset;
        const levels = Array.from({ length: BARS }, (_, b) => {
          if (calm) return [0.4, 0.7, 1, 0.6, 0.85, 0.5, 0.9, 0.45, 0.3][b];
          if (!on) return 0.12;
          // two speakers take turns: the AI customer and the applicant
          const turn = Math.sin((t - T.talk[0]) * 2.1 + i * 1.7) > 0 ? 1 : 0.55;
          return turn * (0.35 + 0.65 * Math.abs(Math.sin(t * (5.3 + b * 0.9) + b * 1.9 + i)));
        });
        const node = bars.current[i];
        if (node) node.innerHTML = barsSvg(device, levels, on || calm);
        dots.current?.children[i]?.setAttribute("data-on", on || (calm && t >= T.talk[0]) ? "1" : "0");
      });

      // 3. two checks, the gauge swings, the scorecard feeds out
      checks.current?.querySelectorAll("[data-lamp]").forEach((el, i) => el.setAttribute("data-on", !reset && t >= T.checks[0] + i * (T.checks[1] - T.checks[0]) ? "1" : "0"));
      const swing = ease(span(t, [T.checks[0], T.checks[1] + 0.3])) * (1 - up);
      if (needle.current) needle.current.innerHTML = gaugeNeedle(swing);
      if (sheet.current) {
        sheet.current.innerHTML = sheetSvg(ease(span(t, T.feed)));
        sheet.current.setAttribute("opacity", (1 - up).toFixed(2));
      }

      const step = stepAt(t);
      if (step !== said.current) {
        said.current = step;
        onStep?.(step);
      }
    },
    [onStep],
  );

  const kick = useLoop((dt, calm) => {
    if (calm) {
      draw(STILL_AT, true);
      return false;
    }
    clock.current = (clock.current + dt) % LOOP;
    draw(clock.current, false);
    return true;
  }, inView);

  React.useEffect(() => {
    kick();
  }, [still, kick]);

  return (
    <div ref={root} className={className ? `iso gy-fig hb ${className}` : "iso gy-fig hb"} data-theme="light">
      <svg className="iso-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={LABEL} focusable="false">
        <g dangerouslySetInnerHTML={{ __html: STATIC.bench }} />
        <g ref={packets} />
        <g dangerouslySetInnerHTML={{ __html: STATIC.reader }} />
        <g ref={card} dangerouslySetInnerHTML={{ __html: cardSvg(CARD_OUT, false) }} />
        <g ref={lamps}>
          {LAMPS.map((l, i) => (
            <g key={i}>
              <path className="hb-bezel" d={LAMP_RINGS[i]} />
              <path data-lamp="" data-on="0" className="hb-lamp" d={lampPath(l.x, l.y, l.z)} />
            </g>
          ))}
        </g>
        <g dangerouslySetInnerHTML={{ __html: STATIC.hub }} />
        <path ref={hub} className="hb-hub-ring" data-on="0" d={HUB_RING} />
        <g dangerouslySetInnerHTML={{ __html: HUB_CAP }} />
        <g ref={rings} />
        <g dangerouslySetInnerHTML={{ __html: STATIC.phones[0] }} />
        <g ref={(n) => void (bars.current[0] = n)} />
        <g dangerouslySetInnerHTML={{ __html: STATIC.laptop }} />
        <g ref={(n) => void (bars.current[1] = n)} />
        <g dangerouslySetInnerHTML={{ __html: STATIC.phones[1] }} />
        <g ref={(n) => void (bars.current[2] = n)} />
        <g ref={dots}>
          {DEVICES.map((d, i) => (
            <path key={i} className="hb-lamp hb-call" data-on="0" d={callDot(d)} />
          ))}
        </g>
        <g dangerouslySetInnerHTML={{ __html: STATIC.checker }} />
        <g ref={checks}>
          {CHECK_LAMPS.map((l, i) => (
            <g key={i}>
              <path className="hb-bezel" d={lampPath(l.x, l.y, l.z, 4.4)} />
              <path data-lamp="" data-on="0" className="hb-lamp" d={lampPath(l.x, l.y, l.z)} />
            </g>
          ))}
        </g>
        <g ref={needle} dangerouslySetInnerHTML={{ __html: gaugeNeedle(0) }} />
        <g dangerouslySetInnerHTML={{ __html: STATIC.printer }} />
        <g ref={sheet} />
      </svg>
    </div>
  );
}
