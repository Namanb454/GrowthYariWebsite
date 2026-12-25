import type { Metadata } from "next";
import { ReadAloud } from "@/components/pages/ReadAloud";
import { SiteShell } from "@/components/site/SiteShell";
import { EndBand, PageTitle, Section } from "@/components/ui/sections";

export const metadata: Metadata = {
  title: "About GrowthYari — Hired on Evidence",
  description: "Discover GrowthYari's mission to place demonstrated abilities and meaningful evidence at the centre of hiring decisions.",
};

const beliefs = [
  { title: "Show, don’t claim.", text: "A resume describes what someone can do. It isn’t proof. We would rather see the work." },
  { title: "Everyone gets the same chance.", text: "A good seller from a small town should face the same customer, and the same standard, as someone from a famous college." },
  { title: "AI should explain itself.", text: "If a machine says someone is strong or weak, it has to show the words that made it think so." },
  { title: "People make the decision.", text: "Technology should make human judgement better. It should never replace it." },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(120px,20vh,196px)]">
        <PageTitle title="Opportunity should follow ability." lead="GrowthYari is building a way to hire people for what they can do, not for how well they describe it." className="[&_h1]:max-w-[10em]" />
      </div>

      <Section>
        <ReadAloud text="Someone who has sold for years can lose a job to a better resume. Someone who has never been given a chance can’t show what they would do with one. Both are the same problem. Nobody heard them. So we built a way to listen to everyone who applies." />
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-14 rounded-[28px] bg-night p-[clamp(24px,4vw,56px)] text-white">
            <h2 className="text-[clamp(28px,2.6vw,38px)]">Our mission</h2>
            <p className="font-display text-[clamp(22px,2vw,29px)] leading-[1.3] tracking-[-0.02em]">
              To put demonstrated ability at the centre of hiring, by giving employers the tools to define it, test it and understand it.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-14 rounded-[28px] bg-dusk p-[clamp(24px,4vw,56px)]">
            <h2 className="text-[clamp(28px,2.6vw,38px)]">Our vision</h2>
            <p className="font-display text-[clamp(22px,2vw,29px)] leading-[1.3] tracking-[-0.02em]">
              A world where people earn trust by what they show, and where opportunity follows what they can do.
            </p>
          </div>
        </div>
      </Section>

      <Section className="grid gap-x-18 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="lg:sticky lg:top-28 lg:self-start">What we believe.</h2>
        <ul className="border-b border-rule">
          {beliefs.map((b) => (
            <li key={b.title} className="border-t border-rule py-7">
              <h3 className="text-[clamp(26px,2.3vw,34px)] leading-[1.12]">{b.title}</h3>
              <p className="mt-2.5 max-w-[52ch] text-[18px] text-mute">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="grid items-end gap-x-18 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
        <h2>We are starting in India, with jobs that happen on a call.</h2>
        <p className="max-w-[46ch] text-[19px] text-mute">Sales, support and contact centres. Teams that hire often, in more than one language, and can’t afford to guess.</p>
      </Section>

      <EndBand title="Hire on evidence." lead="If you hire people who talk to customers, we would like to hear from you." second={{ href: "/contact", label: "Write to us" }} />
    </SiteShell>
  );
}
