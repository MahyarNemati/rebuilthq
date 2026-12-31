import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppDemo } from "@/apps";
import { AuditTool } from "@/components/site/AuditTool";
import { Faq, IndustryIndex } from "@/components/site/Blocks";
import { ConceptFrame } from "@/components/site/ConceptFrame";
import { PhoneFrame } from "@/components/site/Frames";
import { RememberMarket } from "@/components/site/Market";
import { Lens, Tick } from "@/components/site/Icons";
import { crumbsLd, faqLd, JsonLd, serviceLd } from "@/components/site/JsonLd";
import { aNoun, bySlug, CONCEPTS, INDUSTRIES } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";
import { WORDS } from "@/lib/words";
import s from "@/components/trade/Trade.module.css";
import { TradeHero } from "@/components/trade/TradeHero";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = bySlug((await params).industry);
  return i ? pageMeta(i.meta.title, i.meta.description, `/${i.slug}`, true, true) : {};
}

// A page's name inside a sentence: "car accidents", but still "HVAC repair".
const low = (t: string) => (/^[A-Z]{2}/.test(t) ? t : t[0].toLowerCase() + t.slice(1));

export default async function IndustryPage({ params }: Props) {
  const i = bySlug((await params).industry);
  if (!i) notFound();
  const concept = CONCEPTS[i.key], { all, customer } = WORDS[i.key], [a, b] = i.searches.rows;
  const care = [
    ["We learn your work", `We talk for about an hour about your customers and the work you want more of. That decides which pages come first: ${low(a.page)}, ${low(b.page)} or something else.`],
    ["We write it your way", `Pages that answer what a ${customer} types, like “${a.q}” and “${b.q}”. You correct anything we got wrong.`],
    [`You test it like a ${customer}`, "You open the working draft on your phone, find the answer and press the button. We fix what slows you down."],
    ["We stay on after launch", "Calls and inquiries go straight to you, each one tracked to the page that brought it. Bigger changes start with a note to us."],
  ];
  return (
    <>
      <TradeHero id={i.key} sub={i.sub} />

      <section className="band">
        <div className="wrap">
          <h2 className="t2">{i.before.title}</h2>
          <div className="four four-lined" style={{ marginTop: "clamp(28px, 3.6vw, 48px)" }}>{i.before.items.map((x) => <div key={x.t}><h3 className="t3">{x.t}</h3><p className="soft">{x.b}</p></div>)}</div>
        </div>
      </section>

      <section className="band" style={{ background: "var(--wash)" }}>
        <div className="wrap">
          <h2 className="t2">The pages we&apos;d build for {all}</h2>
          <ul className={s.rows}>
            {i.searches.rows.map((r) => <li key={r.q}><h3 className="t3">{r.page}</h3><p className={s.q}><Lens />{r.q}</p><p className="soft">{r.job}. <strong>Wins you: {low(r.win)}.</strong></p></li>)}
          </ul>
        </div>
      </section>

      <section className="band" id="example">
        <div className="wrap">
          <div className="head2" style={{ marginBottom: "clamp(28px, 3.6vw, 48px)" }}><h2 className="t2">{i.feature.title}</h2><p className="lead soft">{i.feature.body}</p></div>
          <ConceptFrame industry={i.key} name={concept.name} address={concept.domain} />
          <div className="under"><p><strong>Concept project.</strong> {concept.name}</p><Link className="link" href={`/live/${i.key}`}>Open it full screen</Link></div>
        </div>
      </section>

      <section className="band on-blue">
        <div className="wrap">
          <h2 className="t2">How we look after {all}</h2>
          <ol className={s.care}>{care.map(([t, text], n) => <li key={t}><b aria-hidden="true">{n + 1}</b><h3 className="t3">{t}</h3><p className="soft">{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className={`on-ink ${s.panel}`}>
            <h2>On every site we build for {all}</h2>
            <ul className={s.ticks}>{i.ad.points.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
          </div>
          <div className={`${s.panel} ${s.app}`} style={{ background: "var(--tint)" }}>
            <div>
              <h2>And an app when you need one: {low(i.app.title)}</h2>
              <p className="soft">{i.app.body}</p>
              <ul className={s.ticks}>{i.app.points.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
              <p className="soft">Concept project. Press anything, it works. <Link href="/apps" className="link">How we build apps</Link></p>
            </div>
            <div className={s.phone}><PhoneFrame label={`Example app for ${aNoun(i.noun)}`}><AppDemo id={i.key} /></PhoneFrame></div>
          </div>
        </div>
      </section>

      <section className="band on-ink" id="check">
        <div className="wrap">
          <div className="head2" style={{ marginBottom: 32 }}><h2 className="t2">Have a website already? Check it now.</h2><p className="lead soft">We read it the way Google and a {customer} in a hurry would. It takes about ten seconds and we don&apos;t ask for your email.</p></div>
          <div className="on-white" style={{ background: "none" }}><AuditTool industry={i.key} /></div>
        </div>
      </section>

      <Faq title={`What ${all} ask us`} items={i.faqs} />

      <section className="band" style={{ background: "var(--tint)" }}>
        <div className={`wrap ${s.close}`}><h2 className="t2">Tell us which of these jobs you want more of.</h2><div className="pair"><Link className="btn btn-big" href={`/book?industry=${i.key}`}>Book a free call</Link><Link className="btn btn-line btn-big" style={{ background: "#fff" }} href="/pricing">See pricing</Link></div></div>
      </section>
      <IndustryIndex except={i.key} title="Other trades we build for" />
      <RememberMarket id={i.key} />
      <JsonLd data={[serviceLd(i.meta.title.replace(" | Rebuilth", ""), i.meta.description, `/${i.slug}`, i.name), faqLd(i.faqs), crumbsLd([i.name, `/${i.slug}`])]} />
    </>
  );
}
