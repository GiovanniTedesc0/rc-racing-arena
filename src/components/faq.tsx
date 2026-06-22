"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container, Section, SectionHeader } from "@/components/section";

const faqs = [
  {
    q: "Guido un'auto reale o un videogioco?",
    a: "Un'auto radiocomandata reale su una pista fisica. Il volante e i pedali del cockpit controllano l'auto; tu vedi il flusso live della telecamera a bordo.",
  },
  {
    q: "Serve esperienza di guida o con i videogiochi?",
    a: "No. Briefing rapido incluso. I principianti partono subito; i piloti esperti competono su consistenza e miglior giro.",
  },
  {
    q: "Quante persone possono giocare insieme?",
    a: "Fino a 6 postazioni in parallelo. Gare a squadre e tornei fino a 20+ partecipanti con turni.",
  },
  {
    q: "C'è una classifica e un profilo pilota?",
    a: "Sì. Account, accesso con QR, tempi sul giro, statistiche, traguardi, replay e campionati mensili fanno parte dell'esperienza.",
  },
  {
    q: "Quando aprite a Bari?",
    a: "Stiamo validando interesse e location. Iscriviti alla lista d'attesa per essere tra i primi a prenotare quando apriamo.",
  },
  {
    q: "Posso prenotare feste o eventi aziendali?",
    a: "Sì. Compila il form indicando 'Festa / compleanno' o 'Evento aziendale' — ti contattiamo con pacchetti dedicati.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" className="border-t border-white/5 bg-secondary/20">
      <Container>
        <SectionHeader
          eyebrow="Domande frequenti"
          title="Tutto quello che devi sapere"
          description="Prima di salire in cockpit: risposte rapide sul funzionamento e sulle prenotazioni."
        />
        <Accordion type="single" collapsible className="mx-auto max-w-3xl">
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
