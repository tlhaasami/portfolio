"use client";

import { useEffect, useRef } from "react";

const GAP = 28; // Space between the hidden dots.
const REACH = 190; // How far from the mouse the dots wake up.
const LINK = 460; // How close the mouse must be to connect to a stop.
const WAVE = 1.3; // Seconds that a click's wave lasts.
const REST = 5; // Seconds without movement before everything fades out.

/**
 * Makes the first screen answer the mouse: dots rise around it, it sends packets to the nearest stop,
 * and a click sends out a wave. It draws only while something is happening. Decoration only.
 */
export default function CursorField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const pen = canvas?.getContext("2d");
    if (!canvas || !hero || !pen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mouse = { x: 0, y: 0, toX: 0, toY: 0, inside: false, power: 0, movedAt: 0 };
    let waves: { x: number; y: number; start: number }[] = [];
    let linked: HTMLElement | null = null;
    let quiet: DOMRect[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const link = (stop: HTMLElement | null) => {
      if (stop === linked) return;
      if (linked) {
        delete linked.dataset.linked;
        linked.style.translate = "";
      }
      linked = stop;
      if (stop) stop.dataset.linked = "";
    };

    const square = (x: number, y: number, size: number) => {
      pen.beginPath();
      pen.roundRect(x - size / 2, y - size / 2, size, size, size * 0.28);
    };

    const drawDots = (now: number, ink: string, accent: string) => {
      for (let gx = GAP / 2; gx < width; gx += GAP) {
        for (let gy = GAP / 2; gy < height; gy += GAP) {
          const dx = gx - mouse.x;
          const dy = gy - mouse.y;
          const away = Math.hypot(dx, dy) || 1;
          const near = away < REACH ? (1 - away / REACH) ** 1.6 * mouse.power : 0;
          let lift = near;
          for (const w of waves) {
            const age = (now - w.start) / 1000 / WAVE;
            const edge = (Math.hypot(gx - w.x, gy - w.y) - age * 950) / 55;
            lift = Math.max(lift, Math.exp(-edge * edge) * (1 - age) * 0.8);
          }
          // Dots stay out from behind the small text and buttons so they stay easy to read.
          if (lift < 0.03 || quiet.some((r) => gx > r.left && gx < r.right && gy > r.top && gy < r.bottom)) continue;
          const push = near * 14;
          square(gx + (dx / away) * push, gy + (dy / away) * push, 2 + lift * 8);
          pen.globalAlpha = Math.min(1, lift * 2.2);
          pen.fillStyle = lift > 0.3 ? accent : ink;
          pen.fill();
          if (lift > 0.3) {
            pen.globalAlpha = Math.min(1, lift * 1.3);
            pen.lineWidth = 1;
            pen.strokeStyle = ink;
            pen.stroke();
          }
        }
      }
    };

    const drawLink = (now: number, ink: string, accent: string) => {
      let stop: HTMLElement | null = null;
      let best = LINK;
      if (mouse.inside) {
        for (const el of hero.querySelectorAll<HTMLElement>(".stop")) {
          const tile = el.firstElementChild as HTMLElement;
          const away = Math.hypot(el.offsetLeft + el.offsetWidth / 2 - mouse.x, el.offsetTop + tile.offsetHeight / 2 - mouse.y);
          if (away < best) {
            best = away;
            stop = el;
          }
        }
      }
      link(stop);
      if (!stop) return;

      const x = stop.offsetLeft + stop.offsetWidth / 2;
      const y = stop.offsetTop + (stop.firstElementChild as HTMLElement).offsetHeight / 2;
      const strength = Math.min(1, (1 - best / LINK) * 3) * mouse.power;
      const ux = (mouse.x - x) / (best || 1);
      const uy = (mouse.y - y) / (best || 1);
      stop.style.translate = `${(ux * 9 * strength).toFixed(1)}px ${(uy * 9 * strength).toFixed(1)}px`;

      pen.fillStyle = ink;
      pen.globalAlpha = 0.6 * strength;
      for (let d = 0; d < best; d += 10) {
        pen.beginPath();
        pen.arc(mouse.x - ux * d, mouse.y - uy * d, 1.4, 0, 7);
        pen.fill();
      }
      pen.globalAlpha = strength;
      pen.lineWidth = 2;
      pen.strokeStyle = ink;
      pen.fillStyle = accent;
      for (let d = (now * 0.17) % 110; d < best; d += 110) {
        square(mouse.x - ux * d, mouse.y - uy * d, 11);
        pen.fill();
        pen.stroke();
      }
    };

    const draw = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now - mouse.movedAt > REST * 1000) mouse.inside = false;
      const follow = 1 - Math.exp(-step * 14);
      mouse.x += (mouse.toX - mouse.x) * follow;
      mouse.y += (mouse.toY - mouse.y) * follow;
      mouse.power += ((mouse.inside ? 1 : 0) - mouse.power) * (1 - Math.exp(-step * 7));
      waves = waves.filter((w) => now - w.start < WAVE * 1000);

      pen.clearRect(0, 0, width, height);
      const colours = getComputedStyle(hero);
      const ink = colours.getPropertyValue("--ink");
      const accent = colours.getPropertyValue("--accent");
      drawDots(now, ink, accent);
      drawLink(now, ink, accent);
      pen.globalAlpha = 1;

      if (mouse.inside || mouse.power > 0.01 || waves.length) {
        frame = requestAnimationFrame(draw);
      } else {
        pen.clearRect(0, 0, width, height);
        frame = 0;
      }
    };

    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const place = (e: MouseEvent) => {
      const box = hero.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const { x, y } = place(e);
      if (mouse.power < 0.02) Object.assign(mouse, { x, y });
      Object.assign(mouse, { toX: x, toY: y, inside: true, movedAt: performance.now() });
      wake();
    };

    const leave = () => {
      mouse.inside = false;
    };

    const click = (e: MouseEvent) => {
      if (!e.detail) return; // Pressed with the keyboard, so there is no position.
      waves = [...waves.slice(-2), { ...place(e), start: performance.now() }];
      wake();
    };

    const measure = () => {
      const box = hero.getBoundingClientRect();
      const sharp = Math.min(2, devicePixelRatio);
      width = box.width;
      height = box.height;
      canvas.width = width * sharp;
      canvas.height = height * sharp;
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      quiet = [...hero.querySelectorAll(".hero-foot > *")].map((el) => {
        const r = el.getBoundingClientRect();
        return new DOMRect(r.left - box.left - 12, r.top - box.top - 12, r.width + 24, r.height + 24);
      });
    };

    const size = new ResizeObserver(measure);
    size.observe(hero);
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) leave();
    });
    seen.observe(hero);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      link(null);
      size.disconnect();
      seen.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("click", click);
    };
  }, []);

  return <canvas ref={ref} className="cursor-field" aria-hidden />;
}
