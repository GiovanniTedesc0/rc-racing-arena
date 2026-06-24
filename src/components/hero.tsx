"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/section";
import { WaitlistCta } from "@/components/waitlist-cta";

const steps = [
  { label: "1 · Cockpit", text: "Volante, pedali, monitor." },
  { label: "2 · Flusso live", text: "Telecamera a bordo in diretta." },
  { label: "3 · Pista reale", text: "Auto RC fisica, non videogame." },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 sm:pt-[5.5rem]">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 z-0 h-full w-full min-h-full min-w-full object-cover object-[50%_38%] sm:object-[50%_45%] md:inset-x-0 md:top-14 md:bottom-0 md:h-[115%] md:object-[50%_62%]"
        src="/hero.mp4"
        aria-hidden
      />

      <Container className="relative z-10 py-12 pb-8 md:py-16 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 inline-flex rounded-full border border-accent/25 bg-black/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-sm">
            Presto a Bari · Prima arena RC immersiva in Italia
          </p>
          <h1 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight drop-shadow-lg sm:text-5xl xl:text-6xl">
            <span className="text-gradient">Guida auto vere.</span>
            <br />
            Sfida piloti veri.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground drop-shadow-md">
            Ti siedi al volante di un cockpit professionale e guidi un&apos;auto RC{" "}
            <strong className="text-white">vera</strong> su una pista{" "}
            <strong className="text-white">vera</strong>. Sul monitor vedi solo ciò
            che vede l&apos;auto — in diretta.
          </p>

          <p className="mx-auto mt-6 max-w-lg text-sm font-medium text-white/90 drop-shadow-md">
            Non guidi uno schermo. Guidi un&apos;auto{" "}
            <span className="text-accent">reale</span> su una pista{" "}
            <span className="text-accent">reale</span>.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-2 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.label}
                className="rounded-lg border border-white/10 bg-black/45 px-3 py-2.5 backdrop-blur-sm"
              >
                <p className="font-display text-[10px] font-bold uppercase tracking-wider text-accent">
                  {step.label}
                </p>
                <p className="mt-0.5 text-[11px] text-white/85">{step.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 flex w-full flex-col items-center gap-4 text-center"
        >
          <WaitlistCta size="2xl" label="Iscriviti alla lista d'attesa" />
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
            <Link href="#how-it-works" className="inline-flex items-center gap-2">
              Come funziona
              <ChevronDown className="h-4 w-4" />
            </Link>
          </Button>
          <p className="text-[11px] text-muted-foreground/80">
            Anteprima illustrativa — l&apos;esperienza reale sarà mostrata prima
            dell&apos;apertura.
          </p>
        </motion.div>
      </Container>

      <div className="pointer-events-none absolute left-0 top-24 z-[1] h-72 w-72 rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 z-[1] h-56 w-56 rounded-full bg-accent/10 blur-[100px]" />

      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent md:from-background/80 md:via-transparent md:to-background/80" />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="absolute inset-0 grid-bg opacity-25" />
      </div>
    </section>
  );
}
