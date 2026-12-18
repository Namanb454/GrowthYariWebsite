import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inside Sales Candidate Assessments — GrowthYari",
  description: "Assess sales discovery, communication, objection handling and follow-up abilities through practical sales assessments.",
};

export default function InsideSalesPage() {
  return (
    <Shell>
      <PageIntro
        label="Evidence-based sales hiring"
        title={
          <>
            Don&apos;t just hire people who say they can sell. <span className="serif text-mint">See them sell.</span>
          </>
        }
        lead={[
          "Evaluate sales applicants through realistic conversations, objection-handling scenarios and practical sales activities.",
          "Discover demonstrated selling abilities before making your hiring decision.",
        ]}
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />

      <Split title={<>Sales ability is demonstrated in conversations.</>}>
        <p>Previous experience and sales achievements provide useful context.</p>
        <p>
          But they don&apos;t always tell you how an applicant will understand your customers, communicate your value proposition or respond to a difficult
          objection.
        </p>
        <p className="text-ink">GrowthYari helps you evaluate those abilities directly.</p>
      </Split>

      <Stacked title={<>Assess the competencies behind <span className="serif text-green">effective sales conversations.</span></>}>
        <Cards
          items={[
            { title: "Discovery", body: "Can the applicant identify customer needs through relevant questions?" },
            { title: "Active listening", body: "Can the applicant understand customer concerns and respond appropriately?" },
            { title: "Value communication", body: "Can the applicant explain why a product or service matters to the customer?" },
            { title: "Objection handling", body: "Can the applicant respond to resistance without losing the conversation?" },
            { title: "Follow-up communication", body: "Can the applicant write clear, relevant and professional follow-ups?" },
          ]}
        />
      </Stacked>

      <Split title={<>Simulate realistic sales situations.</>}>
        <p>Create voice-based role-plays in which applicants interact with customer personas.</p>
        <p>Evaluate how they navigate conversations, respond to objections and communicate value.</p>
        <p className="text-ink">Review their actual responses alongside structured competency evaluations.</p>
      </Split>

      <Split title={<>Assess before your next interview.</>}>
        <p>Invite applicants to complete your sales assessment.</p>
        <p>Use the resulting evidence to focus subsequent interviews on areas that require further understanding.</p>
        <p className="text-ink">Spend your interview time exploring real abilities instead of repeating generic screening questions.</p>
      </Split>

      <ClosingBand
        title={
          <>
            Discover sales ability <span className="serif text-mint">before making the hire.</span>
          </>
        }
        lead="Build your next sales team on demonstrated competencies."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
