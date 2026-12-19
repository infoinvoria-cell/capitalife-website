// Partner-Warteliste (nicht Investor): geht wie die Warteliste der Startseite über Web3Forms als E-Mail an
// unser Postfach. Kein ref, keine Weitergabe ans Partner- oder Investor-Tracking.
import type { PartnerType } from "@/content/partner/partner";
import { waitlistKey } from "@/lib/waitlist";

export type PartnerApplication = {
  name: string;
  email: string;
  art: PartnerType;
  telefon: string;
  firma: string;
  nachricht: string;
  sprache: string;
  einwilligung: string;
};

export async function applyAsPartner(a: PartnerApplication): Promise<boolean> {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: waitlistKey,
        subject: "Neue Anmeldung Partner-Warteliste Capitalife",
        from_name: "Capitalife Website",
        name: a.name,
        email: a.email,
        rolle: a.art,
        ...(a.telefon ? { telefon: a.telefon } : {}),
        ...(a.firma ? { firma: a.firma } : {}),
        ...(a.nachricht ? { nachricht: a.nachricht } : {}),
        sprache: a.sprache,
        zeitpunkt: new Date().toISOString(),
        einwilligung: a.einwilligung,
        botcheck: false,
      }),
    });
    const data = (await res.json()) as { success?: boolean };
    return res.ok && data.success === true;
  } catch {
    return false;
  }
}
