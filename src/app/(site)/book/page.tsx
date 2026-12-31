import { Taste } from "@/components/book/Taste";
import s from "@/components/book/Taste.module.css";
import { Calendar } from "@/components/site/Calendar";
import { crumbsLd, JsonLd } from "@/components/site/JsonLd";
import { RememberMarket } from "@/components/site/Market";
import { byKey, type IndustryKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { storeReady } from "@/lib/store";

export const metadata = pageMeta("Book a Call | Rebuilth", "Pick a time for a free thirty minute call about your website or app. Send sites and colours you like first, if you want to.", "/book");
export const dynamic = "force-dynamic";

const TALK = [
  ["You talk", "Your customers, and the work you want more of."],
  ["We ask", "What your current site is failing to do."],
  ["We tell you", "Whether to repair it, rebuild it or leave it alone."],
  ["You leave with a plan", "Whether you hire us or not."],
];

export default async function Book({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const industry = Object.hasOwn(byKey, one(q.industry)) ? (one(q.industry) as IndustryKey) : undefined, business = one(q.business).slice(0, 40);
  const ready = storeReady(); // without the calendar's storage the page asks for their details instead of a time
  return (
    <>
      <section className="on-blue">
        <div className="wrap open">
          <h1>{ready ? "Show us your taste. Then pick a time." : "Show us your taste. Then we'll call you."}</h1>
          <p className="lead soft">{ready ? "Everything before the time is optional. The more you show us, the closer our first draft lands." : "Everything on this first part is optional. The more you show us, the closer our first draft lands."}</p>
          <a href="#time" className="btn btn-line btn-big" style={{ marginTop: 26 }}>{ready ? "Skip to the times" : "Skip to your details"}</a>
        </div>
        <Taste />
      </section>
      <section id="time" className="band" style={{ background: "var(--wash)" }}>
        <div className="wrap split">
          <div>
            <h2 className="t2">{ready ? "Now pick a time" : "Now tell us who to call"}</h2>
            <p className="lead soft" style={{ marginTop: 16, maxWidth: "28em" }}>Thirty minutes on the phone, free. Here&apos;s what happens on it.</p>
            {SITE.phone && <p style={{ marginTop: 10 }}>Rather talk now? Call <a href={SITE.tel} className="link" style={{ whiteSpace: "nowrap" }}>{SITE.phone}</a>.</p>}
            <ol className={s.talk}>{TALK.map(([t, b], i) => <li key={t}><b aria-hidden="true">{i + 1}</b><span><strong>{t}</strong><span className="soft">{b}</span></span></li>)}</ol>
          </div>
          <Calendar source="Booking page" ready={ready} />
        </div>
      </section>
      {(industry || business) && <RememberMarket id={industry} name={business} />}
      <JsonLd data={[crumbsLd(["Book a call", "/book"])]} />
    </>
  );
}
