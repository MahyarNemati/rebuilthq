import Link from "next/link";
import type { ReactNode } from "react";
import type { Question } from "@/lib/faqs";
import { INDUSTRIES, type IndustryKey } from "@/lib/industries";
import { Asks } from "./Asks";

export function Faq({ title = "Ask us anything", items, wash = false }: { title?: string; items: Question[]; wash?: boolean }) {
  return (
    <section id="faq" className="band" style={wash ? { background: "var(--wash)" } : undefined}>
      <div className="wrap">
        <h2 className="t2">{title}</h2>
        <p className="lead soft" style={{ margin: "10px 0 clamp(28px, 3vw, 44px)" }}>Press a question and the answer opens.</p>
        <Asks items={items} />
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
              <Link href={`/${i.slug}`}>
                <span className="index-name">{i.name}</span><span className="index-line">{i.line}</span>
              </Link>
            </li>
          ))}
        </ul>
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
