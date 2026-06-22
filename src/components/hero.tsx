"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flag, Gamepad2, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/section";
import { Countdown } from "@/components/countdown";

const stats = [
  { icon: Flag, label: "Auto RC reali", value: "8+" },
  { icon: Gamepad2, label: "Postazioni pro", value: "6" },
  { icon: Trophy, label: "Tornei mensili", value: "∞" },
  { icon: Zap, label: "Latency target", value: "<80ms" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute right-0 top-1/3 h-56 w-56 rounded-full bg-accent/10 blur-[100px]" />

      <Container className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Presto a Bari · Prima arena RC immersiva in Italia
          </p>
          <h1 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">Drive Real Cars.</span>
            <br />
            Race Real People.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            The first immersive RC racing arena in Italy. Siediti in un cockpit da
            sim-racing professionale e guida auto radiocomandate{" "}
            <strong className="text-white">reali</strong> su una pista fisica, con
            telecamera onboard in diretta.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#waitlist">Join the Waiting List</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#waitlist">Become a Founding Member</Link>
            </Button>
          </div>

          <div className="mx-auto mt-10 max-w-md">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Countdown al lancio · Bari 2026
            </p>
            <Countdown />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-card/60 p-4 backdrop-blur"
            >
              <stat.icon className="mb-2 h-5 w-5 text-primary" />
              <div className="font-display text-2xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
