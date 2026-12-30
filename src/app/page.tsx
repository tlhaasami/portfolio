import CaseStudy from "@/components/site/CaseStudy";
import ContactForm from "@/components/site/ContactForm";
import Footer from "@/components/site/Footer";
import GitHubActivity from "@/components/site/GitHubActivity";
import Header from "@/components/site/Header";
import ProjectWall from "@/components/site/ProjectWall";
import RequestRoute from "@/components/site/RequestRoute";
import Shot from "@/components/site/Shot";
import JsonLd from "@/components/site/JsonLd";
import Link from "next/link";
import { personData } from "@/lib/seo";
import { Mail, Workflow } from "lucide-react";
import { automationJobs, caseStudies, content, currentJob, jobLink, mainJobs, otherProjects, socials, teachingJobs, wins, type Job } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

const bands = ["bg-soft", "band", ""];
/** Words in the headline that lead to that kind of work. */
const headlineLinks: Record<string, string> = { "web apps": "#work", websites: "#more-work", "AI tools": "#crackagents" };
const row = "job rise grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 py-[clamp(0.6rem,1.9vh,1.1rem)] sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]";

function JobRow({ job }: { job: Job }) {
  return (
    <li className={row}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={prefixAsset(job.logo)} alt="" width={56} height={56} loading="lazy" className="job-logo row-span-2" />
      <h3 className="text-lg font-semibold leading-snug">
        {job.role},{" "}
        <a href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="link">
          {job.company}
        </a>
      </h3>
      <p className="col-start-2 sm:col-start-auto">{job.duration.replace(" - ", " to ")}</p>
      <p className="col-start-2 mt-1 max-w-prose leading-relaxed sm:col-end-4">{job.description.replace("\n", " ")}</p>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={personData} />
      <a href="#work" className="sr-only z-30 bg-ink p-4 text-paper focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        Skip to my work
      </a>
      <Header />
      <main id="top">
        <section data-section="" className="panel hero">
          <RequestRoute />
          <div className="wrap">
            <h1 className="title">
              {content.headline.split(new RegExp(`(${Object.keys(headlineLinks).join("|")})`)).map((words) =>
                headlineLinks[words] ? (
                  <a key={words} href={headlineLinks[words]} className="marker" data-words={words}>
                    {words}
                  </a>
                ) : (
                  words
                ),
              )}
            </h1>
            <div className="hero-foot">
              <p className="max-w-lg text-lg leading-relaxed md:text-xl">{content.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#work" className="button button-main">
                  See my work
                </a>
                <a href="#contact" className="button button-line">
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="work" aria-label="Main projects">
          {caseStudies.map((p, i) => (
            <CaseStudy key={p.id} project={p} flip={i % 2 === 1} className={bands[i % bands.length]} />
          ))}
        </section>

        <section id="more-work" data-section="Websites and more" data-nav="#more-work" className="panel wall-panel band">
          <div className="wrap">
            <h2 className="title title-2 mb-[clamp(0.75rem,2.5vh,1.75rem)]">Websites and more</h2>
            <ProjectWall projects={otherProjects} />
          </div>
        </section>

        <section id="experience" data-section="Experience" data-nav="#experience" className="panel">
          <div className="wrap grid gap-4 md:grid-cols-12 md:gap-12">
            <h2 className="title title-2 md:col-span-4">Experience</h2>
            <ol className="divide-y divide-ink/15 md:col-span-8">
              {mainJobs.slice(0, -1).map((job) => (
                <JobRow key={job.company} job={job} />
              ))}
              <li className={row}>
                <span className="job-logo row-span-3 grid place-items-center" aria-hidden>
                  <Workflow className="size-7" />
                </span>
                <h3 className="text-lg font-semibold leading-snug">Automation contracts</h3>
                <p className="col-start-2 sm:col-start-auto">Jan 2026 to Jun 2026</p>
                <p className="col-start-2 mt-1 max-w-prose leading-relaxed sm:col-end-4">
                  CRM pipelines, lead follow-up and app connections with GoHighLevel, n8n and Make.com.
                </p>
                <ul className="col-start-2 mt-2 flex flex-wrap gap-x-5 gap-y-1 sm:col-end-4">
                  {automationJobs.map((job) => (
                    <li key={job.company}>
                      <a href={jobLink(job)} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-2.5 font-medium underline-offset-4 hover:underline">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={prefixAsset(job.logo)} alt="" width={36} height={36} loading="lazy" className="job-logo job-logo-small" />
                        {job.company}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              {mainJobs.slice(-1).map((job) => (
                <JobRow key={job.company} job={job} />
              ))}
            </ol>
            {teachingJobs.map((job) => (
              <p key={job.company} className="text-sm md:col-span-8 md:col-start-5 md:-mt-8">
                Earlier: {job.role.toLowerCase()} at {job.company}, {job.duration.replace(" - ", " to ")}.
              </p>
            ))}
          </div>
        </section>

        <section id="skills" data-section="Skills" data-nav="#skills" className="panel bg-soft">
          <div className="wrap grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="title title-2">Skills</h2>
              <dl className="mt-6 divide-y divide-ink/15">
                {content.skills.map((group) => (
                  <div key={group.title} className="rise grid gap-x-6 py-[clamp(0.6rem,2vh,1.1rem)] sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <dt className="leading-8">{group.title}</dt>
                    <dd className="text-xl font-medium leading-8 tracking-tight">{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/services" className="link mt-3 inline-flex min-h-10 items-center">
                What I can build for you
              </Link>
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

        <section id="github" data-section="GitHub activity" data-nav="#skills" className="band">
          <div className="wrap py-14 md:py-20">
            <GitHubActivity />
          </div>
        </section>

        <section id="about" data-section="About" data-nav="#about" className="panel">
          <div className="wrap grid gap-8 md:grid-cols-12 md:gap-14">
            <Shot src={prefixAsset(content.aboutImage)} alt={content.name} width={900} height={900} className="about-photo md:col-span-4" />
            <div className="flex flex-col justify-between gap-[clamp(1.75rem,5vh,3.5rem)] md:col-span-8">
              <h2 className="title about-title">{content.aboutHeading}</h2>
              <div className="grid gap-x-10 gap-y-4 text-lg leading-relaxed lg:grid-cols-2">
                {content.aboutParagraph.split("\n").map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {currentJob && (
                <div className="flex items-center gap-5 border-t border-current/15 pt-[clamp(1.25rem,3.5vh,2rem)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={prefixAsset(currentJob.logo)} alt="" width={80} height={80} loading="lazy" className="job-logo job-logo-large" />
                  <div>
                    <h3>Where I work now</h3>
                    <p className="title title-3 mt-1">{currentJob.company}</p>
                    <p className="mt-1.5">
                      {currentJob.role}, since {currentJob.duration.split(" - ")[0]}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="contact" data-section="Contact" className="panel band">
          <div className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <h2 className="title title-1">{content.contactHeading}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed">{content.contactParagraph}</p>
              <ul className="mt-8 grid max-w-md gap-3 sm:grid-cols-2">
                <li className="sm:col-span-2">
                  <a href={`mailto:${content.contactEmail}`} className="contact-link">
                    <Mail className="size-5" aria-hidden />
                    {content.contactEmail}
                  </a>
                </li>
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="contact-link">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={prefixAsset(s.logo)} alt="" width={20} height={20} loading="lazy" />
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
