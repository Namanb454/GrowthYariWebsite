"use client";

import { Container, Eyebrow, Reveal } from "@/components/ui/primitives";
import { site } from "@/lib/site";

const facts = [
  { big: `${site.assessmentMinutes} min`, title: "Eight tasks, one case study", body: "A realistic sales day with one company and one product, start to finish." },
  { big: "3", title: "Languages", body: "English, Hindi and Hinglish. Candidates choose, and accent is never scored." },
  { big: "0", title: "Overall scores", body: "You get evidence for each skill: the clip, the quote, and whether it was shown." },
];

/** What GrowthYari is, in plain words, before the story starts. */
export function Explain() {
  return (
    <section id="about" className="py-32 sm:py-40">
      <Container className="grid gap-16 md:grid-cols-[1fr_1fr] md:items-center">
        <Reveal>
          <Eyebrow tone="green">What GrowthYari is</Eyebrow>
          <h2 className="display mt-4 text-[40px] sm:text-[52px]">
            A sales hiring test that works <span className="serif">like the job.</span>
          </h2>
          <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]">
            GrowthYari is an assessment you run before you make a sales hire. Every candidate works the same realistic case: a short intro video, live AI
            customer calls, a voice pitch, written tasks and a revision.
          </p>
          <p className="mt-4 max-w-[540px] text-[17px] leading-relaxed text-muted sm:text-[18px]">
            You don&apos;t get a score out of ten. You get what each candidate showed you, skill by skill, with the clip behind it, and you decide who to talk to
            next. Built for inside sales, telesales and insurance advisor hiring.
          </p>
        </Reveal>

        <ol className="grid gap-4">
          {facts.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <li className="flex items-center gap-8 rounded-[20px] bg-white p-7 shadow-[0_0_0_1px_var(--border)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lift">
                <span className="num min-w-[130px] text-[40px] leading-none tracking-[-0.02em]">{f.big}</span>
                <span>
                  <span className="block text-[18px] font-medium tracking-[-0.02em]">{f.title}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{f.body}</span>
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
