import type { Metadata } from "next";

import { Footer } from "@/components/sections/home/Footer/Footer";
import { PartnerDashboard } from "@/components/sections/partner/PartnerDashboard";
import { PartnerFaq } from "@/components/sections/partner/PartnerFaq";
import { PartnerForm } from "@/components/sections/partner/PartnerForm";
import { PartnerHeroMinimal } from "@/components/sections/partner/PartnerHeroMinimal";
import { PartnerInfo } from "@/components/sections/partner/PartnerInfo";
import { PartnerSteps } from "@/components/sections/partner/PartnerSteps";
import { BackToTop } from "@/components/ui/BackToTop";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Partner · Capitalife",
};

// Partnerseite (Warteliste für Tippgeber, Vertrieb, Netzwerk; NICHT für Investoren). Gleicher Stil wie die Startseite.
export default function PartnerPage() {
  return (
    <main className={styles["page"]}>
      <PartnerHeroMinimal />
      <PartnerInfo />
      <PartnerDashboard />
      <PartnerSteps />
      <PartnerForm />
      <PartnerFaq />
      <Footer />
      <ScrollReveal />
      <BackToTop />
    </main>
  );
}
