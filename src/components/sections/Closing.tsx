"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { demoHref, site } from "@/lib/site";
import { Art } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Button, Container, Reveal, ease } from "@/components/ui/primitives";

const faqs = [
  {
    q: "Does anyone from our team need to be on the calls?",
    a: "No. Our voice AI plays the customer on every call and runs the whole assessment. Your team sets up the role once and reads the scorecards at the end.",
  },
  {
    q: "How long does the assessment take for an applicant?",
    a: `About ${site.assessmentMinutes} minutes for all eight tasks, on a phone or a laptop, at a time that suits them. There's no app to install.`,
  },
  { q: "Which languages does it work in?", a: "English, Hindi and Hinglish. Applicants choose, and accent is never part of the score." },
  {
    q: "What do we see for each applicant?",
    a: "Every skill in your Hiring Thesis, marked strong, competent or emerging, with the clip and the quote behind it. There's no single overall score, so you compare people on the evidence.",
  },
  {
    q: "How are answers scored and checked?",
    a: "Each answer is scored against a fixed rubric and checked twice. When the checks disagree, a person on our team reviews it before you see it.",
  },
  {
    q: "What about consent and applicant data?",
    a: "Applicants agree before anything is recorded, and their answers are used only for hiring. They choose which employers see their answers.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 pt-28 sm:pt-40">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div id="faq-title">
          <Title text="Questions employers *ask us*" className="text-[42px] sm:text-[56px]" />
        </div>
        <ul className="divide-y divide-dashed divide-line border-y border-dashed border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] font-medium tracking-[-0.01em]"
                  >
                    {f.q}
                    <Plus className={cn("size-5 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-45")} aria-hidden />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[620px] pb-6 text-[15.5px] leading-relaxed text-ink-2">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-20 px-3 pt-28 sm:px-5 sm:pt-40">
      <div className="mx-auto max-w-[1184px] overflow-hidden rounded-[28px] bg-brand text-white">
        <div className="grid items-center gap-10 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <div id="book-title">
              <Title text="Your next sales hire, *with proof.*" className="text-[46px] sm:text-[72px]" />
            </div>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-white/75 sm:text-[18px]">
                Book a short call about a role you&apos;re hiring for now, and we&apos;ll show you how GrowthYari would assess it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={demoHref} size="lg" variant="light" arrow>
                  Book a demo
                </Button>
                <Button href="/#try" size="lg" className="bg-white/10 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] hover:bg-white/15">
                  Hear a session again
                </Button>
              </div>
              <p className="mt-6 text-[14px] text-white/65">
                Or write to{" "}
                <a href={`mailto:${site.contactEmail}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {site.contactEmail}
                </a>
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[20px] bg-white/5 ring-1 ring-white/15 [&_[role=img]]:border-white/25 [&_span]:text-white/70">
              <Art slot="final-cta.png" ratio="1:1" alt="The GrowthYari mark at the centre, with applicants connected around it." sizes="380px" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
