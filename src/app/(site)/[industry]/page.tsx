import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppDemo } from "@/apps";
import { AuditStart } from "@/components/site/AuditStart";
import { BookBand, Faq, IndustryIndex } from "@/components/site/Blocks";
import { ConceptFrame } from "@/components/site/ConceptFrame";
import { PhoneFrame } from "@/components/site/Frames";
import { RememberMarket } from "@/components/site/Market";
import { crumbsLd, faqLd, JsonLd, serviceLd } from "@/components/site/JsonLd";
import { aNoun, bySlug, CONCEPTS, INDUSTRIES, plural } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = bySlug((await params).industry);
  return i ? pageMeta(i.meta.title, i.meta.description, `/${i.slug}`) : {};
}

export default async function IndustryPage({ params }: Props) {
  const i = bySlug((await params).industry);
  if (!i) notFound();
  const concept = CONCEPTS[i.key];
  return (
    <>
      <section className="phero phero-mark">
        <div className="wrap grid12">
          <h1 className="t1 t1-page c10">{i.h1}</h1>
          <p className="lead c7">{i.sub}</p>
          <div className="row"><Link href={`/book?industry=${i.key}`} className="btn">Book a call</Link><a href="#example" className="btn btn-line">Try the example</a></div>
        </div>
      </section>

      <section className="band" id="example">
        <div className="wrap">
          <div className="grid12 sec-head"><h2 className="t2 c7">{i.feature.title}</h2><p className="copy c5">{i.feature.body}</p></div>
          <ConceptFrame industry={i.key} name={concept.name} address={concept.domain} />
          <div className="under"><p><strong>Concept project.</strong> {concept.name}</p><Link className="link" href={`/live/${i.key}`}>Open it full screen</Link></div>
        </div>
      </section>

      <section className="band band-top">
        <div className="wrap">
          <h2 className="t2 sec-head">{i.before.title}</h2>
          <div className="facts">{i.before.items.map((x) => <div key={x.t}><h3 className="t3">{x.t}</h3><p className="copy">{x.b}</p></div>)}</div>
        </div>
      </section>

      <section className="band band-top">
        <div className="wrap">
          <div className="grid12 sec-head"><h2 className="t2 c7">{i.searches.title}</h2><p className="copy c5">{i.searches.intro}</p></div>
          <table className="searches">
            <thead><tr><th scope="col">What people type</th><th scope="col">The page that answers</th><th scope="col">What that page has to do</th><th scope="col">What it wins you</th></tr></thead>
            <tbody>{i.searches.rows.map((r) => <tr key={r.q}><td className="q"><span>{r.q}</span></td><td className="p">{r.page}</td><td className="j">{r.job}</td><td className="w">{r.win}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="band band-top">
        <div className="wrap grid12 demo-grid">
          <div className="c6 demo-text">
            <h2 className="t2">{i.app.title}</h2>
            <p className="copy">{i.app.body}</p>
            <ul className="plain-list" style={{ maxWidth: "34em" }}>{i.app.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="small">Concept project. Press anything, it works.</p>
            <Link href="/apps" className="link">How we build apps</Link>
          </div>
          <div className="c6 demo-phone"><PhoneFrame label={`Example app for ${aNoun(i.noun)}`}><AppDemo id={i.key} /></PhoneFrame></div>
        </div>
      </section>

      <section className="band band-top">
        <div className="wrap">
          <div className="grid12 sec-head"><h2 className="t2 c7">Already have a website? See how it scores.</h2><p className="copy c5">We check your homepage for the things that matter to {aNoun(i.noun)}. Free, no email needed.</p></div>
          <AuditStart industry={i.key} />
        </div>
      </section>

      <Faq title={`Questions from ${plural(i.noun)}`} items={i.faqs} />
      <BookBand industry={i.key} />
      <IndustryIndex except={i.key} title="Other industries we build for" />
      <RememberMarket id={i.key} />
      <JsonLd data={[serviceLd(i.meta.title.replace(" | Rebuilth", ""), i.meta.description, `/${i.slug}`, i.name), faqLd(i.faqs), crumbsLd([i.name, `/${i.slug}`])]} />
    </>
  );
}
