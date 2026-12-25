import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { EndBand, Heading, PageTitle, Section } from "@/components/ui/sections";
import { customers } from "@/lib/customers";

export const metadata: Metadata = {
  title: "Role-Specific Hiring Solutions — GrowthYari",
  description: "Explore evidence-based hiring approaches for sales, D2C businesses and customer-facing teams in India.",
};

const tests: Record<string, string> = {
  "/solutions/d2c": "Finding the real worry behind the price",
  "/solutions/inside-sales": "Earning one more minute from a busy person",
  "/solutions/customer-support": "Staying calm and fixing the problem",
  "/solutions/bpo": "Clear, patient calls, all day long",
  "/solutions/business-development": "Listening before pitching a partnership",
};

export default function SolutionsPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(120px,20vh,196px)]">
        <PageTitle
          title="For teams who talk to customers."
          lead="If the job happens on a call, you should hear the call before you hire. Pick your team and meet the customer your applicants will face."
          className="[&_h1]:max-w-[10em]"
        />
        <ul className="mt-[clamp(48px,6vw,88px)] border-b border-rule">
          {Object.values(customers).map((c) => (
            <li key={c.href} className="border-t border-rule">
              <Link
                href={c.href}
                className="group -mx-4 grid items-center gap-x-10 gap-y-2 rounded-[20px] px-4 py-[clamp(20px,2.6vw,36px)] transition-colors hover:bg-blush focus-visible:bg-blush md:grid-cols-[1fr_1fr]"
              >
                <span>
                  <span className="block font-display text-[clamp(32px,4.4vw,62px)] leading-[1.02] font-medium tracking-[-0.045em]">{c.team}</span>
                  <span className="mt-2 block text-[18px] text-mute group-hover:text-[#6c4551]">{tests[c.href]}</span>
                </span>
                <span className="text-[19px] leading-[1.4]" lang={c.language === "Hindi" ? "hi" : undefined}>
                  <span className="mb-0.5 block text-[15px] text-mute group-hover:text-[#6c4551]" lang="en">
                    {c.name}, the AI customer
                  </span>
                  “{c.turns[0].text}”
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Section>
        <Heading title="Don’t see your team?">
          If people in the role speak to customers, it can probably be tested. Tell us about the job and we will tell you honestly if GrowthYari fits.
        </Heading>
      </Section>

      <EndBand title="Meet your AI customer." lead="Tell us who your team talks to. We will show you a call that sounds like them." second={{ href: "/contact", label: "Ask a question" }} />
    </SiteShell>
  );
}
