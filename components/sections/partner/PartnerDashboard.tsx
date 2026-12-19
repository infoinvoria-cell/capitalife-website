"use client";

import { dashboardCopy } from "@/content/partner/dashboard";
import { usePauseOffscreen } from "@/lib/hooks/usePauseOffscreen";
import { useLanguage } from "@/lib/i18n/language";
import { DesktopMock } from "./dashboard/DesktopMock";
import { PhoneMock } from "./dashboard/PhoneMock";
import styles from "./PartnerDashboard.module.css";

// Sektion 3: Überschrift und kurzer Satz mittig, darunter MacBook mit Dashboard und rechts davor ein Handy.
// Sichtbar ist nur der obere Teil (ca. 65 %), unten verläuft alles in Schwarz.
export function PartnerDashboard() {
  const { lang } = useLanguage();
  const t = dashboardCopy[lang];
  const ref = usePauseOffscreen<HTMLElement>(); // Animationen ruhen, solange die Sektion nicht im Bild ist

  return (
    <section ref={ref} className={styles["section"]} id="partner-dashboard">
      <h2 className={styles["title"]} data-reveal>
        <span>{t.line1}</span>
        <span>{t.line2}</span>
      </h2>
      <p className={styles["sub"]} data-reveal="2">
        {t.sub}
      </p>
      <p className={styles["sample"]} data-reveal="2">
        {t.sample}
      </p>

      {/* Mockup ist nur Bild: für Vorlesehilfen und Suchmaschinen ausgeblendet, nicht markierbar; nur das Dock reagiert auf Hover */}
      <div className={styles["stage"]} aria-hidden data-nosnippet>
        {/* das einzige Licht: wie hinter dem Fahrer in der Hero, fährt langsam ringsum */}
        <span className={styles["aura"]} />
        <div className={styles["laptop"]} data-reveal="3">
          <div className={styles["screen"]}>
            <DesktopMock t={t.mock} />
          </div>
          {/* Handy hängt am MacBook (rechts angedockt) und bewegt sich mit ihm */}
          <div className={styles["phone"]} data-reveal="5">
            <div className={styles["phoneScreen"]}>
              <span className={styles["island"]} />
              <PhoneMock t={t.mock} />
            </div>
          </div>
        </div>
        <div className={styles["fade"]} />
      </div>
    </section>
  );
}
