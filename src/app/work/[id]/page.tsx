import Link from "next/link";
import DemoVideo from "@/components/site/DemoVideo";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import JsonLd from "@/components/site/JsonLd";
import { caseStudies } from "@/lib/content";
import { pageMeta, projectData } from "@/lib/seo";
import { prefixAsset } from "@/utils/prefixAsset";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

const find = async ({ params }: Props) => {
  const { id } = await params;
  return caseStudies.find((p) => p.id === id)!;
};

export async function generateMetadata(props: Props) {
  const p = await find(props);
  return pageMeta({ title: `${p.name}: ${p.tagline} | Talha Sami`, description: p.description, path: `/work/${p.id}/` });
}

export default async function Work(props: Props) {
  const p = await find(props);
  const others = caseStudies.filter((other) => other !== p);
  return (
    <>
      <JsonLd data={projectData(p)} />
      <Header home={prefixAsset("/")} />
      <main id="top">
        <article className="wrap py-14 md:py-20">
          <h1 className="title title-1">{p.name}</h1>
          <p className="title title-3 mt-4 max-w-[24em]">{p.tagline}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">{p.description}</p>
          {p.video && (
            <div className="mt-10 md:mt-14">
              <DemoVideo name={p.name} src={prefixAsset(p.video)} cover={prefixAsset(p.image)} />
            </div>
          )}
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
            <div className="space-y-8 md:col-span-7">
              {p.story?.map((s) => (
                <section key={s.title} className="max-w-prose">
                  <h2 className="title title-3">{s.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed">{s.text}</p>
                </section>
              ))}
            </div>
            <div className="space-y-8 md:col-span-5">
              {p.points && (
                <section>
                  <h2 className="text-xl font-semibold tracking-tight">What it does</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-current">
                    {p.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </section>
              )}
              <section>
                <h2 className="text-xl font-semibold tracking-tight">Built with</h2>
                <p className="mt-3 leading-relaxed">{p.techStack.join(", ")}</p>
              </section>
              {p.note && <p className="text-sm leading-relaxed">{p.note}</p>}
            </div>
          </div>
        </article>
        <section className="band">
          <div className="wrap py-14 md:py-20">
            <h2 className="title title-2">More of my work</h2>
            <ul className="mt-6 divide-y divide-current/20">
              {others.map((other) => (
                <li key={other.id} className="py-5">
                  <Link href={`/work/${other.id}`} className="link text-xl">
                    {other.name}
                  </Link>
                  <p className="mt-1.5 leading-relaxed">{other.tagline}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="button button-main">
                Get in touch
              </Link>
              <Link href="/services" className="button button-line">
                What I can build
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
