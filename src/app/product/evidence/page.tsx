import type { Metadata } from "next";
import { AppClip } from "@/components/app/AppWindow";
import { MatchDot, type Match } from "@/components/app/parts";
import { AnswerStairs } from "@/components/pages/AnswerStairs";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Evidence-Backed Candidate Evaluations — GrowthYari",
  description: "Understand candidate performance through competency evaluations, supporting quotes, transcripts and assessment evidence.",
};

const matchRows: { match: Match; name: string; text: string }[] = [
  { match: "direct", name: "Direct", text: "They showed this exact skill in the test." },
  { match: "transferable", name: "Transferable", text: "They showed something close. It may carry over to your job." },
  { match: "needs", name: "Needs assessment", text: "The test didn’t show enough to say. Ask about it in the interview." },
  { match: "missing", name: "Missing", text: "They had the chance to show it, and didn’t." },
];

const checks = [
  { title: "Scored twice", text: "Two separate AI scorings look at the same answer. If they disagree, the answer is flagged for a person on our team to review." },
  { title: "Quotes are checked", text: "Every quote is matched to the transcript, so no one is judged on words they never said." },
  { title: "You have the final word", text: "A level is advice. The recording is right there, and only you decide who moves forward." },
  { title: "Changes are recorded", text: "If our team changes a level, we keep a record of what changed and why." },
];

export default function EvidencePage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(112px,17vh,176px)]">
        <PageTitle
          title="Don’t trust a score. Read the proof."
          lead="Every level comes with the applicant’s own words, the recording and the reason. If you can’t see why, it doesn’t count."
          className="[&_h1]:max-w-[10em]"
        >
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
        </PageTitle>
        <div className="mx-[calc(var(--gutter)*-1)] mt-[clamp(40px,5vw,72px)] mb-12 bg-dusk px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(18px,2.6vw,40px)]">
          <AppClip clip="evidence" />
        </div>
      </div>

      <Section>
        <Heading title="Four levels, in plain words.">Each skill is limited, emerging, competent or strong. Pick a level to hear the difference on one customer line.</Heading>
        <AnswerStairs />
      </Section>

      <Section>
        <Heading title="Checked against your list.">You said which skills matter. For each one, you see how close the applicant came.</Heading>
        <dl className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(28px,5vw,80px)] md:grid-cols-2">
          {matchRows.map((m) => (
            <div key={m.match} className="flex items-start gap-5 border-t border-rule py-7">
              <MatchDot match={m.match} className="size-14! [&_svg]:size-6!" />
              <div>
                <dt className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.025em]">{m.name}</dt>
                <dd className="mt-1.5 max-w-[38ch] text-[18px] text-mute">{m.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>

      <div data-tone="night" className="mt-[clamp(96px,12vw,176px)] -mb-[clamp(96px,12vw,176px)] bg-night text-white">
        <div className="wrap py-[clamp(80px,10vw,144px)]">
          <h2 className="max-w-[13em]">AI makes mistakes. So we check its work.</h2>
          <ul className="mt-[clamp(36px,5vw,72px)] grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map((c) => (
              <li key={c.title} className="border-t border-night-line pt-5">
                <h3>{c.title}</h3>
                <p className="mt-2.5 text-haze">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <EndBand title="See a full report." lead="We will walk you through one applicant’s page, from the first call to the last reason." second={{ href: "/solutions", label: "Find your team" }} />
    </SiteShell>
  );
}
