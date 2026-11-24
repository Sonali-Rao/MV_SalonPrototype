import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/layout/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { introBootScript } from "@/lib/intro";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maison Velour — Quiet Luxury Salon in Indiranagar, Bengaluru",
    template: "%s — Maison Velour",
  },
  description:
    "Hair, colour, skin, nails, grooming and bridal in Indiranagar, Bengaluru. Unhurried appointments and honest advice. A fictional salon — portfolio project.",
};

export const viewport: Viewport = {
  themeColor: "#f5f0e8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script below adds data-intro before React loads.
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-[-60px] left-4 z-[200] bg-espresso px-[18px] py-3 text-ivory transition-[top] focus:top-4"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <Intro />
            <Header />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <Cursor />
          </SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
