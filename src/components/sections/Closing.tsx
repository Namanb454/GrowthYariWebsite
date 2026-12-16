"use client";

import { Plus } from "lucide-react";
import { demoHref, loginHref, site, whatsappHref } from "@/lib/site";
import { Button, Container, Reveal, SectionHead, Words } from "@/components/ui/primitives";
import { Landscape } from "./Landscape";

/* ---------------- Demo: what a call with us covers (no free offer) ---------------- */

const demoSteps = [
  { n: "01", title: "Bring one open role", body: "Share the job description. We draft the Hiring Thesis with you on the call." },
  { n: "02", title: "Take the assessment yourself", body: "Do a live AI customer call, so you hear exactly what candidates hear." },
  { n: "03", title: "See real evidence", body: "Walk through a full applicant review, clip by clip, and ask us anything." },
];

export function Demo() {
  return (
    <section id="demo" className="border-t border-border py-32 sm:py-40">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-16">
          <SectionHead
            eyebrow={`A ${site.demoMinutes}-minute demo`}
            title={
              <>
                See it on your <span className="serif">next</span> hiring round.
              </>
            }
            sub="A short call with our team, built around a role you're hiring for right now."
          />
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
            <Button href={demoHref} size="lg" arrow>
              Book a demo
            </Button>
            <Button href={whatsappHref} variant="link">
              Or message us on WhatsApp
            </Button>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-4 md:grid-cols-3">
          {demoSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="flex h-full flex-col rounded-[20px] bg-surface p-7">
                <span className="num text-[13px] text-muted">{s.n}</span>
                <h3 className="mt-12 text-[21px] font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- FAQ: answers are always in the HTML (details/summary) ---------------- */

const faqs: [string, string][] = [
  [
    "How long does the assessment take for a candidate?",
    `About ${site.assessmentMinutes} minutes across eight tasks. Candidates can take it on a phone or laptop, whenever suits them, and pause between tasks.`,
  ],
  [
    "Which languages does it work in?",
    `${site.languages.join(", ").replace(/, (?=[^,]*$)/, " and ")}. Candidates choose, and can switch mid-sentence the way people really talk. Accent is never scored.`,
  ],
  [
    "How long does setup take?",
    "You set up the Hiring Thesis yourself. GrowthYari drafts it from your job description, you mark what's essential, and you can invite candidates as soon as you approve it.",
  ],
  [
    "What do we see for each candidate?",
    "Every skill in your Hiring Thesis, marked as shown or not, with the clip and the quote behind it. There's no single overall score. You compare people on the evidence.",
  ],
  [
    "How are answers scored and checked?",
    "Each answer is scored against a fixed rubric and checked twice. When the checks disagree, a person reviews it before you see it.",
  ],
  [
    "What about consent and candidate data?",
    "Candidates agree before anything is recorded, and their answers are used only for hiring. They choose which employers see their evidence.",
  ],
];

export function Faq() {
  return (
    <section id="faq" className="bg-surface py-32 sm:py-40">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <SectionHead eyebrow="FAQ" title={<>Questions hiring teams <span className="serif">ask</span> us.</>} />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[600px] pb-6 text-[16px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Closing: headline word by word, the landscape returns as a thin band ---------------- */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <Container className="text-center">
        <h2 className="display mx-auto max-w-[760px] text-[44px] sm:text-[68px]">
          <Words text="Your next sales hire, with proof." accent="proof" inView />
        </h2>
        <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Button href={demoHref} size="lg" arrow>
            Book a demo
          </Button>
          <Button href={loginHref} variant="link">
            Sign in
          </Button>
        </Reveal>
      </Container>
      <div className="relative mx-auto mt-20 h-[180px] max-w-[1240px] overflow-hidden rounded-t-[24px] px-3 sm:h-[220px] sm:px-5">
        <div className="relative size-full overflow-hidden rounded-t-[24px]">
          <Landscape id="ls-band" className="absolute -bottom-[150px] left-0 h-[620px] w-full" />
        </div>
      </div>
    </section>
  );
}
