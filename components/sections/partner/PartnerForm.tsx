"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { partnerCopy, type PartnerType } from "@/content/partner/partner";
import { useLanguage } from "@/lib/i18n/language";
import { applyAsPartner } from "@/lib/partnerApplication";
import styles from "./PartnerForm.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TYPES: readonly PartnerType[] = ["tippgeber", "vertrieb", "netzwerk"];
const EMPTY = { name: "", email: "", phone: "", company: "", message: "" };

// Partner-Warteliste. Pflicht: Name, E-Mail, Rolle, Einwilligung. Freiwillig: Telefon, Firma, Nachricht.
// Gleiche Optik wie die Warteliste der Startseite (Glas-Felder, weisser Button, Einwilligung darunter).
export function PartnerForm() {
  const { lang } = useLanguage();
  const t = partnerCopy[lang].form;
  const [v, setV] = useState(EMPTY);
  const [type, setType] = useState<PartnerType | null>(null);
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setV((old) => ({ ...old, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!v.name.trim() || !EMAIL.test(v.email.trim()) || !type || !consent) return setMessage(t.invalid);
    setBusy(true);
    setMessage(t.sending);
    const result = await applyAsPartner({
      name: v.name.trim(),
      email: v.email.trim(),
      art: type,
      telefon: v.phone.trim(),
      firma: v.company.trim(),
      nachricht: v.message.trim(),
      sprache: lang,
      einwilligung: `${t.consent} ${t.privacy}`,
    });
    setBusy(false);
    if (result === "error") return setMessage(t.error);
    setMessage(result === "simulated" ? `${t.success} ${t.simulated}` : t.success);
    setV(EMPTY);
    setType(null);
    setConsent(false);
  };

  return (
    <section className={styles["section"]} id="partner-form">
      <h2 className={styles["title"]} data-reveal>
        <span>{t.line1}</span>
        <span>{t.line2}</span>
      </h2>

      <form className={styles["form"]} onSubmit={onSubmit} noValidate>
        <div className={styles["row"]} data-reveal="2">
          <input className={styles["input"]} aria-label={t.name} placeholder={t.name} autoComplete="name" value={v.name} onChange={set("name")} />
          <input className={styles["input"]} aria-label={t.email} placeholder={t.email} type="email" autoComplete="email" value={v.email} onChange={set("email")} />
        </div>

        <fieldset className={styles["types"]} data-reveal="3">
          <legend className={styles["legend"]}>{t.typeLabel}</legend>
          <div className={styles["chips"]}>
            {TYPES.map((k) => (
              <label key={k} className={styles["chip"]} data-active={type === k || undefined}>
                <input type="radio" name="partner-type" value={k} checked={type === k} onChange={() => setType(k)} />
                {t.types[k]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles["row"]} data-reveal="4">
          <input className={styles["input"]} aria-label={t.phone} placeholder={t.phone} type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} />
          <input className={styles["input"]} aria-label={t.company} placeholder={t.company} autoComplete="organization" value={v.company} onChange={set("company")} />
        </div>

        <textarea data-reveal="5" className={styles["textarea"]} aria-label={t.message} placeholder={t.message} rows={4} maxLength={1000} value={v.message} onChange={set("message")} />

        <label className={styles["consent"]} htmlFor="partner-consent" data-reveal="6">
          <input id="partner-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            {t.consent} <Link href="/privacy#partner">{t.privacy}</Link>
          </span>
        </label>

        <button type="submit" className={styles["button"]} disabled={busy} data-reveal="7">
          {t.button}
        </button>

        <p className={styles["note"]} aria-live="polite" data-reveal="8">
          {message ?? t.note}
        </p>
      </form>
    </section>
  );
}
