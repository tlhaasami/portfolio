"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export interface Slide {
  id: string;
  name: string;
  image: string;
  small: string;
}

/** Project pictures behind the first screen. The first loads with the page; each later one loads one step ahead. */
export default function HeroSlides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(1);
  const [playing, setPlaying] = useState(false);

  // Starts after the page has loaded, unless the visitor asked for less motion.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      setLoaded((n) => Math.max(n, 2));
      setPlaying(true);
    };
    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(start);
      return () => cancelAnimationFrame(frame);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  function show(next: number) {
    setIndex(next);
    setLoaded((n) => Math.min(slides.length, Math.max(n, next + 2)));
  }

  return (
    <>
      <div className="hero-slides">
        {slides.slice(0, loaded).map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.id}
            src={s.image}
            srcSet={`${s.small} 800w, ${s.image} 1760w`}
            sizes="100vw"
            alt=""
            width={1760}
            height={990}
            data-active={i === index}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <div className="hero-nav" data-playing={playing}>
        <a href={`#${slides[index].id}`} className="link py-2.5">
          {slides[index].name}
        </a>
        <div className="flex items-center">
          {slides.map((s, i) => (
            <button key={s.id} type="button" className="hero-step" aria-label={`Show ${s.name}`} aria-pressed={i === index} onClick={() => show(i)}>
              {/* When the bar is full, the next picture comes in. */}
              <span>{i === index && <span key={index} onAnimationEnd={() => show((index + 1) % slides.length)} />}</span>
            </button>
          ))}
          <button type="button" className="hero-toggle" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause the pictures" : "Play the pictures"}>
            {playing ? <Pause className="size-4 fill-current" aria-hidden /> : <Play className="size-4 fill-current" aria-hidden />}
          </button>
        </div>
      </div>
    </>
  );
}
