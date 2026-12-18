import type { Metadata } from "next";
import { Shell, PageIntro, Stacked, Cards } from "@/components/marketing/Page";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button, Container } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact GrowthYari",
  description: "Connect with GrowthYari for product enquiries, pricing, technical support and business partnerships.",
};

export default function ContactPage() {
  return (
    <Shell>
      <PageIntro
        label="Let's connect"
        title={
          <>
            Let&apos;s talk about <span className="serif text-mint">your hiring requirements.</span>
          </>
        }
        lead={[
          "Whether you are exploring evidence-based hiring, planning your next recruitment drive or have questions about GrowthYari, we would love to hear from you.",
        ]}
      />

      <Stacked title={<>How can we help?</>}>
        <Cards
          cols="sm:grid-cols-2 lg:grid-cols-4"
          items={[
            { title: "Product enquiries", body: "Understand how GrowthYari works and how it can fit into your hiring process." },
            { title: "Sales and pricing", body: "Discuss your assessment requirements, credit purchases and expected hiring volume." },
            { title: "Business partnerships", body: "Explore opportunities to collaborate and bring evidence-based hiring to more businesses." },
            { title: "Technical support", body: "Get assistance with your GrowthYari account, assessments or platform-related questions." },
          ]}
        />
      </Stacked>

      <section className="relative border-t border-line py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-6">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Get in <span className="serif text-green">touch.</span>
            </h2>
            <div className="mt-10 rounded-[20px] border border-line bg-surface p-7">
              <p className="text-lg tracking-tight">Prefer to see the product in action?</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Book a personalised demonstration and explore how GrowthYari can support your hiring requirements.
              </p>
              <div className="mt-6">
                <Button href={demoHref} variant="dark" arrow>
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
    </Shell>
  );
}
