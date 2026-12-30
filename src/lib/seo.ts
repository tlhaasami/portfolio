import type { Metadata } from "next";
import { content, currentJob, services, type Project } from "./content";

/** The one address search engines should show, even when they find a copy of the site elsewhere. */
export const siteUrl = "https://tlhaasami.netlify.app";
export const siteTitle = `${content.name} | Full-stack developer and automation engineer`;
export const siteDescription =
  "Talha Sami is a full-stack developer who builds web apps, websites, mobile apps, AI tools and workflow automation with React, Next.js, Flutter and n8n.";

const personId = `${siteUrl}/#person`;
const absolute = (path: string) => (path.startsWith("http") ? path : siteUrl + path);

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: content.name,
      images: [{ url: `${siteUrl}/site/og.jpg`, width: 1200, height: 630, alt: content.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/* Facts for search engines, in the schema.org vocabulary. Each one also appears on the page. */

export const personData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: content.name, inLanguage: "en", publisher: { "@id": personId } },
    { "@type": "ProfilePage", "@id": `${siteUrl}/#page`, url: `${siteUrl}/`, name: siteTitle, isPartOf: { "@id": `${siteUrl}/#website` }, mainEntity: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: content.name,
      alternateName: "tlhaasami",
      url: `${siteUrl}/`,
      image: siteUrl + content.aboutImage,
      jobTitle: "Full-stack developer",
      description: siteDescription,
      ...(currentJob && { worksFor: { "@type": "Organization", name: currentJob.company, url: currentJob.website } }),
      knowsAbout: [...services.items.map((s) => s.title), ...content.skills.flatMap((group) => group.items)],
      sameAs: content.socials.filter((s) => s.visible && s.name !== "WhatsApp").map((s) => s.url),
    },
  ],
};

const trail = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: content.name, item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name, item: siteUrl + path },
  ],
});

export const servicesData = {
  "@context": "https://schema.org",
  "@graph": [
    trail(services.heading, "/services/"),
    ...services.items.map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.text,
      url: `${siteUrl}/services/#${s.id}`,
      provider: { "@type": "Person", "@id": personId, name: content.name, url: `${siteUrl}/` },
    })),
  ],
};

export function projectData(p: Project) {
  const url = `${siteUrl}/work/${p.id}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      trail(p.name, `/work/${p.id}/`),
      {
        "@type": "CreativeWork",
        name: p.name,
        headline: p.tagline,
        description: p.description,
        url,
        image: absolute(p.image),
        keywords: p.techStack.join(", "),
        creator: { "@type": "Person", "@id": personId, name: content.name, url: `${siteUrl}/` },
        ...(p.video && {
          video: {
            "@type": "VideoObject",
            name: `${p.name} demo`,
            description: p.description,
            thumbnailUrl: absolute(p.image),
            contentUrl: absolute(p.video),
            uploadDate: `${p.videoDate}T00:00:00Z`,
          },
        }),
      },
    ],
  };
}
