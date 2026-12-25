import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import s from "./app.module.css";

/** True for the short moment the cursor is clicking at time `at`. */
export const clicking = (t: number, at: number) => t > at - 0.06 && t < at + 0.16;

/** Slides in once the clip reaches `at`. */
export function Enter({ t, at, as: Tag = "div", className, children }: { t: number; at: number; as?: "div" | "li" | "p"; className?: string; children: ReactNode }) {
  return <Tag className={cn(s.enter, t >= at && s.in, className)}>{children}</Tag>;
}

/** Shows `from`, then `to` once the clip reaches `at`. It never changes size, so nothing around it moves. */
export function Swap({ t, at, from, to, className, cursor }: { t: number; at: number; from: ReactNode; to: ReactNode; className?: string; cursor?: string }) {
  return (
    <span data-cursor={cursor} className={cn(s.swap, className, t >= at && s.done, clicking(t, at) && s.pressed)}>
      <span>{from}</span>
      <span>{to}</span>
    </span>
  );
}

export function Avatar({ name, color, small }: { name: string; color: string; small?: boolean }) {
  const initials = name
    .replace(".", "")
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <span className={cn(s.avatar, small && s.small)} style={{ background: color }} aria-hidden>
      {initials}
    </span>
  );
}

export type Match = "direct" | "transferable" | "needs" | "missing";
export const matches: Record<Match, { icon: IconName; label: string; tone: string }> = {
  direct: { icon: "check", label: "Direct", tone: s.green },
  transferable: { icon: "swap", label: "Transferable", tone: s.blue },
  needs: { icon: "help", label: "Needs assessment", tone: s.amber },
  missing: { icon: "minus", label: "Missing", tone: s.orange },
};

export function MatchDot({ match, className }: { match: Match; className?: string }) {
  const m = matches[match];
  return (
    <span className={cn(s.dot, m.tone, className)} role="img" aria-label={m.label}>
      <Icon name={m.icon} />
    </span>
  );
}

export function CallControls() {
  return (
    <div className={s.controls} aria-hidden>
      <span>
        <Icon name="mic" />
      </span>
      <span className={s.end}>
        <Icon name="phone" />
      </span>
      <span>
        <Icon name="chat" />
      </span>
    </div>
  );
}
