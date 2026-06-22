"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#how-it-works", label: "Come funziona" },
  { href: "#rankings", label: "Classifiche" },
  { href: "#events", label: "Eventi" },
  { href: "#faq", label: "Domande" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[5.5rem] sm:px-6">
        <Link
          href="#"
          className="shrink-0 font-display text-xl font-bold tracking-wider text-white sm:text-2xl"
        >
          RC<span className="text-primary">RACING</span>
          <span className="ml-2 hidden text-xs font-normal tracking-[0.3em] text-muted-foreground sm:inline">
            BARI
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-muted-foreground transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild variant="cta" size="lg" className="shrink-0 text-sm sm:text-base">
          <Link href="#waitlist">
            <span className="hidden sm:inline">Lista d&apos;attesa · </span>
            <span>Sconto lancio</span>
          </Link>
        </Button>
      </div>
    </motion.header>
  );
}
