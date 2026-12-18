import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { DemoForm } from "@/components/sections/DemoForm";
import { Button, Container, Label } from "@/components/ui/primitives";
import { loginHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a GrowthYari Product Demo",
  description: "Book a personalised GrowthYari demonstration and discover how evidence-based assessments can support your hiring process.",
};

const covered = [
  "Understanding your current hiring process",
  "Creating a role-specific Hiring Thesis",
  "Building practical applicant assessments",
  "Reviewing evidence-backed competency evaluations",
  "Exploring credit-based assessment usage",
  "Understanding how GrowthYari fits your hiring requirements",
];

export default function BookDemoPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:pt-6">
              <Label dark>Discover a better way to hire</Label>
              <h1 className="mt-5 text-[2.6rem] leading-[1.02] text-balance sm:text-6xl">
                See what evidence-based hiring looks like <span className="serif text-mint">for your business.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/65">
                Book a personalised GrowthYari demonstration and discover how you can evaluate applicants based on demonstrated abilities rather than
                resume claims.
              </p>

              <p className="mt-10 text-[15px] font-medium text-white">What we&apos;ll cover.</p>
              <ul className="mt-4 space-y-3">
                {covered.map((text) => (
                  <li key={text} className="flex items-start gap-3 text-[15px] text-white/80">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                    {text}
                  </li>
                ))}
              </ul>

              <div className="mt-12 max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-[15px] font-medium text-white">Want to explore GrowthYari yourself?</p>
                <p className="mt-1 text-[14px] text-white/55">You don&apos;t need to book a demonstration to get started.</p>
                <div className="mt-5">
                  <Button href={loginHref} variant="light">
                    Start Hiring
                  </Button>
                </div>
              </div>
            </div>
            <DemoForm />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
