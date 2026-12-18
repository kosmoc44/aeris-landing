import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import "./globals.css";

const tight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tight",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jet = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jet",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aeris — make room to think",
  description:
    "Aeris is a quiet workspace for deep focus: focus sessions, adaptive sound and gentle breaks. A fictional product built as a frontend portfolio demo.",
  openGraph: {
    title: "Aeris — make room to think",
    description: "A quiet workspace for deep focus. Fictional product, portfolio demo.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ece8df",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tight.variable} ${instrument.variable} ${jet.variable}`}>
      <body className="grain min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
