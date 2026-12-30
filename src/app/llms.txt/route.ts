import { caseStudies, content, services, socials } from "@/lib/content";
import { siteDescription, siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text summary that some AI assistants read. Google ignores it. */
export function GET() {
  const text = [
    `# ${content.name}`,
    `> ${siteDescription}`,
    "## Services",
    services.items.map((s) => `- [${s.title}](${siteUrl}/services/#${s.id}): ${s.text}`).join("\n"),
    "## Projects",
    caseStudies.map((p) => `- [${p.name}](${siteUrl}/work/${p.id}/): ${p.tagline}. ${p.description}`).join("\n"),
    "## Contact",
    [`- [Contact form](${siteUrl}/#contact)`, ...socials.map((s) => `- [${s.name}](${s.url})`)].join("\n"),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
