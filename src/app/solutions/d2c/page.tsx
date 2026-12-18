import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "D2C Sales Hiring Assessments in India — GrowthYari",
  description: "Evaluate D2C sales talent through customer conversations, product communication and role-specific assessments.",
};

export default function D2CPage() {
  return (
    <Shell>
      <PageIntro
        label="Evidence-based hiring for D2C brands"
        title={
          <>
            Hire people who understand <span className="serif text-mint">your customers.</span>
          </>
        }
        lead={[
          "Your customer-facing team represents your brand in every conversation.",
          "GrowthYari helps you evaluate sales talent through realistic customer interactions, product conversations and business-specific assessments.",
        ]}
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />

      <Split title={<>Your brand deserves more than a generic sales assessment.</>}>
        <p>Every D2C brand has a different product, customer base and sales journey.</p>
        <p>An applicant who performs well in one business may need different competencies to succeed in yours.</p>
        <p className="text-ink">Evaluate abilities through scenarios that reflect your products, customer expectations and communication style.</p>
      </Split>

      <Stacked title={<>Discover the abilities that <span className="serif text-green">matter to your brand.</span></>}>
        <Cards
          items={[
            { title: "Customer discovery", body: "Understand whether applicants ask relevant questions and identify customer needs." },
            { title: "Product communication", body: "Evaluate how applicants explain product benefits and communicate value." },
            { title: "Objection handling", body: "See how applicants respond to concerns about pricing, quality and competing products." },
            { title: "Written follow-ups", body: "Assess how applicants communicate with prospective customers through messages and written responses." },
            { title: "Customer conversations", body: "Understand how applicants manage realistic interactions while maintaining professionalism." },
          ]}
        />
      </Stacked>

      <Split title={<>Make your assessment feel like your business.</>}>
        <p>Create a Hiring Thesis based on your sales requirements.</p>
        <p>Build scenarios around your products and customers.</p>
        <p className="text-ink">Invite your applicants to complete the assessment and review the evidence they generate.</p>
      </Split>

      <Split title={<>See more than previous sales experience.</>}>
        <p>Discover whether applicants can demonstrate the competencies your sales team needs today.</p>
        <p className="text-ink">Review their responses, competency evaluations and assessment evidence before deciding who moves forward.</p>
      </Split>

      <ClosingBand
        title={
          <>
            Build a team that <span className="serif text-mint">represents your brand.</span>
          </>
        }
        lead="Hire based on demonstrated abilities, not just previous job titles."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
