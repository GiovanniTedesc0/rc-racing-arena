"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#how-it-works", label: "Come funziona" },
  { href: "#rankings", label: "Classifiche" },
  { href: "#events", label: "Eventi" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#" className="font-display text-lg font-bold tracking-wider text-white">
          RC<span className="text-primary">RACING</span>
          <span className="ml-2 hidden text-[10px] font-normal tracking-[0.3em] text-muted-foreground sm:inline">
            BARI
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="#waitlist">Lista d&apos;attesa</Link>
        </Button>
      </div>
    </motion.header>
  );
}
