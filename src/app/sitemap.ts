import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/industries";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [["", 1], ...INDUSTRIES.map((i): [string, number] => [`/${i.slug}`, 0.9]), ["/pricing", 0.8], ["/websites", 0.8], ["/apps", 0.8], ["/work", 0.7], ["/audit", 0.7], ["/book", 0.6], ["/privacy", 0.1]];
  return paths.map(([p, priority]) => ({ url: `${SITE.url}${p}`, lastModified: new Date(), priority }));
}
