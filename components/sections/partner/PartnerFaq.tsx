"use client";

import { faqCopy } from "@/content/partner/faq";
import { useLanguage } from "@/lib/i18n/language";
import styles from "./PartnerFaq.module.css";

// Fragen und Antworten: natives <details>, ohne eigenes Skript.
export function PartnerFaq() {
  const { lang } = useLanguage();
  const { title, items } = faqCopy[lang];

  return (
    <section className={styles["faq"]} id="partner-faq">
      <h2 className={styles["title"]} data-reveal>
        {title}
      </h2>
      <div className={styles["list"]}>
        {items.map((item, i) => (
          <div key={i} data-reveal={String(i + 2)}>
            <details className={styles["item"]} name="partner-faq">
              <summary className={styles["question"]}>{item.q}</summary>
              <p className={styles["answer"]}>{item.a}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}
