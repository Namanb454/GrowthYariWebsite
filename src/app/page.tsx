import { Calendar } from "@/components/home/Calendar";
import { Closing } from "@/components/home/Closing";
import { Compare } from "@/components/home/Compare";
import { Hero } from "@/components/home/Hero";
import { Resumes } from "@/components/home/Resumes";
import { Stage } from "@/components/home/Stage";
import { Tour } from "@/components/home/Tour";
import { SiteShell } from "@/components/site/SiteShell";
import { Faq } from "@/components/ui/Faq";
import { Section } from "@/components/ui/sections";

const questions = [
  { q: "What does GrowthYari do, in one line?", a: "It builds evidence of what each sales or support applicant can do, and shares it with your hiring team before the interview." },
  { q: "What counts as evidence?", a: "Things the applicant did: recorded calls, a short video, emails and follow-up messages. Each skill gets a level, with the exact words and the reason behind it." },
  { q: "How is it made?", a: "Applicants do eight short tasks from the real job, in about an hour. Three of them are live calls with an AI customer. They can do it at any time of day." },
  { q: "Who can see an applicant’s evidence?", a: "The applicant, and the companies they share it with. In your company, that means your admins and the recruiters on that job. If two AI scorings disagree, someone on our team checks the answer." },
  { q: "Can an applicant stop sharing?", a: "Yes. They choose which test answers each company sees, and can stop at any time. If you add a Company Round, those answers are made for you and stay with you." },
  { q: "Do you send me applicants?", a: "You bring your own: anyone who applied to you, from any job board, referral or agency. GrowthYari shows you what they can do." },
  { q: "Can I change which skills it looks for?", a: "Yes. You choose which skills are must-haves, which are nice to have, and which you can train. Nothing goes out until you approve it." },
  { q: "Do applicants know AI is involved?", a: "Yes. Before they start, they are told the customer is an AI, that calls are recorded and that AI scores them. They have to agree first. They pay nothing." },
];

export default function Home() {
  return (
    <SiteShell start="night">
      <Hero />
      <Stage />
      <Tour />
      <Resumes />
      <Calendar />
      <Compare />
      <Section id="questions">
        <Faq title="Questions teams ask us." items={questions} />
      </Section>
      <Closing />
    </SiteShell>
  );
}
