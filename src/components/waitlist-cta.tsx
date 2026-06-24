import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const WAITLIST_DISCOUNT =
  "Sconto di lancio riservato sulla prima sessione";

export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ??
  "https://formspree.io/f/mqevedkq";

type WaitlistCtaProps = {
  className?: string;
  size?: "default" | "lg" | "xl" | "2xl";
  showSubtext?: boolean;
  fullWidth?: boolean;
  label?: string;
};

export function WaitlistCta({
  className,
  size = "lg",
  showSubtext = false,
  fullWidth = false,
  label = "Iscriviti alla lista d'attesa",
}: WaitlistCtaProps) {
  return (
    <div className={cn("flex flex-col items-center", fullWidth && "w-full", className)}>
      <Button
        asChild
        variant="cta"
        size={size}
        className={cn(fullWidth ? "w-full" : "mx-auto w-fit")}
      >
        <Link href="#waitlist" className="inline-flex items-center gap-3">
          {label}
          <ArrowRight className={cn("shrink-0", size === "2xl" ? "h-5 w-5" : "h-4 w-4")} />
        </Link>
      </Button>
      {showSubtext && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {WAITLIST_DISCOUNT} · Gratis, nessuno spam
        </p>
      )}
    </div>
  );
}
