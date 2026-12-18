import type { Metadata } from "next";
import { Shell, PageIntro, Split, Stacked, Cards, ClosingBand } from "@/components/marketing/Page";
import { Container } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About GrowthYari — Hired on Evidence",
  description: "Discover GrowthYari's mission to place demonstrated abilities and meaningful evidence at the centre of hiring decisions.",
};

export default function AboutPage() {
  return (
    <Shell>
      <PageIntro
        label="Our purpose"
        title={
          <>
            We believe opportunity <span className="serif text-mint">should follow ability.</span>
          </>
        }
        lead={[
          "The future of hiring should be defined by what people can do, not just what their resumes say.",
          "We are building GrowthYari to make that future possible.",
        ]}
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Connect With Us", href: "/contact" }}
      />

      <Split title={<>Hiring deserves <span className="serif text-green">better evidence.</span></>}>
        <p>For years, resumes have been the starting point for discovering talent.</p>
        <p>
          Qualifications, experience, job titles and keywords often determine who receives an opportunity to demonstrate their abilities.
        </p>
        <p>But a resume is a description of someone&apos;s capabilities. It is not necessarily evidence of them.</p>
        <p className="text-ink">Employers deserve a better way to understand talent. We believe that begins with evidence.</p>
      </Split>

      <Container className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 px-0">
        <div className="bg-white p-8 sm:p-10">
          <p className="font-mono text-[12px] text-ink/35">Mission</p>
          <p className="mt-6 text-xl leading-snug tracking-tight sm:text-2xl">
            To place demonstrated abilities at the centre of hiring decisions by giving employers the tools to define, assess and understand professional
            competencies.
          </p>
        </div>
        <div className="bg-white p-8 sm:p-10">
          <p className="font-mono text-[12px] text-ink/35">Vision</p>
          <p className="mt-6 text-xl leading-snug tracking-tight sm:text-2xl">
            A world where credibility is built through evidence, professional abilities are recognised through performance and opportunity follows demonstrated
            potential.
          </p>
        </div>
      </Container>

      <Stacked
        title={
          <>
            What we are <span className="serif text-green">building.</span>
          </>
        }
        lead="GrowthYari is an evidence-based hiring platform that combines employer-defined hiring requirements, practical assessments and AI-assisted competency evaluations. We help businesses look beyond traditional resume screening and discover abilities through meaningful evidence. Our approach is built around three principles."
      >
        <Cards
          cols="sm:grid-cols-3"
          items={[
            { title: "Define what matters.", body: "Every business should be able to determine the abilities it needs." },
            { title: "Discover demonstrated abilities.", body: "Every evaluation should be supported by meaningful evidence." },
            { title: "Make informed decisions.", body: "Every employer should retain control over its hiring decisions." },
          ]}
        />
      </Stacked>

      <Stacked title={<>What we <span className="serif text-green">believe in.</span></>}>
        <Cards
          items={[
            { title: "Evidence over assumptions.", body: "Professional abilities deserve to be demonstrated rather than simply claimed." },
            { title: "Meaningful opportunities.", body: "Talent should be recognised through performance, not solely through qualifications or keywords." },
            { title: "Technology with accountability.", body: "AI should provide context, transparency and support." },
            { title: "Human judgement.", body: "Technology should improve human decisions, not replace them." },
            { title: "Continuous improvement.", body: "A better hiring process begins with questioning existing assumptions and building more meaningful ways to evaluate talent." },
          ]}
        />
      </Stacked>

      <Split title={<>Built for a better way of hiring.</>}>
        <p>We are starting with evidence-based assessments for businesses in India, particularly roles where communication and customer-facing abilities matter.</p>
        <p className="text-ink">Our ambition is to help make demonstrated abilities a more meaningful part of hiring decisions.</p>
      </Split>

      <ClosingBand
        title={
          <>
            The future of hiring <span className="serif text-mint">is evidence-first.</span>
          </>
        }
        lead="Join us in building a world where ability matters more than assumptions."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Connect With Us", href: "/contact" }}
      />
    </Shell>
  );
}
