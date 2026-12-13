"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export default function CardCarousel({ children, label }: { children: ReactNode; label: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const move = useCallback((direction: number) => {
    const el = viewport.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * step;
    if (direction > 0 && el.scrollLeft >= max - 2) left = 0;
    if (direction < 0 && el.scrollLeft <= 2) left = max;
    el.scrollTo({ left: Math.max(0, Math.min(max, left)), behavior: reducedMotion ? "auto" : "smooth" });
  }, [reducedMotion]);

  useEffect(() => {
    if (paused || interactionPaused || reducedMotion) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [move, paused, interactionPaused, reducedMotion]);

  return <div className="card-carousel" role="region" aria-roledescription="carousel" aria-label={label}
    onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)}
    onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false); }}>
    <div className="card-carousel-track" ref={viewport} tabIndex={0} aria-label={`${label} cards`}>
      {children}
    </div>
    <div className="card-carousel-controls"><span>Explore more <span aria-hidden="true">→</span></span><div>
      <button type="button" onClick={() => move(-1)} aria-label={`Previous ${label} cards`}>←</button>
      <button type="button" className="carousel-pause" onClick={() => setPaused(!paused)} disabled={reducedMotion} aria-label={reducedMotion ? "Automatic scrolling disabled for reduced motion" : paused ? `Resume ${label} automatic scrolling` : `Pause ${label} automatic scrolling`} aria-pressed={paused}>{reducedMotion ? "Motion reduced" : paused ? "Play" : "Pause"}</button>
      <button type="button" onClick={() => move(1)} aria-label={`Next ${label} cards`}>→</button>
    </div></div>
  </div>;
}
