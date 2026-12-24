/** The eight tasks of the test, as applicants see them today. Minutes are the time allowed. */
export type TaskKind = "call" | "voice" | "writing";
export const tasks: { name: string; format: string; minutes: number; kind: TaskKind; doing: string; shows: string }[] = [
  { name: "Introduction", format: "Short video", minutes: 4, kind: "voice", doing: "Record a video of one or two minutes about yourself.", shows: "Whether they speak clearly and get to the point." },
  { name: "Customer discovery", format: "Live voice call", minutes: 8, kind: "call", doing: "Speak with an AI customer for up to six minutes. Find out what they need before suggesting anything.", shows: "Whether they ask and listen, or start pitching." },
  { name: "Product explanation", format: "Voice pitch", minutes: 6, kind: "voice", doing: "Read a product sheet, then explain the product to a customer using only the approved claims.", shows: "Whether they learn fast and stay truthful." },
  { name: "Objection handling", format: "Live voice call", minutes: 8, kind: "call", doing: "The customer pushes back several times. Answer honestly, without promising discounts or guarantees.", shows: "Whether they stay calm and find the real worry." },
  { name: "Problem diagnosis", format: "Live voice call", minutes: 8, kind: "call", doing: "A customer calls with a problem. Work out what is really wrong and what information is missing.", shows: "Whether they check before they offer a fix." },
  { name: "Written reply", format: "Email, then a voice note", minutes: 9, kind: "writing", doing: "Answer a customer’s email, then explain out loud why you wrote it that way.", shows: "Whether they write clearly, and whether the thinking is theirs." },
  { name: "Following up", format: "Message, then a voice note", minutes: 8, kind: "writing", doing: "The customer missed your call. Write the message you would send, then plan the next seven days.", shows: "Whether they keep a lead alive without pestering." },
  { name: "Using feedback", format: "Email, second try", minutes: 5, kind: "writing", doing: "Read feedback on your email, improve it, and say what you changed.", shows: "Whether they can be coached." },
];
export const testMinutes = tasks.reduce((sum, t) => sum + t.minutes, 0);
export const taskColors: Record<TaskKind, string> = { call: "var(--color-rose)", voice: "var(--color-dusk)", writing: "#f1edf5" };
