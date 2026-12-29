import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import DemoVideo from "@/components/site/DemoVideo";
import Header from "@/components/site/Header";
import LineUp from "@/components/site/LineUp";
import PlayerCard from "@/components/site/PlayerCard";
import Shootout from "@/components/site/Shootout";
import data from "@/data/portfolioData.json";
import { prefixAsset } from "@/utils/prefixAsset";

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  details: string;
  image: string;
  video?: string;
  liveLink: string;
  techStack: string[];
  points?: string[];
  note?: string;
  visible?: boolean;
}

const wrap = "mx-auto w-full max-w-7xl px-5 md:px-8";
const section = `${wrap} py-20 md:py-28`;
const h2 = "display mega";

const projects = (data.featuredProjects as Project[]).filter((p) => p.visible !== false);
const headliners = projects.filter((p) => p.points);
const others = projects.filter((p) => !p.points);
const wins = data.achievements.filter((a) => a.visible && a.won);
const otherEvents = data.achievements.filter((a) => a.visible && !a.won);
const certificates = data.certificates.filter((c) => c.visible);
const issuers = [...new Set(certificates.map((c) => c.issuer))];
const socials = data.socials.filter((s) => s.visible);

// Every skill lists the projects and jobs that used it.
const skill = (name: string) => ({
  name,
  projects: projects.filter((p) => p.techStack.includes(name)).map((p) => p.name),
  jobs: data.experiences.filter((e) => `${e.role} ${e.description}`.includes(name)).map((e) => e.company),
});
const logo = (file: string) => prefixAsset(`/logos/technologies/${file}.svg`);
const formation = [
  {
    label: "Web and mobile apps",
    players: [
      { ...skill("React"), what: "Web interfaces", logo: logo("react") },
      { ...skill("Flutter"), projects: ["My Chat App"], what: "Mobile apps for Android and iOS", logo: logo("flutter") },
      { ...skill("Next.js"), what: "Full websites and web apps", logo: logo("nextdotjs"), whiteLogo: true },
    ],
  },
  {
    label: "Automation and CRM",
    players: [
      { ...skill("n8n"), what: "Workflow automation", logo: logo("n8n") },
      { ...skill("GoHighLevel"), what: "CRM pipelines and follow-ups", short: "GHL" },
      { ...skill("Make.com"), what: "Connecting cloud apps", logo: logo("make") },
    ],
  },
  {
    label: "Servers and databases",
    players: [
      { ...skill("Node.js"), what: "Servers and APIs", logo: logo("nodedotjs") },
      { ...skill("Express"), what: "APIs", logo: logo("express"), whiteLogo: true },
      { ...skill("MongoDB"), what: "Document database", logo: logo("mongodb") },
      { ...skill("PostgreSQL"), what: "Relational database", logo: logo("postgresql") },
    ],
  },
  {
    label: "Keeping mistakes out",
    players: [{ ...skill("TypeScript"), what: "Catches errors before they ship", logo: logo("typescript") }],
  },
];
const starters = new Set(formation.flatMap((r) => r.players.map((s) => s.name)));
const bench = [...new Set(projects.flatMap((p) => p.techStack))].filter((n) => !starters.has(n)).map(skill);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthIndex(label: string) {
  if (label === "Present") {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [month, year] = label.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
}

const jobs = data.experiences.map((job) => {
  const [from, to] = job.duration.split(" - ");
  return { ...job, from, to, start: monthIndex(from), end: monthIndex(to) + 1 };
});
const firstMonth = Math.min(...jobs.map((j) => j.start));
const span = Math.max(...jobs.map((j) => j.end)) - firstMonth;
const percent = (months: number) => `${(months / span) * 100}%`;

const stats = [
  { label: "Projects", items: projects.map((p) => p.name) },
  { label: "Roles", items: jobs.map((j) => `${j.role}, ${j.company}`) },
  { label: "Jobs now", items: jobs.filter((j) => j.to === "Present").map((j) => `${j.role}, ${j.company}`) },
  { label: "Wins", items: wins.map((w) => w.name) },
  { label: "Certificates", items: certificates.map((c) => c.name) },
  { label: "Skills", items: [...starters, ...bench.map((s) => s.name)] },
];

function ProjectMedia({ project }: { project: Project }) {
  if (project.video) {
    return <DemoVideo name={project.name} src={prefixAsset(project.video)} cover={prefixAsset(project.image)} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={prefixAsset(project.image)}
      alt={`${project.name} screen`}
      width={1440}
      height={810}
      loading="lazy"
      className="aspect-video w-full rounded-lg object-cover object-top"
    />
  );
}

export default function Home() {
  return (
    <>
      <a href="#projects" className="sr-only z-30 bg-chalk p-4 text-night focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        Skip to projects
      </a>
      <Header />
      <main id="top">
        <Shootout
          targets={projects.map((p) => ({
            id: p.id,
            name: p.name,
            tagline: p.tagline,
            image: prefixAsset(`/site/target-${p.id}.webp`),
            cover: prefixAsset(p.image),
          }))}
        >
          <h1 className="display">Talha Sami</h1>
          <p className="mt-4 text-xl font-bold leading-snug">Web, mobile and automation engineer.</p>
          <p className="mt-2 text-lg leading-snug">Every target in that goal is something I built. Pick one and shoot.</p>
          <div className="mt-5">
            <a href="#contact" className="button button-red">
              Make me an offer
            </a>
          </div>
        </Shootout>

        <section id="projects">
          <div className={`${wrap} pb-14 pt-20 md:pt-28`}>
            <h2 className={h2}>The highlights</h2>
          </div>
          {headliners.map((p, i) => (
            <article key={p.id} id={p.id} className={["bg-chalk text-night", "bg-grass text-white", "bg-stand"][i % 3]}>
              <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-center gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-24`}>
                <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <ProjectMedia project={p} />
                </div>
                <div className="md:col-span-5">
                  <h3 className="display text-5xl min-[380px]:text-6xl md:text-7xl">{p.name}</h3>
                  <p className="mt-4 text-xl font-bold leading-snug">{p.tagline}</p>
                  <p className="mt-3 text-lg leading-relaxed">{p.description}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed">
                    {p.points?.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="mt-5 font-bold">{p.techStack.join(", ")}</p>
                  {p.note && <p className="mt-3 text-[0.9375rem]">{p.note}</p>}
                  {p.liveLink && (
                    <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center gap-1">
                      Visit the site<span className="sr-only">: {p.name}</span>
                      <ArrowUpRight className="size-5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className={`${wrap} grid gap-x-10 gap-y-16 py-20 md:grid-cols-2 md:py-28`}>
            {others.map((p) => (
              <article
                key={p.id}
                id={p.id}
                className="scroll-mt-24 md:last:odd:col-span-2 md:last:odd:grid md:last:odd:grid-cols-2 md:last:odd:items-center md:last:odd:gap-10"
              >
                <ProjectMedia project={p} />
                <div>
                <h3 className="display mt-6 text-5xl">{p.name}</h3>
                <p className="mt-2 text-lg font-bold">{p.tagline}</p>
                <p className="mt-2 max-w-prose leading-relaxed">
                  {p.description} {p.details}
                </p>
                <p className="mt-3 font-bold">{p.techStack.join(", ")}</p>
                <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-flex min-h-11 items-center gap-1">
                  Visit the site<span className="sr-only">: {p.name}</span>
                  <ArrowUpRight className="size-5" aria-hidden />
                </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="line-up" className="bg-[#111a42]">
          <div className={section}>
            <h2 className={h2}>The line-up</h2>
            <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
              My main tools in a 4-3-3. Pick a player to see what I use it for and where.
            </p>
            <LineUp rows={formation} bench={bench} />
          </div>
        </section>

        <section id="career" className="bg-chalk text-night">
          <div className={section}>
            <h2 className={h2}>Career</h2>
            <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
              {jobs.length} roles in {span} months. Bars show when each one ran, and the red ones are still going.
            </p>
            <ol className="mt-12 space-y-12">
              {jobs.map((job) => (
                <li key={job.company} className="grid gap-x-10 gap-y-4 md:grid-cols-12">
                  <div className="flex items-start gap-4 md:col-span-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={prefixAsset(job.logo)} alt="" width={64} height={64} loading="lazy" className="size-16 shrink-0 rounded-md bg-white object-contain p-1.5" />
                    <div>
                      <h3 className="text-xl font-bold leading-tight">{job.role}</h3>
                      <a href={job.website || job.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-block py-2 text-lg">
                        {job.company}
                      </a>
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <div className="bg-[#dde1ef]">
                      <div
                        className="job-bar"
                        data-current={job.to === "Present"}
                        style={{ marginLeft: percent(job.start - firstMonth), width: percent(job.end - job.start) }}
                      />
                    </div>
                    <p className="mt-3 font-bold">
                      {job.from} to {job.to === "Present" ? "present" : job.to}
                    </p>
                    <p className="mt-1 max-w-prose leading-relaxed">{job.description.split("\n").join(" ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="trophies">
          <div className={section}>
            <h2 className={h2}>Trophies</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
              {wins.map((a) => (
                <figure key={a.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prefixAsset(a.image)}
                    alt={`Certificate: ${a.name}, ${a.issuer}`}
                    width={900}
                    height={640}
                    loading="lazy"
                    className="aspect-[7/5] w-full rounded-lg object-cover"
                  />
                  <figcaption className="mt-5">
                    <span className="display block text-4xl text-gold">{a.name}</span>
                    <span className="mt-2 block">{[a.issuer, a.year].filter(Boolean).join(", ")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
              {issuers.map((issuer) => (
                <div key={issuer}>
                  <h3 className="display text-3xl">{issuer} certificates</h3>
                  <ul className="mt-3">
                    {certificates
                      .filter((c) => c.issuer === issuer)
                      .map((c) => (
                        <li key={c.name}>
                          <a href={c.link} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                            {c.name}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div>
                <h3 className="display text-3xl">Also played in</h3>
                <ul className="mt-3">
                  {otherEvents.map((a) => (
                    <li key={a.name} className="py-2">
                      <span className="font-bold">{a.name.replace(", participant", "")}</span>
                      <span className="block">{[a.issuer, a.year].filter(Boolean).join(", ")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-grass text-white">
          <div className={`${section} grid items-center gap-12 md:grid-cols-12`}>
            <div className="md:col-span-5">
              <PlayerCard name={data.name} role="Web, mobile and automation" image={prefixAsset(data.aboutImage)} stats={stats} />
            </div>
            <div className="md:col-span-7">
              <h2 className="display text-6xl md:text-8xl">{data.aboutHeading}</h2>
              {data.aboutParagraph.split("\n").map((p) => (
                <p key={p} className="mt-6 max-w-prose text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className={section}>
            <h2 className={h2}>{data.contactHeading}</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-lg leading-relaxed">{data.contactParagraph}</p>
                <p className="mt-6">
                  <a href={`mailto:${data.contactEmail}`} className="link inline-block py-2 text-xl">
                    {data.contactEmail}
                  </a>
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-6">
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
                <ContactForm accessKey={data.web3formsKey} email={data.contactEmail} interests={data.contactInterests} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
