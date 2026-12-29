"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";

interface Props {
  name: string;
  role: string;
  image: string;
  stats: { label: string; items: string[] }[];
}

const SHIELD =
  "M.5 0C.42.03.2.028.06.045Q0 .053 0 .095V.85Q0 .893.08.908C.26.932.42.955.5 1 .58.955.74.932.92.908Q1 .893 1 .85V.095Q1 .053.94.045C.8.028.58.03.5 0Z";

/** Every number on the card opens the list behind it. */
export default function PlayerCard({ name, role, image, stats }: Props) {
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const shown = stats.find((s) => s.label === open);

  function tilt(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    card.current.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5));
    card.current.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
  }

  function level() {
    card.current?.style.setProperty("--x", "0");
    card.current?.style.setProperty("--y", "0");
  }

  return (
    <div className="player-card" ref={card} onPointerMove={tilt} onPointerLeave={level}>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="shield" clipPathUnits="objectBoundingBox">
          <path d={SHIELD} />
        </clipPath>
      </svg>
      <div className="card-gold">
        <div className="card-face">
          <div className="card-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={name} width={900} height={900} loading="lazy" />
            <div id="card-list" role="region" aria-label={shown ? shown.label : "Details"} hidden={!shown} className="card-list">
              {shown && (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="display text-4xl text-gold">{shown.label}</h3>
                    <button
                      type="button"
                      onClick={() => setOpen(null)}
                      aria-label="Close list"
                      className="flex size-11 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"
                    >
                      <X className="size-6" aria-hidden />
                    </button>
                  </div>
                  <ul tabIndex={0} aria-label={shown.label} data-long={shown.items.length > 12}>
                    {shown.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
          <p className="display card-name">{name}</p>
          <p className="text-center font-bold">{role}</p>
          <div className="card-stats">
            {stats.map((s) => (
              <button
                key={s.label}
                type="button"
                aria-expanded={open === s.label}
                aria-controls="card-list"
                onClick={() => setOpen(open === s.label ? null : s.label)}
              >
                <span className="display">{s.items.length}</span> {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
