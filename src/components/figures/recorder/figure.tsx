"use client";

import * as React from "react";
import { follow, useInView, useLoop, useStillness } from "@/components/iso/react/live";
import {
  CABLE_D,
  CABLE_SVG,
  DECK_SVG,
  ESSENTIALS,
  FLAG_RISE,
  FRONT_SVG,
  HEIGHT,
  HOUSINGS,
  LABEL,
  REELS,
  REELS_SVG,
  TAPE_FLOW,
  TAPE_SVG,
  WIDTH,
  flagShift,
  flagSvg,
  housingFrontSvg,
  reelTurnSvg,
} from "./geometry";

const FIRST = 1.4;
const GAP = 2.2;
const HOLD = 3.6;
const CYCLE = FIRST + GAP * ESSENTIALS.length + HOLD;
const SHOWN = ESSENTIALS.filter((e) => e.at).length;
const SUMMARY = `${SHOWN} of ${ESSENTIALS.length} essentials shown · no overall score`;

const sayFor = (i: number) => {
  const e = ESSENTIALS[i];
  return e.at ? `${e.name} · heard at ${e.at}` : `${e.name} · not heard`;
};

/** How far into its cycle the tour is, and what the readout says there. */
function tourAt(t: number) {
  const heard = Math.floor((t - FIRST) / GAP);
  if (t < FIRST) return { heard: -1, say: "Playing the call" };
  if (heard >= ESSENTIALS.length) return { heard: ESSENTIALS.length - 1, say: SUMMARY };
  return { heard, say: sayFor(heard) };
}

/**
 * The evidence bench: a reel-to-reel recorder that plays the call while five flags, one per
 * essential, rise as the head hears each one. Tours by itself on screen; hover a flag to read it.
 */
export function Recorder({ onSay, className }: { onSay?: (text: string) => void; className?: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const reels = React.useRef<(SVGGElement | null)[]>([]);
  const flags = React.useRef<(SVGGElement | null)[]>([]);
  const fronts = React.useRef<(SVGGElement | null)[]>([]);
  const pulse = React.useRef<SVGPathElement>(null);
  const inView = useInView(root);
  const still = useStillness();

  const clock = React.useRef(0);
  const angle = React.useRef(0);
  const rise = React.useRef(ESSENTIALS.map(() => 0));
  const lit = React.useRef(ESSENTIALS.map(() => false));
  const hover = React.useRef<number | null>(null);
  const said = React.useRef("");
  const lastHeard = React.useRef(-1);
  const pulseLeft = React.useRef(0);

  const say = React.useCallback(
    (text: string) => {
      if (text === said.current) return;
      said.current = text;
      onSay?.(text);
    },
    [onSay],
  );

  useLoop((dt, calm) => {
    clock.current = calm ? FIRST + GAP * ESSENTIALS.length + 0.1 : (clock.current + dt) % CYCLE;
    const { heard, say: line } = tourAt(clock.current);
    if (heard !== lastHeard.current) {
      if (heard >= 0 && heard < ESSENTIALS.length && heard > lastHeard.current && ESSENTIALS[heard].at) pulseLeft.current = 0.9;
      lastHeard.current = heard;
    }
    say(hover.current !== null ? sayFor(hover.current) : line);

    if (!calm) angle.current += dt * 1.6;
    REELS.forEach((reel, i) => {
      const node = reels.current[i];
      if (node) node.innerHTML = reelTurnSvg(i, -angle.current * reel.turn);
    });

    const resetting = clock.current < FIRST;
    ESSENTIALS.forEach((e, i) => {
      const up = !resetting && e.at !== null && i <= heard;
      rise.current[i] = follow(rise.current[i], up ? FLAG_RISE : 0, dt, 0.28, calm);
      flags.current[i]?.setAttribute("transform", flagShift(rise.current[i]));
      const on = rise.current[i] > FLAG_RISE * 0.6;
      if (on !== lit.current[i]) {
        lit.current[i] = on;
        const flag = flags.current[i];
        if (flag) flag.innerHTML = flagSvg(i, on);
        const front = fronts.current[i];
        if (front) front.innerHTML = housingFrontSvg(i, on);
      }
    });

    pulseLeft.current = Math.max(0, pulseLeft.current - dt);
    if (pulse.current) pulse.current.style.opacity = String(Math.min(1, pulseLeft.current * 2.5));
    return !calm;
  }, inView || still);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = (e.target as Element).closest("[data-flag]") as SVGGElement | null;
    hover.current = el ? Number(el.dataset.flag) : null;
  };

  return (
    <div ref={root} className={className ? `iso gy-fig ${className}` : "iso gy-fig"} data-theme="light">
      <svg className="iso-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={LABEL} focusable="false" onPointerMove={onMove} onPointerLeave={() => (hover.current = null)}>
        <g dangerouslySetInnerHTML={{ __html: DECK_SVG }} />
        {ESSENTIALS.map((e, i) => (
          <g key={e.name} data-flag={i} className="rec-flag">
            <g dangerouslySetInnerHTML={{ __html: HOUSINGS[i] }} />
            <g ref={(n) => void (flags.current[i] = n)} dangerouslySetInnerHTML={{ __html: flagSvg(i, false) }} />
            <g ref={(n) => void (fronts.current[i] = n)} dangerouslySetInnerHTML={{ __html: housingFrontSvg(i, false) }} />
          </g>
        ))}
        <g dangerouslySetInnerHTML={{ __html: CABLE_SVG }} />
        <path ref={pulse} className="iso-line rec-pulse" data-tone="lit" data-flow="" d={CABLE_D} style={{ opacity: 0 }} />
        {REELS.map((reel, i) => (
          <g key={reel.x}>
            <g dangerouslySetInnerHTML={{ __html: REELS_SVG[i] }} />
            <g ref={(n) => void (reels.current[i] = n)} dangerouslySetInnerHTML={{ __html: reelTurnSvg(i, 0) }} />
          </g>
        ))}
        <g dangerouslySetInnerHTML={{ __html: TAPE_SVG }} />
        <path className="iso-line rec-flow" data-flow="" d={TAPE_FLOW} />
        <g dangerouslySetInnerHTML={{ __html: FRONT_SVG }} />
      </svg>
    </div>
  );
}
