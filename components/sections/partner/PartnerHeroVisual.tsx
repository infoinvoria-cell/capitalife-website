"use client";

import { usePauseOffscreen } from "@/lib/hooks/usePauseOffscreen";
import styles from "./PartnerHeroVisual.module.css";

// Rennfahrer rechts (public/partner/fahrer.webp: gespiegelt, schaut nach links; Logo wieder richtig herum).
// Figur steht fest: kein Schweben, kein Kippen, keine Licht-Animation. Nur Einblenden beim Laden.
// Dahinter ein weisses Leuchten in Fahrer-Form; ein Lichtpunkt läuft endlos rundherum (Loop).
export function PartnerHeroVisual() {
  const ref = usePauseOffscreen<HTMLDivElement>(0.25); // Leuchten ruht, sobald die Hero zu drei Vierteln weggescrollt ist
  return (
    <div ref={ref} className={styles["scene"]} aria-hidden>
      <div className={styles["stage"]}>
        <div className={styles["auraWrap"]}>
          <div className={styles["aura"]} />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/partner/fahrer.webp?v=4" alt="" className={styles["driver"]} draggable={false} />
      </div>
      <div className={styles["shade"]} />
    </div>
  );
}
