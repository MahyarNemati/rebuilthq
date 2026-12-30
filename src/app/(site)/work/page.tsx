import Link from "next/link";
import { BookBand, PageHero } from "@/components/site/Blocks";
import { crumbsLd, JsonLd } from "@/components/site/JsonLd";
import { WorkShot } from "@/components/site/WorkShot";
import { CONCEPTS, INDUSTRIES } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Example Websites for Law Firms, Contractors and Trades | Rebuilth", "Six working concept websites for law, renovation, plumbing, electrical, HVAC and landscaping. Open each one and use it.", "/work");

export default function Work() {
  return (
    <>
      <PageHero title="Six industries, six websites. Open one and use it." lead="Each one is a concept project, designed and built the way we'd build yours. Everything works, so press the buttons." />
      <section className="wrap">
        <ul className="work">
          {INDUSTRIES.map((i, n) => {
            const c = CONCEPTS[i.key];
            return (
              <li key={i.key} style={{ "--row": i.color } as React.CSSProperties}>
                <WorkShot id={i.key} eager={n === 0} />
                <div className="work-text">
                  <span className="chip" style={{ background: i.color }} />
                  <h2 className="t2" style={{ fontSize: "clamp(1.9rem, 2.9vw, 2.7rem)" }}>{c.name}</h2>
                  <p><strong>Concept project.</strong> {c.what}</p>
                  <p className="copy">{c.why}</p>
                  <Link className="link" href={`/live/${i.key}`}>Open the website</Link>
                  <Link className="link" href={`/${i.slug}`}>{i.name}: what we build</Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <BookBand title="Yours would look like none of these." />
      <JsonLd data={[crumbsLd(["Work", "/work"])]} />
    </>
  );
}
