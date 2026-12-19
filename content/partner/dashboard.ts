// Sektion 3 der Partnerseite: Partner-Dashboard als Mockup (MacBook + Handy).
// Inhalte wie im echten Dashboard, aber neutral: kein Teamname und kein Teamlogo auf der öffentlichen Seite.
// Wenig Beschriftung (Joris): keine Unterlagen-Box, keine Unterzeilen. Kein "du", keine kritischen Zahlen oder Ausdrücke (Lock-up, Volumen, Kundengeld, Einnahmen), kein Provisionsmodell.
export type DashboardCopy = {
  line1: string;
  line2: string;
  sub: string;
  sample: string;
  mock: {
    page: string;
    pageSub: string;
    nav: readonly [string, string, string, string, string];
    steps: string;
    stepItems: readonly string[];
    phase: string;
    phaseValue: string;
    phases: readonly [string, string, string, string];
    progress: string;
    tabs: readonly [string, string];
    important: { title: string; items: readonly [string, string] };
  };
};

export const dashboardCopy: Record<"en" | "de", DashboardCopy> = {
  en: {
    line1: "Everything at a glance",
    line2: "in the partner dashboard",
    sub: "Referrals, status and tier clearly in one place.",
    sample: "Sample view",
    mock: {
      page: "Hey Team",
      pageSub: "Partner program",
      nav: ["Home", "Tiers", "Tracking", "Status", "Leaderboard"],
      steps: "How it works",
      stepItems: ["Contact", "Conversation", "Follow-up", "Tracking", "Tier"],
      phase: "Current phase",
      phaseValue: "Waitlist",
      phases: ["Waitlist", "Early access", "Start", "Live"],
      progress: "Progress",
      tabs: ["Activity", "Tiers"],
      important: {
        title: "What matters to us",
        items: ["Long-term", "Quality"],
      },
    },
  },
  de: {
    line1: "Alles auf einen Blick",
    line2: "im Partner-Dashboard",
    sub: "Empfehlungen, Status und Stufe übersichtlich an einem Ort.",
    sample: "Beispielansicht",
    mock: {
      page: "Hey Team",
      pageSub: "Partnerprogramm",
      nav: ["Home", "Stufen", "Tracking", "Status", "Leaderboard"],
      steps: "So läuft es",
      stepItems: ["Kontakt", "Gespräch", "Begleitung", "Tracking", "Stufe"],
      phase: "Aktuelle Phase",
      phaseValue: "Warteliste",
      phases: ["Warteliste", "Early Access", "Start", "Live"],
      progress: "Entwicklung",
      tabs: ["Aktivität", "Stufen"],
      important: {
        title: "Was uns wichtig ist",
        items: ["Langfristigkeit", "Qualität"],
      },
    },
  },
};
