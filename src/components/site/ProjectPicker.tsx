"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import DemoVideo from "./DemoVideo";
import Shot from "./Shot";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

/** Every other project on one screen: choose a name, see that project. */
export default function ProjectPicker({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = projects.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-12 md:gap-12">
      <div role="tablist" aria-label="Projects" onKeyDown={onKeyDown} className="picker md:col-span-4">
        {projects.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-controls={p.id}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      {projects.map((p, i) => (
        <div key={p.id} id={p.id} role="tabpanel" aria-labelledby={`tab-${p.id}`} hidden={i !== active} className="picker-panel md:col-span-8">
          {p.video ? (
            <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />
          ) : (
            <Shot src={prefixAsset(p.image)} alt={`${p.name} website`} className="aspect-video" />
          )}
          <div className="mt-5 gap-10 sm:flex sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold leading-snug">{p.tagline}</h3>
              <p className="mt-1 max-w-prose leading-relaxed">
                {p.description} {p.details}
              </p>
              <p className="mt-2 text-sm font-semibold">{p.techStack.join(", ")}</p>
            </div>
            {p.liveLink && (
              <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="button button-line mt-4 shrink-0 sm:mt-1">
                Visit the site
                <ArrowUpRight className="size-5" aria-hidden />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
