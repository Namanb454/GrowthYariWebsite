"use client";

import { Art } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Container, Eyebrow, Reveal } from "@/components/ui/primitives";

const items = [
  {
    title: "In the language they sell in.",
    body: "Applicants choose English, Hindi or Hinglish. Everyone gets the same scenario and is judged on the same skills, whoever reviews them. Accent is never part of the score.",
    slot: "fair-1-languages.png",
    alt: "Three language chips, English, Hindi and Hinglish, with a waveform.",
  },
  {
    title: "A report and a 7-day plan for everyone.",
    body: "Every applicant, hired or not, gets their own report and a short practice plan, so taking the assessment is worth their time.",
    slot: "fair-2-plan.png",
    alt: "A phone showing Day 1 of your 7-day plan.",
  },
  {
    title: "Applicants control their answers.",
    body: "Applicants agree before anything is recorded and choose which employers see their answers. Their private report is never shown to you.",
    slot: "fair-3-control.png",
    alt: "A candidate toggling which employers can see their answers.",
  },
];

/** Hunar-style numbered differentiators. */
export function Fair() {
  return (
    <section id="fair" aria-labelledby="fair-title" className="scroll-mt-20 pt-28 sm:pt-40">
      <Container>
        <div className="max-w-[900px]">
          <Reveal>
            <Eyebrow>Fair to every applicant</Eyebrow>
          </Reveal>
          <div id="fair-title">
            <Title text="Judged on what they can do, not where they studied or *how they sound.*" className="mt-4 text-[40px] sm:text-[58px]" />
          </div>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.slot}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[18px] bg-white shadow-soft ring-1 ring-border transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="p-6 pb-5">
                    <p className="title text-[52px] leading-none text-green">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-4 text-[19px] font-medium tracking-[-0.02em]">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{it.body}</p>
                  </div>
                  <Art slot={it.slot} ratio="4:3" alt={it.alt} sizes="(min-width: 768px) 33vw, 100vw" className="mt-auto" />
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
