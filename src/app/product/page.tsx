import type { Metadata } from "next";
import Link from "next/link";
import { AppClip } from "@/components/app/AppWindow";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";
import { taskColors, tasks, testMinutes } from "@/lib/tasks";

export const metadata: Metadata = {
  title: "Evidence-Based Candidate Assessment Platform — GrowthYari",
  description: "Define hiring requirements, create practical assessments and review candidate evidence through one connected hiring platform.",
};

const pills = [
  { name: "Handles objections", level: "Essential", tone: "bg-app-ink text-white" },
  { name: "Asks for the sale", level: "Preferred", tone: "bg-app-violet-soft text-app-violet-ink" },
  { name: "Knows the product", level: "Trainable", tone: "bg-app-fill text-[#45454d]" },
];

const parts = [
  {
    title: "Hiring Thesis",
    text: "Your list of what a good hire looks like. AI drafts it from your job post, and you have the last word.",
    href: "/product/hiring-thesis",
    link: "See the Hiring Thesis",
    tint: "bg-dusk",
    picture: (
      <ul className="w-full rounded-[18px] bg-white px-5 font-app shadow-[0_24px_50px_-28px_rgb(45_25_95/0.7)]">
        {pills.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-3 border-t border-app-line py-4.5 first:border-0">
            {p.name}
            <span className={`rounded-full px-3 py-1 text-[13.5px] font-medium ${p.tone}`}>{p.level}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "The test",
    text: "Eight short tasks in about an hour. Three are live calls with an AI customer, the rest are recorded or written.",
    href: "/product/assessments",
    link: "See all eight tasks",
    tint: "bg-night",
    picture: (
      <div className="flex h-40 w-full gap-1.5" role="img" aria-label={`Eight tasks across ${testMinutes} minutes`}>
        {tasks.map((t) => (
          <span key={t.name} className="rounded-lg" style={{ background: taskColors[t.kind], flex: `${t.minutes} 1 0` }} />
        ))}
      </div>
    ),
  },
  {
    title: "Evidence",
    text: "A page for each applicant. Every skill has a level, and behind every level are their own words.",
    href: "/product/evidence",
    link: "See the evidence",
    tint: "bg-blush",
    picture: (
      <blockquote className="font-display text-[clamp(26px,2.6vw,38px)] leading-[1.25] tracking-[-0.03em]">
        <mark className="box-decoration-clone rounded-[4px] bg-[#ffb3bf] px-1 text-ink">“How long have you been using coconut oil?”</mark>
        <span className="mt-4 block font-app text-[17px] leading-normal tracking-normal">
          <b className="font-semibold text-app-green-ink">Strong.</b> Asked a question that found the real problem.
        </span>
      </blockquote>
    ),
  },
];

const included = [
  { when: "Before the test", items: ["Skills drafted from your job post", "Essential, preferred and trainable levels", "A bias check before you approve", "An optional round about your own business"] },
  { when: "Inviting people", items: ["One link for each job, open for 1 to 90 days", "A limit on how many can apply, if you want one", "Upload or paste up to 200 emails at a time", "A live count of who has started and finished"] },
  { when: "During the test", items: ["Live calls that follow the applicant’s language", "English, Hindi and Hinglish", "Clear consent before anything is recorded", "Works in a browser, with nothing to install"] },
  { when: "After the test", items: ["Recordings and full transcripts", "A level and a reason for each skill", "Shortlist, request an interview, ask for more evidence", "Notes for your team, and a record of who you hired"] },
];

export default function ProductPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(112px,17vh,176px)]">
        <PageTitle
          title="The whole first round, in one place."
          lead="Decide what you need, send one link, and read what each person can do. This is the list you work from when the calls are done."
          className="[&_h1]:max-w-[10.5em]"
        >
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
          <ButtonLink href="/how-it-works" look="soft">
            See every step
          </ButtonLink>
        </PageTitle>
        <div className="mx-[calc(var(--gutter)*-1)] mt-[clamp(40px,5vw,72px)] mb-12 bg-dusk px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(18px,2.6vw,40px)]">
          <AppClip clip="applicants" />
        </div>
      </div>

      <Section>
        <h2>Three parts that fit together.</h2>
        <div className="mt-[clamp(28px,4vw,56px)]">
          {parts.map((p) => (
            <article key={p.href} className="grid items-center gap-x-[clamp(28px,5vw,80px)] gap-y-7 border-t border-rule py-[clamp(28px,4vw,52px)] md:grid-cols-[1fr_1.15fr]">
              <div>
                <h3 className="text-[clamp(30px,3.2vw,46px)] leading-[1.05]">{p.title}</h3>
                <p className="mt-4 max-w-[42ch] text-[19px] text-mute">{p.text}</p>
                <Link href={p.href} className="mt-5 inline-block font-medium underline decoration-1 underline-offset-4 hover:decoration-2">
                  {p.link}
                </Link>
              </div>
              <div className={`flex min-h-[300px] items-center rounded-[28px] p-[clamp(22px,3.4vw,52px)] ${p.tint}`}>{p.picture}</div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2>What you get.</h2>
        <div className="mt-[clamp(28px,4vw,56px)] grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {included.map((g) => (
            <div key={g.when} className="border-t-2 border-ink pt-4">
              <h3>{g.when}</h3>
              <ul className="mt-4 flex flex-col gap-3 text-mute">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Heading title="What it will never do.">AI writes, plays the customer and scores. People decide.</Heading>
        <ul className="mt-[clamp(28px,4vw,56px)] font-display text-[clamp(30px,5.2vw,76px)] leading-[1.06] tracking-[-0.045em]">
          {["Reject anyone for you.", "Boil a person down to one number.", "Rank people in secret."].map((t) => (
            <li key={t} className="border-t border-rule py-[clamp(14px,2vw,28px)] last:border-b">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <EndBand title="Try it on one job." lead="Pick the role you find hardest to hire for. We will show you what the test looks like for it." second={{ href: "/contact", label: "Ask a question" }} />
    </SiteShell>
  );
}
