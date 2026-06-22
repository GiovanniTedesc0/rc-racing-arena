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
          Software Architecture
        </h1>
        <p className="mt-4 text-muted-foreground">
          Documentazione completa dell&apos;ecosystem software RC Racing Arena:
          MVP, tech stack, database, API, microservices, roadmap, rischi e
          monetizzazione.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-card/50 p-6">
          <p className="text-sm text-muted-foreground">
            Il documento sorgente si trova in{" "}
            <code className="text-accent">docs/ARCHITECTURE.md</code> nel repository.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-foreground">
            <li>MVP architecture & system diagram</li>
            <li>Recommended tech stack (Next.js, PostgreSQL, Redis, Stripe)</li>
            <li>Database schema (users, bookings, sessions, laps, leaderboards)</li>
            <li>REST + WebSocket API design</li>
            <li>Microservices evolution path</li>
            <li>Roadmap MVP → commercial launch</li>
            <li>Risks & mitigations</li>
            <li>Monetization (sessions, events, membership, tournaments)</li>
            <li>Mobile app & QR login concept</li>
          </ul>
        </div>
        <Button asChild className="mt-8">
          <Link href="/">Join the Waiting List</Link>
        </Button>
      </Container>
    </div>
  );
}
