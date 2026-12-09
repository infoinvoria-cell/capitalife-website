"use client";

import { partnerCopy } from "@/content/partner/partner";
import { useLanguage } from "@/lib/i18n/language";
import styles from "./PartnerInfo.module.css";

// "So geht es weiter": drei Schritte, verbunden durch eine dünne Linie. Steht nach der Dashboard-Sektion.
export function PartnerSteps() {
  const { lang } = useLanguage();
  const { stepsTitle, steps } = partnerCopy[lang];

  return (
    <section className={`${styles["info"]} ${styles["stepsSection"]}`}>
      <h2 className={styles["stepsTitle"]} data-reveal>
        {stepsTitle}
      </h2>
      <ol className={styles["steps"]}>
        {steps.map((s, i) => (
          <li key={s.title} className={styles["step"]} data-reveal={String(i + 2)}>
            <span className={styles["dot"]} aria-hidden>
              {i + 1}
            </span>
            <h3 className={styles["title"]}>{s.title}</h3>
            <p className={styles["text"]}>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
