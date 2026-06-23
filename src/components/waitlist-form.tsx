"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Gift, Loader2, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/section";
import { WAITLIST_DISCOUNT } from "@/components/waitlist-cta";

const perks = [
  "Sconto riservato alla prima sessione",
  "Accesso anticipato alle prenotazioni",
  "Priorità sui tornei di lancio a Bari",
  "Zero spam — solo aggiornamenti utili",
];

export function WaitlistForm() {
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

    data.set("_subject", "RC Racing Arena — Lista d'attesa");
    data.set("type", "waitlist");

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
    <section
      id="waitlist"
      className="relative scroll-mt-20 overflow-hidden border-t border-accent/20 bg-gradient-to-b from-primary/10 via-background to-background py-24 text-center sm:scroll-mt-[5.5rem] md:py-32 lg:min-h-[85vh] lg:py-40"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <Container className="relative mx-auto max-w-3xl">
        <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Lista d&apos;attesa
        </p>
        <h2 className="font-display text-4xl font-bold uppercase leading-tight tracking-wide text-white md:text-5xl">
          Entra prima{" "}
          <span className="text-gradient">degli altri</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Stiamo validando interesse e disponibilità a pagare a Bari. Iscriviti gratis:
          ci serve capire quante persone vogliono provare questa esperienza e a quale
          prezzo, prima dell&apos;apertura.
        </p>

        <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent">
          <Gift className="h-4 w-4" />
          {WAITLIST_DISCOUNT}
        </div>

        <ul className="mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
          {perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-card/30 px-4 py-3 text-sm text-muted-foreground"
            >
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {perk}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-card/40 px-4 py-3 text-left">
          <Users className="h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            Ogni iscrizione ci aiuta a decidere se e quando aprire a Bari.
          </p>
        </div>

        <div className="mx-auto mt-12 w-full max-w-xl">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-accent/30 bg-card/80 p-10 md:p-14"
            >
              <CheckCircle2 className="mx-auto h-14 w-14 text-accent" />
              <h3 className="mt-6 font-display text-3xl font-bold uppercase text-white">
                Sei in pista!
              </h3>
              <p className="mx-auto mt-4 text-lg text-muted-foreground">
                Registrazione ricevuta. Ti avviseremo per l&apos;apertura — con il tuo{" "}
                {WAITLIST_DISCOUNT.toLowerCase()}.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border-2 border-accent/25 bg-card/70 p-8 text-left shadow-2xl shadow-accent/10 backdrop-blur md:p-10"
            >
              <p className="text-center font-display text-sm font-bold uppercase tracking-wider text-accent">
                Iscriviti in 30 secondi
              </p>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Compila il form — ti contattiamo solo per l&apos;apertura e lo sconto
                di lancio.
              </p>

              <div className="mt-8 space-y-5">
                <div>
                  <Label htmlFor="email" className="text-sm">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="nome@email.it"
                    className="mt-2 h-12 text-base"
                  />
                </div>
                <div>
                  <Label htmlFor="name" className="text-sm">
                    Nome
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Come ti chiami?"
                    className="mt-2 h-12 text-base"
                  />
                </div>
                <div>
                  <Label htmlFor="interest" className="text-sm">
                    Interesse principale
                  </Label>
                  <select
                    id="interest"
                    name="interest"
                    className="mt-2 flex h-12 w-full rounded-xl border border-border bg-background/80 px-4 text-base"
                  >
                    <option value="casual">Sessioni casuali</option>
                    <option value="tournament">Tornei / competizione</option>
                    <option value="birthday">Festa / compleanno</option>
                    <option value="corporate">Evento aziendale</option>
                    <option value="membership">Abbonamento</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="price_range" className="text-sm">
                    Quanto pagheresti? *
                  </Label>
                  <select
                    id="price_range"
                    name="price_range"
                    required
                    defaultValue=""
                    className="mt-2 flex h-12 w-full rounded-xl border border-border bg-background/80 px-4 text-base"
                  >
                    <option value="" disabled>
                      Seleziona una fascia
                    </option>
                    <option value="10-15">10–15 €</option>
                    <option value="15-20">15–20 €</option>
                    <option value="20-25">20–25 €</option>
                    <option value="25-30">25–30 €</option>
                    <option value="30+">30 €+</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="group_size" className="text-sm">
                    Con quante persone verresti? *
                  </Label>
                  <select
                    id="group_size"
                    name="group_size"
                    required
                    defaultValue=""
                    className="mt-2 flex h-12 w-full rounded-xl border border-border bg-background/80 px-4 text-base"
                  >
                    <option value="" disabled>
                      Seleziona il gruppo
                    </option>
                    <option value="solo">Da solo</option>
                    <option value="2-3">2–3 persone</option>
                    <option value="4-6">4–6 persone</option>
                    <option value="6+">6+ persone</option>
                  </select>
                </div>
              </div>

              <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="mt-8 flex justify-center">
                <Button
                  type="submit"
                  variant="cta"
                  className="w-full min-w-[280px] sm:w-auto sm:px-12"
                  size="xl"
                  disabled={loading}
                >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Invio in corso…
                  </>
                ) : (
                  "Iscriviti e riserva lo sconto"
                )}
                </Button>
              </div>

              {error && (
                <p className="mt-4 text-center text-sm text-primary">{error}</p>
              )}
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Gratis · Nessuno spam · {WAITLIST_DISCOUNT}
              </p>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
