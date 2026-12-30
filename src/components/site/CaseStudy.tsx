import DemoVideo from "@/components/site/DemoVideo";
import type { Project } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

export default function CaseStudy({ project: p, flip, className }: { project: Project; flip: boolean; className: string }) {
  return (
    <article id={p.id} className={className}>
      <div className="wrap py-14 md:py-20">
        <h3 className="display mega">{p.name}</h3>
        <p className="mt-3 text-xl font-bold leading-snug md:text-2xl">{p.tagline}</p>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-10 md:grid-cols-12 md:gap-12">
          <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
            <div className="grow-in">
              {p.video && <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />}
            </div>
            <dl className="mt-7 grid grid-cols-2 gap-6">
              {p.figures?.map((f) => (
                <div key={f.value} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 max-w-64 font-semibold leading-snug md:text-lg">{f.label}</dt>
                  <dd className="display text-5xl md:text-7xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-6 md:col-span-5">
            {p.story?.map((s) => (
              <div key={s.title}>
                <h4 className="text-xl font-extrabold">{s.title}</h4>
                <p className="mt-1.5 text-lg leading-relaxed">{s.text}</p>
              </div>
            ))}
            <div>
              <p className="font-bold">{p.techStack.join(", ")}</p>
              {p.note && <p className="mt-1.5">{p.note}</p>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
