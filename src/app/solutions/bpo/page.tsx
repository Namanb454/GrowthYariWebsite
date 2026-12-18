import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "BPO and Contact Centre Hiring — GrowthYari",
  description: "Discover a structured approach to evaluating communication and customer-handling competencies for BPO hiring.",
};

export default function BpoPage() {
  return (
    <Shell>
      <PageIntro
        label="Evidence-based contact centre hiring"
        title={
          <>
            Bring greater clarity to <span className="serif text-mint">high-volume hiring.</span>
          </>
        }
        lead={[
          "Explore structured, evidence-based assessments designed around the communication and customer-handling competencies your operations depend on.",
        ]}
        primary={{ label: "Discuss Your Hiring Requirements", href: "/contact" }}
      />

      <Split title={<>High-volume hiring needs more than high-volume screening.</>}>
        <p>When hiring across multiple positions, evaluating every applicant consistently can become challenging.</p>
        <p>Traditional screening may provide limited information about how someone will actually communicate with customers.</p>
        <p className="text-ink">An evidence-first approach helps bring greater structure to the evaluation process.</p>
      </Split>

      <Stacked title={<>Focus on the competencies <span className="serif text-green">your operations need.</span></>}>
        <Cards
          items={[
            { title: "Communication clarity", body: "The ability to express information clearly and professionally." },
            { title: "Conversation management", body: "The ability to listen, respond and maintain a meaningful interaction." },
            { title: "Customer handling", body: "The ability to address customer concerns appropriately." },
            { title: "Process understanding", body: "The ability to interpret information and follow relevant instructions." },
            { title: "Situational judgement", body: "The ability to respond to realistic workplace challenges." },
          ]}
        />
      </Stacked>

      <Split title={<>Create a structured evaluation framework.</>}>
        <p>Define the competencies that matter to your process.</p>
        <p>Explore relevant assessment scenarios and review applicant performance against consistent evaluation requirements.</p>
        <p className="text-ink">Give your recruitment team more context before deciding who should move forward.</p>
      </Split>

      <ClosingBand
        title={
          <>
            Bring evidence into <span className="serif text-mint">your screening process.</span>
          </>
        }
        lead="Discuss how GrowthYari's assessment approach could support your contact centre hiring needs."
        primary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
