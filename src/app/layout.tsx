import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { getSiteUrl } from "@/core/config/site-url";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Mohamed Rashed — Frontend Developer",
  description:
    "Frontend developer building bilingual, production-ready web apps with Next.js, React and TypeScript.",
  openGraph: {
    title: "Mohamed Rashed — Frontend Developer",
    description: "Bilingual, production-ready web apps with Next.js, React and TypeScript.",
    images: ["/projects/bisku-home.jpg"],
    type: "website",
  },
};

/** Root layout: loads the fonts and the global theme for every page. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
