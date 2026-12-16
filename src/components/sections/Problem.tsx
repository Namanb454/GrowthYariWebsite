"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Art } from "@/components/ui/Art";
import { Title } from "@/components/ui/Title";
import { Container, Eyebrow, Reveal } from "@/components/ui/primitives";

const problems = [
  {
    slot: "problem-1-calendar.png",
    alt: "A recruiter's week calendar packed with back-to-back screening calls.",
    title: "Phone screens fill the week.",
    body: "Every applicant needs a call, a reschedule and a note. Your recruiters spend their days on first rounds instead of closing hires.",
  },
  {
    slot: "problem-2-resume.png",
    alt: "A resume that says excellent communication, with a question mark.",
    title: "A resume can't show you a call.",
    body: "Every resume says “excellent communication”. None of them shows how the person handles a customer who says the price is too high.",
  },
  {
    slot: "problem-3-interviewers.png",
    alt: "Three interviewers giving the same candidate three different scores.",
    title: "Every interviewer has a different bar.",
    body: "Two people can hear the same answer and reach different verdicts. Good salespeople get missed, and weak ones get through.",
  },
];

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="pt-28 sm:pt-40">
      <Container>
        <div className="max-w-[820px]">
          <Reveal>
            <Eyebrow tone="orange">The problem</Eyebrow>
          </Reveal>
          <div id="problem-title">
            <Title text="Hiring salespeople still runs on phone screens and *gut feel.*" className="mt-4 text-[42px] sm:text-[60px]" />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]">
              You can&apos;t tell who can sell until you hear them sell. So someone on your team ends up calling every applicant, one at a time.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.slot} delay={i * 0.08}>
              <article className="h-full overflow-hidden rounded-[18px] bg-white shadow-soft ring-1 ring-border transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift">
                <Art slot={p.slot} ratio="4:3" alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="p-6">
                  <h3 className="text-[19px] font-medium tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

const before = ["Your recruiter calls each applicant and takes notes", "Questions change from call to call", "The decision rests on someone's memory of the call"];
const after = ["Our voice AI plays the customer on every call", "Every applicant gets the same case and the same skills to show", "You decide from quotes and clips, not memory"];

export function Shift() {
  return (
    <section aria-labelledby="shift-title" className="pt-28 sm:pt-40">
      <Container>
        <div className="max-w-[900px]">
          <Reveal>
            <Eyebrow>What changes with GrowthYari</Eyebrow>
          </Reveal>
          <div id="shift-title">
            <Title text="You don't take the assessment. You don't sit in on it. *You read the evidence.*" className="mt-4 text-[40px] sm:text-[58px]" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <ShiftCard
            name="Today"
            badge="Your team does the calls"
            slot="shift-before.png"
            alt="A recruiter with a headset surrounded by ringing phones and a full calendar."
            items={before}
          />
          <ShiftCard
            name="With GrowthYari"
            badge="Our voice AI does the calls"
            slot="shift-after.png"
            alt="GrowthYari voice AI calling applicants while the hiring manager calmly reads three ready scorecards."
            items={after}
            good
          />
        </div>
      </Container>
    </section>
  );
}

function ShiftCard({ name, badge, slot, alt, items, good = false }: { name: string; badge: string; slot: string; alt: string; items: string[]; good?: boolean }) {
  const Icon = good ? Check : X;
  return (
    <Reveal delay={good ? 0.1 : 0}>
      <article
        className={cn(
          "h-full overflow-hidden rounded-[18px] bg-white",
          good ? "shadow-lift ring-2 ring-green/60" : "shadow-soft ring-1 ring-border",
        )}
      >
        <Art slot={slot} ratio="4:3" alt={alt} sizes="(min-width: 768px) 50vw, 100vw" />
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="title text-[30px]">{name}</h3>
            <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-medium", good ? "bg-green-soft text-green-ink" : "bg-surface text-ink-2")}>{badge}</span>
          </div>
          <ul className="mt-5 space-y-3">
            {items.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", good ? "bg-green text-white" : "bg-orange-soft text-orange-ink")}>
                  <Icon className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
