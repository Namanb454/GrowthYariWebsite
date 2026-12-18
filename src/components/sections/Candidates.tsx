import { Container, Reveal, SectionHead } from "@/components/ui/primitives";

export function ForCandidates() {
  return (
    <section id="candidates" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-20">
        <SectionHead
          label="For candidates"
          title={
            <>
              You are more than <span className="serif text-green">your resume.</span>
            </>
          }
          lead="Your qualifications are only one part of your story. Your abilities deserve an opportunity to be seen."
        />
        <Reveal className="space-y-5">
          <p className="text-[17px] leading-relaxed text-muted">
            GrowthYari gives you a platform to demonstrate your skills through employer-designed assessments and be considered for opportunities
            based on your performance.
          </p>
          <p className="text-[17px] font-medium">No assessment fees. Just an opportunity to demonstrate what you can do.</p>
          <p className="text-[15px] text-muted">Received an assessment invitation? Get started with your employer&apos;s assessment link.</p>
        </Reveal>
      </Container>
    </section>
  );
}
