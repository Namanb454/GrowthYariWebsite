import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, Bullets, QA, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Credit-Based Assessment Pricing — GrowthYari",
  description: "Understand GrowthYari's flexible credit-based assessment model and find a solution for your hiring requirements.",
};

const faqs = [
  { q: "What is a GrowthYari credit?", a: "A credit is a unit used to account for assessment usage on the platform." },
  { q: "Does every assessment consume the same number of credits?", a: "No. Credit consumption depends on the assessment structure and activities completed by the applicant." },
  { q: "Who pays for assessments?", a: "The employer covers assessment costs through their organisation's credit balance." },
  { q: "Can I purchase additional credits?", a: "Credits can be purchased according to your organisation's hiring requirements." },
  { q: "How much will my hiring requirements cost?", a: "Contact our team to discuss your assessment requirements and understand the applicable pricing." },
];

export default function PricingPage() {
  return (
    <Shell>
      <PageIntro
        label="Flexible, credit-based hiring"
        title={
          <>
            Pay for assessment usage. <span className="serif text-mint">Hire on your terms.</span>
          </>
        }
        lead={[
          "GrowthYari uses a flexible credit-based model that lets your organisation purchase credits and use them according to its assessment requirements.",
        ]}
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Contact Sales", href: "/contact" }}
      />

      <Split title={<>One credit balance. <span className="serif text-green">Your hiring requirements.</span></>}>
        <p className="text-ink">No two hiring requirements are identical.</p>
        <p>Different roles may require different assessment activities, evaluation methods and levels of detail.</p>
        <p>Our credit-based approach reflects that flexibility.</p>
      </Split>

      <Stacked title={<>How credits work.</>}>
        <Cards
          cols="sm:grid-cols-2 lg:grid-cols-4"
          items={[
            { title: "Purchase credits", body: "Add credits to your organisation's GrowthYari account based on your hiring requirements." },
            { title: "Create your assessment", body: "Build role-specific assessments aligned with your Hiring Thesis." },
            { title: "Invite your applicants", body: "Share assessment invitations with applicants in your hiring pipeline." },
            { title: "Credits are consumed through usage", body: "Credits are deducted from your organisation's balance based on the assessment activities completed." },
          ]}
        />
      </Stacked>

      <Split title={<>What does assessment usage cover?</>}>
        <Bullets
          items={[
            "Assessment activities",
            "AI-powered assessment interactions",
            "Competency evaluations",
            "Assessment evidence",
            "Supporting evaluation insights",
          ]}
        />
        <p>Credit consumption varies according to the assessment structure and completed activities.</p>
        <p className="text-ink">Assessment costs are covered by employers. Applicants are not charged to complete employer-invited assessments.</p>
        <p>All assessment usage is covered through your organisation&apos;s credit balance.</p>
      </Split>

      <Stacked title={<>Frequently asked questions</>}>
        <QA items={faqs} />
      </Stacked>

      <ClosingBand
        title={
          <>
            Find the right credit package <span className="serif text-mint">for your hiring needs.</span>
          </>
        }
        lead="Tell us about your roles, assessment requirements and expected hiring volume."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Contact Sales", href: "/contact" }}
      />
    </Shell>
  );
}
