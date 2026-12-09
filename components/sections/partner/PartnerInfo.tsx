"use client";

import { useMemo } from "react";

import { AnimCanvas } from "@/components/sections/home/About/AnimCanvas";
import cards from "@/components/sections/home/About/Cards.module.css";
import { partnerCopy } from "@/content/partner/partner";
import { makePartnerBoard } from "@/lib/cards/partnerBoard";
import { makePartnerPath } from "@/lib/cards/partnerPath";
import { makePartnerTiers } from "@/lib/cards/partnerTiers";
import { useLanguage } from "@/lib/i18n/language";
import styles from "./PartnerInfo.module.css";

// Sektion 2 der Partnerseite: Satz, drei Karten wie auf der Startseite (gleicher Rahmen, Titel, Text),
// jede mit eigener ruhiger Animation. "So geht es weiter" steht in PartnerSteps (nach dem Dashboard).
export function PartnerInfo() {
  const { lang } = useLanguage();
  const { statement, cards: items, visuals } = partnerCopy[lang];
  // Zeichenfunktionen je Sprache neu, damit die Beschriftung im Bild mitwechselt
  const draw = useMemo(
    () => ({
      path: makePartnerPath(visuals.path),
      tiers: makePartnerTiers(),
      board: makePartnerBoard(),
    }),
    [visuals],
  );

  return (
    <section className={styles["info"]} id="partner-info">
      <h2 className={styles["statement"]} data-reveal>
        {statement}
      </h2>

      <ul className={cards["grid"]}>
        {items.map((c, i) => (
          <li key={c.key} className={cards["item"]} data-reveal={String(i + 2)}>
            <div className={`${cards["frame"]} ${styles["frame"]}`}>
              <AnimCanvas draw={draw[c.key]} className={cards["art"]} startOnVisible={c.key === "path"} />
            </div>
            <h3 className={cards["title"]}>{c.title}</h3>
            <p className={cards["text"]}>{c.text}</p>
          </li>
        ))}
      </ul>

    </section>
  );
}
