import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Search engines and AI assistants are welcome. /live and /start stay crawlable on purpose:
// they carry a noindex tag, which a crawler can only obey if it is allowed to read the page.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/demo/"] }], sitemap: `${SITE.url}/sitemap.xml` };
}
