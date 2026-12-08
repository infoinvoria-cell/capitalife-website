import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { LanguageProvider } from "@/lib/i18n/language";
import "./globals.css";

// Schriften liegen im Repo (app/fonts, Google Fonts, OFL, Untermenge latin). Der Abruf bei Google im Build ist unzuverlässig:
// von den Build-Servern kommen Adressen ohne Dateiendung, an denen next/font/google abbricht.
const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = localFont({
  src: [{ path: "./fonts/montserrat-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-montserrat",
  display: "swap",
});

const cinzel = localFont({
  src: [{ path: "./fonts/cinzel-latin.woff2", weight: "400 900", style: "normal" }],
  variable: "--font-cinzel",
  display: "swap",
});

const dmSerif = localFont({
  src: [
    { path: "./fonts/dm-serif-display-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-italic-latin.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Capitalife",
  // iPhone soll Zahlen/Adressen nicht selbst in Links verwandeln (sonst passt die Seite nicht mehr zum Server-HTML = Fehler)
  formatDetection: { telephone: false, address: false, email: false, date: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${cinzel.variable} ${dmSerif.variable}`}
    >
      <body className="min-h-screen bg-brand-bg font-sans text-white antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
