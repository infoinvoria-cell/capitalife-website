import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kein "N"-Symbol unten links im Entwicklungsmodus (live erscheint es ohnehin nie)
  devIndicators: false,
  // Reine statische Seite (Ordner out/), gehostet auf Cloudflare (wrangler.jsonc). Kein eigener Server nötig.
  output: "export",
  // Ohne Server keine Bild-Optimierung durch Next: Bilder werden so ausgeliefert, wie sie in public/ liegen.
  images: { unoptimized: true },
  // Nur Entwicklung: Handy im WLAN / per Tailscale darf den lokalen Server nutzen (sonst Warnung/Fehler beim Live-Neuladen)
  allowedDevOrigins: ["192.168.178.63", "100.86.205.16"],
};

export default nextConfig;
