"use client";

import { motion } from "framer-motion";
import { Crown, Swords, Users2 } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const formats = [
  {
    icon: Crown,
    title: "Monthly Championship",
    text: "Classifica mensile con finale live in arena. Premi, trofei digitali e status Founding Member.",
    price: "da 25€ / sessione",
  },
  {
    icon: Swords,
    title: "Head-to-head & Team races",
    text: "Duello 1v1, gare a squadre e relay. Perfetto per gruppi competitivi.",
    price: "pacchetti gruppo",
  },
  {
    icon: Users2,
    title: "Membership",
    text: "Abbonamento mensile con sessioni incluse, accesso prioritario ai tornei e sconti eventi.",
    price: "49€ / mese · placeholder",
  },
];

export function Championships() {
  return (
    <Section id="championships" className="border-t border-white/5 bg-secondary/20">
      <Container>
        <SectionHeader
          eyebrow="Championships"
          title="Tornei, membership, ritorno garantito"
          description="Il modello di business punta su competizione ripetibile: classifiche, campionati e community di piloti."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {formats.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-card/60 p-6"
            >
              <item.icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="font-display text-xl font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{item.text}</p>
              <p className="mt-6 font-display text-sm font-semibold text-accent">
                {item.price}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
