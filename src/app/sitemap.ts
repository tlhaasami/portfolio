import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services/", ...caseStudies.map((p) => `/work/${p.id}/`)].map((path) => ({ url: siteUrl + path }));
}
