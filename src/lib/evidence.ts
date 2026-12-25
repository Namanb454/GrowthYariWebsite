import type { TaskKind } from "./tasks";

export type Level = "Limited" | "Emerging" | "Competent" | "Strong";
export type Piece = { task: string; kind: TaskKind; form: "video" | "call" | "voice" | "email" | "message"; label: string; length?: string; quote: string; shows: string; level: Level };

/** What one sample applicant, Neha K., leaves behind: one piece of evidence for each task in lib/tasks. */
export const pieces: Piece[] = [
  { task: "Introduction", kind: "voice", form: "video", label: "Video", length: "1:24", quote: "I sold kitchenware door to door in Nashik for two years.", shows: "Speaks clearly", level: "Strong" },
  { task: "Customer discovery", kind: "call", form: "call", label: "Customer call", length: "5:12", quote: "Before I suggest anything, what have you tried so far?", shows: "Asks before pitching", level: "Competent" },
  { task: "Product explanation", kind: "voice", form: "voice", label: "Product pitch", length: "2:06", quote: "It’s for hair fall. I can’t promise new growth.", shows: "Stays truthful", level: "Strong" },
  { task: "Objection handling", kind: "call", form: "call", label: "Customer call", length: "4:38", quote: "That’s fair. How long have you been using coconut oil?", shows: "Handles objections", level: "Strong" },
  { task: "Problem diagnosis", kind: "call", form: "call", label: "Customer call", length: "5:40", quote: "Which of the two payments shows as failed?", shows: "Finds the problem", level: "Competent" },
  { task: "Written reply", kind: "writing", form: "email", label: "Email", quote: "Your order left Pune today. It will reach you by Friday.", shows: "Writes clearly", level: "Strong" },
  { task: "Following up", kind: "writing", form: "message", label: "Follow-up message", quote: "You asked about hair fall. Is 6\u00a0pm still a good time?", shows: "Keeps a lead warm", level: "Emerging" },
  { task: "Using feedback", kind: "writing", form: "email", label: "Email, second try", quote: "Sorry for the wait. Your refund went out this morning.", shows: "Uses feedback", level: "Strong" },
];
