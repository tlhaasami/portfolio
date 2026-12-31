"use client";

import { useEffect, useRef, useState } from "react";
import { AppWindow, Braces, Database, Sparkles } from "lucide-react";

type Point = [number, number];

/**
 * The places a request visits, as fractions of the first screen.
 * Phones get a gentle zigzag. Wide screens get a straight row in the space below the text, so only `x` counts there.
 */
const stops = [
  { Icon: AppWindow, label: "Interface", x: 0.14, y: 0.9 },
  { Icon: Braces, label: "API", x: 0.38, y: 0.87 },
  { Icon: Database, label: "Database", x: 0.62, y: 0.9 },
  { Icon: Sparkles, label: "AI", x: 0.86, y: 0.87 },
];
const enter = { x: -0.1, y: 0.86 };
const leave = { x: 1.1, y: 0.9 };

const LAP = 18; // Seconds for one packet to travel the whole route.
const PACKETS = 3;

interface Route {
  width: number;
  height: number;
  path: string;
  /** Each stop in pixels, with the moment (in seconds) that a packet first reaches it. */
  places: { x: number; y: number; at: number }[];
}

/** A smooth curve that passes through every point. */
function curve(points: Point[]) {
  const f = (n: number) => n.toFixed(1);
  return points.slice(1).reduce(
    (d, to, i) => {
      const from = points[i];
      const before = points[i - 1] ?? from;
      const after = points[i + 2] ?? to;
      const a = [from[0] + (to[0] - before[0]) / 6, from[1] + (to[1] - before[1]) / 6];
      const b = [to[0] - (after[0] - from[0]) / 6, to[1] - (after[1] - from[1]) / 6];
      return `${d}C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(to[0])} ${f(to[1])}`;
    },
    `M${f(points[0][0])} ${f(points[0][1])}`,
  );
}

/** `space` is the empty room below the text, in pixels. */
function plan(width: number, height: number, space: number): Route {
  const row = height - space * 0.58;
  const scale = ({ x, y }: { x: number; y: number }): Point => [x * width, width < 900 ? y * height : row];
  const spots = stops.map(scale);
  const path = curve([scale(enter), ...spots, scale(leave)]);

  const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
  shape.setAttribute("d", path);
  const total = shape.getTotalLength();
  const samples = Array.from({ length: 201 }, (_, i) => shape.getPointAtLength((total * i) / 200));
  const places = spots.map(([x, y]) => {
    const gaps = samples.map((p) => Math.hypot(p.x - x, p.y - y));
    return { x, y, at: (gaps.indexOf(Math.min(...gaps)) / 200) * LAP };
  });
  return { width, height, path, places };
}

/** The row under the first screen's text: requests travelling through the parts of a product. Decoration only. */
export default function RequestRoute() {
  const root = useRef<HTMLDivElement>(null);
  const [route, setRoute] = useState<Route | null>(null);

  useEffect(() => {
    if (!root.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const space = parseFloat(getComputedStyle(entry.target.parentElement!).paddingBottom);
      setRoute(plan(width, height, space));
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="route" aria-hidden>
      {route && (
        <>
          <svg width={route.width} height={route.height} fill="none">
            <path d={route.path} />
          </svg>
          {Array.from({ length: PACKETS }, (_, i) => (
            <span
              key={i}
              className="packet"
              style={{ offsetPath: `path("${route.path}")`, animationDuration: `${LAP}s`, animationDelay: `${(-LAP / PACKETS) * i}s` }}
            />
          ))}
          {stops.map(({ Icon, label }, i) => {
            const { x, y, at } = route.places[i];
            const every = LAP / PACKETS;
            const rhythm = { animationDuration: `${every}s`, animationDelay: `${(at % every) - every}s` };
            return (
              <span key={label} className="stop" style={{ left: x, top: y }}>
                <span className="stop-tile" style={rhythm}>
                  <Icon strokeWidth={1.75} />
                </span>
                {label}
              </span>
            );
          })}
        </>
      )}
    </div>
  );
}
