"use client";

import { motion } from "framer-motion";
import { Briefcase, Cake, Heart, Users } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const events = [
  {
    icon: Cake,
    title: "Feste di compleanno",
    text: "Formato festa con gare a eliminazione, podio e foto sul tabellone. Adatto da 8 anni in su (con briefing).",
    tag: "Compleanni",
  },
  {
    icon: Briefcase,
    title: "Eventi aziendali",
    text: "Eventi di team competitivi: squadre, sfide divertenti, classifica live e riepilogo finale. Ideale per 10–40 persone.",
    tag: "Aziende",
  },
  {
    icon: Heart,
    title: "Coppie e turisti",
    text: "Sessioni brevi senza prenotazione, duello 1v1 e pacchetti turistici. Accoglienza in italiano e inglese a Bari.",
    tag: "Turismo",
  },
  {
    icon: Users,
    title: "Gruppi e appassionati",
    text: "Amici, clan e serate competitive. Arena pronta per contenuti social e replay.",
    tag: "Gruppi",
  },
];

export function Events() {
  return (
    <Section id="events">
      <Container>
        <SectionHeader
          eyebrow="Eventi"
          title="Compleanni, aziende, turisti, appassionati"
          description="Stessi cockpit e stessa pista, formati diversi. Ogni evento alimenta classifiche e passaparola."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-background/60 p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <event.icon className="h-7 w-7 text-accent" />
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {event.tag}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold uppercase text-white">
                {event.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{event.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
