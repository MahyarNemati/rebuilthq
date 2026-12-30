import { AuditTool } from "@/components/site/AuditTool";
import { PageHero } from "@/components/site/Blocks";
import { crumbsLd, JsonLd } from "@/components/site/JsonLd";
import { byKey, type IndustryKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Free Website Audit for Local Businesses | Rebuilth", "Enter your address and get a score with a list of what's missing for Google, phones, trust and AI assistants. Free, instant, no email.", "/audit");

export default async function Audit({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const url = one(q.url).slice(0, 300), industry = one(q.industry) in byKey ? (one(q.industry) as IndustryKey) : "other";
  return (
    <div {...(industry !== "other" ? { "data-mark": industry } : {})}>
      <PageHero title="Free website audit" lead="About thirty checks on your homepage, chosen for your industry. A high score is hard to get on purpose." />
      <section className="wrap" style={{ paddingBottom: 128 }}><AuditTool key={`${url}${industry}`} startUrl={url} startIndustry={industry} /></section>
      <JsonLd data={[crumbsLd(["Free audit", "/audit"])]} />
    </div>
  );
}
