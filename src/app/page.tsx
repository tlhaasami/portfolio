import CaseStudy from "@/components/site/CaseStudy";
import ContactForm from "@/components/site/ContactForm";
import DeskScene from "@/components/site/DeskScene";
import Footer from "@/components/site/Footer";
import GitHubActivity from "@/components/site/GitHubActivity";
import Header from "@/components/site/Header";
import ProjectPicker from "@/components/site/ProjectPicker";
import Shot from "@/components/site/Shot";
import { automationJobs, caseStudies, content, jobLink, mainJobs, otherProjects, socials, wins } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

const bands = ["bg-paper text-ink", "bg-ink text-paper"];
const row = "job rise grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 py-[clamp(0.6rem,1.9vh,1.1rem)] sm:grid-cols-[3rem_minmax(0,1fr)_auto]";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only z-30 bg-ink p-4 text-paper focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        Skip to my work
      </a>
      <Header />
      <main id="top">
        <section data-section="" className="panel hero">
          <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-[1fr_1.15fr] md:gap-10">
            <div className="hero-copy">
              <h1 className="title title-1">{content.headline}</h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed">{content.intro}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#work" className="button button-main">
                  See my work
                </a>
                <a href="#contact" className="button button-line">
                  Get in touch
                </a>
              </div>
            </div>
            <DeskScene />
          </div>
        </section>

        <section id="work" aria-label="Main projects">
          {caseStudies.map((p, i) => (
            <CaseStudy key={p.id} project={p} flip={i % 2 === 1} className={i === 0 ? "bg-soft text-ink" : bands[(i + 1) % 2 ? 0 : 1]} />
          ))}
        </section>

        <section id="more-work" data-section="Websites and more" data-nav="#more-work" className="panel bg-ink text-paper">
          <div className="wrap">
            <h2 className="title title-2 mb-6">Websites and more</h2>
            <ProjectPicker projects={otherProjects} />
          </div>
        </section>

        <section id="experience" data-section="Experience" data-nav="#experience" className="panel">
          <div className="wrap grid gap-4 md:grid-cols-12 md:gap-12">
            <h2 className="title title-2 md:col-span-4">Experience</h2>
            <ol className="divide-y divide-ink/15 md:col-span-8">
              {mainJobs.map((job) => (
                <li key={job.company} className={row}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={prefixAsset(job.logo)} alt="" width={48} height={48} loading="lazy" className="job-logo row-span-2" />
                  <h3 className="text-lg font-semibold leading-snug">
                    {job.role},{" "}
                    <a href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="link">
                      {job.company}
                    </a>
                  </h3>
                  <p className="col-start-2 sm:col-start-auto">{job.duration.replace(" - ", " to ")}</p>
                  <p className="col-start-2 mt-1 max-w-prose leading-relaxed sm:col-end-4">{job.description.replace("\n", " ")}</p>
                </li>
              ))}
              <li className={row}>
                <h3 className="col-start-2 text-lg font-semibold leading-snug">Automation contracts</h3>
                <p className="col-start-2 sm:col-start-auto">Jan 2026 to Jun 2026</p>
                <p className="col-start-2 mt-1 max-w-prose leading-relaxed sm:col-end-4">
                  CRM pipelines, lead follow-up and app connections for{" "}
                  {automationJobs.map((job, i) => (
                    <span key={job.company}>
                      {i > 0 && (i === automationJobs.length - 1 ? " and " : ", ")}
                      <a href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="link">
                        {job.company}
                      </a>
                    </span>
                  ))}
                  , built with GoHighLevel, n8n and Make.com.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section id="skills" data-section="Skills" data-nav="#skills" className="panel bg-soft">
          <div className="wrap grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="title title-2">Skills</h2>
              <dl className="mt-6 divide-y divide-ink/15">
                {content.skills.map((group) => (
                  <div key={group.title} className="rise py-5">
                    <dt>{group.title}</dt>
                    <dd className="mt-1 text-2xl font-medium leading-snug tracking-tight">{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:col-span-5">
              <h2 className="title title-2">Competitions won</h2>
              <div className="mt-6 grid grid-cols-2 gap-5">
                {wins.map((w) => (
                  <figure key={w.name} className="rise">
                    <Shot src={prefixAsset(w.image)} alt={`Certificate: ${w.name}`} width={900} height={640} className="aspect-[7/5]" />
                    <figcaption className="mt-3 text-sm leading-snug">
                      <span className="block text-base font-semibold">{w.name}</span>
                      {[w.issuer, w.year].filter(Boolean).join(", ")}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="github" data-section="GitHub activity" data-nav="#skills" className="bg-ink text-paper">
          <div className="wrap py-14 md:py-20">
            <GitHubActivity />
          </div>
        </section>

        <section id="about" data-section="About" data-nav="#about" className="panel">
          <div className="wrap grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <Shot src={prefixAsset(content.aboutImage)} alt={content.name} width={900} height={900} className="about-photo md:col-span-4" />
            <div className="md:col-span-8">
              <h2 className="title title-2 max-w-[17em]">{content.aboutHeading}</h2>
              {content.aboutParagraph.split("\n").map((p) => (
                <p key={p} className="mt-4 max-w-prose text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-section="Contact" className="panel bg-ink text-paper">
          <div className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <h2 className="title title-1">{content.contactHeading}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed">{content.contactParagraph}</p>
              <a href={`mailto:${content.contactEmail}`} className="link mt-4 inline-block py-2 text-lg">
                {content.contactEmail}
              </a>
              <ul className="flex flex-wrap gap-x-6">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-block py-2.5">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-7">
              <ContactForm accessKey={content.web3formsKey} email={content.contactEmail} interests={content.contactInterests} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
