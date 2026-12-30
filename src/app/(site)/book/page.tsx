import { PageHero } from "@/components/site/Blocks";
import { Calendar } from "@/components/site/Calendar";
import { crumbsLd, JsonLd } from "@/components/site/JsonLd";
import { LeadForm } from "@/components/site/LeadForm";
import { byKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";
import { storeReady } from "@/lib/store";

export const metadata = pageMeta("Book a Call | Rebuilth", "Pick a time for a free thirty minute call about your website or app. Times are shown in your own timezone.", "/book");
export const dynamic = "force-dynamic";

export default async function Book({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const industry = one(q.industry) in byKey ? one(q.industry) : "", business = one(q.business).slice(0, 40);
  const ready = storeReady();
  return (
    <div {...(industry ? { "data-mark": industry } : {})}>
      <PageHero title={ready ? "Book a call" : "Start a project"} lead={ready ? "Thirty minutes on the phone, free. Tell us what you do and what's not working. We'll tell you what we'd build and what we'd leave alone." : "Tell us what you do and how to reach you. We'll answer by the next business day with a time for a call."} />
      <section className="wrap" style={{ paddingBottom: 128 }}>
        {ready ? <Calendar industry={industry} business={business} /> : <div className="grid12"><div className="c7"><LeadForm source="Project form" industry={industry} business={business} button="Send my project" /></div></div>}
      </section>
      <JsonLd data={[crumbsLd(["Book a call", "/book"])]} />
    </div>
  );
}
