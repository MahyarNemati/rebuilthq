import Link from "next/link";
import type { ReactNode } from "react";
import { INDUSTRIES, type IndustryKey } from "@/lib/industries";

export function Faq({ title = "Questions people ask", items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <section className="band band-top">
      <div className="wrap grid12">
        <h2 className="t2 c5">{title}</h2>
        <div className="c7 faq">
          {items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary><span className="t3">{f.q}</span></summary>
              <p className="copy">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookBand({ title = "Tell us what you do. We'll tell you what we'd build.", body = "Thirty minutes on the phone, free. You'll leave with a plan whether you hire us or not.", industry }: { title?: string; body?: string; industry?: IndustryKey }) {
  return (
    <section className="bookband">
      <div className="wrap grid12">
        <h2 className="t1 t1-page c9">{title}</h2>
        <div className="c5 bookband-side">
          <p className="lead">{body}</p>
          <div className="row"><Link href={industry ? `/book?industry=${industry}` : "/book"} className="btn">Book a call</Link></div>
        </div>
      </div>
    </section>
  );
}

export function IndustryIndex({ except, title, intro }: { except?: IndustryKey; title: string; intro?: string }) {
  return (
    <section className="band band-top">
      <div className="wrap">
        <div className="grid12 sec-head"><h2 className="t2 c7">{title}</h2>{intro && <p className="copy c5">{intro}</p>}</div>
        <ul className="index">
          {INDUSTRIES.filter((i) => i.key !== except).map((i) => (
            <li key={i.key}>
              <Link href={`/${i.slug}`} style={{ "--row": i.color, "--on-row": i.on } as React.CSSProperties}>
                <span className="index-flag" /><span className="index-name">{i.name}</span><span className="index-line">{i.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const STEPS = [
  { t: "A call", b: "Thirty minutes. You talk about your customers and the jobs you want more of. We ask what your current site is failing to do." },
  { t: "A written plan", b: "Every page, every feature and one price, on paper. Nothing starts until you say yes to it." },
  { t: "A working draft", b: "You open a real site on your own phone, not a picture of one. Tell us what's wrong and we change it." },
  { t: "Launch", b: "We connect your domain, set up your Google Business Profile, test every form and turn on tracking for calls and messages." },
];

export function Steps({ title }: { title: string }) {
  return (
    <section className="band band-top">
      <div className="wrap">
        <h2 className="t2 sec-head">{title}</h2>
        <ol className="steps">{STEPS.map((s, i) => <li key={s.t}><span className="steps-n" aria-hidden="true">{i + 1}</span><h3 className="t3">{s.t}</h3><p className="copy">{s.b}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function PageHero({ title, lead, children, mark = false }: { title: string; lead: string; children?: ReactNode; mark?: boolean }) {
  return (
    <section className={mark ? "phero phero-mark" : "phero"}>
      <div className="wrap grid12"><h1 className="t1 t1-page c10">{title}</h1><p className="lead c7">{lead}</p>{children && <div className="row c12">{children}</div>}</div>
    </section>
  );
}
