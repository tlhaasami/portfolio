import Link from "next/link";
import DemoVideo from "@/components/site/DemoVideo";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

/** One project on one screen: the demo and its numbers beside the title and story. */
export default function CaseStudy({ project: p, flip, className }: { project: Project; flip: boolean; className: string }) {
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
          <div className="order-3 space-y-4 md:mt-6">
            {p.story?.map((s) => (
              <div key={s.title}>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-0.5 leading-relaxed">{s.text}</p>
              </div>
            ))}
            <div className="border-t border-current/20 pt-4 text-sm leading-relaxed">
              <p className="font-semibold">{p.techStack.join(", ")}</p>
              <p className="mt-1">
                {p.note}{" "}
                <Link href={`/work/${p.id}`} className="link">
                  More about {p.name}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
