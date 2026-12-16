"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Reveal, SectionHead, ease } from "@/components/ui/primitives";
import { CandidateScene } from "@/components/ui/Scenes";

const points = [
  { title: "Same case, same rubric", body: "Every applicant gets the same scenario and is judged against the same skills, whoever reviews them." },
  { title: "Bias-checked before it goes live", body: "The Hiring Thesis is checked for lines that judge accent, age, gender or background instead of skill." },
  { title: "A report and a 7-day plan for everyone", body: "Every candidate, hired or not, gets their own report and a short practice plan to get better." },
  { title: "Candidates control their evidence", body: "They choose which employers see their answers. Their private report is never shown to you." },
];

const report = [
  { skill: "Discovery", level: 3 },
  { skill: "Objection handling", level: 4 },
  { skill: "Product communication", level: 2 },
  { skill: "Written communication", level: 3 },
];

export function Fair() {
  const reduce = useReducedMotion();
  return (
    <section id="fair" className="border-t border-border py-32 sm:py-40">
      <Container>
        <SectionHead
          eyebrow="Fair to candidates"
          tone="blue"
          title={
            <>
              Same case, same rules, for <span className="serif">every</span> applicant.
            </>
          }
          sub="Good salespeople come from everywhere. GrowthYari judges what they can do, not where they studied or how they sound."
        />

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          <ol className="flex flex-col gap-8">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <li className="flex gap-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue-ink">
                    <Check className="size-4" strokeWidth={2.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-medium tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1.5 max-w-[420px] text-[15.5px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          {/* A candidate report that builds itself line by line */}
          <div className="relative self-start overflow-hidden rounded-[26px] p-4 sm:p-10 sm:pt-24">
          <CandidateScene className="absolute inset-0 size-full" />
          <motion.div
            initial={reduce ? false : "hide"}
            whileInView="show"
            viewport={{ once: true, margin: "-15% 0px" }}
            className="relative rounded-[22px] bg-white/95 p-6 shadow-lift backdrop-blur-md sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] text-muted">Your report</p>
                <p className="mt-1 text-[20px] font-medium tracking-[-0.03em]">Priya S.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[12px] text-muted">
                <Lock className="size-3" aria-hidden /> Private to you
              </span>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {report.map((r, i) => (
                <motion.li
                  key={r.skill}
                  variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.15, ease }}
                  className="flex items-center justify-between py-3 text-[14.5px]"
                >
                  {r.skill}
                  <span className="flex gap-[3px]" aria-label={`Level ${r.level} of 4`}>
                    {[1, 2, 3, 4].map((s) => (
                      <motion.span
                        key={s}
                        variants={{ hide: { scaleY: 0.3, opacity: 0.3 }, show: { scaleY: 1, opacity: 1 } }}
                        transition={{ duration: 0.4, delay: 0.35 + i * 0.15 + s * 0.05, ease }}
                        className={cn("h-4 w-2.5 origin-bottom rounded-[3px]", s <= r.level ? "bg-blue" : "bg-ink/[0.07]")}
                      />
                    ))}
                  </span>
                </motion.li>
              ))}
            </ul>
            <motion.div
              variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, delay: 0.95, ease }}
              className="mt-5 rounded-xl bg-blue-soft px-4 py-3.5"
            >
              <p className="text-[12px] text-blue-ink">Day 1 of your 7-day plan · 15 min</p>
              <p className="mt-1 text-[14.5px] font-medium">Ask two questions before you recommend anything.</p>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
