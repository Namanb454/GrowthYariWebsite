import type { Metadata } from "next";
import { PlanCards } from "@/components/pricing/PlanCards";
import { PlanTable } from "@/components/pricing/PlanTable";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Faq } from "@/components/ui/Faq";
import { EndBand, Note, PageTitle, Section } from "@/components/ui/sections";
import { freeOffer, priceNote, pricingFaqs, signupHref } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing — GrowthYari",
  description: "Get 1,000 free credits, pay per assessment, or choose a monthly plan. See what each GrowthYari plan includes.",
};

export default function PricingPage() {
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(108px,16vh,168px)]">
        <PageTitle title="Pay for the assessments you use." lead="Pay per assessment, or choose a monthly plan. Applicants never pay." className="[&_h1]:max-w-[14em] [&_h1]:text-[clamp(44px,5.8vw,88px)]" />
        <div className="mt-[clamp(36px,5vw,72px)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[26px] bg-dusk p-[clamp(20px,2.2vw,32px)]">
            <div>
              <h2 className="text-[clamp(24px,2.2vw,32px)] leading-tight tracking-[-0.03em]">{freeOffer.short}</h2>
              <p className="mt-2 max-w-[64ch] text-[17px] leading-snug">{freeOffer.how}</p>
            </div>
            <ButtonLink href={signupHref}>Get free credits</ButtonLink>
          </div>
          <PlanCards />
          <Note className="text-[16px]">{priceNote}</Note>
        </div>
      </div>

      <Section>
        <h2 id="compare-plans">Compare the plans.</h2>
        <div className="mt-[clamp(28px,4vw,56px)]">
          <PlanTable />
        </div>
      </Section>

      <Section>
        <Faq title="Questions about pricing." items={pricingFaqs} />
      </Section>

      <EndBand title={freeOffer.title} lead={freeOffer.lead} href={signupHref} label="Start free" second={{ href: "/contact", label: "Talk to us" }} />
    </SiteShell>
  );
}
