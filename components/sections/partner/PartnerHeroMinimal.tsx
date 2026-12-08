"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { partnerCopy, partnerNav } from "@/content/partner/partner";
import { HeroNav } from "@/components/sections/home/Hero/HeroNav";
import kpiStyles from "@/components/sections/home/Hero/HeroKpis.module.css";
import styles from "@/components/sections/home/Hero/HeroMinimal.module.css";
import parallax from "@/components/sections/home/Hero/HeroParallax.module.css";
import titles from "@/components/sections/home/Hero/HeroTitle.module.css";
import { useLanguage } from "@/lib/i18n/language";
import local from "./PartnerHeroMinimal.module.css";
import { PartnerHeroVisual } from "./PartnerHeroVisual";

// Hero der neuen Partnerseite (/partner): gleicher Aufbau wie die Startseite, aber Text links und Rennfahrer rechts statt Erde (Label, Überschrift Weiss > Gold,
// zwei Buttons, drei Angaben unten), nur mit Partner-Texten. PartnerHero.tsx daneben ist alter, ungenutzter Code.
export function PartnerHeroMinimal() {
  const { lang } = useLanguage();
  const { badge, headline, subline, primary, secondary, kpis } = partnerCopy[lang];
  const hero = useRef<HTMLElement>(null);

  // Parallax (Handy): Scroll-Position als --sy an die Hero geben; Fahrer und Labels verschieben sich damit
  // unterschiedlich schnell (CSS). Per JS statt Scroll-Timeline, damit es auch auf älteren iPhones läuft.
  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0;
      const el = hero.current;
      if (!el) return;
      el.style.setProperty("--sy", String(Math.min(window.scrollY, el.offsetHeight)));
      el.style.setProperty("--hp", String(Math.min(window.scrollY / el.offsetHeight, 1))); // 0 oben, 1 ganz weggescrollt
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <HeroNav links={partnerNav} />
      <section ref={hero} className={`${styles["hero"]} ${local["hero"]}`} id="home">
        <PartnerHeroVisual />
        {/* Handy: legt sich beim Hochscrollen dunkel über Text, Labels und Fahrer */}
        <span className={local["dim"]} aria-hidden />

        <div className={`${styles["copy"]} ${local["copy"]} ${parallax["text"]}`}>
          <p className={styles["badge"]}>
            <span className={styles["badgeText"]}>{badge}</span>
          </p>
          <h1 className={`${styles["title"]} ${titles["t3"] ?? ""}`}>
            <span className={titles["l1"]}>{headline.line1}</span>
            <span className={titles["l2"]}>{headline.line2}</span>
          </h1>
          <p className={local["subline"]}>{subline}</p>
          <div className={`${styles["actions"]} ${local["actions"]}`}>
            <Link href={primary.href} className={styles["primary"]}>
              {primary.label}
            </Link>
            <Link href={secondary.href} className={styles["secondary"]}>
              {secondary.label}
            </Link>
          </div>
        </div>

        <dl className={`${kpiStyles["kpis"]} ${local["kpis"]} ${parallax["kpis"]}`}>
          {kpis.map((k) => (
            <div key={k.label} className={kpiStyles["kpi"]}>
              <dt>{k.label}</dt>
              <dd>
                <span className={kpiStyles["value"]}>{k.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
