import type { Metadata } from "next";
import { AppClip } from "@/components/app/AppWindow";
import { HourLine } from "@/components/pages/HourLine";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI-Assisted Custom Hiring Assessments — GrowthYari",
  description: "Assess sales and support applicants with live voice role-plays, recorded answers and written tasks that show demonstrated abilities.",
};

const languages = [
  { name: "English", line: "What if this one doesn’t work either?" },
  { name: "Hindi", line: "अगर इससे भी फ़ायदा नहीं हुआ तो?" },
  { name: "Hinglish", line: "Agar isse bhi kaam nahi hua toh?" },
];

const applicant = [
  { title: "They know what it is.", text: "Before anything starts, they are told the customer is an AI, that the call is recorded, and that AI scores it. They have to agree." },
  { title: "They need a browser and a microphone.", text: "The first task is a short video, so they need a camera too. There is nothing to install and nothing to pay." },
  { title: "They pick the time.", text: "Late evening after a shift is fine. Your team doesn’t need to be awake." },
];

export default function AssessmentsPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(112px,17vh,176px)]">
        <PageTitle
          title="One hour that feels like the job."
          lead="No quizzes and no “tell me about yourself”. Applicants do the work: they talk to customers, answer an email and take feedback. Pick a task to see what it is for."
          className="[&_h1]:max-w-[10em]"
        >
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
        </PageTitle>
        <div className="mt-[clamp(40px,5vw,72px)]">
          <HourLine />
        </div>
      </div>

      <Section>
        <Heading title="The hard part is live.">You can’t prepare a script for a customer who answers back. This is what the applicant sees during a call.</Heading>
        <div className="mx-[calc(var(--gutter)*-1)] mt-[clamp(32px,4.5vw,60px)] mb-12 bg-blush px-3 py-5 sm:mx-0 sm:rounded-[28px] sm:p-[clamp(18px,2.6vw,40px)]">
          <AppClip clip="call" />
        </div>
      </Section>

      <Section>
        <Heading title="It speaks the way your customers do.">The AI customer follows the applicant. If they switch from English to Hindi in the middle of a call, so does the customer.</Heading>
        <dl className="mt-[clamp(28px,4vw,56px)]">
          {languages.map((l) => (
            <div key={l.name} className="grid items-baseline gap-x-8 gap-y-1 border-t border-rule py-[clamp(16px,2vw,28px)] last:border-b sm:grid-cols-[9rem_1fr]">
              <dt className="text-mute">{l.name}</dt>
              <dd lang={l.name === "Hindi" ? "hi" : undefined} className="font-display text-[clamp(28px,4.2vw,60px)] leading-[1.15] tracking-[-0.035em]">
                {l.line}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <div className="grid items-end gap-x-[clamp(32px,6vw,96px)] gap-y-10 rounded-[28px] bg-dusk p-[clamp(24px,5vw,80px)] lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2>Add a round about your own business.</h2>
            <p className="mt-6 max-w-[46ch] text-[19px] text-[#33254f]">
              The Company Round is optional. It is one more voice call, written from your Hiring Thesis, with your product and your kind of customer.
            </p>
          </div>
          <ul className="font-display text-[clamp(22px,2vw,28px)] leading-[1.25] tracking-[-0.02em]">
            {["10 to 15 minutes, live", "One or two role-plays", "Two or three questions about the job", "Nothing goes out until you approve it"].map((t) => (
              <li key={t} className="border-t border-ink/20 py-4">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="grid gap-x-18 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="lg:sticky lg:top-28 lg:self-start">Fair to the person taking it.</h2>
        <ul className="border-b border-rule">
          {applicant.map((a) => (
            <li key={a.title} className="border-t border-rule py-6">
              <h3 className="text-[26px]">{a.title}</h3>
              <p className="mt-2 max-w-[56ch] text-[18px] text-mute">{a.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <EndBand title="Take a call yourself." lead="On a demo you can be the applicant. It is the fastest way to know if the test is any good." second={{ href: "/product/evidence", label: "Next: the evidence" }} />
    </SiteShell>
  );
}
