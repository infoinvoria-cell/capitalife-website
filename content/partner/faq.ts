// Fragen und Antworten auf /partner. Nur Fakten zum Ablauf der Warteliste: keine Zahlen, keine
// Vergütung, keine Rechtsauslegung, keine Zusagen. Vor dem Veröffentlichen von Joris freigeben.
export type FaqCopy = {
  title: string;
  items: readonly { q: string; a: string }[];
};

export const faqCopy: Record<"en" | "de", FaqCopy> = {
  en: {
    title: "Questions and answers",
    items: [
      { q: "Who is the waitlist for?", a: "For private referrers, sales organisations and networks." },
      { q: "Is signing up binding?", a: "No. Signing up does not create a partnership, and there is no entitlement to one." },
      { q: "What happens after signing up?", a: "Every request is reviewed personally. The reply comes by email." },
      { q: "Is this an investment offer?", a: "No. The partner waitlist is not an investment offer, not investment advice and not the brokerage of financial investments." },
      { q: "Can consent be withdrawn?", a: "Yes, at any time with effect for the future, by email to info@capitalife-invest.de." },
    ],
  },
  de: {
    title: "Fragen und Antworten",
    items: [
      { q: "An wen richtet sich die Warteliste?", a: "An private Tippgeber, Vertriebe und Netzwerke." },
      { q: "Ist der Eintrag verbindlich?", a: "Nein. Durch den Eintrag entsteht noch keine Partnerschaft, und ein Anspruch darauf besteht nicht." },
      { q: "Was passiert nach dem Eintragen?", a: "Jede Anfrage wird persönlich geprüft. Die Rückmeldung kommt per E-Mail." },
      { q: "Ist das ein Anlageangebot?", a: "Nein. Die Partner-Warteliste ist kein Anlageangebot, keine Anlageberatung und keine Vermittlung von Finanzanlagen." },
      { q: "Kann die Einwilligung widerrufen werden?", a: "Ja, jederzeit für die Zukunft, per E-Mail an info@capitalife-invest.de." },
    ],
  },
};
