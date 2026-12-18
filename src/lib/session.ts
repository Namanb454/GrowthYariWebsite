/**
 * The sample session on the homepage: two recorded calls from the demo case, with their transcripts
 * and the scorecard for each task. Replace with a real GrowthYari recording (cleared for public use,
 * with the applicant's consent) and update the timings to match it.
 */

export type Level = "Strong" | "Competent" | "Emerging";
export type Speaker = "ai" | "applicant";

export interface Line {
  /** Seconds from the start of the call. */
  t: number;
  who: Speaker;
  text: string;
  /** English translation, for the Hinglish call. */
  en?: string;
}

export interface Mark {
  skill: string;
  level: Level;
  quote: string;
  why: string;
  tip: string;
  /** Seconds: where "Hear it" jumps to. */
  at: number;
}

export interface Call {
  id: "discovery" | "objection";
  task: string;
  title: string;
  language: string;
  /** Length in seconds. */
  length: number;
  context: string;
  lines: Line[];
  marks: Mark[];
}

export const people = { ai: "Rekha", applicant: "Priya" } as const;

/** Optional recording for each call, e.g. "/audio/discovery.mp3". When null, a timer drives the transcript. */
export const AUDIO: Record<Call["id"], string | null> = { discovery: null, objection: null };

const ts = (m: number, s: number) => m * 60 + s;

export const calls: Call[] = [
  {
    id: "discovery",
    task: "Task 2 of 8",
    title: "Customer discovery",
    language: "English",
    length: 98,
    context: "Acme Naturals sells a cold-pressed hair oil with neem and bhringraj, ₹349 for 200 ml. Rekha called after seeing an ad.",
    lines: [
      { t: ts(0, 0), who: "ai", text: "Hello? I saw your ad for the hair oil. I'm looking for something for hair fall." },
      { t: ts(0, 6), who: "applicant", text: "Hi, thanks for calling Acme Naturals, I'm Priya. Sorry to hear about the hair fall. How long has it been happening?" },
      { t: ts(0, 15), who: "ai", text: "A few months now. Since I moved to Pune, actually." },
      { t: ts(0, 19), who: "applicant", text: "Has anything else changed since the move, like the water, or your routine?" },
      { t: ts(0, 26), who: "ai", text: "The water is hard here, I think. And I wash my hair almost daily now." },
      { t: ts(0, 32), who: "applicant", text: "Got it. What are you using on your hair right now?" },
      { t: ts(0, 37), who: "ai", text: "Just coconut oil. Sometimes a shampoo my sister gave me." },
      { t: ts(0, 42), who: "applicant", text: "And would you say your scalp is more dry, or more oily?" },
      { t: ts(0, 47), who: "ai", text: "Oily, honestly. That's why I don't like heavy oils." },
      { t: ts(0, 52), who: "applicant", text: "So the main worry is the hair fall, and you don't want anything that feels heavy. Did I get that right?" },
      { t: ts(0, 59), who: "ai", text: "Yes, exactly." },
      { t: ts(1, 2), who: "applicant", text: "Then I'd suggest our cold-pressed oil with neem and bhringraj. There's no mineral oil in it, so it won't feel heavy on an oily scalp." },
      { t: ts(1, 12), who: "ai", text: "Okay… and how often would I use it?" },
      { t: ts(1, 16), who: "applicant", text: "Twice a week, overnight, before you wash. One 200 ml bottle lasts about two months." },
      { t: ts(1, 24), who: "ai", text: "Hmm. Let me think about it." },
      { t: ts(1, 27), who: "applicant", text: "Of course. Shall I WhatsApp you the details and the price, so you can decide?" },
      { t: ts(1, 34), who: "ai", text: "Haan, that's fine." },
    ],
    marks: [
      {
        skill: "Discovery",
        level: "Strong",
        quote: "Has anything else changed since the move, like the water, or your routine?",
        why: "Asked four open questions about the cause, routine and scalp before suggesting anything.",
        tip: "Keep it up. Ask about budget too before you name a price.",
        at: ts(0, 19),
      },
      {
        skill: "Listening",
        level: "Strong",
        quote: "So the main worry is the hair fall, and you don't want anything that feels heavy.",
        why: "Played back both of the customer's concerns and checked before recommending.",
        tip: "Use her own words when you pitch: “won't feel heavy”.",
        at: ts(0, 52),
      },
      {
        skill: "Closing",
        level: "Competent",
        quote: "Shall I WhatsApp you the details and the price, so you can decide?",
        why: "Offered a clear next step, but didn't ask for the order or fix a time to follow up.",
        tip: "Add a time: “Can I call you Friday evening to hear what you think?”",
        at: ts(1, 27),
      },
    ],
  },
  {
    id: "objection",
    task: "Task 4 of 8",
    title: "Objection handling",
    language: "Hinglish",
    length: 62,
    context: "Same case, later that week: Rekha is ready to buy but thinks the price is too high. She speaks Hinglish, so the applicant does too.",
    lines: [
      { t: 0, who: "ai", text: "Dekho, ₹349 thoda zyada hai. Coconut oil toh mujhe ₹120 mein mil jaata hai.", en: "Look, ₹349 is a bit much. I get coconut oil for ₹120." },
      { t: 7, who: "applicant", text: "Bilkul samajh sakti hoon. Aap coconut oil kab se use kar rahi hain?", en: "I completely understand. How long have you been using coconut oil?" },
      { t: 13, who: "ai", text: "Saalon se. Par hair fall toh ruka nahi.", en: "For years. But the hair fall hasn't stopped." },
      {
        t: 18,
        who: "applicant",
        text: "Toh jo abhi use ho raha hai, woh problem solve nahi kar raha. Ek bottle do mahine chalti hai, matlab roz ka ₹6 se kam.",
        en: "So what you use now isn't solving the problem. One bottle lasts two months, so it's under ₹6 a day.",
      },
      { t: 29, who: "ai", text: "Haan, but agar kaam nahi kiya toh?", en: "Okay, but what if it doesn't work?" },
      {
        t: 34,
        who: "applicant",
        text: "Fair question. Hamari 7-day return policy hai. Suit na kare toh aap return kar sakti hain.",
        en: "Fair question. We have a 7-day return policy. If it doesn't suit you, you can return it.",
      },
      { t: 43, who: "ai", text: "Hmm. Aur koi offer hai?", en: "Hmm. Any other offer?" },
      { t: 47, who: "applicant", text: "Pehle order pe delivery free hai. Main aaj ka order book kar doon?", en: "Delivery is free on the first order. Shall I book your order today?" },
      { t: 55, who: "ai", text: "Theek hai, ek bottle bhej do.", en: "Okay, send one bottle." },
    ],
    marks: [
      {
        skill: "Objection handling",
        level: "Strong",
        quote: "Ek bottle do mahine chalti hai, matlab roz ka ₹6 se kam.",
        why: "Linked the price to the problem coconut oil isn't solving, then turned it into a cost per day.",
        tip: "Keep it up. Mention the result she wants, not only the price.",
        at: 18,
      },
      {
        skill: "Listening",
        level: "Competent",
        quote: "Aap coconut oil kab se use kar rahi hain?",
        why: "Asked one question before answering the objection, and used the answer in the reply.",
        tip: "Let her finish: you started speaking a beat early on the risk question.",
        at: 7,
      },
      {
        skill: "Closing",
        level: "Strong",
        quote: "Main aaj ka order book kar doon?",
        why: "Answered the risk with the return policy, then asked for the order directly.",
        tip: "Confirm the delivery address and date in the same call.",
        at: 47,
      },
    ],
  },
];

export const levelStyle: Record<Level, string> = {
  Strong: "bg-green-soft text-green-ink",
  Competent: "bg-blue-soft text-blue-ink",
  Emerging: "bg-amber-soft text-amber-ink",
};

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
