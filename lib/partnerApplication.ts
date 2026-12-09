// Partner-Bewerbung (nicht Investor). Geht an die eigene Route /api/partner-bewerbung des Website-Workers,
// die sie mit eigenem Betreff per E-Mail weiterleitet. Kein ref, keine Weitergabe ans Investor-Tracking.
// Lokal (next dev) gibt es keinen Worker: dort wird nur simuliert und nichts gesendet.
import type { PartnerType } from "@/content/partner/partner";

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

export type ApplyResult = "ok" | "simulated" | "error";

export async function applyAsPartner(a: PartnerApplication): Promise<ApplyResult> {
  if (process.env.NODE_ENV === "development") {
    console.info("[Partner-Bewerbung, lokal simuliert]", a);
    await new Promise((r) => setTimeout(r, 500));
    return "simulated";
  }
  try {
    const res = await fetch("/api/partner-bewerbung", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...a, typ: "partner", zeitpunkt: new Date().toISOString(), botcheck: false }),
    });
    const data = (await res.json()) as { success?: boolean };
    return res.ok && data.success === true ? "ok" : "error";
  } catch {
    return "error";
  }
}
