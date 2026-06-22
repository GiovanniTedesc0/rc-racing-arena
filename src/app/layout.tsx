import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "RC Racing Arena Bari | Drive Real Cars. Race Real People.",
  description:
    "The first immersive RC racing arena in Italy. Sit in a pro simulator cockpit and drive real remote-controlled cars on a physical track through live onboard camera. Join the waiting list in Bari.",
  keywords: [
    "RC racing",
    "racing arena",
    "Bari",
    "simulator",
    "esports",
    "motorsport",
    "team building",
    "birthday party",
  ],
  openGraph: {
    title: "RC Racing Arena — Drive Real Cars. Race Real People.",
    description:
      "The first immersive RC racing arena in Italy. Real cars. Real tracks. Real competition.",
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="dark">
      <body className={`${inter.variable} ${orbitron.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
