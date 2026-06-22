import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { LiveRankings } from "@/components/live-rankings";
import { Championships } from "@/components/championships";
import { Events } from "@/components/events";
import { FAQ } from "@/components/faq";
import { WaitlistForm } from "@/components/waitlist-form";
import { StickyWaitlistBar } from "@/components/sticky-waitlist-bar";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pb-28">
        <Hero />
        <HowItWorks />
        <LiveRankings />
        <Championships />
        <Events />
        <FAQ />
        <WaitlistForm />
      </main>
      <StickyWaitlistBar />
      <Footer />
    </>
  );
}
