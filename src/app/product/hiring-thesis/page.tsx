import type { Metadata } from "next";
import { AppClip } from "@/components/app/AppWindow";
import { ThesisBoard } from "@/components/pages/ThesisBoard";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Create a Role-Specific Hiring Thesis — GrowthYari",
  description: "Define essential, preferred and trainable competencies with an AI-assisted Hiring Thesis built around your business requirements.",
};

const from = "Dynamic go-getter with excellent communication skills. Must be a team player and work under pressure. Graduate. Two years’ experience preferred.";
const to = [
  { word: "Excellent communication skills", means: "Explains the price to a customer who thinks it’s too high" },
  { word: "Dynamic go-getter", means: "Asks for the sale before the call ends" },
  { word: "Works under pressure", means: "Stays calm when a customer is angry" },
  { word: "Two years’ experience", means: "Trainable. You’ll teach the product in week one" },
];

const process = [
  { title: "You paste, it drafts.", text: "Give it a job post, or a few lines about the role. AI suggests the skills and how much each one matters." },
  { title: "You change it.", text: "Add, remove or move anything. You know your customers better than any draft does." },
  { title: "It checks for bias.", text: "Before you approve, GrowthYari points out anything that could shut out good people unfairly." },
  { title: "You approve it.", text: "From then on, every applicant for this job is checked against the same list." },
];

export default function HiringThesisPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(112px,17vh,176px)]">
        <PageTitle
          title="Decide what good looks like first."
          lead="A Hiring Thesis is a short list of what someone must be able to do in the job. You agree on it once, and every applicant is checked against it."
          className="[&_h1]:max-w-[10em]"
        >
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
        </PageTitle>
        <div className="mx-[calc(var(--gutter)*-1)] mt-[clamp(40px,5vw,72px)] mb-12 bg-blush px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(18px,2.6vw,40px)]">
          <AppClip clip="thesis" />
        </div>
      </div>

      <Section>
        <Heading title="A job post is only the start.">Most job posts ask for things nobody can check. A Hiring Thesis turns them into things you can watch someone do.</Heading>
        <div className="mt-[clamp(36px,5vw,72px)] grid items-start gap-[clamp(28px,5vw,80px)] lg:grid-cols-[0.8fr_1.2fr]">
          <figure className="-rotate-1 rounded-lg bg-wash p-[clamp(22px,3vw,40px)] text-[19px] leading-[1.7]">
            <figcaption className="mb-4 font-semibold">Sales executive wanted</figcaption>
            {from}
          </figure>
          <dl className="border-b border-rule">
            {to.map((t) => (
              <div key={t.word} className="grid gap-x-8 gap-y-1 border-t border-rule py-5.5 sm:grid-cols-[0.75fr_1.25fr]">
                <dt className="text-mute line-through decoration-1">{t.word}</dt>
                <dd className="font-display text-[clamp(21px,1.8vw,26px)] leading-[1.25] tracking-[-0.02em]">{t.means}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <Heading title="Same job title, different job.">All three are hiring a “sales executive”. See how the list changes with the company.</Heading>
        <ThesisBoard />
      </Section>

      <Section className="grid gap-x-18 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="lg:sticky lg:top-28 lg:self-start">AI writes the draft. You own it.</h2>
        <ol className="border-b border-rule">
          {process.map((p) => (
            <li key={p.title} className="border-t border-rule py-6">
              <h3 className="text-[26px]">{p.title}</h3>
              <p className="mt-2 max-w-[56ch] text-[18px] text-mute">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <EndBand title="Bring us a job post." lead="We will turn it into a Hiring Thesis with you on the call." second={{ href: "/product/assessments", label: "Next: the test" }} />
    </SiteShell>
  );
}
