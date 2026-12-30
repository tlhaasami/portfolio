import CaseStudy from "@/components/site/CaseStudy";
import ContactForm from "@/components/site/ContactForm";
import Header from "@/components/site/Header";
import HeroSlides from "@/components/site/HeroSlides";
import PenaltyGame from "@/components/site/PenaltyGame";
import ProjectCard from "@/components/site/ProjectCard";
import { automationJobs, caseStudies, content, heroProjects, jobLink, mainJobs, otherProjects, projects, socials, wins } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

const bands = ["bg-chalk text-night", "bg-night text-chalk"];

function Socials() {
  return socials.map((s) => (
    <li key={s.name}>
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-block py-2.5">
        {s.name}
      </a>
    </li>
  ));
}

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only z-30 bg-chalk p-4 text-night focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        Skip to my work
      </a>
      <Header />
      <main id="top">
        <section className="hero">
          <HeroSlides
            slides={heroProjects.map((p) => ({
              id: p.id,
              name: p.name,
              image: prefixAsset(`/site/hero/${p.id}.webp`),
              small: prefixAsset(`/site/hero/${p.id}-small.webp`),
            }))}
          />
          <div className="hero-copy">
            <h1 className="display">{content.headline}</h1>
            <p className="mt-6 max-w-md text-xl leading-relaxed">{content.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#work" className="button button-red">
                See my work
              </a>
              <a href="#contact" className="button button-line">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <section id="work" aria-label="Main projects">
          {caseStudies.map((p, i) => (
            <CaseStudy key={p.id} project={p} flip={i % 2 === 1} className={bands[i % bands.length]} />
          ))}
        </section>

        <section id="more-work">
          <div className="wrap py-20 md:py-24">
            <h2 className="display mega">Websites and more</h2>
            <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-6">
              {otherProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} className={i < 2 ? "md:col-span-3" : "md:col-span-2"} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="bg-chalk text-night">
          <div className="wrap grid gap-16 py-20 md:grid-cols-12 md:gap-12 md:py-28">
            <div className="md:col-span-8">
              <h2 className="display mega">Experience</h2>
              <ol className="mt-10 space-y-10">
                {mainJobs.map((job) => (
                  <li key={job.company} className="flex gap-4 sm:gap-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={prefixAsset(job.logo)} alt="" width={64} height={64} loading="lazy" className="job-logo" />
                    <div>
                      <h3 className="text-xl font-extrabold leading-tight">{job.role}</h3>
                      <p>
                        <a href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                          {job.company}
                        </a>
                        <span className="ml-3">{job.duration.replace(" - ", " to ")}</span>
                      </p>
                      <p className="max-w-prose leading-relaxed">{job.description.replace("\n", " ")}</p>
                    </div>
                  </li>
                ))}
                <li className="flex gap-4 sm:gap-6">
                  <span className="job-logo" aria-hidden />
                  <div>
                    <h3 className="text-xl font-extrabold leading-tight">Automation contracts</h3>
                    <p>
                      {automationJobs.map((job) => (
                        <a key={job.company} href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="link mr-4 inline-block py-2">
                          {job.company}
                        </a>
                      ))}
                      <span>Jan 2026 to Jun 2026</span>
                    </p>
                    <p className="max-w-prose leading-relaxed">
                      CRM pipelines, lead follow-up and app connections for three companies, built with GoHighLevel, n8n and Make.com.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
            <div className="md:col-span-4">
              <h2 className="display text-5xl">Skills</h2>
              {content.skills.map((group) => (
                <div key={group.title} className="mt-6">
                  <h3 className="text-lg font-extrabold">{group.title}</h3>
                  <p className="mt-1 text-lg leading-relaxed">{group.items.join(", ")}</p>
                </div>
              ))}
              <h2 className="display mt-14 text-5xl">Competitions won</h2>
              <div className="mt-6 grid grid-cols-2 gap-5">
              {wins.map((w) => (
                <figure key={w.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={prefixAsset(w.image)} alt={`Certificate: ${w.name}`} width={900} height={640} loading="lazy" className="aspect-[7/5] w-full rounded-lg object-cover" />
                  <figcaption className="mt-3 text-sm leading-snug">
                    <span className="block text-base font-extrabold">{w.name}</span>
                    {[w.issuer, w.year].filter(Boolean).join(", ")}
                  </figcaption>
                </figure>
              ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-stand">
          <div className="wrap grid items-end gap-10 pt-16 md:grid-cols-12 md:gap-12 md:pt-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={prefixAsset(content.aboutImage)} alt={content.name} width={900} height={900} loading="lazy" className="about-photo order-2 md:order-1 md:col-span-5" />
            <div className="order-1 md:order-2 md:col-span-7 md:pb-24">
              <h2 className="display text-6xl md:text-7xl lg:text-8xl">{content.aboutHeading}</h2>
              {content.aboutParagraph.split("\n").map((p) => (
                <p key={p} className="mt-6 max-w-prose text-xl leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
            <div className="md:col-span-5">
              <h2 className="display mega">{content.contactHeading}</h2>
              <p className="mt-6 text-xl leading-relaxed">{content.contactParagraph}</p>
              <p className="mt-6">
                <a href={`mailto:${content.contactEmail}`} className="link inline-block py-2 text-xl">
                  {content.contactEmail}
                </a>
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                <Socials />
              </ul>
            </div>
            <div className="md:col-span-7">
              <ContactForm accessKey={content.web3formsKey} email={content.contactEmail} interests={content.contactInterests} />
            </div>
          </div>
        </section>

        <PenaltyGame
          cover={prefixAsset("/site/stadium.webp")}
          targets={projects.map((p) => ({
            id: p.id,
            name: p.name,
            tagline: p.tagline,
            image: prefixAsset(`/site/target-${p.id}.webp`),
            cover: prefixAsset(p.image),
          }))}
        />
      </main>
    </>
  );
}
