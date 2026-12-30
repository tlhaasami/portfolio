import { ArrowUpRight } from "lucide-react";
import DemoVideo from "@/components/site/DemoVideo";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

export default function ProjectCard({ project: p, className = "" }: { project: Project; className?: string }) {
  const site = { href: p.liveLink, target: "_blank", rel: "noopener noreferrer" };
  return (
    <article id={p.id} className={`project scroll-mt-24 ${className}`}>
      <div className="grow-in">
        {p.video ? (
          <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />
        ) : (
          <a {...site} className="project-shot" tabIndex={-1} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={prefixAsset(p.image)} alt="" width={1280} height={720} loading="lazy" />
          </a>
        )}
      </div>
      <h3 className="display mt-4 text-4xl md:text-5xl">
        {p.liveLink ? (
          <a {...site} className="inline-flex min-h-11 items-center gap-2">
            {p.name}
            <ArrowUpRight className="project-arrow size-8 shrink-0" aria-hidden />
          </a>
        ) : (
          <span className="inline-flex min-h-11 items-center">{p.name}</span>
        )}
      </h3>
      <p className="mt-1 text-lg font-bold leading-snug">{p.tagline}</p>
      <p className="mt-2 max-w-prose leading-relaxed">
        {p.description} {p.details}
      </p>
      <p className="mt-3 font-semibold">{p.techStack.join(", ")}</p>
    </article>
  );
}
