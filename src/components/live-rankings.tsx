"use client";

import { motion } from "framer-motion";
import { Medal, Timer, TrendingUp } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/section";

const leaderboard = [
  { rank: 1, driver: "Marco R.", bestLap: "12.842", sessions: 28, trend: "+0.4s" },
  { rank: 2, driver: "Sara V.", bestLap: "12.901", sessions: 19, trend: "+0.2s" },
  { rank: 3, driver: "Luca B.", bestLap: "13.044", sessions: 31, trend: "NUOVO" },
  { rank: 4, driver: "Elena P.", bestLap: "13.112", sessions: 12, trend: "+0.8s" },
  { rank: 5, driver: "Ospite_047", bestLap: "13.289", sessions: 3, trend: "—" },
];

export function LiveRankings() {
  return (
    <Section id="rankings">
      <Container>
        <SectionHeader
          eyebrow="Classifiche live"
          title="Classifica in tempo reale"
          description="Ogni giro viene registrato. Profili pilota, statistiche, traguardi e tabellone digitale in arena."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-card/80 backdrop-blur"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-primary/10 px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                In diretta · Campionato mensile
              </span>
            </div>
            <span className="text-xs text-muted-foreground">Dati demo · Arena Bari</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-muted-foreground">
                  <th className="px-6 py-3 font-medium">#</th>
                  <th className="px-6 py-3 font-medium">Pilota</th>
                  <th className="px-6 py-3 font-medium">Miglior giro</th>
                  <th className="px-6 py-3 font-medium">Sessioni</th>
                  <th className="px-6 py-3 font-medium">Andamento</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row) => (
                  <tr
                    key={row.rank}
                    className="border-b border-white/5 transition-colors hover:bg-white/5"
                  >
                    <td className="px-6 py-4">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-display font-bold text-white">
                        {row.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-white">{row.driver}</td>
                    <td className="px-6 py-4 font-mono text-accent">{row.bestLap}s</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.sessions}</td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          row.trend.startsWith("+")
                            ? "text-green-400"
                            : row.trend === "NUOVO"
                              ? "text-primary"
                              : "text-muted-foreground"
                        }
                      >
                        {row.trend}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { icon: Timer, title: "Cronometraggio", text: "Transponder e software su ogni giro" },
            { icon: Medal, title: "Traguardi", text: "Obiettivi, serie positive, podio e tappe sbloccabili" },
            { icon: TrendingUp, title: "Profili pilota", text: "Storico sessioni, replay e classifica ELO" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-background/50 p-5"
            >
              <item.icon className="mb-3 h-5 w-5 text-primary" />
              <h3 className="font-display text-sm font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
