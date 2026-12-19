import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Full Fraunces variable font (opsz, wght, SOFT, WONK axes), self-hosted.
const fraunces = localFont({
  src: "./fonts/fraunces-latin-full-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
});

const inclusive = localFont({
  src: [
    { path: "./fonts/inclusive-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inclusive-sans-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/inclusive-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-inclusive",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frontier 49: an AI competition for BC students, no experience needed",
  description:
    "No code. No experience. Frontier 49 is an AI competition for BC students in grades 8 to 12 that shows AI is a lot less scary than it sounds. Spring 2027.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inclusive.variable}`}>
      <body>{children}</body>
    </html>
  );
}
