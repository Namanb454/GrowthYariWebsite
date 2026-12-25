/** Values marked [confirm] still need a yes from the team. They live here so they change in one place. */
export const site = {
  name: "GrowthYari",
  contactEmail: "hello@growthyari.com", // [confirm]
  privacyEmail: "privacy@growthyari.com", // [confirm]
};

/** The product app (dashboard). Override with NEXT_PUBLIC_APP_URL for local dev or staging. */
export const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.growthyari.com").replace(/\/$/, "");
export const loginHref = `${appUrl}/login`;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://growthyari.com").replace(/\/$/, "");

/** The demo request form. Swap for a calendar link later if needed. */
export const demoHref = "/book-demo";

/** The legal pages. The app's sign-up and checkout link here too, so there is one copy of each. */
export const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refunds and Cancellation", href: "/refunds" },
];

export type NavLink = { label: string; href: string; note?: string };
/** A group with links opens a menu. A group without links is a plain link. */
export type NavItem = { label: string; href: string; links?: NavLink[] };

export const nav: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  {
    label: "Product",
    href: "/product",
    links: [
      { label: "Product overview", href: "/product", note: "Everything in one place" },
      { label: "Evidence", href: "/product/evidence", note: "What each applicant can do, with proof" },
      { label: "Hiring Thesis", href: "/product/hiring-thesis", note: "Decide what good looks like" },
      { label: "Assessments", href: "/product/assessments", note: "Eight tasks, three live calls" },
    ],
  },
  {
    label: "Who it’s for",
    href: "/solutions",
    links: [
      { label: "D2C brands", href: "/solutions/d2c" },
      { label: "Inside sales", href: "/solutions/inside-sales" },
      { label: "Customer support", href: "/solutions/customer-support" },
      { label: "BPOs and contact centres", href: "/solutions/bpo" },
      { label: "Business development", href: "/solutions/business-development" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export const footerGroups: { label: string; links: NavLink[] }[] = [
  {
    label: "Product",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Product overview", href: "/product" },
      { label: "Evidence", href: "/product/evidence" },
      { label: "Hiring Thesis", href: "/product/hiring-thesis" },
      { label: "Assessments", href: "/product/assessments" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  { label: "Who it’s for", links: nav[2].links! },
  {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Book a demo", href: demoHref },
      { label: "Questions", href: "/#questions" },
    ],
  },
  { label: "Legal", links: legalLinks },
];
