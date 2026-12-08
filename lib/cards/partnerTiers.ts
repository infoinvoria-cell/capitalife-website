// Partnerseite, Karte 2: Stufenmodell. Fünf Balken, ohne Legende und ohne Beträge.
// Untere Hälfte (Founder-Schwelle, 50 %) je Balken eine eigene Stufe von Grau bis Weiss, fest.
// Kleiner Abstand, darüber die zweite Hälfte von dunklem bis hellem Gold; nur diese wächst im Loop immer wieder.
import type { Draw } from "@/lib/cards/types";

const CYCLE = 5;
const HEIGHT = [0.32, 0.46, 0.6, 0.74, 0.88]; // volle Balkenhöhe (Anteil der Fläche)
const GREY = ["110,110,114", "145,145,149", "180,180,184", "214,214,217", "245,245,247"];
const GOLD = ["150,118,48", "176,140,62", "202,166,82", "222,191,112", "240,218,160"];
const GAP = 4; // Abstand zwischen grauem und goldenem Teil (px)

function bar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string | CanvasGradient) {
  if (h <= 0.5) return;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(4, h / 2));
  ctx.fill();
}

export function makePartnerTiers(): Draw {
  return (ctx, w, h, t) => {
    const padX = w * 0.14;
    const base = h * 0.86;
    const area = h * 0.72;
    const gap = w * 0.035;
    const bw = (w - padX * 2 - gap * (HEIGHT.length - 1)) / HEIGHT.length;
    const phase = (t % CYCLE) / CYCLE;
    const fadeOut = phase > 0.86 ? 1 - (phase - 0.86) / 0.14 : 1;

    HEIGHT.forEach((s, i) => {
      const x = padX + i * (bw + gap);
      const half = (s * area) / 2;
      // untere Hälfte: fest, Grau bis Weiss
      bar(ctx, x, base - half, bw, half, `rgb(${GREY[i]})`);
      // obere Hälfte: wächst nacheinander von unten nach oben, dann kurz halten und ausblenden
      const k = Math.min(Math.max((phase - (0.06 + i * 0.08)) / 0.16, 0), 1);
      const grow = 1 - Math.pow(1 - k, 3);
      const gh = (half - GAP) * grow;
      const g = ctx.createLinearGradient(0, base - half - GAP - gh, 0, base - half - GAP);
      g.addColorStop(0, `rgba(${GOLD[i]},${fadeOut})`);
      g.addColorStop(1, `rgba(${GOLD[i]},${0.75 * fadeOut})`);
      bar(ctx, x, base - half - GAP - gh, bw, gh, g);
    });
  };
}
