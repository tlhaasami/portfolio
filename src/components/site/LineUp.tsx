"use client";

import { useState } from "react";

export interface Skill {
  name: string;
  projects: string[];
  jobs: string[];
  what?: string;
  logo?: string;
  /** The logo file is white, so it is darkened to show on a white shirt. */
  whiteLogo?: boolean;
  /** Shown on the shirt when there is no logo. */
  short?: string;
}

interface Props {
  rows: { label: string; players: Skill[] }[];
  bench: Skill[];
}

function UsedIn({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h4 className="mt-4 font-bold text-gold">{items.length === 1 ? title : `${title}s`}</h4>
      <ul className="mt-1 text-lg">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default function LineUp({ rows, bench }: Props) {
  const [active, setActive] = useState<Skill>(rows[0].players[0]);
  const pick = (skill: Skill) => ({
    type: "button" as const,
    "aria-pressed": active.name === skill.name,
    onClick: () => setActive(skill),
    onFocus: () => setActive(skill),
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(skill);
    },
  });

  return (
    <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12">
      <div className="pitch md:col-span-8">
        {rows.map((row) => (
          <div key={row.label} role="group" aria-label={row.label} className="relative z-[1]">
            <p className="mb-2 text-center font-bold">{row.label}</p>
            <div className="pitch-row">
              {row.players.map((s) => (
                <button key={s.name} {...pick(s)} className="player">
                  <span className="shirt display" aria-hidden>
                    {s.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.logo} alt="" width={40} height={40} data-white={s.whiteLogo} />
                    ) : (
                      s.short
                    )}
                  </span>
                  <span className="player-name">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="md:col-span-4">
        <div role="status" className="min-h-[21rem] md:min-h-[24rem]">
          <h3 className="display text-5xl">{active.name}</h3>
          {active.what && <p className="mt-2 text-xl font-bold">{active.what}</p>}
          <UsedIn title="Project" items={active.projects} />
          <UsedIn title="Job" items={active.jobs} />
        </div>
        <h3 className="mt-6 text-lg font-bold">On the bench</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {bench.map((s) => (
            <button key={s.name} {...pick(s)} className="sub">
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
