// Partnerseite, Karte 3: Partner-Dashboard. Oben ein Treppchen für Platz 1 bis 3 (Mitte gold, links 2, rechts 3),
// darunter Platz 4 bis 6 als schlichte Zeilen. Ohne Namen und Beträge. Die drei Stufen entstehen im Loop
// nacheinander von unten (3, 2, 1), bleiben kurz stehen und blenden aus. Kein Schweben.
import type { Draw } from "@/lib/cards/types";

type Step = { rank: number; pos: number; height: number; fill: [string, string]; dot: string };
const PODIUM: Step[] = [
  { rank: 2, pos: -1, height: 0.2, fill: ["rgba(235,235,238,0.9)", "rgba(150,150,155,0.55)"], dot: "rgba(240,240,242,0.95)" },
  { rank: 1, pos: 0, height: 0.28, fill: ["rgba(240,214,150,0.95)", "rgba(176,140,62,0.55)"], dot: "rgb(236,201,110)" },
  { rank: 3, pos: 1, height: 0.14, fill: ["rgba(214,150,96,0.92)", "rgba(120,72,36,0.55)"], dot: "rgb(205,140,85)" },
];
const ROWS = [
  { rank: 4, value: 0.72 },
  { rank: 5, value: 0.58 },
  { rank: 6, value: 0.46 },
];
const CYCLE = 5;
const ORDER = [2, 0, 1]; // Reihenfolge des Entstehens (Index in PODIUM): Platz 3 (Bronze), dann 2 (Silber), dann 1 (Gold)

export function makePartnerBoard(): Draw {
  return (ctx, w, h, t) => {
    const base = h * 0.46;
    const phase = (t % CYCLE) / CYCLE;
    const fade = phase > 0.88 ? 1 - (phase - 0.88) / 0.12 : 1;
    const bw = Math.min(w * 0.2, 86);
    const gap = 6;
    ctx.textAlign = "center";

    PODIUM.forEach((s, i) => {
      // entsteht von unten: nacheinander, mit weichem Auslaufen
      // überlappend: Bronze startet, Silber und Gold beginnen jeweils, während die vorige Stufe noch wächst
      const k = Math.min(Math.max((phase - 0.04 - ORDER.indexOf(i) * 0.06) / 0.24, 0), 1);
      const grow = 1 - Math.pow(1 - k, 3);
      if (grow <= 0) return;
      const sh = s.height * h * grow;
      ctx.globalAlpha = fade;
      const x = w / 2 + s.pos * (bw + gap) - bw / 2;
      const y = base - sh;
      const g = ctx.createLinearGradient(0, y, 0, base);
      g.addColorStop(0, s.fill[0]);
      g.addColorStop(1, s.fill[1]);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(x, y, bw, sh, [6, 6, 0, 0]);
      ctx.fill();
      // Platzziffer auf der Stufe
      ctx.font = "500 13px Inter, system-ui, sans-serif";
      ctx.fillStyle = s.rank === 1 ? "rgba(40,30,8,0.9)" : "rgba(10,10,10,0.75)";
      if (sh > 26) ctx.fillText(String(s.rank), x + bw / 2, y + 20);
      // Punkt (Avatar) über der Stufe, erscheint mit ihr
      ctx.globalAlpha = fade * Math.max(0, (k - 0.6) / 0.4);
      const dy = y - 16;
      ctx.beginPath();
      ctx.arc(x + bw / 2, dy, s.rank === 1 ? 9 : 7.5, 0, Math.PI * 2);
      ctx.fillStyle = s.dot;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#050505";
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Bodenlinie des Treppchens
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.1, base + 0.5);
    ctx.lineTo(w * 0.9, base + 0.5);
    ctx.stroke();

    // Platz 4 und 5 als Zeilen
    const padX = w * 0.1;
    const rowH = h * 0.135;
    ROWS.forEach((r, i) => {
      const y = base + h * 0.07 + i * rowH + rowH / 2;
      ctx.fillStyle = "rgba(255,255,255,0.03)";
      ctx.beginPath();
      ctx.roundRect(padX - 8, y - rowH / 2 + 3, w - padX * 2 + 16, rowH - 6, 8);
      ctx.fill();
      ctx.font = "400 12px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.fillText(String(r.rank), padX, y + 4);
      ctx.beginPath();
      ctx.arc(padX + 26, y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.fill();
      const bx = padX + 42;
      const bwMax = w - padX - bx;
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.roundRect(bx, y - 2.5, bwMax, 5, 2.5);
      ctx.fill();
      const v = r.value;
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.roundRect(bx, y - 2.5, bwMax * v, 5, 2.5);
      ctx.fill();
    });
    ctx.textAlign = "center";
  };
}
