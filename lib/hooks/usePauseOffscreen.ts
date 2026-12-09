"use client";

import { useEffect, useRef } from "react";

// Hält CSS-Animationen an, solange das Element nicht im Bild ist (data-paused).
// Spart auf dem Handy Rechenzeit: z. B. das weichgezeichnete Leuchten läuft sonst dauernd weiter
// und lässt Animationen weiter unten ruckeln. Stil dazu: [data-paused] * { animation-play-state: paused }.
// minRatio: erst ab diesem sichtbaren Anteil laufen lassen (z. B. 0.25 = erst ab einem Viertel im Bild).
export function usePauseOffscreen<T extends HTMLElement>(minRatio = 0) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting && e.intersectionRatio >= minRatio) el.removeAttribute("data-paused");
        else el.setAttribute("data-paused", "");
      },
      { threshold: [0, minRatio] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [minRatio]);
  return ref;
}
