import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "@/components/iso/iso.css";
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
  title: "GrowthYari: Voice AI hiring assessments for sales roles",
  description:
    "GrowthYari's voice AI runs a real sales day with every applicant, with live customer calls in English, Hindi or Hinglish. You get a scorecard with the quote and the clip behind every skill.",
  keywords: [
    "sales hiring assessment",
    "AI interview for sales hiring",
    "voice AI interview India",
    "BPO hiring assessment",
    "telesales candidate screening",
    "customer support hiring test",
    "Hinglish AI interviewer",
  ],
  openGraph: {
    title: "GrowthYari: Voice AI hiring assessments for sales roles",
    description:
      "GrowthYari's voice AI runs a real sales day with every applicant, with live customer calls in English, Hindi or Hinglish. You get a scorecard with the quote and the clip behind every skill.",
    type: "website",
    siteName: "GrowthYari",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f5f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
