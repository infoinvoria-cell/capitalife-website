// Karte Vertrieb: grosse dunkle Kugel mit Capitalife-Zeichen (wie Startseite). Am Rand springen
// Kontaktkarten weiter; die mittlere wird gold und schickt Licht zum Zeichen. Wischbar.
import { GOLD, WHITE, contactCard, dot, drawIcon, glow, spring } from "@/lib/cards/partnerShared";
import type { Point } from "@/lib/cards/partnerShared";
import type { DragHandlers, Draw } from "@/lib/cards/types";

const STEP = 1.5; // Sekunden pro Sprung
const BARS = [0.95, 0.7, 0.85, 0.6, 1, 0.75]; // je Karte andere Balkenlänge
const s = { manual: 0, vel: 0, dragging: false, clock: 1.2, lastT: 0, gap: 60 };

export const salesDrag: DragHandlers = {
  axis: "y",
  start: () => {
    s.dragging = true;
    s.vel = 0;
  },
  move: (_dx, dy, dtMs) => {
    const d = -dy / s.gap;
    s.manual += d;
    s.vel = (d / dtMs) * 1000;
  },
  end: () => {
    s.dragging = false;
  },
};

export const drawSales: Draw = (ctx, w, h, t) => {
  const dt = Math.min(Math.max(t - s.lastT, 0), 0.1);
  s.lastT = t;
  if (!s.dragging) {
    s.manual += s.vel * dt;
    s.vel *= Math.exp(-5 * dt);
    if (Math.abs(s.vel) < 0.4) {
      s.manual += (Math.round(s.manual) - s.manual) * Math.min(1, dt * 8);
      s.clock += dt;
    }
  }
  const R = h * 0.95;
  const edge = w * 0.45;
  const cy = h / 2;
  const cx = edge - R + w * 0.01 * Math.sin(t * 1.5);
  const logo: Point = [w * 0.19, cy];

  const body = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
  body.addColorStop(0, "rgb(4,4,4)");
  body.addColorStop(0.82, "rgb(14,13,12)");
  body.addColorStop(1, "rgb(52,48,38)");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(${WHITE},0.18)`;
  ctx.lineWidth = 1;
  ctx.stroke();

  const phase = s.clock / STEP;
  const f = phase - Math.floor(phase);
  const offset = Math.floor(phase) + spring(f / 0.6) + s.manual;
  const gap = h / 3.9;
  s.gap = gap;

  // Lichtbahn von der mittleren Karte zum Zeichen
  const end = edge + 10;
  const begin = logo[0] + h * 0.13;
  glow(ctx, logo, h * 0.36, GOLD, 0.14 + 0.1 * Math.sin(Math.min(f / 0.9, 1) * Math.PI));
  const line = ctx.createLinearGradient(begin, 0, end, 0);
  line.addColorStop(0, `rgba(${GOLD},0.6)`);
  line.addColorStop(1, `rgba(${GOLD},0.12)`);
  ctx.strokeStyle = line;
  ctx.beginPath();
  ctx.moveTo(begin, cy);
  ctx.lineTo(end, cy);
  ctx.stroke();
  for (let i = 8; i >= 0; i--) {
    const q = f * 1.35 - 0.3 - i * 0.03;
    if (q > 0 && q < 1) dot(ctx, [end + (begin - end) * q, cy], 3 - i * 0.26, GOLD, 1 - i / 9);
  }
  drawIcon(ctx, logo, h * 0.26);

  const n = BARS.length;
  const cw = Math.min(w - edge - 22, h * 0.72);
  const ch = Math.min(cw * 0.36, h * 0.19);
  BARS.forEach((bar, i) => {
    let slot = (i - offset) % n;
    if (slot < -n / 2) slot += n;
    if (slot > n / 2) slot -= n;
    const dy = slot * gap;
    if (Math.abs(dy) > h * 0.66) return;
    const focus = Math.max(0, 1 - Math.abs(slot));
    const x = cx + Math.sqrt(Math.max(R * R - dy * dy, 0)) + 12;
    const scale = 0.82 + 0.18 * focus;
    ctx.save();
    ctx.translate(x + (cw * scale) / 2, cy + dy);
    ctx.scale(scale, scale);
    if (focus > 0.5) glow(ctx, [0, 0], cw * 0.7, GOLD, 0.16 * (focus - 0.5) * 2);
    contactCard(ctx, cw, ch, focus > 0.6 ? GOLD : WHITE, 0.3 + 0.7 * focus, bar);
    ctx.restore();
  });
};
