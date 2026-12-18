import { Eye, ListChecks, MessageSquareText, UserCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Reveal, SectionHead } from "@/components/ui/primitives";

const points = [
  { icon: ListChecks, title: "Same interview, same rubric", body: "Every applicant answers the same set of questions and is scored on the same skills." },
  { icon: Eye, title: "Criteria shown upfront", body: "Applicants see what they will be judged on before they start." },
  { icon: MessageSquareText, title: "Feedback for everyone", body: "Every applicant gets feedback on their performance afterwards. No one is left waiting." },
  { icon: UserCheck, title: "Skills, not background", body: "Scores are based on skills you define — not on accent, college or past hiring patterns." },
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
          lead="Technology should support hiring decisions, not take them away from people. GrowthYari uses AI to organise and evaluate applicant evidence against your hiring requirements. You review the evidence, compare applicants and decide who moves forward. Your requirements. Your judgement. Your decision."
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
