// Linien-Icons wie im Partner-Dashboard (Pfade aus Lucide, ISC-Lizenz), ohne zusätzliche Abhängigkeit.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const IconHome = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);
export const IconCalc = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01" />
  </svg>
);
export const IconUsers = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
export const IconTrend = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
    <path d="M16 7h6v6" />
  </svg>
);
export const IconTrophy = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);
export const IconFlag = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <path d="M4 22v-7" />
  </svg>
);
export const IconList = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M3 6h18M3 12h12M3 18h7" />
  </svg>
);

export const IconGlobe = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
  </svg>
);
export const IconLock = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <rect width="18" height="11" x="3" y="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
export const IconBars = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M6 20v-6M12 20V8M18 20v-9" />
  </svg>
);
export const IconCheck = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const IconChart = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

export const IconChat = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

export const NAV_ICONS = [IconHome, IconCalc, IconUsers, IconTrend, IconTrophy];
