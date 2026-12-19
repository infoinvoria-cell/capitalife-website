// Fragen und Antworten auf /partner. Neuer Rechtstext: vor dem Veröffentlichen von Joris freigeben und
// anwaltlich prüfen lassen. Keine Zahlen, keine Vergütungsangaben, keine Beratung als Leistung.
export type FaqCopy = {
  title: string;
  items: readonly { q: string; a: string }[];
};

export const faqCopy: Record<"en" | "de", FaqCopy> = {
  en: {
    title: "Questions and answers",
    items: [
      { q: "What does a referrer do?", a: "A referrer only makes the contact, and only with the person's consent. Capitalife takes it from there." },
      { q: "What is a referrer not allowed to do?", a: "Explaining, recommending or advising on products. Accepting documents or applications is not part of the role either." },
      { q: "Is a licence required?", a: "Simply making a contact generally does not require one. Anything beyond that is governed by the partner agreement and may require a licence of its own." },
      { q: "What happens after signing up?", a: "Every request is reviewed personally. The reply comes by email. Signing up is without obligation." },
    ],
  },
  de: {
    title: "Fragen und Antworten",
    items: [
      { q: "Was macht ein Tippgeber?", a: "Ein Tippgeber stellt nur den Kontakt her, und nur mit Zustimmung der Person. Alles Weitere übernimmt Capitalife." },
      { q: "Was darf ein Tippgeber nicht?", a: "Produkte erklären, empfehlen oder dazu beraten. Auch Anträge entgegennehmen gehört nicht zur Rolle." },
      { q: "Braucht man eine Zulassung?", a: "Für das reine Herstellen eines Kontakts in der Regel nicht. Alles darüber hinaus regelt der Partnervertrag und kann eine eigene Erlaubnis erfordern." },
      { q: "Was passiert nach dem Eintragen?", a: "Jede Anfrage wird persönlich geprüft. Die Antwort kommt per E-Mail. Der Eintrag ist unverbindlich." },
    ],
  },
};
