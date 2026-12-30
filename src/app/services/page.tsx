import Link from "next/link";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import JsonLd from "@/components/site/JsonLd";
import { services } from "@/lib/content";
import { pageMeta, servicesData } from "@/lib/seo";
import { prefixAsset } from "@/utils/prefixAsset";

export const metadata = pageMeta({
  title: "Web apps, websites, automation, AI and mobile apps | Talha Sami",
  description: "Hire Talha Sami, a full-stack developer, for web apps, websites, n8n and GoHighLevel automation, AI tools and Flutter mobile apps. See real work for each.",
  path: "/services/",
});

export default function Services() {
  return (
    <>
      <JsonLd data={servicesData} />
      <Header home={prefixAsset("/")} />
      <main id="top">
        <div className="wrap py-14 md:py-20">
          <h1 className="title title-1 max-w-[12em]">{services.heading}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{services.intro}</p>
          <div className="mt-12 divide-y divide-ink/15 border-t border-ink/15 md:mt-16">
            {services.items.map((s) => (
              <section key={s.id} id={s.id} className="grid scroll-mt-16 gap-4 py-10 md:grid-cols-12 md:gap-12 md:py-14">
                <h2 className="title title-2 md:col-span-5">{s.title}</h2>
                <div className="max-w-prose md:col-span-7">
                  <p className="text-lg leading-relaxed">{s.text}</p>
                  {s.proof.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {s.proof.map((p) => (
                        <li key={p.label} className="leading-relaxed">
                          <Link href={p.href} {...(p.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="link">
                            {p.label}
                          </Link>{" "}
                          {p.text}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-5 font-semibold">{s.tools.join(", ")}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
        <section className="band">
          <div className="wrap grid gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-20">
            <h2 className="title title-2 md:col-span-5">Before you write to me</h2>
            <div className="md:col-span-7">
              <dl className="space-y-7">
                {services.questions.map((q) => (
                  <div key={q.question} className="max-w-prose">
                    <dt className="text-xl font-semibold tracking-tight">{q.question}</dt>
                    <dd className="mt-1.5 leading-relaxed">{q.answer}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/#contact" className="button button-main mt-9">
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
