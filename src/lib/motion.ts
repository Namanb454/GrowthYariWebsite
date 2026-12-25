"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

/** True while the media query matches. False on the server. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the visitor has asked their device for less motion. */
export const useStill = () => useMedia("(prefers-reduced-motion: reduce)");

/** True while any part of the element is on screen. */
export function useOnScreen(ref: RefObject<HTMLElement | null>, threshold = 0) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && e.intersectionRatio >= threshold), { threshold: [0, threshold] });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return on;
}

/** Calls `step` with the seconds since the last frame, for as long as `active` is true. */
export function useFrames(active: boolean, step: (dt: number) => void) {
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });
  useEffect(() => {
    if (!active) return;
    let id = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      latest.current(dt);
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [active]);
}

/** Past the end of every clip. Used to show finished states when motion is off. */
export const END = 999;

/**
 * A clock for a short clip. It redraws about 30 times a second, runs only while `active`,
 * tells `onEnd` when it is over (which may `seek(0)` to start again), and jumps to the finished state when the visitor wants less motion.
 */
export function useClip(length: number, active: boolean, onEnd?: (seek: (to: number) => void) => void) {
  const still = useStill();
  const [t, setT] = useState(0);
  const clock = useRef(0);
  const shown = useRef(0);
  const seek = useCallback((to: number) => {
    clock.current = to;
    shown.current = to;
    setT(to);
  }, []);
  useFrames(active && !still, (dt) => {
    if (clock.current >= length) return;
    clock.current = Math.min(length, clock.current + dt);
    const ended = clock.current >= length;
    if (ended || clock.current - shown.current > 0.03) {
      shown.current = clock.current;
      setT(clock.current);
    }
    if (ended) onEnd?.(seek);
  });
  return { t: still ? END : t, still, seek };
}
