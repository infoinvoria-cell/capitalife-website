// Karte Tippgeber: eine Kontaktkarte fliegt von der Person zu Capitalife. Erst Haken (Zustimmung),
// dann Flug im Bogen, dann nimmt Capitalife sie auf und goldene Ringe laufen aus.
import { GOLD, WHITE, clamp01, contactCard, dot, drawIcon, ease, glow, orb, person, spring } from "@/lib/cards/partnerShared";
import type { Ctx, Point } from "@/lib/cards/partnerShared";
import type { Draw } from "@/lib/cards/types";

const LOOP = 5.5;

const bezier = (a: Point, c: Point, b: Point, k: number): Point => [
  (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0],
  (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1],
];

// Flache Ringe unter der Kugel: geben Tiefe
function floor(ctx: Ctx, [x, y]: Point, r: number, col: string) {
  [1.25, 1.7, 2.2].forEach((s, i) => {
    ctx.strokeStyle = `rgba(${col},${0.14 - i * 0.04})`;
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.95, r * s, r * s * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
}

// Schräge Umlaufbahn mit Lichtpunkt; back = Hälfte hinter der Kugel
function orbit(ctx: Ctx, [x, y]: Point, r: number, t: number, back: boolean) {
  const tilt = -0.32;
  ctx.strokeStyle = `rgba(${GOLD},${back ? 0.16 : 0.4})`;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 1.6, r * 0.46, tilt, back ? Math.PI : 0, back ? Math.PI * 2 : Math.PI);
  ctx.stroke();
  const a = (t * 1.1) % (Math.PI * 2);
  if (a > Math.PI !== back) return;
  const ex = Math.cos(a) * r * 1.6;
  const ey = Math.sin(a) * r * 0.46;
  const p: Point = [x + ex * Math.cos(tilt) - ey * Math.sin(tilt), y + ex * Math.sin(tilt) + ey * Math.cos(tilt)];
  glow(ctx, p, 12, GOLD, back ? 0.25 : 0.6);
  dot(ctx, p, back ? 2 : 2.8, GOLD, back ? 0.6 : 1);
}

export const drawReferrer: Draw = (ctx, w, h, t) => {
  const k = ((t + 4) % LOOP) / LOOP;
  const r1 = h * 0.14;
  const r2 = h * 0.19;
  const from: Point = [w * 0.22, h * 0.66];
  const to: Point = [w * 0.74, h * 0.48];
  const start: Point = [from[0] + h * 0.05, from[1] - r1 - h * 0.17];
  const ctrl: Point = [w * 0.46, -h * 0.02];
  const arrive = clamp01((k - 0.68) / 0.32);
  const hit = arrive > 0 ? Math.sin(Math.min(arrive * 3, 1) * Math.PI) : 0;

  glow(ctx, to, r2 * 3.2, GOLD, 0.13 + 0.12 * hit);
  glow(ctx, from, r1 * 2.8, WHITE, 0.07);
  ctx.lineWidth = 1;
  floor(ctx, from, r1, WHITE);
  floor(ctx, to, r2, GOLD);

  // Gepunktete Flugbahn mit durchlaufendem Schimmer
  for (let i = 1; i < 34; i++) {
    const s = i / 34;
    const near = Math.max(0, 1 - Math.abs(((t * 0.45) % 1.4) - s) * 6);
    dot(ctx, bezier(start, ctrl, to, s), 1.1 + near, near > 0 ? GOLD : WHITE, 0.2 + 0.6 * near);
  }

  orb(ctx, from, r1, WHITE, 0.32);
  person(ctx, from, r1 * 1.15, WHITE, 0.92);

  orbit(ctx, to, r2, t, true);
  orb(ctx, to, r2 * (1 + 0.07 * hit), GOLD, 0.45 + 0.4 * hit);
  drawIcon(ctx, to, r2 * 1.1);
  orbit(ctx, to, r2, t, false);

  if (arrive > 0) {
    [0, 0.22].forEach((delay) => {
      const q = clamp01((arrive - delay) / 0.75);
      if (q <= 0 || q >= 1) return;
      ctx.strokeStyle = `rgba(${GOLD},${0.6 * (1 - q)})`;
      ctx.beginPath();
      ctx.arc(to[0], to[1], r2 * (1 + 1.3 * ease(q)), 0, Math.PI * 2);
      ctx.stroke();
    });
  }

  if (k >= 0.76) return;
  const pop = spring(k / 0.16);
  const fly = ease((k - 0.28) / 0.42);
  const sink = ease((k - 0.66) / 0.1);
  const pos = bezier(start, ctrl, to, fly);
  const cw = Math.min(h * 0.54, w * 0.42);
  const ch = cw * 0.4;

  // Lichtschweif während des Flugs
  if (fly > 0 && fly < 1) {
    for (let i = 1; i <= 10; i++) {
      const s = fly - i * 0.022;
      if (s > 0) dot(ctx, bezier(start, ctrl, to, s), 4 - i * 0.32, GOLD, 0.5 * (1 - i / 11));
    }
  }

  ctx.save();
  ctx.translate(pos[0], pos[1]);
  ctx.rotate(Math.sin(fly * Math.PI) * -0.12 + Math.sin(fly * Math.PI * 2) * 0.07);
  const scale = pop * (1 - 0.82 * sink) * (1 + 0.1 * Math.sin(fly * Math.PI));
  ctx.scale(scale, scale);
  const alpha = clamp01(k / 0.08) * (1 - sink);
  contactCard(ctx, cw, ch, WHITE, alpha);

  const ok = spring((k - 0.14) / 0.14);
  if (k > 0.14) {
    const b: Point = [cw / 2 - 2, -ch / 2 + 2];
    dot(ctx, b, ch * 0.27 * ok, GOLD, alpha);
    ctx.strokeStyle = `rgba(10,10,10,${alpha})`;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(b[0] - ch * 0.12 * ok, b[1]);
    ctx.lineTo(b[0] - ch * 0.03 * ok, b[1] + ch * 0.09 * ok);
    ctx.lineTo(b[0] + ch * 0.13 * ok, b[1] - ch * 0.09 * ok);
    ctx.stroke();
  }
  ctx.restore();
};
