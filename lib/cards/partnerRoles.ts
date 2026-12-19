// Partnerseite, Sektion 2: eine ruhige Animation je Rolle, ohne Beschriftung. Gold = Capitalife, Weiss = Partner-Seite.
// Tippgeber: ein Kontakt wandert hinüber. Vertrieb: mehrere Kontakte laufen gebündelt ein. Netzwerk: verbundene Punkte.
import type { Draw } from "@/lib/cards/types";

const GOLD = "236,201,110";
const WHITE = "255,255,255";
type Point = readonly [number, number];

function node(ctx: CanvasRenderingContext2D, [x, y]: Point, r: number, col: string, a = 1) {
  ctx.fillStyle = `rgba(${col},${0.09 * a})`;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(${col},${a})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Ring, der sich ausbreitet und verblasst (k = 0..1)
function ring(ctx: CanvasRenderingContext2D, [x, y]: Point, r: number, k: number, col: string) {
  ctx.strokeStyle = `rgba(${col},${0.45 * (1 - k)})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, r + k * r * 2.4, 0, Math.PI * 2);
  ctx.stroke();
}

// Weiche S-Kurve von a nach b (Bezier mit waagrechten Enden)
function curve(a: Point, b: Point, k: number): Point {
  const mx = (a[0] + b[0]) / 2;
  const m = 1 - k;
  const at = (p0: number, p1: number, p2: number, p3: number) =>
    m * m * m * p0 + 3 * m * m * k * p1 + 3 * m * k * k * p2 + k * k * k * p3;
  return [at(a[0], mx, mx, b[0]), at(a[1], a[1], b[1], b[1])];
}

function line(ctx: CanvasRenderingContext2D, a: Point, b: Point, alpha: number) {
  const mx = (a[0] + b[0]) / 2;
  ctx.strokeStyle = `rgba(${WHITE},${alpha})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.bezierCurveTo(mx, a[1], mx, b[1], b[0], b[1]);
  ctx.stroke();
}

// Lichtpunkt mit kurzem Schweif auf der Kurve
function pulse(ctx: CanvasRenderingContext2D, a: Point, b: Point, k: number, col: string) {
  const fade = Math.min(k * 5, (1 - k) * 5, 1);
  for (let i = 9; i >= 0; i--) {
    const tail = k - i * 0.018;
    if (tail < 0) continue;
    const [x, y] = curve(a, b, tail);
    ctx.fillStyle = `rgba(${col},${fade * (1 - i / 10) * (i === 0 ? 1 : 0.5)})`;
    ctx.beginPath();
    ctx.arc(x, y, 3.2 - i * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const drawReferrer: Draw = (ctx, w, h, t) => {
  const from: Point = [w * 0.24, h * 0.62];
  const to: Point = [w * 0.76, h * 0.38];
  const k = (t % 3.6) / 3.6;
  line(ctx, from, to, 0.28);
  pulse(ctx, from, to, Math.min(k / 0.7, 1), WHITE);
  node(ctx, from, 6, WHITE);
  node(ctx, to, 9, GOLD);
  if (k > 0.66) ring(ctx, to, 9, (k - 0.66) / 0.34, GOLD);
};

export const drawSales: Draw = (ctx, w, h, t) => {
  const contacts: Point[] = [0.2, 0.4, 0.6, 0.8].map((y) => [w * 0.18, h * y]);
  const partner: Point = [w * 0.52, h * 0.5];
  const goal: Point = [w * 0.82, h * 0.5];
  line(ctx, partner, goal, 0.3);
  contacts.forEach((c, i) => {
    line(ctx, c, partner, 0.18);
    pulse(ctx, c, partner, (t * 0.32 + i * 0.27) % 1, WHITE);
    node(ctx, c, 3.5, WHITE, 0.85);
  });
  pulse(ctx, partner, goal, (t * 0.55) % 1, GOLD);
  node(ctx, partner, 7, WHITE);
  node(ctx, goal, 9, GOLD);
};

// Punkte relativ zur Karte; 0 = Mitte (Capitalife)
const NET: Point[] = [
  [0.5, 0.5], [0.34, 0.3], [0.66, 0.28], [0.72, 0.62], [0.38, 0.72],
  [0.17, 0.46], [0.2, 0.74], [0.5, 0.14], [0.84, 0.4], [0.82, 0.8], [0.58, 0.84], [0.15, 0.18],
];
const EDGES: readonly (readonly [number, number])[] = [
  [1, 0], [2, 0], [3, 0], [4, 0], [5, 1], [5, 4], [6, 4], [6, 5], [7, 1], [7, 2],
  [8, 2], [8, 3], [9, 3], [10, 4], [10, 9], [11, 1], [11, 5],
];

export const drawNetwork: Draw = (ctx, w, h, t) => {
  const pos = NET.map(([x, y], i): Point =>
    i === 0 ? [x * w, y * h] : [x * w + Math.sin(t * 0.5 + i * 1.7) * 3, y * h + Math.cos(t * 0.4 + i * 2.3) * 3],
  );
  const at = (i: number) => pos[i] as Point;
  EDGES.forEach(([a, b]) => line(ctx, at(a), at(b), 0.14));
  [0, 1, 2, 3, 5, 9, 12, 15].forEach((e, i) => {
    const [a, b] = EDGES[e] as readonly [number, number];
    pulse(ctx, at(a), at(b), (t * 0.3 + i * 0.37) % 1, WHITE);
  });
  pos.forEach((p, i) => i > 0 && node(ctx, p, i < 5 ? 4.5 : 3, WHITE, i < 5 ? 0.95 : 0.7));
  node(ctx, at(0), 9, GOLD);
  ring(ctx, at(0), 9, (t % 3) / 3, GOLD);
};
