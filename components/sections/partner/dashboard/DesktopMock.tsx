import type { DashboardCopy } from "@/content/partner/dashboard";
import { IconChat, IconFlag, IconList, NAV_ICONS } from "./MockIcons";
import { ChartCard, Checklist, ImportantCard, Phase, Steps } from "./MockParts";
import s from "./Mock.module.css";

// Nachbau der Dashboard-Startseite (Desktop) wie das echte Dashboard: Dock links (Logo + Home, Rechner, Tracking,
// Performance, Leaderboard), Kopf mit Titel und Logo rechts, Karten im Raster. Nur neutrale Texte, keine Ansprache,
// keine Namen, keine Beträge. Kleine Animationen: Fortschritt, Phasen-Punkt, Erde, Kurve.
export function DesktopMock({ t }: { t: DashboardCopy["mock"] }) {
  return (
    <div className={s["desktop"]}>
      <div className={s["dock"]}>
        <span className={`${s["dockItem"]} ${s["dockLogo"]}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/CAPITALIFE_ICON.png" alt="" />
          <span className={s["dockLabel"]}>Capitalife</span>
        </span>
        {/* Hover: Lupe und Name wie im Dashboard; keine Links, daher nicht anklickbar */}
        {NAV_ICONS.map((I, i) => (
          <span key={i} className={s["dockItem"]} data-active={i === 0 || undefined}>
            <I />
            <span className={s["dockLabel"]}>{t.nav[i]}</span>
          </span>
        ))}
      </div>

      <header className={s["head"]}>
        <span className={s["headText"]}>
          <span className={s["pageTitle"]}>{t.page}</span>
          <span className={s["pageName"]}>{t.pageSub}</span>
        </span>
        <span className={s["logos"]}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/CAPITALIFE_ICON.png" alt="" className={s["headLogo"]} />
        </span>
      </header>

      <div className={s["grid"]}>
        <section className={`${s["card"]} ${s["steps"]}`}>
          <h4 className={s["cardHead"]}>
            <span className={s["cardIcon"]}><IconList /></span>
            {t.steps}
          </h4>
          <Checklist t={t} />
          <Steps items={t.stepItems} />
        </section>

        <ImportantCard t={t.important} />

        <section className={`${s["card"]} ${s["phase"]}`}>
          <h4 className={s["cardHead"]}>
            <span className={s["cardIcon"]}><IconFlag /></span>
            {t.phase}
          </h4>
          <Phase t={t} />
        </section>

        <ChartCard tabs={t.tabs} />
      </div>
      <span className={s["chat"]}><IconChat /></span>
    </div>
  );
}
