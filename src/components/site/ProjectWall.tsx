import { ArrowUpRight } from "lucide-react";
import DemoVideo from "./DemoVideo";
import Shot from "./Shot";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

/** Every other project at once. Each picture is the whole website, and it scrolls when you point at it. */
export default function ProjectWall({ projects }: { projects: Project[] }) {
  return (
    <ul className="wall">
      {projects.map((p) => {
        const caption = (
          <h3 className="mt-2.5 flex items-center justify-between gap-3 text-xl font-semibold tracking-tight">
            {p.name}
            {p.liveLink && <ArrowUpRight className="wall-arrow size-6 shrink-0" aria-hidden />}
          </h3>
        );
        return (
          <li key={p.id} id={p.id} className="rise">
            {p.video ? (
              <>
                <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />
                {caption}
              </>
            ) : (
              <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="wall-link">
                <Shot src={prefixAsset(p.image)} alt={`${p.name}, full page`} width={960} height={2600} className="wall-page" />
                {caption}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
