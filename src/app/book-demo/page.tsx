import type { Metadata } from "next";
import { CalendarCheck, Clock, FileText, Headphones } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { DemoForm } from "@/components/sections/DemoForm";
import { Container, Label } from "@/components/ui/primitives";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a demo · GrowthYari",
  description: "Tell us about the sales or support role you're hiring for, and we'll show you how GrowthYari would assess your applicants.",
};

const youGet = [
  { icon: Clock, text: `A ${site.demoMinutes}-minute call with our team, at a time that suits you` },
  { icon: Headphones, text: "A live walkthrough of a screening call and the scorecard you'd receive" },
  { icon: FileText, text: "A draft Hiring Thesis for your role, built from your job description" },
  { icon: CalendarCheck, text: "A plan to run your next hiring batch through GrowthYari" },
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
              <Label dark>Book a demo</Label>
              <h1 className="mt-5 text-[2.6rem] leading-[1.02] text-balance sm:text-6xl">
                See how GrowthYari would screen <span className="serif text-mint">your</span> applicants.
              </h1>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/65">
                Tell us about the role you&apos;re hiring for. We&apos;ll come to the call with a sample assessment built around your product and
                customers, so you can judge it on your own hiring.
              </p>
              <ul className="mt-10 space-y-4">
                {youGet.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-[15px] text-white/80">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-white/10">
                      <Icon className="size-4 text-mint" aria-hidden />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-[14px] text-white/50">
                Prefer email? Write to{" "}
                <a className="text-white underline underline-offset-4" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </p>
            </div>
            <DemoForm />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
