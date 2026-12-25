import type { Metadata } from "next";
import { AppClip } from "@/components/app/AppWindow";
import type { ClipName } from "@/components/app/screens";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, Note, PageTitle, Section } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "How Evidence-Based Hiring Works — GrowthYari",
  description: "Discover how GrowthYari helps employers define requirements, assess applicants and make informed hiring decisions.",
};

const steps: { clip: ClipName; tint: string; title: string; text: string[] }[] = [
  {
    clip: "thesis",
    tint: "bg-dusk",
    title: "Describe the job.",
    text: [
      "Paste your job post. GrowthYari drafts a list of skills, called a Hiring Thesis.",
      "Mark each skill as essential, preferred or trainable. Change anything you like. Nothing is used until you approve it.",
    ],
  },
  {
    clip: "invite",
    tint: "bg-blush",
    title: "Invite your applicants.",
    text: ["Share one link on WhatsApp or in your job post, or upload a list of up to 200 emails at a time.", "You see who has started, who has finished and who still needs a nudge."],
  },
  {
    clip: "call",
    tint: "bg-wash",
    title: "They take the test.",
    text: [
      "First they agree to be recorded. Then they do eight tasks in about an hour, from any browser, at any time of day.",
      "Three of the tasks are live calls. The AI customer talks, pushes back and listens, in English, Hindi or Hinglish.",
    ],
  },
  {
    clip: "applicants",
    tint: "bg-dusk",
    title: "See everyone side by side.",
    text: ["Every finished applicant lands in one list, checked against your must-haves.", "There is no total score and no ranking, so nobody is hidden from you by a number."],
  },
  {
    clip: "evidence",
    tint: "bg-blush",
    title: "Decide with proof.",
    text: ["Play any answer. Read the words behind each level. Judge it for yourself.", "Then shortlist, ask for an interview, or ask for more evidence. The decision is always yours."],
  },
];

const lanes: { who: string; color: string; does: (string | null)[] }[] = [
  { who: "You", color: "bg-ink text-white", does: ["Paste the job post and approve the skills", "Share the link", null, "Review and shortlist", "Interview and hire"] },
  { who: "GrowthYari", color: "bg-dusk", does: ["Drafts the skills", "Sends the invites", "Plays the customer, records and scores", "Checks everyone against your must-haves", "Tells them you’d like an interview"] },
  { who: "Applicant", color: "bg-blush", does: [null, "Opens the link and agrees to recording", "Does eight tasks in about an hour", null, "Comes to the interview"] },
];
const stages = ["Describe", "Invite", "Test", "Compare", "Decide"];

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(120px,20vh,196px)]">
        <PageTitle
          title="From job post to interview, in five steps."
          lead="You describe the job and share a link. GrowthYari runs the first round. Here is each step on the real screens, with sample people."
          className="[&_h1]:max-w-[11em]"
        >
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
        </PageTitle>
      </div>

      <ol className="wrap mt-[clamp(64px,8vw,112px)] flex flex-col gap-[clamp(72px,9vw,128px)]">
        {steps.map((s, i) => (
          <li key={s.clip} className="grid gap-x-[clamp(28px,4vw,64px)] gap-y-7 lg:grid-cols-[0.62fr_1.38fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-[clamp(32px,3.5vw,50px)]">
                {i + 1}. {s.title}
              </h2>
              {s.text.map((t) => (
                <p key={t} className="mt-4 max-w-[44ch] text-[18px] text-mute">
                  {t}
                </p>
              ))}
            </div>
            <div className={`mx-[calc(var(--gutter)*-1)] mb-12 px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(16px,2.2vw,32px)] ${s.tint}`}>
              <AppClip clip={s.clip} />
            </div>
          </li>
        ))}
      </ol>

      <Section>
        <Heading title="Who does what.">Most of the work in the middle is not yours any more.</Heading>
        <div className="mt-[clamp(32px,4.5vw,60px)] hidden gap-2 md:grid md:grid-cols-[104px_repeat(5,minmax(0,1fr))]" role="table" aria-label="Who does what at each step">
          <div role="row" className="contents">
            <span role="columnheader" className="sr-only">
              Who
            </span>
            {stages.map((s, i) => (
              <span key={s} role="columnheader" className={`pb-2 font-display text-[20px] font-medium tracking-[-0.02em] ${i ? "" : "col-start-2"}`}>
                {s}
              </span>
            ))}
          </div>
          {lanes.map((l) => (
            <div key={l.who} role="row" className="contents">
              <span role="rowheader" className="self-center font-medium">
                {l.who}
              </span>
              {l.does.map((d, i) =>
                d ? (
                  <span key={i} role="cell" className={`flex min-h-32 items-end rounded-2xl p-4 text-[16px] leading-[1.35] ${l.color}`}>
                    {d}
                  </span>
                ) : (
                  <span key={i} role="cell" className="flex items-end rounded-2xl bg-wash p-4 text-[16px] text-mute">
                    Nothing
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
        <ol className="mt-8 flex flex-col gap-8 md:hidden">
          {stages.map((s, i) => (
            <li key={s}>
              <h3>{s}</h3>
              <ul className="mt-3 flex flex-col gap-1.5">
                {lanes.map(
                  (l) =>
                    l.does[i] && (
                      <li key={l.who} className={`rounded-2xl px-4 py-3 ${l.color}`}>
                        <span className="block text-[14px]">{l.who}</span>
                        {l.does[i]}
                      </li>
                    ),
                )}
              </ul>
            </li>
          ))}
        </ol>
        <Note className="mt-5">Invites by link can stay open for 1 to 90 days. The applicant pays nothing.</Note>
      </Section>

      <EndBand title="See it with your own job post." lead="Bring one open role to a demo. We will draft the skills with you and show you the test." second={{ href: "/pricing", label: "See pricing" }} />
    </SiteShell>
  );
}
