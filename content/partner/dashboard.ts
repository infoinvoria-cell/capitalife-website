// Sektion 3 der Partnerseite: Partner-Dashboard als Mockup (MacBook + Handy).
// Inhalte wie im echten Dashboard, aber neutral: kein Teamname und kein Teamlogo auf der öffentlichen Seite.
// Angepasst: kein "du", keine kritischen Zahlen oder Ausdrücke (Lock-up, Volumen, Kundengeld, Einnahmen), kein Provisionsmodell.
export type DashboardCopy = {
  line1: string;
  line2: string;
  sub: string;
  mock: {
    page: string;
    pageSub: string;
    nav: readonly [string, string, string, string, string];
    steps: string;
    checklist: string;
    open: string;
    next: string;
    stepItems: readonly { title: string; text?: string }[];
    phase: string;
    phaseValue: string;
    phases: readonly [string, string, string, string];
    progress: string;
    tabs: readonly [string, string];
    important: { title: string; items: readonly [string, string]; note: string; chips: readonly [string, string] };
  };
};

export const dashboardCopy: Record<"en" | "de", DashboardCopy> = {
  en: {
    line1: "Everything at a glance",
    line2: "in the partner dashboard",
    sub: "Referrals, status and tier clearly in one place.",
    mock: {
      page: "Hey Team",
      pageSub: "Partner program",
      nav: ["Home", "Calculator", "Tracking", "Performance", "Leaderboard"],
      steps: "How it works",
      checklist: "Documents",
      open: "Open checklist",
      next: "Next: Early access",
      stepItems: [
        { title: "The contact is made.", text: "Only pass on the contact." },
        { title: "We get in touch.", text: "Currently it is about the waitlist." },
        { title: "We take care of all further steps." },
        { title: "The status is always visible in tracking." },
        { title: "The tier grows automatically." },
      ],
      phase: "Current phase",
      phaseValue: "Waitlist",
      phases: ["Waitlist", "Early access", "Start", "Live"],
      progress: "Progress",
      tabs: ["Activity", "Tiers"],
      important: {
        title: "What matters to us",
        items: ["Long-term partnerships", "Quality of contacts"],
        note: "Both matter a lot to us.",
        chips: ["The tier is chosen automatically.", "Founder status is active."],
      },
    },
  },
  de: {
    line1: "Alles auf einen Blick",
    line2: "im Partner-Dashboard",
    sub: "Empfehlungen, Status und Stufe übersichtlich an einem Ort.",
    mock: {
      page: "Hey Team",
      pageSub: "Partnerprogramm",
      nav: ["Home", "Rechner", "Tracking", "Performance", "Leaderboard"],
      steps: "So läuft es",
      checklist: "Unterlagen",
      open: "Checkliste öffnen",
      next: "Als Nächstes: Early Access",
      stepItems: [
        { title: "Der Kontakt wird hergestellt.", text: "Nur den Kontakt weitergeben." },
        { title: "Wir nehmen den Kontakt auf.", text: "Aktuell geht es um die Warteliste." },
        { title: "Wir kümmern uns um alle weiteren Schritte." },
        { title: "Der Stand ist jederzeit im Tracking sichtbar." },
        { title: "Die Stufe wächst automatisch." },
      ],
      phase: "Aktuelle Phase",
      phaseValue: "Warteliste",
      phases: ["Warteliste", "Early Access", "Start", "Live"],
      progress: "Entwicklung",
      tabs: ["Aktivität", "Stufen"],
      important: {
        title: "Was uns wichtig ist",
        items: ["Langfristige Partnerschaften", "Qualität der Kontakte"],
        note: "Beides ist uns sehr wichtig.",
        chips: ["Die Stufe wird automatisch gewählt.", "Der Founder-Status ist aktiv."],
      },
    },
  },
};
