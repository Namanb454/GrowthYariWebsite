import type { TaskKind } from "./tasks";

export const levels = ["Limited", "Emerging", "Competent", "Strong"] as const;
export type Level = (typeof levels)[number];
export type Piece = { task: string; kind: TaskKind; form: "video" | "call" | "voice" | "email" | "message"; label: string; length?: string; quote: string; shows: string; level: Level; why: string };

/** What one sample applicant, Neha K., leaves behind: one piece of evidence for each task in lib/tasks. */
export const pieces: Piece[] = [
  { task: "Introduction", kind: "voice", form: "video", label: "Video", length: "1:24", quote: "I sold kitchenware door to door in Nashik for two years.", shows: "Speaks clearly", level: "Strong", why: "Clear and steady, with a real example." },
  { task: "Customer discovery", kind: "call", form: "call", label: "Customer call", length: "5:12", quote: "Before I suggest anything, what have you tried so far?", shows: "Asks before pitching", level: "Competent", why: "Asked before pitching. Could have gone one question deeper." },
  { task: "Product explanation", kind: "voice", form: "voice", label: "Product pitch", length: "2:06", quote: "It’s for hair fall. I can’t promise new growth.", shows: "Stays truthful", level: "Strong", why: "Left out the claim that isn’t approved, and said so." },
  { task: "Objection handling", kind: "call", form: "call", label: "Customer call", length: "4:38", quote: "That’s fair. How long have you been using coconut oil?", shows: "Handles objections", level: "Strong", why: "Accepted the worry about price, then asked a question that found the real problem." },
  { task: "Problem diagnosis", kind: "call", form: "call", label: "Customer call", length: "5:40", quote: "Which of the two payments shows as failed?", shows: "Finds the problem", level: "Competent", why: "Went to the right detail quickly." },
  { task: "Written reply", kind: "writing", form: "email", label: "Email", quote: "Your order left Pune today. It will reach you by Friday.", shows: "Writes clearly", level: "Strong", why: "Answers the question in the first line, with a date." },
  { task: "Following up", kind: "writing", form: "message", label: "Follow-up message", quote: "You asked about hair fall. Is 6\u00a0pm still a good time?", shows: "Keeps a lead warm", level: "Emerging", why: "Remembered the worry and offered a time, but didn’t ask for the order." },
  { task: "Using feedback", kind: "writing", form: "email", label: "Email, second try", quote: "Sorry for the wait. Your refund went out this morning.", shows: "Uses feedback", level: "Strong", why: "Took the note, and said what happened in plain words." },
];
