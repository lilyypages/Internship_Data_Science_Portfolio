import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Plus_Jakarta_Sans, Instrument_Serif, Inter } from "next/font/google";

// 1. Setup Font Plus Jakarta Sans (Heading)
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

// 2. Setup Font Instrument Serif (Aksen Italic)
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

// 3. Setup Font Inter (Body)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Data Science Portfolio | Kelompok 05 · UNS 2027",
  description:
    "Portfolio Magang Berdampak Kelompok 05 Sains Data UNS 2027 — Data Science & AI, Data Analytics & BI, Big Data Engineering, dan Web Development.",
  keywords: [
    "Data Science",
    "Portfolio",
    "Sains Data UNS",
    "Magang Berdampak",
    "Machine Learning",
    "Data Analytics",
    "Data Engineering",
    "Business Intelligence",
  ],
  openGraph: {
    title: "Data Science Portfolio | Kelompok 05 · UNS 2027",
    description:
      "Bridging data, technology, and innovation through real-world projects in Data Science, Analytics, Big Data Engineering, and Web Development.",
    type: "website",
    locale: "id_ID",
    siteName: "Data Science Portfolio UNS 2027",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Science Portfolio | Kelompok 05 · UNS 2027",
    description:
      "Bridging data, technology, and innovation through real-world projects.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      {/* 
        Tag <head> dan <link> Google Fonts manual sudah DIHAPUS.
        Karena sudah digantikan oleh next/font di atas.
      */}
      <body
        className={`${plusJakarta.variable} ${instrumentSerif.variable} ${inter.variable}`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}