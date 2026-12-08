import type { DashboardCopy } from "@/content/partner/dashboard";
import { IconChat, IconFlag, IconList, NAV_ICONS } from "./MockIcons";
import { Checklist, Phase, Steps } from "./MockParts";
import s from "./Mock.module.css";

// Nachbau der Dashboard-Startseite (Handy): Kopf mit Logo rechts, Karten untereinander,
// Navigation unten als Glas-Leiste. Nur neutrale Texte wie beim Desktop-Mockup.
export function PhoneMock({ t }: { t: DashboardCopy["mock"] }) {
  return (
    <div className={s["phone"]}>
      <div className={s["phoneHead"]}>
        <span className={s["headText"]}>
          <span className={s["pageTitle"]}>{t.page}</span>
          <span className={s["pageName"]}>{t.pageSub}</span>
        </span>
        <span className={s["logos"]}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/CAPITALIFE_ICON.png" alt="" className={s["headLogo"]} />
        </span>
      </div>
      <section className={s["card"]}>
        <h4 className={s["cardHead"]}>
          <span className={s["cardIcon"]}><IconList /></span>
          {t.steps}
        </h4>
        <Checklist t={t} />
        <Steps items={t.stepItems} max={2} />
      </section>
      <section className={s["card"]}>
        <h4 className={s["cardHead"]}>
          <span className={s["cardIcon"]}><IconFlag /></span>
          {t.phase}
        </h4>
        <Phase t={t} />
      </section>
      <span className={`${s["chat"]} ${s["chatPhone"]}`}><IconChat /></span>
      <nav className={s["tabbar"]}>
        {NAV_ICONS.map((I, i) => (
          <span key={i} data-active={i === 0 || undefined}>
            <I />
          </span>
        ))}
      </nav>
    </div>
  );
}
