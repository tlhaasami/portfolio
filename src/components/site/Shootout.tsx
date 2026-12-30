"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { prefixAsset } from "@/utils/prefixAsset";
import type { Stadium } from "./stadium";

export interface Target {
  id: string;
  name: string;
  tagline: string;
  image: string;
  cover: string;
}

export default function Shootout({ targets, children }: { targets: Target[]; children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stadium = useRef<Stadium | null>(null);
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [scored, setScored] = useState<string[]>([]);
  const [shown, setShown] = useState<Target | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!canvas || saver) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setStill(true));
      return () => cancelAnimationFrame(frame);
    }

    let cancelled = false;
    let game: Stadium | undefined;
    const visible = new IntersectionObserver(([entry]) => game?.setRunning(entry.isIntersecting));

    // The page is readable first; the 3D code only starts downloading once it has loaded.
    const loaded = new Promise<void>((done) => {
      const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(() => done(), { timeout: 1500 }) : done());
      if (document.readyState === "complete") idle();
      else window.addEventListener("load", idle, { once: true });
    });

    loaded
      .then(() => Promise.all([import("./stadium"), document.fonts.ready]))
      .then(async ([{ createStadium }]) => {
        if (cancelled) return;
        game = createStadium({ canvas, targets, fontFamily: getComputedStyle(document.body).fontFamily });
        await game.ready();
        if (cancelled) return;
        stadium.current = game;
        visible.observe(canvas);
        setLive(true);
      })
      .catch(() => {
        // No WebGL: show a still picture. The target list keeps working as ordinary links.
        if (!cancelled) setStill(true);
      });

    return () => {
      cancelled = true;
      visible.disconnect();
      stadium.current = null;
      game?.dispose();
    };
    // Targets are fixed at build time, so the stadium is created once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function shoot(index: number) {
    const game = stadium.current;
    if (!game) return;
    game
      .shoot(index)
      .then(() => {
        setScored((s) => (s.includes(targets[index].id) ? s : [...s, targets[index].id]));
        setShown(targets[index]);
        game.focus(index);
      })
      .catch(() => {
        // A shot is already in the air.
      });
  }

  function back() {
    stadium.current?.reset();
    setShown(null);
  }

  function pointer(e: React.PointerEvent<HTMLCanvasElement>) {
    if (e.pointerType !== "mouse" || !stadium.current) return;
    const target = stadium.current.targetAt(e.clientX, e.clientY);
    stadium.current.highlight(target);
    e.currentTarget.style.cursor = target === null ? "" : "pointer";
    stadium.current.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  }

  return (
    <section className="shootout" data-live={live} data-close={shown !== null}>
      <div className="shootout-stage">
        {still && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={prefixAsset("/site/stadium.webp")} alt="" width={1440} height={760} />
        )}
        <canvas
          ref={canvasRef}
          aria-hidden
          onPointerMove={pointer}
          onPointerLeave={() => stadium.current?.highlight(null)}
          onClick={(e) => {
            const target = stadium.current?.targetAt(e.clientX, e.clientY);
            if (target === null || target === undefined) return;
            // Clicking the project on show opens it. Any other target is a new shot.
            if (targets[target] === shown) window.location.hash = shown.id;
            else shoot(target);
          }}
        />
      </div>
      <div className="shootout-copy">
        <div hidden={shown !== null}>{children}</div>
        <div role="status">
          {shown && (
            <div key={shown.id} className="scored">
              <p className="display text-4xl text-red">{scored.length === targets.length ? "Clean sweep!" : "Goal!"}</p>
              <h2 className="display">{shown.name}</h2>
              <p className="mt-4 text-xl font-bold leading-snug">{shown.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`#${shown.id}`} className="button button-red">
                  See the project
                </a>
                <button type="button" className="button button-line" onClick={back}>
                  Back to the goal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="shootout-bar">
        <p className="scoreline display" role="status">
          {live ? (
            <>
              {scored.length} <span>of {targets.length} scored</span>
            </>
          ) : (
            <>
              {targets.length} <span>projects</span>
            </>
          )}
        </p>
        <ul>
          {targets.map((t, i) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                data-scored={scored.includes(t.id)}
                aria-current={shown === t ? "true" : undefined}
                onClick={(e) => {
                  if (!stadium.current) return;
                  e.preventDefault();
                  shoot(i);
                }}
                onPointerEnter={() => stadium.current?.highlight(i)}
                onPointerLeave={() => stadium.current?.highlight(null)}
                onFocus={() => stadium.current?.highlight(i)}
                onBlur={() => stadium.current?.highlight(null)}
              >
                {scored.includes(t.id) && <Check className="size-4 shrink-0 md:sr-only" role="img" aria-label="Scored:" />}
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
