import type { DashboardCopy } from "@/content/partner/dashboard";
import { IconBars, IconChart, IconCheck, IconGlobe, IconLock, IconTrophy } from "./MockIcons";
import x from "./MockCards.module.css";
import s from "./Mock.module.css";

type Mock = DashboardCopy["mock"];

// Checkliste-Kasten oben in "So läuft es": Stand der Unterlagen mit Fortschritt, Knopf darunter.
export function Checklist({ t }: { t: Mock }) {
  return (
    <div className={s["box"]}>
      <span className={s["boxTitle"]}>{t.checklist}</span>
      <span className={s["progress"]}><span /></span>
      <span className={s["pill"]}>{t.open}</span>
    </div>
  );
}

// Schritte-Liste wie im Dashboard: Nummer im Kreis, Titel, optional eine kurze graue Zeile.
export function Steps({ items, max }: { items: Mock["stepItems"]; max?: number }) {
  return (
    <div className={s["stepList"]}>
      {items.slice(0, max ?? items.length).map((it, i) => (
        <div key={it.title} className={s["stepRow"]}>
          <span className={s["num"]}>{i + 1}</span>
          <span className={s["lines"]}>
            <span className={s["stepTitle"]}>{it.title}</span>
            {it.text && <span className={s["stepText"]}>{it.text}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

// Aktuelle Phase: grosser Wert und Phasenleiste, aktiver Punkt pulsiert leicht.
export function Phase({ t }: { t: Mock }) {
  return (
    <>
      <p className={s["phaseValue"]}>{t.phaseValue}</p>
      <div className={s["stepper"]}>
        {t.phases.map((p, i) => (
          <div key={p} className={s["stepperItem"]} data-active={i === 0 || undefined}>
            <span />
            {p}
          </div>
        ))}
      </div>
      <p className={s["next"]}>{t.next}</p>
    </>
  );
}

// "Was uns wichtig ist" wie im Dashboard: zwei Punkte, kurzer Satz, zwei Häkchen-Chips, Erde rechts unten.
export function ImportantCard({ t }: { t: Mock["important"] }) {
  return (
    <section className={`${s["card"]} ${x["important"]}`}>
      <span className={x["globe"]} />
      <h4 className={s["cardHead"]}>
        <span className={s["cardIcon"]}><IconGlobe /></span>
        {t.title}
      </h4>
      <div className={x["focus"]}>
        <div><IconLock />{t.items[0]}</div>
        <div><IconBars />{t.items[1]}</div>
      </div>
      <p className={x["note"]}>{t.note}</p>
      <div className={x["chips"]}>
        {t.chips.map((c) => (
          <span key={c}><IconCheck />{c}</span>
        ))}
      </div>
    </section>
  );
}

// Unterste Karte: Tabs wie im Dashboard, darunter ein schlichtes Linien-Diagramm ohne Achsenwerte.
// Die Linie liegt im oberen Teil (über dem Verlauf nach Schwarz) und deckt sich im Loop weich von links nach rechts auf.
export function ChartCard({ tabs }: { tabs: Mock["tabs"] }) {
  return (
    <section className={`${s["card"]} ${s["chart"]}`}>
      <div className={x["tabs"]}>
        <span data-active><IconChart />{tabs[0]}</span>
        <span><IconTrophy />{tabs[1]}</span>
      </div>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={s["chartSvg"]}>
        {[15, 40, 65, 90].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" vectorEffect="non-scaling-stroke" />
        ))}
        <defs>
          <linearGradient id="mockArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="0.7" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        {/* Linie mit weichem Verlauf darunter; beides wird gemeinsam von links nach rechts aufgedeckt */}
        <g className={x["line"]}>
          <path d="M0 58 C25 56 40 48 60 50 S95 60 120 52 S160 34 185 38 S225 50 250 40 S295 22 320 26 S365 16 400 10 V120 H0 Z" fill="url(#mockArea)" />
          <path
            d="M0 58 C25 56 40 48 60 50 S95 60 120 52 S160 34 185 38 S225 50 250 40 S295 22 320 26 S365 16 400 10"
            fill="none"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </section>
  );
}
