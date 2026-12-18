import type { Metadata } from "next";
import { Shell, PageIntro, Cards, Split, ClosingBand } from "@/components/marketing/Page";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Role-Specific Hiring Solutions — GrowthYari",
  description: "Explore evidence-based hiring approaches for sales, D2C businesses and customer-facing teams in India.",
};

export default function SolutionsPage() {
  return (
    <Shell>
      <PageIntro
        label="Different businesses. Different hiring needs."
        title={
          <>
            Hire for the abilities <span className="serif text-mint">your business depends on.</span>
          </>
        }
        lead={[
          "Every business has different customers, challenges and expectations. Your hiring process should reflect those differences.",
          "GrowthYari helps organisations design assessments around the competencies that matter to their teams.",
        ]}
        primary={{ label: "Explore Solutions", href: "#audiences" }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />

      <section id="audiences" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-tight sm:text-4xl">
            Built around <span className="serif text-green">real workplace performance.</span>
          </h2>
          <div className="mt-14">
            <Cards
              items={[
                {
                  title: "D2C businesses",
                  body: "Evaluate applicants on customer discovery, product communication, objection handling and sales conversations.",
                  href: "/solutions/d2c",
                  linkLabel: "Explore D2C Hiring",
                },
                {
                  title: "Inside sales teams",
                  body: "Understand how applicants communicate value, identify customer needs and handle sales objections.",
                  href: "/solutions/inside-sales",
                  linkLabel: "Explore Inside Sales Hiring",
                },
                {
                  title: "Customer support teams",
                  body: "Assess communication, empathy, problem-solving and customer interaction.",
                  href: "/solutions/customer-support",
                  linkLabel: "Discuss Customer Support Hiring",
                },
                {
                  title: "BPOs and contact centres",
                  body: "Evaluate conversation skills, situational judgement and professional communication.",
                  href: "/solutions/bpo",
                  linkLabel: "Discuss BPO Hiring",
                },
                {
                  title: "Business development teams",
                  body: "Discover abilities in prospect communication, discovery and relationship-building.",
                  href: "/solutions/business-development",
                  linkLabel: "Discuss Business Development Hiring",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <Split title={<>The same job title doesn&apos;t always mean the same job.</>}>
        <p>A sales executive in a D2C business may need different abilities from a sales executive in a B2B organisation.</p>
        <p className="text-ink">
          GrowthYari&apos;s Hiring Thesis approach helps you define the competencies relevant to your own business instead of relying on a one-size-fits-all
          assessment.
        </p>
      </Split>

      <Split title={<>Create assessments that reflect your workplace.</>}>
        <p className="serif text-2xl text-ink">Your customer scenarios. Your business challenges. Your competency requirements.</p>
        <p>Give applicants an opportunity to demonstrate their readiness through activities that reflect your expectations.</p>
      </Split>

      <ClosingBand
        title={
          <>
            Let&apos;s build a hiring process <span className="serif text-mint">around your business.</span>
          </>
        }
        lead="Tell us about the roles you are hiring for and discover how evidence-based assessments can support your requirements."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
