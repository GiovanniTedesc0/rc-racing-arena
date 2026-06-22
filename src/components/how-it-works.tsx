"use client";

import { motion } from "framer-motion";
import { Camera, Car, Gamepad2, Monitor } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const steps = [
  {
    icon: Gamepad2,
    title: "Sali in cockpit",
    text: "Sedile racing, volante, pedali, monitor e cuffie. Setup professionale da simulatore.",
  },
  {
    icon: Camera,
    title: "Vedi la pista reale",
    text: "Telecamera a bordo dell'auto RC con streaming video in tempo reale sul tuo monitor.",
  },
  {
    icon: Car,
    title: "Guida l'auto fisica",
    text: "Ogni input sul volante muove un'auto radiocomandata reale sulla pista. Non è un videogioco.",
  },
  {
    icon: Monitor,
    title: "Competi e migliora",
    text: "Cronometro, classifica live, profilo pilota, traguardi e tornei mensili.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="border-t border-white/5 pt-10 pb-16 md:pt-14 md:pb-20">
      <Container>
        <SectionHeader
          eyebrow="Come funziona"
          title="Dal volante alla pista reale"
          description="Quattro passi per capire come funziona l'arena — e perché non è un videogioco."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-border bg-card/50 p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <step.icon className="h-6 w-6" />
              </div>
              <span className="font-display text-xs text-accent">PASSO 0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-bold uppercase text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
