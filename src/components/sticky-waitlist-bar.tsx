"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WAITLIST_DISCOUNT } from "@/components/waitlist-cta";

export function StickyWaitlistBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-accent/20 bg-background/95 p-3 backdrop-blur-xl sm:p-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-1 sm:flex-row sm:justify-center sm:gap-4">
        <p className="hidden text-center text-sm text-muted-foreground sm:block">
          <span className="font-semibold text-accent">{WAITLIST_DISCOUNT}</span>
          <span className="text-muted-foreground"> — aiutaci a capire l&apos;interesse a Bari.</span>
        </p>
        <p className="text-center text-xs font-semibold text-accent sm:hidden">{WAITLIST_DISCOUNT}</p>
        <Button asChild variant="cta" size="lg" className="shadow-lg shadow-accent/20">
          <Link href="#waitlist" className="inline-flex items-center gap-2">
            Lista d&apos;attesa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
