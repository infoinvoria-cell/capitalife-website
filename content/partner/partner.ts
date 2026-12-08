// Seite /partner: Warteliste für Partner (Tippgeber, Vertrieb, Netzwerk), NICHT für Investoren.
// Alle Texte sind Platzhalter, bis Jeroen sie freigibt.
import type { NavLinks } from "@/content/home/hero";

// Hero-Angaben: einfache Vorteile. NICHT "Reguliert" (Capitalife hat keine BaFin-Erlaubnis).
// Prämie/Gewinnanteil bewusst NICHT öffentlich (Provisionsmodell privat, §34f/KWG-Risiko), Joris 26.11.2026.
// Verboten: Provision/Provisionsmodell, 2/20, Rendite, Performance, "vermitteln", "Anlageberatung" als Leistung.
type Link = { label: string; href: string };
type Item = { title: string; text: string };
export type PartnerType = "tippgeber" | "vertrieb" | "netzwerk";

export type PartnerCopy = {
  badge: string;
  headline: { line1: string; line2: string };
  /** kurzer Satz direkt unter der Überschrift */
  subline: string;
  primary: Link;
  secondary: Link;
  kpis: readonly { label: string; value: string }[];
  statement: string;
  cards: readonly (Item & { key: "path" | "tiers" | "board" })[];
  /** Beschriftungen in den animierten Karten */
  visuals: {
    path: readonly [string, string, string];
  };
  stepsTitle: string;
  steps: readonly Item[];
  form: {
    line1: string;
    line2: string;
    name: string;
    email: string;
    typeLabel: string;
    types: Record<PartnerType, string>;
    phone: string;
    company: string;
    message: string;
    button: string;
    consent: string;
    privacy: string;
    note: string;
    invalid: string;
    sending: string;
    success: string;
    simulated: string;
    error: string;
  };
};

// Navigation auf /partner: Menüpunkt und Button führen zur Partner-Warteliste, nicht zur Investoren-Warteliste.
// "Home" führt zur Startseite; kein "Eintragen" (doppelt zum Button), damit die schmale Leiste nicht umbricht.
export const partnerNav: Record<"en" | "de", NavLinks> = {
  en: {
    nav: [
      { label: "Home", href: "/" },
      { label: "How it works", href: "#partner-info" },
    ],
    navCta: { label: "Apply as a partner", short: "Apply", href: "#partner-form" },
  },
  de: {
    nav: [
      { label: "Home", href: "/" },
      { label: "So funktioniert's", href: "#partner-info" },
    ],
    navCta: { label: "Als Partner eintragen", short: "Eintragen", href: "#partner-form" },
  },
};

export const partnerCopy: Record<"en" | "de", PartnerCopy> = {
  en: {
    badge: "Partners · Waitlist",
    headline: { line1: "Partner with", line2: "Capitalife" },
    subline: "The waitlist for referrers and networks.",
    primary: { label: "Apply as a partner", href: "#partner-form" },
    secondary: { label: "How it works", href: "#partner-info" },
    kpis: [
      { label: "Support", value: "Personal" },
      { label: "Partnership", value: "Long-term" },
      { label: "Entry", value: "Founder status" },
    ],
    statement: "Partners make the introduction. Capitalife takes care of everything else.",
    cards: [
      { key: "path", title: "Simple process", text: "Recommend a contact. Capitalife holds every conversation. Then the partner receives the agreed remuneration." },
      { key: "tiers", title: "Tier model", text: "Five tiers, the remuneration share grows with each tier. As a founder, every threshold is 50% lower." },
      { key: "board", title: "Leaderboard", text: "A ranking of all partners, with additional bonuses for the top places." },
    ],
    visuals: {
      path: ["Recommend", "We advise", "Get remunerated"],
    },
    stepsTitle: "What happens next",
    steps: [
      { title: "Sign up", text: "Name, email and preferred role. Nothing more is needed." },
      { title: "Response", text: "Every request is reviewed personally. The reply comes by email." },
      { title: "Introduction", text: "A short call clarifies whether and how a partnership fits." },
    ],
    form: {
      line1: "Partner waitlist",
      line2: "Join now",
      name: "Name",
      email: "Email address",
      typeLabel: "Preferred role",
      types: { tippgeber: "Private referrer", vertrieb: "Sales", netzwerk: "HNWI network" },
      phone: "Phone (optional)",
      company: "Company (optional)",
      message: "Short message (optional)",
      button: "Apply as a partner",
      consent:
        "I agree that Capitalife may use my details to contact me about a partnership, also via a service outside the EU. Withdraw anytime.",
      privacy: "Details",
      note: "Without obligation. Not an investment offer, not investment advice and no brokerage of financial investments.",
      invalid: "Please enter your name, a valid email address, choose a role and confirm the consent.",
      sending: "Sending …",
      success: "Thank you! The entry on the partner waitlist is saved. The reply will come by email.",
      simulated: "Local simulation: nothing was sent.",
      error: "That did not work. Please try again or email info@capitalife-invest.de.",
    },
  },
  de: {
    badge: "Partner · Warteliste",
    headline: { line1: "Werde Partner", line2: "von Capitalife" },
    subline: "Die Warteliste für Tippgeber und Netzwerke.",
    primary: { label: "Als Partner eintragen", href: "#partner-form" },
    secondary: { label: "So funktioniert's", href: "#partner-info" },
    kpis: [
      { label: "Betreuung", value: "Persönlich" },
      { label: "Partnerschaft", value: "Langfristig" },
      { label: "Einstieg", value: "Founder Status" },
    ],
    statement: "Partner stellen den Kontakt her. Alles Weitere übernimmt Capitalife.",
    cards: [
      { key: "path", title: "Einfacher Ablauf", text: "Kontakt empfehlen. Jedes Gespräch führt Capitalife. Danach folgt die vereinbarte Vergütung." },
      { key: "tiers", title: "Stufenmodell", text: "Fünf Stufen, mit jeder Stufe steigt der Vergütungsanteil. Als Founder liegt jede Schwelle 50% niedriger." },
      { key: "board", title: "Leaderboard", text: "Ein Ranking aller Partner, mit zusätzlichen Boni für die vorderen Plätze." },
    ],
    visuals: {
      path: ["Empfehlen", "Wir beraten", "Vergütung erhalten"],
    },
    stepsTitle: "So geht es weiter",
    steps: [
      { title: "Eintragen", text: "Name, E-Mail und gewünschte Rolle. Mehr ist nicht nötig." },
      { title: "Rückmeldung", text: "Jede Anfrage wird persönlich geprüft. Die Antwort kommt per E-Mail." },
      { title: "Kennenlernen", text: "Ein kurzes Gespräch klärt, ob und wie eine Partnerschaft passt." },
    ],
    form: {
      line1: "Partner-Warteliste",
      line2: "Jetzt eintragen",
      name: "Name",
      email: "E-Mail-Adresse",
      typeLabel: "Gewünschte Rolle",
      types: { tippgeber: "Privater Tippgeber", vertrieb: "Vertrieb", netzwerk: "HNWI Netzwerk" },
      phone: "Telefon (freiwillig)",
      company: "Firma (freiwillig)",
      message: "Kurze Nachricht (freiwillig)",
      button: "Als Partner eintragen",
      consent:
        "Ich willige ein, dass Capitalife meine Angaben nutzt, um mich zu einer Partnerschaft zu kontaktieren, auch über einen Dienst außerhalb der EU. Widerruf jederzeit.",
      privacy: "Details",
      note: "Unverbindlich. Kein Anlageangebot, keine Anlageberatung und keine Vermittlung von Finanzanlagen.",
      invalid: "Bitte Name, gültige E-Mail-Adresse und Rolle angeben und die Einwilligung bestätigen.",
      sending: "Wird gesendet …",
      success: "Danke! Der Eintrag auf der Partner-Warteliste ist gespeichert. Die Rückmeldung kommt per E-Mail.",
      simulated: "Lokal simuliert: Es wurde nichts gesendet.",
      error: "Das hat nicht geklappt. Bitte erneut versuchen oder an info@capitalife-invest.de schreiben.",
    },
  },
};
