"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { mix, smooth } from "@/lib/math";
import { END, useClip, useOnScreen } from "@/lib/motion";
import { LogoMark } from "@/components/ui/Logo";
import { Icon, type IconName } from "./Icon";
import { Avatar } from "./parts";
import { clips, type Clip, type ClipName } from "./screens";
import s from "./app.module.css";

const menu: { name: string; icon: IconName }[] = [
  { name: "Overview", icon: "home" },
  { name: "Applicants", icon: "users" },
  { name: "Invites", icon: "send" },
  { name: "Jobs", icon: "job" },
  { name: "Hiring Thesis", icon: "target" },
];

/** The cursor. It works out where its targets are each time it moves, so it stays right at any size. */
function Cursor({ t, steps }: { t: number; steps: Clip["cursor"] }) {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    let i = 0;
    while (i < steps.length - 1 && t >= steps[i + 1][0] - 0.85) i++;
    const o = box.getBoundingClientRect();
    const at = ([, name]: Clip["cursor"][number]) => {
      const b = box.querySelector(`[data-cursor="${name}"]`)?.getBoundingClientRect();
      return b ? [b.left - o.left + Math.min(b.width * 0.62, 260), b.top - o.top + b.height * 0.62] : [o.width / 2, o.height / 2];
    };
    const [when, , click] = steps[i];
    const from = at(steps[Math.max(0, i - 1)]);
    const to = at(steps[i]);
    const k = i ? smooth(when - 0.85, when - 0.05, t) : 1;
    const down = click && t > when - 0.06 && t < when + 0.16;
    el.style.transform = `translate(${mix(from[0], to[0], k)}px, ${mix(from[1], to[1], k) - Math.sin(k * Math.PI) * 14}px) scale(${down ? 0.8 : 1})`;
  }, [t, steps]);
  return (
    <svg ref={ref} viewBox="0 0 28 32" className={s.cursor} aria-hidden>
      <path d="M3 2l20 17.5-9.3.8 5 9.2-4.3 2.2-4.8-9.4L3 28.5z" fill="#111114" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

/** One screen of the product inside its window, at time `t` of its clip. */
export function AppWindow({ clip: name, t, id, labelledBy }: { clip: ClipName; t: number; id?: string; labelledBy?: string }) {
  const clip: Clip = clips[name];
  const toReview = name === "evidence" || (name === "applicants" && t >= 5.6) ? 23 : 24;
  return (
    <div className={s.frame}>
    <div
      id={id}
      role={labelledBy ? "tabpanel" : "group"}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : "GrowthYari product, sample"}
      className={cn(s.window, clip.solo && s.solo)}
    >
      <div className={s.side} aria-hidden>
        <div className={s.brand}>
          <LogoMark className="size-6.5" />
          GrowthYari
        </div>
        <div className={s.company}>
          <Avatar name="Kesh Hair" color="#dcd4fb" small />
          <span>
            Kesh Hair Care<small>Sample company</small>
          </span>
        </div>
        <ul className={s.menu}>
          {menu.map((m) => (
            <li key={m.name} className={cn(m.name === clip.menu && s.active)}>
              <Icon name={m.icon} />
              {m.name}
              {m.name === "Applicants" && <span className={s.count}>{toReview}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div key={name} className={s.screen}>
        <clip.Screen t={t} />
      </div>
      {clip.cursor.length > 0 && t < END && <Cursor t={t} steps={clip.cursor} />}
    </div>
    </div>
  );
}

/** A window that plays its clip once when it comes into view, then rests on the finished screen. */
export function AppClip({ clip }: { clip: ClipName }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(ref, 0.35);
  const [done, setDone] = useState(false);
  const { t, still, seek } = useClip(clips[clip].length, seen, () => setDone(true));
  return (
    <div ref={ref} className="relative">
      <AppWindow clip={clip} t={t} />
      {!still && (
        <button
          type="button"
          onClick={() => {
            setDone(false);
            seek(0);
          }}
          className={cn("absolute -bottom-13 left-0 min-h-11 text-[15px] underline decoration-1 underline-offset-4 transition-opacity", done ? "opacity-100" : "pointer-events-none opacity-0")}
          tabIndex={done ? 0 : -1}
          aria-hidden={!done}
        >
          Play it again
        </button>
      )}
    </div>
  );
}
