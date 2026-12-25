"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Note } from "@/components/ui/sections";
import { useTabs } from "@/components/ui/Tabs";

const answers = [
  { level: "Limited", text: "You’ll have to email our billing team.", why: "Sends the customer away without checking anything." },
  { level: "Emerging", text: "Sorry about that. It usually gets refunded automatically.", why: "Says sorry, but guesses instead of checking." },
  { level: "Competent", text: "I can see both payments. I’m refunding one now.", why: "Checks, then fixes it. Doesn’t say when the money will arrive." },
  { level: "Strong", text: "I can see both payments. One goes back today, and I’ll message you by six when it’s done.", why: "Checks, fixes it, and gives a time the customer can count on." },
];

/** One customer line, answered at each of the four levels. */
export function AnswerStairs() {
  const [i, setI] = useState(3);
  const { tab } = useTabs(answers.length, i, setI, "levels");
  const a = answers[i];
  return (
    <>
      <div className="mt-[clamp(36px,5vw,72px)] grid items-end gap-[clamp(28px,5vw,80px)] lg:grid-cols-2">
        <div role="tablist" aria-label="Levels" className="grid h-[clamp(240px,30vw,400px)] grid-cols-4 items-end gap-2 sm:gap-3">
          {answers.map((q, n) => (
            <button
              key={q.level}
              {...tab(n)}
              className={cn(
                "flex items-end rounded-t-2xl rounded-b-md p-2.5 text-left font-display text-[clamp(14px,1.5vw,21px)] leading-none font-medium tracking-[-0.02em] transition-colors duration-200 sm:p-4",
                n <= i ? "bg-rose text-ink" : "bg-wash text-mute hover:bg-rule",
              )}
              style={{ height: `${28 + n * 24}%` }}
            >
              {q.level}
            </button>
          ))}
        </div>
        <div id="levels-panel" role="tabpanel" aria-labelledby={`levels-tab-${i}`} className="flex flex-col justify-end lg:min-h-[340px]">
          <p className="text-mute">The customer says: “I paid twice and nobody told me.”</p>
          <blockquote key={i} className="mt-4 font-display text-[clamp(26px,3vw,44px)] leading-[1.14] tracking-[-0.035em] motion-safe:animate-[rise_0.4s_cubic-bezier(0.2,0.8,0.2,1)]">
            “{a.text}”
          </blockquote>
          <p className="mt-6 border-t border-rule pt-5 text-[19px]">
            <b className="font-semibold">{a.level}.</b> {a.why}
          </p>
        </div>
      </div>
      <Note className="mt-6">Sample answers.</Note>
    </>
  );
}
