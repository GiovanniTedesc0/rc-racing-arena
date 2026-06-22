"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container, Section, SectionHeader } from "@/components/section";

type FormType = "waitlist" | "founding";

export function WaitlistForm() {
  const [formType, setFormType] = useState<FormType>("waitlist");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setError("Configura NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local");
      setLoading(false);
      return;
    }

    data.set("_subject", `RC Racing Arena — ${formType === "founding" ? "Founding Member" : "Waiting List"}`);
    data.set("type", formType);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSuccess(true);
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setError(json?.errors?.[0]?.message || "Invio fallito. Riprova.");
      }
    } catch {
      setError("Errore di connessione. Riprova tra poco.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="waitlist" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <Container className="relative">
        <SectionHeader
          eyebrow="Waiting list"
          title="Entra prima degli altri"
          description="Iscriviti per l'apertura a Bari. I Founding Member avranno accesso anticipato, sconto lancio e badge esclusivo sul profilo pilota."
        />

        <div className="mx-auto mb-8 flex max-w-md justify-center gap-2">
          <Button
            type="button"
            variant={formType === "waitlist" ? "default" : "secondary"}
            onClick={() => setFormType("waitlist")}
          >
            Waiting List
          </Button>
          <Button
            type="button"
            variant={formType === "founding" ? "accent" : "secondary"}
            onClick={() => setFormType("founding")}
          >
            Founding Member
          </Button>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-lg rounded-2xl border border-accent/30 bg-card/80 p-8 text-center"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
            <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white">
              Sei in pista!
            </h3>
            <p className="mt-2 text-muted-foreground">
              Registrazione ricevuta. Ti avviseremo per l&apos;apertura e i tornei di lancio.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-lg space-y-4 rounded-2xl border border-white/10 bg-card/60 p-6 backdrop-blur md:p-8"
          >
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" required placeholder="nome@email.it" />
            </div>
            <div>
              <Label htmlFor="name">Nome</Label>
              <Input id="name" name="name" placeholder="Come ti chiami?" />
            </div>
            <div>
              <Label htmlFor="interest">Interesse principale</Label>
              <select
                id="interest"
                name="interest"
                className="mt-1 flex h-11 w-full rounded-xl border border-border bg-background/80 px-4 text-sm"
              >
                <option value="casual">Sessioni casuali</option>
                <option value="tournament">Tornei / competizione</option>
                <option value="birthday">Festa / compleanno</option>
                <option value="corporate">Evento aziendale</option>
                <option value="membership">Membership</option>
              </select>
            </div>
            {formType === "founding" && (
              <div>
                <Label htmlFor="phone">Telefono (Founding Member)</Label>
                <Input id="phone" name="phone" type="tel" placeholder="+39 ..." />
              </div>
            )}
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Invio in corso…
                </>
              ) : formType === "founding" ? (
                "Become a Founding Member"
              ) : (
                "Join the Waiting List"
              )}
            </Button>
            {error && <p className="text-center text-sm text-primary">{error}</p>}
            <p className="text-center text-xs text-muted-foreground">
              Nessuno spam. Solo aggiornamenti su apertura, tornei e Founding Member.
            </p>
          </form>
        )}

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
          {[
            {
              quote: "Finalmente qualcosa di diverso da escape room. Voglio battere il mio tempo.",
              author: "Placeholder · Beta tester",
            },
            {
              quote: "Perfetto per team building: competizione vera, zero noia.",
              author: "Placeholder · HR Manager",
            },
            {
              quote: "Sembra F1 meets Mario Kart. Devo provarlo.",
              author: "Placeholder · Sim racer",
            },
          ].map((t) => (
            <div
              key={t.author}
              className="rounded-xl border border-border bg-background/40 p-5 text-sm"
            >
              <p className="text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-3 text-xs uppercase tracking-wider text-accent">{t.author}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
