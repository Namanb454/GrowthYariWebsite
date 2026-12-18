import { Eye, ListChecks, MessageSquareText, UserCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Reveal, SectionHead } from "@/components/ui/primitives";

const points = [
  { icon: ListChecks, title: "You define the requirements.", body: "Set the competencies, weights and pass mark for every role." },
  { icon: Eye, title: "You review the evidence.", body: "Read the quotes, transcripts and recordings behind every evaluation." },
  { icon: MessageSquareText, title: "You shortlist the applicants.", body: "Choose who moves to the next stage, from one list." },
  { icon: UserCheck, title: "You make the hiring decision.", body: "GrowthYari supports the decision. It never makes it for you." },
];

export function Fairness() {
  return (
    <section id="fairness" className="relative scroll-mt-16 py-16 sm:py-24">
      <Container>
        <SectionHead
          label="Human-led hiring"
          index="05"
          title={
            <>
              AI evaluates. <span className="serif text-green">You decide.</span>
            </>
          }
          lead="We believe artificial intelligence should help employers make better-informed decisions, not make those decisions for them. GrowthYari helps you organise applicant evidence, understand demonstrated competencies and see how they match your requirements. But the final decision always belongs to you."
        />

        <div className="mt-16 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.07}
              className={cn("group border-l pr-6 pl-6", i === 0 ? "border-green" : "border-line-strong")}
            >
              <p.icon className={cn("size-5", i === 0 ? "text-green" : "text-ink/50")} />
              <h3 className="mt-10 text-lg tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
