// Gemeinsame Bausteine der drei Partner-Karten. Gold = Capitalife, Weiss = Partner-Seite.
export const GOLD = "236,201,110";
export const WHITE = "255,255,255";

export type Ctx = CanvasRenderingContext2D;
export type Point = readonly [number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => {
  const k = clamp01(x);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};
// Gedämpfte Feder wie auf der Startseite: 0 → 1 mit leichtem Überschwingen
export const spring = (x: number) => {
  const k = clamp01(x);
  return k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(9 * k);
};

// Optische Mitte = Kreismitte des "C" (108 von 190 px Breite), nicht Bildmitte: das C ist rechts offen.
// Darum rückt das Zeichen ein paar Pixel nach links.
export const CENTER_X = 108 / 190;

let icon: HTMLImageElement | null = null;
export function drawIcon(ctx: Ctx, [x, y]: Point, h: number) {
  if (!icon && typeof Image !== "undefined") {
    icon = new Image();
    icon.src = "/CAPITALIFE_ICON.png";
  }
  if (!icon?.complete || !icon.naturalWidth) return;
  const w = (h * icon.naturalWidth) / icon.naturalHeight;
  ctx.drawImage(icon, x - w * CENTER_X, y - h / 2, w, h);
}

// Weicher Lichtschein als Verlauf (kein shadowBlur: das ruckelt auf Handys)
export function glow(ctx: Ctx, [x, y]: Point, r: number, col: string, a: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${col},${a})`);
  g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function dot(ctx: Ctx, [x, y]: Point, r: number, col: string, a = 1) {
  ctx.fillStyle = `rgba(${col},${a})`;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2);
  ctx.fill();
}

// Dunkle Kugel mit Licht von oben links und feinem Rand
export function orb(ctx: Ctx, [x, y]: Point, r: number, rim: string, a = 0.3) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "rgb(52,50,46)");
  g.addColorStop(1, "rgb(8,8,8)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(${rim},${a})`;
  ctx.lineWidth = 1;
  ctx.stroke();
}

// Personen-Zeichen (Kopf und Schultern)
export function person(ctx: Ctx, [x, y]: Point, s: number, col: string, a = 1) {
  dot(ctx, [x, y - s * 0.22], s * 0.2, col, a);
  ctx.fillStyle = `rgba(${col},${a})`;
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.34, s * 0.36, s * 0.3, 0, Math.PI, Math.PI * 2);
  ctx.fill();
}

// Glas-Kontaktkarte um (0,0): Rund-Zeichen links, zwei Balken rechts, ohne Text
export function contactCard(ctx: Ctx, w: number, h: number, col: string, a: number, bar = 1) {
  const x = -w / 2;
  const y = -h / 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h * 0.32);
  ctx.fillStyle = `rgba(14,14,13,${0.92 * a})`;
  ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, `rgba(${col},${0.2 * a})`);
  g.addColorStop(1, `rgba(${col},${0.03 * a})`);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = `rgba(${col},${0.5 * a})`;
  ctx.lineWidth = 1;
  ctx.stroke();
  const c: Point = [x + h * 0.5, 0];
  dot(ctx, c, h * 0.3, col, 0.16 * a);
  person(ctx, c, h * 0.52, col, 0.95 * a);
  const tx = x + h * 0.95;
  const tw = w - h * 1.25;
  ctx.fillStyle = `rgba(255,255,255,${0.75 * a})`;
  ctx.beginPath();
  ctx.roundRect(tx, -h * 0.19, tw * 0.85 * bar, h * 0.11, h * 0.055);
  ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${0.3 * a})`;
  ctx.beginPath();
  ctx.roundRect(tx, h * 0.08, tw * (1.4 - bar) * 0.8, h * 0.11, h * 0.055);
  ctx.fill();
}
