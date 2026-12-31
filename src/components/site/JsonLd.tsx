import type { Question } from "@/lib/faqs";
import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...(Array.isArray(data) ? { "@graph": data } : data) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

export const faqLd = (items: Question[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: [f.a, ...(f.points ?? []).map((p) => `${p.t}: ${p.b}`)].join(" ") } })),
});

export const crumbsLd = (...trail: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: ([["Rebuilth", "/"], ...trail] as [string, string][]).map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: `${SITE.url}${path === "/" ? "" : path}`,
  })),
});

export const serviceLd = (name: string, description: string, path: string, audience?: string) => ({
  "@type": "Service", name, description, url: `${SITE.url}${path}`, serviceType: name, provider: { "@id": `${SITE.url}/#org` },
  areaServed: ["CA", "US"].map((c) => ({ "@type": "Country", name: c })),
  ...(audience ? { audience: { "@type": "BusinessAudience", audienceType: audience } } : {}),
});
