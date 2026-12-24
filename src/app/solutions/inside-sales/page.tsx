import type { Metadata } from "next";
import { SolutionPage } from "@/components/pages/SolutionPage";

export const metadata: Metadata = {
  title: "Inside Sales Candidate Assessments — GrowthYari",
  description: "Assess sales discovery, communication, objection handling and follow-up abilities through practical sales assessments.",
};

export default function InsideSalesPage() {
  return (
    <SolutionPage
      who="insideSales"
      tint="var(--color-dusk)"
      title="Everyone says they can sell. Hear them do it."
      lead="Put every applicant on a call with someone who has two minutes and no interest. You will know a lot by the end of it."
      test={{
        asked: "I’m between patients. Just send me an email.",
        weak: "Sure sir, I’ll email you our brochure. Thank you for your time.",
        weakWhy: "Takes the easy way out. That email will never be opened.",
        strong: "Of course. What should it answer, so it’s worth opening?",
        strongWhy: "Respects the time, and still learns what matters to the customer.",
      }}
      skillsTitle="What to listen for."
      skills={[
        { name: "Discovery", ask: "Do they ask about the customer’s week, or read out features?" },
        { name: "Listening", ask: "Does their next question follow from the last answer?" },
        { name: "Showing value", ask: "Can they connect the product to something the customer just said?" },
        { name: "Handling objections", ask: "Do they stay in the conversation when it gets uncomfortable?" },
        { name: "Following up", ask: "Do they have a plan for the next seven days, or just hope?" },
      ]}
      heard={["We already use someone for this.", "Call me after the quarter ends.", "How is this better than doing it in Excel?"]}
      end="Hear them sell before you hire."
      endLead="Show us the role you hire for most. We will show you the call your applicants would take."
    />
  );
}
