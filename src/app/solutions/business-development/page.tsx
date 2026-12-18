import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Development Hiring Assessments — GrowthYari",
  description: "Explore practical assessments for business communication, discovery and relationship-building abilities.",
};

export default function BusinessDevelopmentPage() {
  return (
    <Shell>
      <PageIntro
        label="Evidence-based business development hiring"
        title={
          <>
            Hire for the ability to create <span className="serif text-mint">meaningful business conversations.</span>
          </>
        }
        lead={["Evaluate the communication, discovery and relationship-building abilities that matter in business development."]}
        primary={{ label: "Discuss Your Hiring Requirements", href: "/contact" }}
      />

      <Split title={<>Business development starts with understanding people.</>}>
        <p>Effective business development professionals do more than present a product.</p>
        <p>They identify opportunities, understand business challenges, communicate value and build relationships.</p>
        <p className="text-ink">These abilities are difficult to understand through a resume alone.</p>
      </Split>

      <Stacked title={<>Focus on the abilities that <span className="serif text-green">drive meaningful conversations.</span></>}>
        <Cards
          items={[
            { title: "Prospect discovery", body: "Identifying potential needs and asking relevant questions." },
            { title: "Business communication", body: "Expressing ideas and value propositions clearly." },
            { title: "Relationship-building", body: "Establishing professional and meaningful interactions." },
            { title: "Objection handling", body: "Responding thoughtfully to concerns and resistance." },
            { title: "Written follow-ups", body: "Creating relevant and professional business communication." },
          ]}
        />
      </Stacked>

      <Split title={<>Start with your business requirements.</>}>
        <p>Define the competencies your business development team needs.</p>
        <p className="text-ink">
          Explore practical assessment scenarios that reflect the types of conversations and challenges your team encounters.
        </p>
      </Split>

      <ClosingBand
        title={
          <>
            Discover the abilities <span className="serif text-mint">behind business growth.</span>
          </>
        }
        lead="Speak with our team about an evidence-based assessment approach for your business development hiring."
        primary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
