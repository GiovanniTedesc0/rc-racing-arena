"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Gift, Loader2, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/section";
import { FORMSPREE_ENDPOINT, WAITLIST_DISCOUNT } from "@/components/waitlist-cta";

const perks = [
  "Sconto riservato alla prima sessione",
  "Accesso anticipato alle prenotazioni",
  "Priorità sui tornei di lancio a Bari",
  "Zero spam — solo aggiornamenti utili",
];

const priceOptions = [
  { value: "10-15", label: "10–15 €" },
  { value: "15-20", label: "15–20 €" },
  { value: "20-25", label: "20–25 €" },
  { value: "25-30", label: "25–30 €" },
  { value: "30", label: "30 €" },
];

const groupOptions = [
  { value: "solo", label: "Da solo" },
  { value: "2", label: "2 persone" },
  { value: "3-4", label: "3–4 persone" },
  { value: "5-6", label: "5–6 persone" },
  { value: "6+", label: "6+" },
];

const bookingOptions = [
  { value: "definitely", label: "Sicuramente sì" },
  { value: "probably", label: "Probabilmente sì" },
  { value: "maybe", label: "Forse" },
  { value: "curious", label: "Solo curioso" },
];

const zoneOptions = [
  { value: "bari", label: "Bari" },
  { value: "modugno", label: "Modugno" },
  { value: "bitonto", label: "Bitonto" },
  { value: "molfetta", label: "Molfetta" },
  { value: "altro", label: "Altro" },
];

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
  optional?: boolean;
  placeholder: string;
};

const selectClassName =
  "mt-2 flex h-12 w-full rounded-xl border border-border bg-background/80 px-4 text-base";

function SelectField({
  id,
  name,
  label,
  options,
  required,
  optional,
  placeholder,
}: SelectFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className="text-sm">
        {label}
        {required && " *"}
        {optional && (
          <span className="font-normal text-muted-foreground"> (opzionale)</span>
        )}
      </Label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className={selectClassName}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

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

    const endpoint = FORMSPREE_ENDPOINT;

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
                Iscriviti in 1 minuto
              </p>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Poche domande per capire se e come aprire a Bari — ti contattiamo
                solo per l&apos;apertura e lo sconto di lancio.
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
                    Nome{" "}
                    <span className="font-normal text-muted-foreground">
                      (opzionale)
                    </span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Come ti chiami?"
                    className="mt-2 h-12 text-base"
                  />
                </div>

                <SelectField
                  id="price_range"
                  name="price_range"
                  label="Quanto pagheresti per una sessione?"
                  options={priceOptions}
                  required
                  placeholder="Seleziona una fascia"
                />

                <SelectField
                  id="group_size"
                  name="group_size"
                  label="Con quante persone verresti?"
                  options={groupOptions}
                  required
                  placeholder="Seleziona il gruppo"
                />

                <SelectField
                  id="booking_intent"
                  name="booking_intent"
                  label="Se aprissimo domani, prenoteresti?"
                  options={bookingOptions}
                  required
                  placeholder="Seleziona una risposta"
                />

                <SelectField
                  id="zone"
                  name="zone"
                  label="Da quale zona vieni?"
                  options={zoneOptions}
                  optional
                  placeholder="Seleziona la zona"
                />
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
