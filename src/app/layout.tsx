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
  title: "RC Racing Arena Bari | Guida auto vere. Sfida piloti veri.",
  description:
    "La prima arena RC immersiva in Italia. Siediti in un cockpit professionale e guida auto radiocomandate reali su una pista fisica. Iscriviti alla lista d'attesa a Bari.",
  keywords: [
    "RC racing",
    "arena racing",
    "Bari",
    "simulatori",
    "motorsport",
    "eventi aziendali",
    "festa compleanno",
    "lista attesa",
  ],
  openGraph: {
    title: "RC Racing Arena — Guida auto vere. Sfida piloti veri.",
    description:
      "La prima arena RC immersiva in Italia. Auto vere, pista vera, competizione vera.",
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
