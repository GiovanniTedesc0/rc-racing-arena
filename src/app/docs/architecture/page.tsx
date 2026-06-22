import Link from "next/link";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen py-16">
      <Container className="max-w-3xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Torna alla landing
        </Link>
        <h1 className="mt-6 font-display text-4xl font-bold uppercase text-white">
          Architettura software
        </h1>
        <p className="mt-4 text-muted-foreground">
          Documentazione completa dell&apos;ecosistema software RC Racing Arena:
          MVP, stack tecnologico, database, API, microservizi, roadmap, rischi e
          monetizzazione.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-card/50 p-6">
          <p className="text-sm text-muted-foreground">
            Il documento sorgente si trova in{" "}
            <code className="text-accent">docs/ARCHITECTURE.md</code> nel repository.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-foreground">
            <li>Architettura MVP e diagramma di sistema</li>
            <li>Stack consigliato (Next.js, PostgreSQL, Redis, Stripe)</li>
            <li>Schema database (utenti, prenotazioni, sessioni, giri, classifiche)</li>
            <li>Design API REST + WebSocket</li>
            <li>Evoluzione verso microservizi</li>
            <li>Roadmap MVP → lancio commerciale</li>
            <li>Rischi e mitigazioni</li>
            <li>Monetizzazione (sessioni, eventi, abbonamenti, tornei)</li>
            <li>App mobile e accesso con QR</li>
          </ul>
        </div>
        <Button asChild className="mt-8">
          <Link href="/">Iscriviti alla lista d&apos;attesa</Link>
        </Button>
      </Container>
    </div>
  );
}
