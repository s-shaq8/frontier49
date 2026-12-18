import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-opsz-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-latin-opsz-italic.woff2", weight: "100 900", style: "italic" },
  ],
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
  title: "Frontier 49: BC's AI competition for grades 8–12",
  description:
    "The Surrey AI Youth Summit is back as Frontier 49, a BC-wide AI competition for students in grades 8 to 12. Spring 2027.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inclusive.variable}`}>
      <body>{children}</body>
    </html>
  );
}
