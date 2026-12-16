"use client";

import * as React from "react";
import type { MotionValue } from "motion/react";
import { follow, useInView, useLoop, useStillness } from "@/components/iso/react/live";
import { DRAWERS, ELAPSED, HEIGHT, LABEL, RIDER_SVG, STATIC_BACK, STATIC_FRONT, STATIC_WATCH, WIDTH, bodySvg, depthKey, frontShift, frontSvg, haloSvg, needleSvg, PER_MINUTE } from "./geometry";
import { translateAlong } from "@/components/iso/iso-kit";
import { P } from "./geometry";

const FRONTS = DRAWERS.map((d) => frontSvg(d, false));
const FRONTS_LIT = DRAWERS.map((d) => frontSvg(d, true));
const TOUR_HOLD = 2.6;

/**
 * The eight-drawer cabinet. With `active` (a motion value 0..7, from scroll) it opens that drawer;
 * without, it tours the drawers by itself while on screen. Hovering a drawer opens it.
 */
export function Cabinet({ active, onActive, className }: { active?: MotionValue<number>; onActive?: (i: number) => void; className?: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const layer = React.useRef<SVGGElement>(null);
  const rider = React.useRef<SVGGElement>(null);
  const needle = React.useRef<SVGGElement>(null);
  const watchAt = React.useRef(ELAPSED[0]);
  const inView = useInView(root);
  const still = useStillness();

  const open = React.useRef(DRAWERS.map(() => 0));
  const lit = React.useRef<number>(-1);
  const target = React.useRef(0);
  const hover = React.useRef<number | null>(null);
  const tour = React.useRef({ at: 0, clock: 0 });
  const riderAt = React.useRef(0);
  const order = React.useRef<string>("");
  const said = React.useRef(-1);

  const pick = React.useCallback(() => {
    if (hover.current !== null) return hover.current;
    if (active) return Math.max(0, Math.min(7, Math.round(active.get())));
    return tour.current.at;
  }, [active]);

  const draw = React.useCallback(() => {
    const g = layer.current;
    if (!g) return;
    const groups = Array.from(g.children) as SVGGElement[];
    const now = target.current;
    groups.forEach((node) => {
      const i = Number(node.dataset.i);
      const d = DRAWERS[i];
      const o = open.current[i];
      const [halo, body, front] = Array.from(node.children) as SVGGElement[];
      halo.innerHTML = haloSvg(d, o);
      body.innerHTML = bodySvg(d, o);
      front.setAttribute("transform", frontShift(o));
      const isLit = i === now;
      if ((front.dataset.lit === "1") !== isLit) {
        front.innerHTML = isLit ? FRONTS_LIT[i] : FRONTS[i];
        front.dataset.lit = isLit ? "1" : "0";
      }
    });
    // painter's order: closed drawers first, then open ones back to front
    const sorted = [...groups].sort((a, b) => {
      const ia = Number(a.dataset.i);
      const ib = Number(b.dataset.i);
      const oa = open.current[ia];
      const ob = open.current[ib];
      if ((oa > 0.5) !== (ob > 0.5)) return oa > 0.5 ? 1 : -1;
      return depthKey(DRAWERS[ia], oa / 2) - depthKey(DRAWERS[ib], ob / 2);
    });
    const key = sorted.map((n) => n.dataset.i).join("");
    if (key !== order.current) {
      order.current = key;
      sorted.forEach((n) => g.appendChild(n));
    }
    rider.current?.setAttribute("transform", translateAlong(P, [0, riderAt.current, 0]));
    if (needle.current) needle.current.innerHTML = needleSvg(watchAt.current);
  }, []);

  const kick = useLoop((dt, calm) => {
    if (!active && hover.current === null) {
      tour.current.clock += dt;
      if (tour.current.clock > TOUR_HOLD) {
        tour.current.clock = 0;
        tour.current.at = (tour.current.at + 1) % DRAWERS.length;
      }
    }
    const now = pick();
    target.current = now;
    if (now !== said.current) {
      said.current = now;
      onActive?.(now);
    }
    let moving = false;
    DRAWERS.forEach((d, i) => {
      const goal = i === now ? d.depth : 0;
      const next = follow(open.current[i], goal, dt, 0.32, calm);
      if (next !== open.current[i]) moving = true;
      open.current[i] = next;
    });
    const riderGoal = DRAWERS[now].minutes * PER_MINUTE;
    const r = follow(riderAt.current, riderGoal, dt, 0.32, calm);
    if (r !== riderAt.current) moving = true;
    riderAt.current = r;
    const w = follow(watchAt.current, ELAPSED[now], dt, 0.45, calm);
    if (w !== watchAt.current) moving = true;
    watchAt.current = w;
    draw();
    return moving || (!active && hover.current === null && !calm);
  }, inView);

  React.useEffect(() => {
    if (!active) return;
    return active.on("change", () => kick());
  }, [active, kick]);

  React.useEffect(() => {
    if (still) kick();
  }, [still, kick]);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = (e.target as Element).closest("[data-i]") as SVGGElement | null;
    const next = el ? Number(el.dataset.i) : null;
    if (next !== hover.current) {
      hover.current = next;
      kick();
    }
  };
  const onLeave = () => {
    hover.current = null;
    kick();
  };

  return (
    <div ref={root} className={className ? `iso gy-fig ${className}` : "iso gy-fig"} data-theme="light">
      <svg className="iso-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={LABEL} focusable="false" onPointerMove={onMove} onPointerLeave={onLeave}>
        <g dangerouslySetInnerHTML={{ __html: STATIC_BACK }} />
        <g dangerouslySetInnerHTML={{ __html: STATIC_WATCH }} />
        <g ref={needle} dangerouslySetInnerHTML={{ __html: needleSvg(ELAPSED[0]) }} />
        <g ref={layer}>
          {DRAWERS.map((d, i) => (
            <g key={d.index} data-i={i} className="cab-drawer">
              <g />
              <g />
              <g data-lit={i === 0 ? "1" : "0"} dangerouslySetInnerHTML={{ __html: i === 0 ? FRONTS_LIT[i] : FRONTS[i] }} />
            </g>
          ))}
        </g>
        <g dangerouslySetInnerHTML={{ __html: STATIC_FRONT }} />
        <g ref={rider} dangerouslySetInnerHTML={{ __html: RIDER_SVG }} />
      </svg>
    </div>
  );
}
