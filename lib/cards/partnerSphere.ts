// Karte Netzwerk: drehende 3D-Kugel aus verbundenen Punkten, Capitalife in der Mitte.
// Licht läuft über die Verbindungen und von den goldenen Punkten nach innen. Wischbar.
import { GOLD, WHITE, dot, drawIcon, glow, orb } from "@/lib/cards/partnerShared";
import type { Ctx, Point } from "@/lib/cards/partnerShared";
import type { DragHandlers, Draw } from "@/lib/cards/types";

const N = 46;
const TILT = 0.38;
// Punkte gleichmässig auf der Kugel (Fibonacci), jeder mit den 3 nächsten verbunden
const BASE = Array.from({ length: N }, (_, i) => {
  const y = 1 - ((i + 0.5) * 2) / N;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});
const EDGES: (readonly [number, number])[] = [];
BASE.forEach((p, i) => {
  BASE.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2] as const)
    .sort((a, b) => a[1] - b[1])
    .slice(1, 4)
    .forEach(([j]) => {
      if (!EDGES.some(([a, b]) => a === j && b === i)) EDGES.push([i, j]);
    });
});
const HUBS = [3, 11, 19, 27, 35, 42];

const spin = { angle: 0, vel: 0, dragging: false, lastT: 0 };
export const networkDrag: DragHandlers = {
  axis: "x",
  start: () => {
    spin.dragging = true;
    spin.vel = 0;
  },
  move: (dx, _dy, dtMs) => {
    const d = dx * 0.012;
    spin.angle += d;
    spin.vel = Math.max(-10, Math.min(10, (d / dtMs) * 1000));
  },
  end: () => {
    spin.dragging = false;
  },
};

type P3 = { at: Point; z: number; k: number };

export const drawNetwork: Draw = (ctx, w, h, t) => {
  const dt = Math.min(Math.max(t - spin.lastT, 0), 0.1);
  spin.lastT = t;
  if (!spin.dragging) {
    spin.angle += (0.28 + spin.vel) * dt;
    spin.vel *= Math.exp(-1.8 * dt);
  }
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w * 0.38, h * 0.39);
  const c = Math.cos(spin.angle);
  const sn = Math.sin(spin.angle);
  const pts: P3[] = BASE.map(([bx, by, bz]) => {
    const x = bx * c + bz * sn;
    const z0 = -bx * sn + bz * c;
    const y = by * Math.cos(TILT) - z0 * Math.sin(TILT);
    const z = by * Math.sin(TILT) + z0 * Math.cos(TILT);
    const k = 1 / (1 - z * 0.16); // leichte Perspektive
    return { at: [cx + x * R * k, cy - y * R * k], z, k };
  });
  const depth = (z: number) => 0.18 + 0.82 * ((z + 1) / 2) ** 1.6;

  glow(ctx, [cx, cy], R * 1.7, GOLD, 0.09);
  const pulse = Math.sin(t * 1.3);
  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(${GOLD},${0.12 + 0.07 * pulse})`;
  ctx.beginPath();
  ctx.arc(cx, cy, R * (1.3 + 0.03 * pulse), 0, Math.PI * 2);
  ctx.stroke();

  const layer = (ctx2: Ctx, front: boolean) => {
    EDGES.forEach(([a, b], i) => {
      const p = pts[a] as P3;
      const q = pts[b] as P3;
      const z = (p.z + q.z) / 2;
      if (z >= 0 !== front) return;
      ctx2.strokeStyle = `rgba(${WHITE},${0.26 * depth(z)})`;
      ctx2.beginPath();
      ctx2.moveTo(...(p.at as [number, number]));
      ctx2.lineTo(...(q.at as [number, number]));
      ctx2.stroke();
      if (i % 6 !== 0) return;
      const m = (t * 0.55 + i * 0.137) % 1.6;
      for (let j = 5; j >= 0; j--) {
        const u = m - j * 0.05;
        if (u <= 0 || u >= 1) continue;
        const at: Point = [p.at[0] + (q.at[0] - p.at[0]) * u, p.at[1] + (q.at[1] - p.at[1]) * u];
        dot(ctx2, at, 2.2 - j * 0.3, GOLD, depth(z) * (1 - j / 6));
      }
    });
    pts.forEach((p, i) => {
      if (p.z >= 0 !== front) return;
      const hub = HUBS.includes(i);
      if (hub) glow(ctx2, p.at, 13 * p.k, GOLD, 0.45 * depth(p.z));
      dot(ctx2, p.at, (hub ? 3.4 : 1.9) * p.k, hub ? GOLD : WHITE, depth(p.z));
    });
  };

  layer(ctx, false);
  HUBS.forEach((i, n) => {
    const p = pts[i] as P3;
    ctx.strokeStyle = `rgba(${GOLD},${0.22 * depth(p.z)})`;
    ctx.beginPath();
    ctx.moveTo(p.at[0], p.at[1]);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    const u = (t * 0.5 + n / HUBS.length) % 1;
    dot(ctx, [p.at[0] + (cx - p.at[0]) * u, p.at[1] + (cy - p.at[1]) * u], 2.2, GOLD, Math.sin(u * Math.PI));
  });
  glow(ctx, [cx, cy], R * 0.7, GOLD, 0.2);
  orb(ctx, [cx, cy], R * 0.34, GOLD, 0.55);
  drawIcon(ctx, [cx, cy], R * 0.38);
  layer(ctx, true);
};
