// Partnerseite, Karte 1: geschwungener Weg wie Referenz-Timeline.
// Hauptlinie weiss, darüber zwei blassere Begleitlinien. Drei Punkte auf der Hauptlinie (1 + 2 weiss, 3 gold),
// senkrechte Linien führen hoch zu den Texten, Nummern-Pille unter dem Punkt.
// Animation: Weg zeichnet sich einmal von links nach rechts auf (Start, wenn die Karte sichtbar wird),
// danach steht alles fest, schwebt ganz leicht und die Linien schimmern minimal.
import type { Draw } from "@/lib/cards/types";

const GOLD = "236,201,110";
const REVEAL = 2.6; // Sekunden für den Aufbau
const LINES = [
  { off: 0, a: 0.9 }, // Hauptlinie
  { off: -8, a: 0.38 },
  { off: -16, a: 0.16 },
];

export function makePartnerPath(labels: readonly string[]): Draw {
  return (ctx, w, h, t) => {
    // Punkte gleichmässig: 20 % / 50 % / 80 %. Punkt 1 und 3 genau auf den Hochpunkten der Welle, Punkt 2 genau
    // in der Senke (Mitte). Der Zusatz "tilt" hebt das rechte Hoch an und senkt das linke, ohne die drei
    // Stellen zu verschieben (seine Steigung ist dort null).
    const after = Math.max(t - REVEAL, 0);
    const float = Math.sin(after * 0.8) * 1.5; // nach dem Aufbau: ganz leichtes Schweben
    // +1 am rechten Hoch, -1 am linken, 0 in der Mitte; Steigung an allen drei Stellen null
    const tilt = (u: number) => Math.pow(Math.sin((Math.PI * u) / 0.6), 3);
    const waveY = (x: number) => {
      const u = x / w - 0.5;
      const au = Math.abs(u);
      // zwischen den Hochpunkten: Welle. Ausserhalb: flach weiter (kein Abtauchen), nur sanft geneigt:
      // links und rechts sanft wieder nach unten (Steigung an den Hochpunkten null = kein Knick)
      if (au <= 0.3) return h * 0.6 + h * 0.15 * Math.cos((2 * Math.PI * u) / 0.6) - h * 0.07 * tilt(u) + float;
      const s = (au - 0.3) / 0.2;
      const crest = h * 0.6 - h * 0.15 - h * 0.07 * Math.sign(u);
      return crest + (u < 0 ? h * 0.1 : h * 0.06) * s * s + float;
    };
    const topY = (x: number) => waveY(x) - 16;
    const stops = [w * 0.2, w * 0.5, w * 0.8];

    const k = Math.min(t / REVEAL, 1);
    const prog = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const head = prog * w * 1.3; // läuft über das Ende hinaus, damit auch Punkt 3 ganz erscheint
    const shine = k >= 1 ? 0.5 + 0.5 * Math.sin(after * 1.1) : 0;
    // Schimmer: heller Streifen wandert langsam über die Linien (alle 7 s einmal)
    const band = k >= 1 ? ((after % 7) / 7) * (w + 200) - 100 : -9999;

    // Linien bis zur Spitze der Animation
    ctx.save();
    LINES.forEach(({ off, a }) => {
      ctx.lineWidth = off === 0 ? 1.5 : 1;
      const sg = ctx.createLinearGradient(band - 90, 0, band + 90, 0);
      sg.addColorStop(0, `rgba(255,255,255,${a})`);
      sg.addColorStop(0.5, `rgba(255,255,255,${Math.min(a + 0.2 + 0.15 * shine, 1)})`);
      sg.addColorStop(1, `rgba(255,255,255,${a})`);
      ctx.strokeStyle = sg;
      ctx.beginPath();
      for (let x = 0; x <= Math.min(head, w); x += 2) {
        const y = waveY(x) + off;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.restore();

    // Linien links und rechts weich ausblenden (Karte scheint durch)
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const fl = ctx.createLinearGradient(0, 0, w * 0.14, 0);
    fl.addColorStop(0, "rgba(0,0,0,1)");
    fl.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fl;
    ctx.fillRect(0, 0, w * 0.14, h);
    const fr = ctx.createLinearGradient(w, 0, w * 0.86, 0);
    fr.addColorStop(0, "rgba(0,0,0,1)");
    fr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fr;
    ctx.fillRect(w * 0.86, 0, w * 0.14, h);
    ctx.restore();

    stops.forEach((x, i) => {
      // Punkt erscheint, sobald der Weg ihn erreicht; danach wächst die senkrechte Linie
      const since = (head - x) / (w * 0.25);
      if (since <= 0) return;
      const p = Math.min(since, 1);
      const y = waveY(x);
      const gold = i === 2;
      const col = gold ? GOLD : "255,255,255";

      const label = labels[i] ?? "";
      ctx.font = gold ? "600 13px Inter, system-ui, sans-serif" : "400 12px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      const half = ctx.measureText(label).width / 2;
      const tx = Math.min(Math.max(x, 12 + half), w - 12 - half);
      // Text sitzt über allen Linien in seinem Bereich
      let free = topY(tx - half);
      for (let xx = tx - half; xx <= tx + half; xx += 4) free = Math.min(free, topY(xx));
      const ly = Math.min(free - 12, y - 40);

      // senkrechte Linie Punkt -> Text
      const lineTop = ly + 6;
      ctx.strokeStyle = `rgba(${col},${gold ? 0.7 : 0.45})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, y - 5);
      ctx.lineTo(x + 0.5, y - 5 - (y - 5 - lineTop) * p);
      ctx.stroke();

      // Punkt
      ctx.beginPath();
      ctx.arc(x, y, 4 * Math.min(since * 3, 1), 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${col})`;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#050505";
      ctx.stroke();

      // Text und Pille blenden ein
      ctx.globalAlpha = Math.max(0, (p - 0.5) * 2);
      ctx.fillStyle = gold ? `rgb(${GOLD})` : "rgba(255,255,255,0.85)";
      ctx.fillText(label, tx, ly);
      const num = String(i + 1);
      ctx.font = "500 11px Inter, system-ui, sans-serif";
      const pw = ctx.measureText(num).width + 16;
      ctx.fillStyle = gold ? `rgb(${GOLD})` : "rgba(225,225,225,0.92)";
      ctx.beginPath();
      ctx.roundRect(x - pw / 2, y + 11, pw, 18, 9);
      ctx.fill();
      ctx.fillStyle = "#0a0a0a";
      ctx.fillText(num, x, y + 24);
      ctx.globalAlpha = 1;
    });
  };
}
