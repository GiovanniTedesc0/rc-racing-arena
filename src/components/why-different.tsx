"use client";

import { motion } from "framer-motion";
import { Repeat, Shield, Target, Users } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const points = [
  {
    icon: Target,
    title: "Competizione reale, non consumabile",
    text: "A differenza di rage room o escape room, qui torni per battere il tuo record, salire in classifica e vincere tornei.",
  },
  {
    icon: Repeat,
    title: "Skill-based & replayable",
    text: "Ogni sessione genera dati: giri, consistenza, miglior tempo. Più giochi, più migliori.",
  },
  {
    icon: Users,
    title: "Team races & eventi",
    text: "Gare a squadre, feste, addii al celibato, team building aziendali. Format flessibili da 2 a 20+ persone.",
  },
  {
    icon: Shield,
    title: "Real cars, controlled chaos",
    text: "Auto RC identificate con telemetria, camera e ID unico. Sicurezza in pista, adrenalina al cockpit.",
  },
];

export function WhyDifferent() {
  return (
    <Section id="why-different" className="bg-secondary/30">
      <Container>
        <SectionHeader
          eyebrow="Why it's different"
          title="Real cars. Real tracks. Real competition."
          description="Non un'altra stanza esperienziale usa-e-getta. Un'arena dove costruisci la tua reputazione da pilota."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-4 rounded-2xl border border-white/10 bg-background/60 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <point.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold uppercase text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{point.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
