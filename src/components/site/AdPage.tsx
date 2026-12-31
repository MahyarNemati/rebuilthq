import Link from "next/link";
import { BookingQuestions } from "./BookingQuestions";
import { WorkShot } from "./WorkShot";
import type { IndustryKey } from "@/lib/industries";

export function AdPage({ h1, sub, points, industry, source }: { h1: string; sub: string; points: string[]; industry?: IndustryKey; source: string }) {
  return (
    <>
      <section className="ad-hero"><div className="wrap grid12">
        <div className="c6 stack" style={{ gap: 28 }}><h1 className="t1">{h1}</h1><p className="lead">{sub}</p><ul className="ad-points">{points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        <div className="c6 ad-form"><h2 className="t3" style={{ marginBottom: 20 }}>Tell us how to reach you</h2><BookingQuestions source={source} industry={industry} short={Boolean(industry)} compact thanks button="Ask for a call" /><p className="small" style={{ marginTop: 28 }}>We use your answers to reply to you and for nothing else.</p></div>
      </div></section>
      <section className="band"><div className="wrap grid12" style={{ rowGap: 28 }}>
        <div className="c8"><WorkShot id={industry ?? "electrical"} /></div>
        <div className="c4 stack"><h2 className="t2" style={{ fontSize: "clamp(1.9rem, 3vw, 2.8rem)" }}>Try one before you decide</h2><p className="copy">This concept project works like the finished thing. Open it and press the buttons.</p><div className="row"><Link className="btn" href={`/live/${industry ?? "electrical"}`}>Open the example</Link></div><p className="copy">Rather choose a time yourself? <Link className="link" href={`/book${industry ? `?industry=${industry}` : ""}`}>Book a call</Link></p></div>
      </div></section>
    </>
  );
}
