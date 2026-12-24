import type { Metadata } from "next";
import { VolumeAsk } from "@/components/pages/VolumeAsk";
import { SiteShell } from "@/components/site/SiteShell";
import { Faq } from "@/components/ui/Faq";
import { EndBand, PageTitle, Section } from "@/components/ui/sections";

export const metadata: Metadata = {
  title: "Credit-Based Assessment Pricing — GrowthYari",
  description: "Understand GrowthYari's flexible credit-based assessment model and find a solution for your hiring requirements.",
};

const covered = ["The live calls with the AI customer", "Every recorded and written task", "Recordings and full transcripts", "A level and a reason for each skill", "The quotes behind each level"];

const steps = [
  { title: "You add credits.", text: "Your company has one balance, for all your jobs and everyone on your team." },
  { title: "Applicants take the test.", text: "Send the link to as many people as you like." },
  { title: "Credits are used.", text: "They come off your balance as applicants do the test." },
];

const faqs = [
  { q: "What is a credit?", a: "A credit is how we count test usage. Your company buys credits, and they are used as your applicants take the test." },
  { q: "Does every test use the same number of credits?", a: "No. It depends on what is in the test and what the applicant completes. A test with a Company Round has more in it." },
  { q: "Do applicants pay anything?", a: "No. The employer pays. If anyone asks you for money to take a GrowthYari test, it is not us." },
  { q: "Can we buy more credits later?", a: "Yes. You can add credits whenever you need them." },
  { q: "How much will it cost for us?", a: "It depends on how many people you want to test and for which roles. Tell us both, and we will give you a price." },
];

export default function PricingPage() {
  return (
    <SiteShell>
      <div className="wrap grid items-center gap-[clamp(32px,5vw,80px)] pt-[clamp(108px,16vh,168px)] lg:grid-cols-2">
        <PageTitle
          title="Pay for the tests people take."
          lead="You buy credits, and your applicants use them when they take the test. Applicants never pay."
          className="[&_h1]:text-[clamp(44px,5.8vw,88px)]"
        />
        <VolumeAsk />
      </div>

      <Section>
        <h2>How credits work.</h2>
        <ol className="mt-[clamp(28px,4vw,56px)] grid gap-x-12 gap-y-9 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-[clamp(26px,2.4vw,34px)] leading-[1.1]">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[18px] text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-start gap-x-[clamp(32px,6vw,96px)] gap-y-9 rounded-[28px] bg-blush p-[clamp(24px,5vw,80px)] lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2>What each test covers.</h2>
            <p className="mt-6 max-w-[40ch] text-[19px] text-[#6c4551]">Everything you need to judge one applicant, from the first call to the last reason.</p>
          </div>
          <ul className="font-display text-[clamp(22px,2vw,28px)] leading-[1.25] tracking-[-0.02em]">
            {covered.map((c) => (
              <li key={c} className="border-t border-ink/15 py-4.5">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <Faq title="Questions about paying." items={faqs} />
      </Section>

      <EndBand title="Get a price for your next batch." lead="Tell us the roles and roughly how many people apply. That is all we need." second={{ href: "/contact", label: "Ask a question" }} />
    </SiteShell>
  );
}
