import { speak, type Turn } from "./voice";

/** A sample AI customer and the start of a call with them. All of them are made up. */
export type Customer = {
  team: string;
  href: string;
  language: string;
  name: string;
  initials: string;
  about: string;
  worry: string;
  job: string;
  turns: Turn[];
};

const customer = (c: Omit<Customer, "turns"> & { lines: string[] }): Customer => ({
  ...c,
  turns: c.lines.map((text, i) => ({ who: i % 2 ? 1 : 0, text })),
});

export const customers = {
  d2c: customer({
    team: "D2C brands",
    href: "/solutions/d2c",
    language: "Hinglish",
    name: "Rekha",
    initials: "RK",
    about: "Buying hair oil for the family",
    worry: "Says ₹349 is too much. Really worried that nothing works.",
    job: "Find the real worry behind the price.",
    lines: [
      "₹349 thoda zyada hai na? Coconut oil toh ₹120 mein mil jaata hai.",
      "Sahi baat hai. Aap kitne time se coconut oil use kar rahi hain?",
      "Saalon se. Par hair fall ruka nahi.",
      "Matlab problem price nahi, result hai.",
    ],
  }),
  insideSales: customer({
    team: "Inside sales",
    href: "/solutions/inside-sales",
    language: "English",
    name: "Dr. Sethi",
    initials: "DS",
    about: "Runs a small clinic",
    worry: "Has two minutes between patients, and wants to end the call.",
    job: "Earn one more minute without pushing.",
    lines: [
      "I’m between patients. Just send me an email.",
      "Of course. What should it answer, so it’s worth opening?",
      "Tell me how it stops missed appointments.",
      "How many did you have last week?",
    ],
  }),
  support: customer({
    team: "Customer support",
    href: "/solutions/customer-support",
    language: "Hindi",
    name: "Imran",
    initials: "IM",
    about: "Was charged twice",
    worry: "Angry, and wants the money back today.",
    job: "Stay calm, own the problem and give a clear time.",
    lines: ["आपने मुझसे दोबारा पैसे ले लिए। किसी ने बताया भी नहीं!", "यह परेशानी की बात है, माफ़ कीजिए। मैं अभी देखती हूँ।", "मुझे आज ही पैसे वापस चाहिए।", "शाम छह बजे तक आपको बताऊँगी।"],
  }),
  bpo: customer({
    team: "Contact centres",
    href: "/solutions/bpo",
    language: "English",
    name: "Lata",
    initials: "LT",
    about: "Calling for the third time",
    worry: "Tired of explaining the same refund again.",
    job: "Read the notes first, then fix it on this call.",
    lines: [
      "This is my third call about the same refund.",
      "Then you shouldn’t have to explain it again. Let me read your notes.",
      "Fine. But I’m not holding for twenty minutes.",
      "You won’t. A receipt was missing. I can fix that now.",
    ],
  }),
  bizdev: customer({
    team: "Business development",
    href: "/solutions/business-development",
    language: "English",
    name: "Meera",
    initials: "MR",
    about: "Runs twelve gyms in Bengaluru",
    worry: "Gets three partnership pitches a week and says no to most.",
    job: "Show you know the business before you ask for anything.",
    lines: [
      "We get three partnership calls a week. What’s different about yours?",
      "Maybe nothing yet. Can I ask what happened with the last one?",
      "Lots of meetings, then nobody sent us a single member.",
      "So you’d want to see members first, and meetings later.",
    ],
  }),
};
export type CustomerKey = keyof typeof customers;

/** The voice of each call, with a little more space between turns so the captions can be read. */
export const customerVoices = Object.fromEntries(Object.entries(customers).map(([k, c]) => [k, speak(c.turns, 0.7)])) as Record<CustomerKey, ReturnType<typeof speak>>;
/** How long the last line stays up. */
export const HOLD = 1.8;
