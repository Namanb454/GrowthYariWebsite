"use client";

import { useState } from "react";
import { useTabs } from "@/components/ui/Tabs";
import { taskColors, tasks, testMinutes } from "@/lib/tasks";

const kinds = [
  { kind: "call", name: "Live call with the AI customer" },
  { kind: "voice", name: "Recorded answer" },
  { kind: "writing", name: "Written answer" },
] as const;

/** The whole test on one line. Each block is as wide as the time it takes. */
export function HourLine() {
  const [i, setI] = useState(3);
  const { tab } = useTabs(tasks.length, i, setI, "tasks");
  const task = tasks[i];
  return (
    <div className="rounded-[28px] bg-night p-[clamp(18px,3vw,44px)] text-white">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p className="font-display text-[clamp(24px,2.4vw,34px)] leading-tight font-medium tracking-[-0.03em]">{testMinutes} minutes, eight tasks</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-haze">
          {kinds.map((k) => (
            <li key={k.kind} className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ background: taskColors[k.kind] }} />
              {k.name}
            </li>
          ))}
        </ul>
      </div>
      <div role="tablist" aria-label="Tasks in the test" className="mt-7 grid grid-cols-4 gap-1.5 md:flex">
        {tasks.map((t, n) => (
          <button
            key={t.name}
            {...tab(n)}
            aria-label={`${t.name}, ${t.minutes} minutes`}
            className="flex h-20 flex-col justify-between rounded-xl p-3 text-left text-ink opacity-75 transition-[opacity,transform] duration-200 hover:opacity-100 aria-selected:-translate-y-1.5 aria-selected:opacity-100 md:h-32"
            style={{ background: taskColors[t.kind], flex: `${t.minutes} 1 0` }}
          >
            <span className="font-display text-[20px] leading-none font-medium">{n + 1}</span>
            <span className="text-[14px] leading-none">{t.minutes} min</span>
          </button>
        ))}
      </div>
      <div id="tasks-panel" role="tabpanel" aria-labelledby={`tasks-tab-${i}`} className="mt-8 grid gap-x-12 gap-y-6 md:min-h-44 md:grid-cols-[0.9fr_1.1fr_1fr]">
        <div>
          <h3 className="text-[clamp(28px,2.8vw,40px)] leading-[1.05]">{task.name}</h3>
          <p className="mt-2 text-haze">{task.format}</p>
        </div>
        <div>
          <p className="text-[15px] text-haze">What the applicant does</p>
          <p className="mt-1.5 text-[19px] leading-[1.45]">{task.doing}</p>
        </div>
        <div>
          <p className="text-[15px] text-haze">What it shows you</p>
          <p className="mt-1.5 text-[19px] leading-[1.45]">{task.shows}</p>
        </div>
      </div>
    </div>
  );
}
