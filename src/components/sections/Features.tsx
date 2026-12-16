"use client";

import { Layers, Link2, MessagesSquare, ShieldCheck, Target, Users } from "lucide-react";
import { Container, Eyebrow, Reveal } from "@/components/ui/primitives";

/** Every product feature from the plan doc, in one grid. Hover lifts a card; nothing opens on click. */
const features = [
  {
    icon: Target,
    title: "Hiring Thesis",
    body: "Pick up to five essentials for the role. GrowthYari drafts the rest from your job description, and the bias check flags any line that could shut out good people.",
  },
  {
    icon: Link2,
    title: "Invite by link or CSV",
    body: "Send one link, or upload a list. Candidates open it in their browser. Nothing to install.",
  },
  {
    icon: Layers,
    title: "Evidence for every skill",
    body: "Each essential is marked shown or not, with the clip and the quote behind it. There's no overall score to hide behind.",
  },
  {
    icon: ShieldCheck,
    title: "Scored twice, reviewed when needed",
    body: "Each answer is scored against a fixed rubric and checked a second time. When the two checks disagree, a person reviews it before you see it.",
  },
  {
    icon: Users,
    title: "Applicant board",
    body: "Review every applicant in one list. Shortlist people, and request interviews from the same screen.",
  },
  {
    icon: MessagesSquare,
    title: "Company Round (optional)",
    body: "After the assessment, add a live round with your own team for the shortlist, with the same evidence in front of them.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-surface py-32 sm:py-40">
      <Container>
        <Reveal>
          <Eyebrow tone="violet">The product</Eyebrow>
          <h2 className="display mt-4 max-w-[760px] text-[40px] sm:text-[52px]">
            Everything a hiring round needs, <span className="serif">in one place.</span>
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <li className="flex h-full flex-col rounded-[22px] bg-white p-7 shadow-[0_0_0_1px_var(--border)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex size-11 items-center justify-center rounded-[14px] bg-violet-soft text-violet-ink">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-8 text-[21px] font-medium tracking-[-0.03em]">{f.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.body}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
