"use client";

import { AnimCanvas } from "@/components/sections/home/About/AnimCanvas";
import cards from "@/components/sections/home/About/Cards.module.css";
import { partnerCopy } from "@/content/partner/partner";
import { drawNetwork, drawReferrer, drawSales, networkDrag, salesDrag } from "@/lib/cards/partnerRoles";
import { useLanguage } from "@/lib/i18n/language";
import styles from "./PartnerInfo.module.css";

const VISUAL = {
  tippgeber: { draw: drawReferrer, drag: undefined },
  vertrieb: { draw: drawSales, drag: salesDrag },
  netzwerk: { draw: drawNetwork, drag: networkDrag },
};

// Sektion 2 der Partnerseite: "Für wen ist das?", je Rolle eine Karte (gleicher Rahmen wie auf der Startseite)
// mit eigener ruhiger Animation. Die Rollen sind dieselben wie im Formular.
export function PartnerInfo() {
  const { lang } = useLanguage();
  const { statement, cards: items } = partnerCopy[lang];

  return (
    <section className={styles["info"]} id="partner-info">
      <h2 className={styles["statement"]} data-reveal>
        {statement}
      </h2>

      <ul className={cards["grid"]}>
        {items.map((c, i) => (
          <li key={c.key} className={cards["item"]} data-reveal={String(i + 2)}>
            <div className={`${cards["frame"]} ${styles["frame"]}`}>
              <AnimCanvas {...VISUAL[c.key]} className={cards["art"]} />
            </div>
            <h3 className={cards["title"]}>{c.title}</h3>
            <p className={cards["text"]}>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
