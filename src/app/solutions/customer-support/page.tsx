import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Customer Support Hiring Assessments — GrowthYari",
  description: "Explore evidence-based assessments for customer communication, empathy, problem-solving and support hiring.",
};

export default function CustomerSupportPage() {
  return (
    <Shell>
      <PageIntro
        label="Evidence-based customer support hiring"
        title={
          <>
            Great customer experiences <span className="serif text-mint">begin with the right people.</span>
          </>
        }
        lead={[
          "Understand how prospective support executives communicate, solve problems and respond to challenging customer situations.",
          "Explore an evidence-based approach to hiring your customer support team.",
        ]}
        primary={{ label: "Discuss Your Hiring Requirements", href: "/contact" }}
      />

      <Split title={<>Customer support is more than answering questions.</>}>
        <p>It requires patience, empathy, clear communication and the ability to understand problems under pressure.</p>
        <p className="text-ink">These abilities deserve to be evaluated through meaningful situations rather than resume claims alone.</p>
      </Split>

      <Stacked title={<>Define what <span className="serif text-green">great support looks like</span> for your business.</>}>
        <Cards
          items={[
            { title: "Empathy", body: "Understanding customer concerns and responding with appropriate sensitivity." },
            { title: "Communication", body: "Explaining information clearly, accurately and professionally." },
            { title: "Problem-solving", body: "Identifying customer issues and considering suitable solutions." },
            { title: "Situational judgement", body: "Responding appropriately to challenging or unexpected situations." },
            { title: "Written communication", body: "Communicating effectively through customer messages and written responses." },
          ]}
        />
      </Stacked>

      <Split title={<>Build your assessment around your customers.</>}>
        <p>Discuss the support scenarios, customer challenges and communication expectations relevant to your organisation.</p>
        <p className="text-ink">Explore how a structured Hiring Thesis and role-specific assessments can help evaluate those abilities.</p>
      </Split>

      <ClosingBand
        title={
          <>
            Find people who can deliver <span className="serif text-mint">the experience your customers deserve.</span>
          </>
        }
        lead="Talk to our team about your customer support hiring requirements."
        primary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
