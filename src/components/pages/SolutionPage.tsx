import type { ReactNode } from "react";
import { CallLoop } from "@/components/call/CallLoop";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { customers, type CustomerKey } from "@/lib/customers";
import { demoHref } from "@/lib/site";

export type Solution = {
  who: CustomerKey;
  /** Background of the call panel. */
  tint: string;
  title: ReactNode;
  lead: string;
  /** One customer line with two replies to compare. */
  test: { asked: string; weak: string; weakWhy: string; strong: string; strongWhy: string };
  skillsTitle: string;
  skills: { name: string; ask: string }[];
  /** Things customers of this team say. */
  heard: string[];
  end: string;
  endLead: string;
};

/** One page for one kind of team. Same frame each time; the customer, the answers and the skills change. */
export function SolutionPage({ who, tint, title, lead, test, skillsTitle, skills, heard, end, endLead }: Solution) {
  const c = customers[who];
  return (
    <SiteShell>
      <div className="wrap grid items-center gap-[clamp(32px,5vw,80px)] pt-[clamp(108px,15vh,152px)] lg:grid-cols-[1.05fr_1fr]">
        <PageTitle title={title} lead={lead} className="[&_h1]:text-[clamp(42px,5.4vw,82px)]">
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
          <ButtonLink href="/how-it-works" look="soft">
            See how it works
          </ButtonLink>
        </PageTitle>
        <div className="rounded-[28px] p-[clamp(20px,3vw,40px)]" style={{ background: tint }}>
          <div className="flex justify-center">
            <CallLoop who={who} />
          </div>
          <p className="mt-6 text-center text-[16px] text-ink/75">
            {c.name}. {c.about}. Played by AI, in {c.language}.
          </p>
        </div>
      </div>

      <Section>
        <Heading title="Which one would you hire?">Same customer, same line, two applicants. A resume can’t show you this. A call can.</Heading>
        <div className="mt-[clamp(36px,5vw,64px)] rounded-[28px] bg-wash p-[clamp(20px,4vw,64px)]">
          <p className="text-mute">
            {c.name} says: “{test.asked}”
          </p>
          <div className="mt-7 grid gap-x-[clamp(28px,5vw,80px)] gap-y-9 md:grid-cols-2">
            {[
              { said: test.weak, why: test.weakWhy, level: "Limited", good: false },
              { said: test.strong, why: test.strongWhy, level: "Strong", good: true },
            ].map((a) => (
              <figure key={a.level} className="flex flex-col">
                <blockquote className="flex-1 font-display text-[clamp(24px,2.6vw,38px)] leading-[1.22] tracking-[-0.03em]">
                  <mark className={`box-decoration-clone rounded-[4px] px-1 text-ink ${a.good ? "bg-[#ffc4cd]" : "bg-[#e2dce7]"}`}>“{a.said}”</mark>
                </blockquote>
                <figcaption className="mt-6 border-t border-[#d5cbdc] pt-4 text-[18px]">
                  <b className={`font-semibold ${a.good ? "text-app-green-ink" : "text-app-orange-ink"}`}>{a.level}.</b> {a.why}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section className="grid gap-x-18 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="lg:sticky lg:top-28 lg:self-start">{skillsTitle}</h2>
        <dl className="border-b border-rule">
          {skills.map((k) => (
            <div key={k.name} className="grid gap-x-8 gap-y-1 border-t border-rule py-6 sm:grid-cols-[0.8fr_1.2fr]">
              <dt className="font-display text-[24px] leading-[1.2] font-medium tracking-[-0.025em]">{k.name}</dt>
              <dd className="text-[18px] text-mute">{k.ask}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <Heading title="Add a round about your business.">
          The Company Round is a voice call of 10 to 15 minutes. GrowthYari drafts one or two role-plays from your Hiring Thesis, and you approve them. It could start with lines like these.
        </Heading>
        <ul className="mt-[clamp(28px,4vw,56px)] font-display text-[clamp(26px,3.6vw,52px)] leading-[1.14] tracking-[-0.035em]">
          {heard.map((h) => (
            <li key={h} className="border-t border-rule py-[clamp(16px,2vw,28px)] last:border-b">
              “{h}”
            </li>
          ))}
        </ul>
      </Section>

      <EndBand title={end} lead={endLead} second={{ href: "/product/assessments", label: "See the full test" }} />
    </SiteShell>
  );
}
