import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button, Container, Label, Reveal } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Create a Role-Specific Hiring Thesis — GrowthYari",
  description: "Define essential, preferred and trainable competencies with an AI-assisted Hiring Thesis built around your business requirements.",
};

const tiers = [
  { title: "Essential", body: "The abilities that are fundamental to performing the role." },
  { title: "Preferred", body: "Additional competencies that bring value but are not mandatory." },
  { title: "Trainable", body: "Abilities that can be developed through onboarding, guidance and experience." },
];

const buildSteps = [
  "Bring your existing hiring requirements, role information and business context into GrowthYari.",
  "Let AI help structure your requirements into a draft Hiring Thesis.",
  "Review the recommendations, refine competencies and approve the final framework.",
];

export default function HiringThesisPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Intro */}
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <Container className="relative">
            <Label dark>The foundation of evidence-based hiring</Label>
            <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.4rem]">
              Before you find the right person, <span className="serif text-mint">define what right looks like.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/65 sm:text-lg">
              Create a Hiring Thesis that captures the competencies, requirements and abilities your business needs for a successful hire.
            </p>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/65">
              Turn your hiring expectations into a structured framework for meaningful applicant evaluation.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={demoHref} variant="light" size="lg">
                Create Your Hiring Thesis
              </Button>
              <Button href={demoHref} variant="link-dark" arrow>
                Book a Demo
              </Button>
            </div>
          </Container>
        </section>

        {/* Job description vs thesis */}
        <section className="relative py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">A job description is only the beginning.</h2>
            </div>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>A traditional job description communicates responsibilities, qualifications and expectations.</p>
              <p>But effective hiring requires a deeper understanding of the abilities someone must demonstrate to succeed.</p>
              <p className="serif text-2xl leading-snug text-ink">A Hiring Thesis bridges that gap.</p>
              <p>It defines what matters, what needs to be assessed and what can be developed after hiring.</p>
            </div>
          </Container>
        </section>

        {/* Tiers */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container>
            <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Not every competency carries the <span className="serif text-green">same importance.</span>
            </h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-3">
              {tiers.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.06} className="bg-white p-8">
                  <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
                  <h3 className="mt-8 text-2xl tracking-tight">{t.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{t.body}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-[17px] text-ink/80">By separating these competencies, your team can focus on the qualities that genuinely matter.</p>
          </Container>
        </section>

        {/* AI build */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
                Build your Hiring Thesis <span className="serif text-green">with AI assistance.</span>
              </h2>
              <p className="mt-6 text-[17px] text-muted">Your hiring requirements remain yours.</p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {buildSteps.map((s, i) => (
                <li key={s} className="flex gap-5 py-6">
                  <span className="font-mono text-[12px] text-ink/35">0{i + 1}</span>
                  <p className="text-[16px] leading-relaxed text-ink/80">{s}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Business specific */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Your business is unique. <span className="serif text-green">Your thesis should be too.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>Hiring a sales executive for a skincare brand is different from hiring one for an electronics business.</p>
              <p>
                Even when job titles are identical, customer expectations, business challenges and required competencies can differ significantly.
              </p>
              <p className="text-ink">GrowthYari helps you create a hiring framework that reflects your actual business requirements.</p>
            </div>
          </Container>
        </section>

        {/* To assessment */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
                From Hiring Thesis to <span className="serif text-green">assessment.</span>
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">
                Your approved Hiring Thesis becomes the foundation for creating role-specific assessments.
              </p>
            </div>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>
                Instead of evaluating applicants against generic questions, assess the abilities that your business has identified as important.
              </p>
              <p className="serif text-2xl text-ink">Define once. Assess with purpose.</p>
            </div>
          </Container>
        </section>

        {/* Closing */}
        <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 py-20 text-center text-white sm:rounded-[48px] sm:py-28">
            <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-[2.4rem] leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                Start with clarity. <span className="serif text-mint">Hire with evidence.</span>
              </h2>
              <p className="mt-6 text-[17px] text-white/60">Build a structured Hiring Thesis for your next open role.</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <Button href={demoHref} variant="light" size="lg">
                  Create Your Hiring Thesis
                </Button>
                <Button href={demoHref} variant="link-dark" arrow>
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
