
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import {
  Inter,
  Manrope,
} from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import "./globals.css";

// Primary body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Heading font
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Website metadata
export const metadata: Metadata = {
  title: "Dara Nexus | Engineering the Future",
  description:
    "Dara Nexus is a technology consulting and engineering company transforming visionary ideas into scalable digital solutions.",

  keywords: [
    "Dara Nexus",
    "Software Development",
    "AI Automation",
    "Technology Consulting",
    "Cloud Solutions",
    "Hyderabad",
  ],

  icons: {
    icon: "/logo.png",
  },
};

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = await getCurrentYear();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${manrope.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer currentYear={currentYear} />
      </body>
    </html>
  );
}
