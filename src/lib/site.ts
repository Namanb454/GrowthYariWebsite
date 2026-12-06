/**
 * Every value the content doc marks as [placeholder — confirm before publishing]
 * lives here, so they can be confirmed and changed in one place.
 */
export const site = {
  name: "GrowthYari",
  interviewMinutes: 15, // [confirm]
  setupDays: 2, // [confirm "ready within 2 working days"]
  languages: ["English", "Hindi", "Hinglish"], // [confirm; add regional languages when ready]
  demoMinutes: 20,
  whatsappNumber: "919999999999", // [replace with real business number, digits only]
  whatsappHours: "Mon–Sat, 10am–7pm IST", // [confirm business hours]
  contactEmail: "hello@growthyari.com", // [confirm]
  privacyEmail: "privacy@growthyari.com", // [confirm]
};

export const nav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Product", href: "/product" },
  { label: "Industries", href: "/industries" },
  { label: "Fairness & Privacy", href: "/trust" },
  { label: "Pricing", href: "/pricing" },
];

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hi, I'd like to know more about GrowthYari for hiring [role].",
)}`;
