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
    a: "Un'auto radiocomandata reale su una pista fisica. Il volante e i pedali del cockpit controllano l'auto; tu vedi il feed live della telecamera onboard.",
  },
  {
    q: "Serve esperienza di guida o gaming?",
    a: "No. Briefing rapido incluso. I principianti partono subito; i piloti esperti competono su consistenza e miglior giro.",
  },
  {
    q: "Quante persone possono giocare insieme?",
    a: "Fino a 6 postazioni in parallelo (MVP). Format team race e tornei fino a 20+ partecipanti con turni.",
  },
  {
    q: "C'è una classifica e un profilo pilota?",
    a: "Sì. Account, QR login, lap time, statistiche, achievement, replay e campionati mensili sono parte del software ecosystem.",
  },
  {
    q: "Quando aprite a Bari?",
    a: "Stiamo validando interesse e location. Iscriviti alla waiting list per accesso anticipato e status Founding Member.",
  },
  {
    q: "Posso prenotare feste o eventi aziendali?",
    a: "Sì. Compila il form indicando 'Evento privato' o 'Corporate' — ti contattiamo con pacchetti dedicati.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" className="border-t border-white/5 bg-secondary/20">
      <Container>
        <SectionHeader
          eyebrow="FAQ"
          title="Domande frequenti"
          description="Tutto quello che devi sapere prima di salire in cockpit."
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
