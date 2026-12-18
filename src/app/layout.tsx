import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  title: "GrowthYari: Hired on evidence. Evidence-based hiring platform",
  description:
    "Evidence first. Resume optional. Role-specific assessments, practical tasks and evidence-backed evaluations for sales and support hiring in India.",
  keywords: [
    "AI interview for sales hiring",
    "voice AI interview India",
    "BPO hiring assessment",
    "telesales applicant screening",
    "customer support hiring test",
    "Hinglish AI interviewer",
  ],
  openGraph: {
    title: "GrowthYari: Hired on evidence. Evidence-based hiring platform",
    description:
      "Evidence first. Resume optional. Role-specific assessments, practical tasks and evidence-backed evaluations for sales and support hiring in India.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
