import Link from "next/link";
import { Container } from "@/components/section";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="font-display text-lg font-bold tracking-wider text-white">
              RC<span className="text-primary">RACING</span> ARENA
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Bari, Puglia · Progetto in validazione
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#how-it-works" className="hover:text-white">
              Come funziona
            </Link>
            <Link href="#waitlist" className="hover:text-white">
              Lista d&apos;attesa
            </Link>
            <Link href="/docs/architecture" className="hover:text-white">
              Architettura
            </Link>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} RC Racing Arena · Guida auto vere. Sfida piloti veri.
        </p>
      </Container>
    </footer>
  );
}
