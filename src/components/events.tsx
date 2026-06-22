"use client";

import { motion } from "framer-motion";
import { Briefcase, Cake, Heart, Users } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const events = [
  {
    icon: Cake,
    title: "Birthday parties",
    text: "Format festa con gare a eliminazione, podio e foto sullo scoreboard. Adatto da 8 anni in su (con briefing).",
    tag: "Compleanni",
  },
  {
    icon: Briefcase,
    title: "Corporate events",
    text: "Team building competitivo: squadre, KPI divertenti, classifica live e debrief. Ideale per 10–40 persone.",
    tag: "Aziende",
  },
  {
    icon: Heart,
    title: "Couples & tourists",
    text: "Sessioni brevi walk-in, duello 1v1 e pacchetti turistici. Multilingua IT/EN per flussi esteri a Bari.",
    tag: "Turismo",
  },
  {
    icon: Users,
    title: "Groups & gamers",
    text: "Amici, clan, streamer nights ed eventi esports locali. Arena pronta per contenuti social e replay.",
    tag: "Community",
  },
];

export function Events() {
  return (
    <Section id="events">
      <Container>
        <SectionHeader
          eyebrow="Events"
          title="Compleanni, aziende, turisti, gamer"
          description="Stessi cockpit e stessa pista, format diversi. Ogni evento alimenta classifiche e passaparola."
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
