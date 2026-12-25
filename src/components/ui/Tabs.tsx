"use client";

import { useRef, type KeyboardEvent, type MouseEvent } from "react";

/** Keyboard and focus behaviour for a row or column of tabs. Spread `tab(i)` on each button. */
export function useTabs(count: number, selected: number, select: (i: number) => void, id: string) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      buttons.current[i] = el;
    },
    type: "button" as const,
    role: "tab",
    id: `${id}-tab-${i}`,
    "aria-controls": `${id}-panel`,
    "aria-selected": selected === i,
    tabIndex: selected === i ? 0 : -1,
    onClick: (e: MouseEvent<HTMLButtonElement>) => {
      select(i);
      /* When the tabs are a row you can swipe, bring a half-hidden one into view. */
      e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
    },
    onKeyDown: (e: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (i + step + count) % count;
      select(next);
      buttons.current[next]?.focus();
    },
  });
  return { tab, buttons };
}

/** A two-way (or more) switch. */
export function Segments({ label, options, value, onChange, className }: { label: string; options: string[]; value: number; onChange: (i: number) => void; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`inline-flex max-w-full flex-wrap gap-1 rounded-[28px] bg-[#e9e3ee] p-1 ${className ?? ""}`}>
      {options.map((o, i) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          className="min-h-11 rounded-full px-3.5 text-[15px] sm:px-5 sm:text-[16px] font-medium text-[#4d4256] transition-colors aria-pressed:bg-ink aria-pressed:text-white"
        >
          {o}
        </button>
      ))}
    </div>
  );
}
