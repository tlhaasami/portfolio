"use client";

import { useEffect, useRef, type ReactNode } from "react";

const COUNT_TIME = 1500;

/**
 * Plays its contents' animation once, when a visitor scrolls to it. CSS reads `data-reveal`: "waiting", then "playing".
 * Whole numbers marked with `data-count` count up. Without JavaScript, or with reduced motion, everything simply shows.
 */
export default function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen or passed: leave it as it is instead of making it blink.
    if (box.getBoundingClientRect().top < innerHeight) return;

    const numbers = [...box.querySelectorAll<HTMLElement>("[data-count]")].map((el) => ({ el, end: Number(el.dataset.count) }));
    const show = (part: number) => {
      for (const { el, end } of numbers) el.textContent = Math.round(end * part).toLocaleString("en-GB");
    };
    let frame = 0;
    box.dataset.reveal = "waiting";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        box.dataset.reveal = "playing";
        if (!numbers.length) return;
        const start = performance.now();
        const tick = (now: number) => {
          const time = Math.min(1, Math.max(0, now - start) / COUNT_TIME);
          show(1 - (1 - time) ** 4);
          if (time < 1) frame = requestAnimationFrame(tick);
        };
        show(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(box);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(1);
      delete box.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
