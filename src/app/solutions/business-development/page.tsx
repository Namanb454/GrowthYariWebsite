import type { Metadata } from "next";
import { SolutionPage } from "@/components/pages/SolutionPage";

export const metadata: Metadata = {
  title: "Business Development Hiring Assessments — GrowthYari",
  description: "Explore practical assessments for business communication, discovery and relationship-building abilities.",
};

export default function BusinessDevelopmentPage() {
  return (
    <SolutionPage
      who="bizdev"
      tint="var(--color-dusk)"
      title="Find people who can open doors."
      lead="Good business development sounds like curiosity. Hear how each applicant starts a conversation with an owner who gets pitched every week."
      test={{
        asked: "What’s different about your partnership?",
        weak: "We are the leading platform, and it’s a win-win for both of us.",
        weakWhy: "Says what every other caller said. The owner has stopped listening.",
        strong: "Maybe nothing yet. Can I ask what happened with the last one?",
        strongWhy: "Is honest, and gets the owner talking about what they want.",
      }}
      skillsTitle="What to listen for."
      skills={[
        { name: "Curiosity", ask: "Do they learn how the business works before suggesting anything?" },
        { name: "Clear thinking", ask: "Can they explain the idea in two sentences?" },
        { name: "Building trust", ask: "Do they admit what they don’t know?" },
        { name: "Handling a no", ask: "Do they find out why, and leave the door open?" },
        { name: "Writing", ask: "Would a busy owner read the message to the end?" },
      ]}
      heard={["We tried a partnership last year. It went nowhere.", "What’s in it for my members?", "Send me the numbers first."]}
      end="Hire the ones who listen first."
      endLead="Tell us who your team needs to win over. We will show you what that call sounds like."
    />
  );
}
