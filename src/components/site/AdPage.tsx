import Link from "next/link";
import { WorkShot } from "./WorkShot";
import { LeadForm } from "./LeadForm";
import type { IndustryKey } from "@/lib/industries";

export function AdPage({ h1, sub, points, industry, source }: { h1: string; sub: string; points: string[]; industry?: IndustryKey; source: string }) {
  return (
    <div {...(industry ? { "data-mark": industry } : {})}>
      <section className="ad-hero"><div className="wrap grid12">
        <div className="c6 stack" style={{ gap: 28 }}><h1 className="t1">{h1}</h1><p className="lead">{sub}</p><ul className="ad-points">{points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        <div className="c6 ad-form"><h2 className="t3" style={{ marginBottom: 20 }}>Tell us how to reach you</h2><LeadForm source={source} industry={industry} short={Boolean(industry)} thanks button="Ask for a call" /></div>
      </div></section>
      <section className="band"><div className="wrap grid12" style={{ rowGap: 28 }}>
        <div className="c8"><WorkShot id={industry ?? "electrical"} /></div>
        <div className="c4 stack"><h2 className="t2" style={{ fontSize: "clamp(1.9rem, 3vw, 2.8rem)" }}>Try one before you decide</h2><p className="copy">This is a concept project for a business we invented. The website works, so open it and press things.</p><div className="row"><Link className="btn" href={`/live/${industry ?? "electrical"}`}>Open the example</Link></div><p className="copy">Rather choose a time yourself? <Link className="link" href={`/book${industry ? `?industry=${industry}` : ""}`}>Book a call</Link></p></div>
      </div></section>
    </div>
  );
}
