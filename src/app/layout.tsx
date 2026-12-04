import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LinkedInInsight } from "@/components/linkedin-insight";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "PR for Robots | How to Win the AI Search Game in 2027";
const description =
  "Live on Zoom, 17 December, 3PM GST: John Rose and Samson Ogbu on what changed in AI search in 2026 and how to get AI to recommend your business in 2027.";

const ogImage = {
  url: "/images/og-dec17.jpg",
  width: 1200,
  height: 1500,
  alt: "PR for Robots: How to Win the AI Search Game in 2027, December 17 at 3PM GST, live on Zoom, with John Rose of Rose Creative Marketing and Samson Ogbu of Fitch Technologies",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://prforrobotsmarketing.com"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "PR for Robots",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
        <LinkedInInsight />
      </body>
    </html>
  );
}
