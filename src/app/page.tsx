import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { WhyDifferent } from "@/components/why-different";
import { LiveRankings } from "@/components/live-rankings";
import { Championships } from "@/components/championships";
import { Events } from "@/components/events";
import { FAQ } from "@/components/faq";
import { WaitlistForm } from "@/components/waitlist-form";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <WhyDifferent />
        <LiveRankings />
        <Championships />
        <Events />
        <FAQ />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}
