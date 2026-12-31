import Link from "next/link";
import DemoVideo from "@/components/site/DemoVideo";
import Fold from "@/components/site/Fold";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

/** One project on one screen: the demo and its numbers beside the title and story. Phones fold all but the problem. */
export default function CaseStudy({ project: p, flip, className }: { project: Project; flip: boolean; className: string }) {
  const [problem, ...rest] = p.story ?? [];
  return (
    <article id={p.id} data-section={p.name} data-nav="#work" className={`panel ${className}`}>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-12 md:gap-12">
        <div className={`rise order-2 md:col-span-7 ${flip ? "" : "md:order-1"}`}>
          {p.video && <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />}
          <dl className="mt-5 grid grid-cols-2 gap-6">
            {p.figures?.map((f) => (
              <div key={f.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 max-w-64 text-base leading-snug">{f.label}</dt>
                <dd className="title title-3">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`contents md:col-span-5 md:block ${flip ? "md:order-1" : "md:order-2"}`}>
          <div className="order-1">
            <h2 className="title title-2">{p.name}</h2>
            <p className="mt-2 text-lg font-medium leading-snug">{p.tagline}</p>
          </div>
          <div className="order-3 md:mt-6 md:space-y-4">
            {problem && (
              <div className="mb-4 md:mb-0">
                <h3 className="font-semibold">{problem.title}</h3>
                <p className="mt-0.5 leading-relaxed">{problem.text}</p>
              </div>
            )}
            {rest.map((s) => (
              <Fold key={s.title} title={s.title}>
                <p className="mt-0.5 leading-relaxed">{s.text}</p>
              </Fold>
            ))}
            <Fold title="Built with" quiet>
              <div className="text-sm leading-relaxed md:border-t md:border-current/20 md:pt-4">
                <p className="font-semibold">{p.techStack.join(", ")}</p>
                <p className="mt-1">
                  {p.note}{" "}
                  <Link href={`/work/${p.id}`} className="link hidden md:inline">
                    More about {p.name}
                  </Link>
                </p>
              </div>
            </Fold>
            <Link href={`/work/${p.id}`} className="link mt-5 inline-block py-2 md:hidden">
              More about {p.name}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
