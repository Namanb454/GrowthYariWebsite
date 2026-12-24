"use client";

import { useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/math";
import { END, useClip, useOnScreen } from "@/lib/motion";
import { AppWindow } from "@/components/app/AppWindow";
import { clips, type ClipName } from "@/components/app/screens";
import { Heading, Note, Section } from "@/components/ui/sections";
import { useTabs } from "@/components/ui/Tabs";

const steps: { clip: ClipName; name: string; say: string }[] = [
  { clip: "thesis", name: "Describe the role", say: "Paste your job post. GrowthYari drafts the skills to look for. You change anything, then approve." },
  { clip: "invite", name: "Invite applicants", say: "Share one link or upload your list. Everyone gets the same test." },
  { clip: "call", name: "They do the tasks", say: "Eight short tasks from the real job: calls with an AI customer, emails and follow-ups. This is the applicant’s screen." },
  { clip: "applicants", name: "Compare the evidence", say: "Everyone who finishes lands in one list, checked against your must-haves. Pick a person to see why." },
  { clip: "evidence", name: "Decide with proof", say: "Open the evidence. Play the answer, read the words behind the level, then ask for an interview." },
];

/** The product working, step by step. It moves on by itself until the visitor pauses it. */
export function Tour() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(box);
  const { clip, say } = steps[step];
  const { length } = clips[clip];
  const { t, still, seek } = useClip(length, seen && playing, (restart) => {
    setStep((step + 1) % steps.length);
    restart(0);
  });
  const go = (i: number) => {
    setStep(i);
    seek(0);
  };
  const { tab, buttons } = useTabs(steps.length, step, go, "tour");

  /* On a phone the step names scroll sideways: keep the current one in view. */
  useEffect(() => {
    const row = list.current;
    const button = buttons.current[step];
    if (row && button && row.scrollWidth > row.clientWidth) row.scrollTo({ left: button.offsetLeft - row.offsetLeft - 12, behavior: still ? "auto" : "smooth" });
  }, [step, still, buttons]);

  return (
    <Section id="how">
      <Heading title="From job post to proof, in one place.">This is the GrowthYari dashboard at work on a sample sales job. Five steps, from the job post to the interview.</Heading>
      <div className="mt-[clamp(32px,4.5vw,56px)] flex items-center gap-4">
        <div ref={list} role="tablist" aria-label="Steps of a hire" className="no-bar flex flex-1 gap-5 overflow-x-auto lg:grid lg:grid-cols-5 lg:gap-[clamp(10px,1.5vw,22px)]">
          {steps.map((q, i) => (
            <button
              key={q.name}
              {...tab(i)}
              className="relative min-h-14 flex-none border-t-2 border-rule pt-3.5 pb-4 text-left font-display text-[clamp(16px,1.4vw,20px)] leading-[1.2] font-medium tracking-[-0.02em] whitespace-nowrap text-mute transition-colors hover:text-ink aria-selected:text-ink"
            >
              {q.name}
              <span className="absolute -top-0.5 left-0 h-0.5 bg-ink" style={{ width: i === step ? `${clamp(t === END ? 1 : t / length) * 100}%` : 0 }} />
            </button>
          ))}
        </div>
        {!still && (
          <button type="button" onClick={() => setPlaying((v) => !v)} className="min-h-11 rounded-full bg-wash px-4 text-[15px] font-medium hover:bg-rule">
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>
      <div ref={box} className="mx-[calc(var(--gutter)*-1)] mt-1.5 bg-dusk px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(18px,2.6vw,40px)]">
        <p className="mb-4.5 min-h-[3.9em] max-w-[34em] px-1.5 font-display text-[clamp(20px,2vw,28px)] leading-[1.25] font-medium tracking-[-0.025em] sm:min-h-[2.5em] sm:px-0">{say}</p>
        <AppWindow clip={clip} t={t} id="tour-panel" labelledBy={`tour-tab-${step}`} />
      </div>
      <Note>Sample company, people and numbers. Screens are simplified from the real product.</Note>
    </Section>
  );
}
