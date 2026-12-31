import Link from "next/link";
import { Fragment } from "react";
import { PackageCards, PlanBuilder } from "@/components/pricing/Plan";
import s from "@/components/pricing/Pricing.module.css";
import { Faq } from "@/components/site/Blocks";
import { BookHere } from "@/components/site/BookHere";
import { Tick } from "@/components/site/Icons";
import { crumbsLd, faqLd, JsonLd } from "@/components/site/JsonLd";
import { PRICING_FAQS } from "@/lib/faqs";
import { COMPARE, PACKAGES } from "@/lib/packages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Website Packages and Pricing | Rebuilth", "Three website packages compared side by side, from a first site to a site with an app. Build your plan, then get one price in writing after a free call.", "/pricing");

const MOVES = [
  ["How many pages", "Each service you want more of gets its own page, written from scratch."],
  ["Whether there's an app", "The first version does one job: the one that costs you the most time."],
  ["What it connects to", "Schedulers, case managers, accounting. We check what yours allows before we quote."],
  ["How many languages", "A second language means full pages, written or reviewed by native speakers."],
];

const cell = (c: boolean | string) => (typeof c === "string" ? c : c ? <span role="img" aria-label="Included"><Tick size={24} /></span> : <span role="img" aria-label="Not included" className={s.none} />);

export default function Pricing() {
  return (
    <>
      <section className={`on-blue ${s.top}`}>
        <div className="wrap open" style={{ paddingBottom: 0 }}>
          <h1 style={{ maxWidth: "11em" }}>Know what you get before you pay for it.</h1>
          <p className="lead soft">Three packages. Each one ends in a written plan with one price, and work starts only when you say yes.</p>
          <PackageCards />
        </div>
      </section>
      <section id="plan" className="band"><div className="wrap"><PlanBuilder /></div></section>
      <section id="compare" className="band" style={{ paddingTop: 0 }}>
        <div className={`wrap ${s.compare}`}>
          <h2 className="t2" style={{ marginBottom: "clamp(28px, 4vw, 52px)" }}>Everything, side by side</h2>
          {COMPARE.map((g) => (
            <Fragment key={g.title}>
              <h3 className="t3">{g.title}</h3>
              <table aria-label={g.title}>
                <thead><tr><th scope="col">What you get</th>{PACKAGES.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
                <tbody>{g.rows.map(([name, cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={i}>{cell(c)}</td>)}</tr>)}</tbody>
              </table>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="band" style={{ background: "var(--wash)" }}>
        <div className="wrap">
          <h2 className="t2">What moves the price</h2>
          <div className="four four-lined" style={{ marginTop: "clamp(26px, 3.4vw, 44px)" }}>{MOVES.map(([t, b]) => <div key={t}><h3 className="t3">{t}</h3><p className="soft">{b}</p></div>)}</div>
        </div>
      </section>
      <Faq title="Before you decide" items={PRICING_FAQS} />
      <BookHere title="Bring your plan. We'll put a price on it." body="The package and extras you chose come with you to the call. The written price follows it." source="Pricing page">
        <Link className="btn btn-line btn-big" href="/book">Send us sites you like</Link>
      </BookHere>
      <JsonLd data={[faqLd(PRICING_FAQS), crumbsLd(["Pricing", "/pricing"])]} />
    </>
  );
}
