"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useInView, useStill } from "@/lib/still";
import { Tick } from "@/components/site/Icons";
import s from "./Desks.module.css";

const JOBS = ["Write every page", "Talk with us for about an hour", "Design it from scratch", "Build it for phones first", "Make one useful tool", "Review the draft on your phone", "Choose and fix the photos", "Set up booking and forms", "Connect your domain", "Complete your Google profile", "Match your business listings", "Say yes before it goes live", "Track every call and form", "Test it for every visitor", "Move your old pages over"];
const THEIRS = [1, 5, 11];
const OURS = JOBS.map((_, i) => i).filter((i) => !THEIRS.includes(i));

const REASONS = [
  { t: "One price, in writing", b: "You see it before any work starts. Nothing begins until you say yes." },
  { t: "A real draft on your phone", b: "You open a working site and press the buttons, not a picture of one." },
  { t: "An answer by tomorrow", b: "Write to us and we answer by the next business day." },
  { t: "All of it is yours", b: "Domain, site, words and every inquiry, in your name from day one." },
];

// Fifteen slips of paper, and whose desk they are on. The work slides over to ours when the section arrives.
export function Desks() {
  const still = useStill();
  const desk = useRef<HTMLDivElement>(null);
  const seen = useInView(desk, 0.35, true);
  const [picked, setPicked] = useState<"alone" | "with" | null>(null);
  const alone = picked ? picked === "alone" : !(still || seen);

  return (
    <section id="why" className={`band ${s.section}`}>
      <div className="wrap">
        <div className={s.top}>
          <div className={s.say}>
            <h2 className="t2">Fifteen jobs. You do three.</h2>
            <p className="lead soft">Most of a good website is work nobody warns you about. With us, one team does it, from the first word to the first call.</p>
          </div>
          <ul className={s.short}>{["One price in writing, before any work", "A working draft on your own phone", "An answer by the next business day", "Domain, site and inquiries in your name"].map((x) => <li key={x}><Tick />{x}</li>)}</ul>
          <div className={s.play}>
            <div className={`seg ${s.seg}`} role="group" aria-label="Who does the work">
              <button type="button" aria-pressed={alone} onClick={() => setPicked("alone")}>On your own</button>
              <button type="button" aria-pressed={!alone} onClick={() => setPicked("with")}>With Rebuilth</button>
            </div>
            <div ref={desk} className={s.desk} data-alone={alone}>
              <div className={s.yours} /><div className={s.ours} />
              <h3 className={`t3 ${s.yoursName}`}>Your desk: {alone ? 15 : 3}</h3>
              <h3 className={`t3 ${s.oursName}`}>Our desk: {alone ? 0 : 12}</h3>
              <p className={s.free}>That leaves you free to run your business.</p>
              <ul>
                {JOBS.map((job, i) => {
                  const theirs = THEIRS.includes(i), place = alone ? i : theirs ? THEIRS.indexOf(i) : OURS.indexOf(i);
                  const style = { "--c3": place % 3, "--r3": Math.floor(place / 3), "--c2": place % 2, "--r2": Math.floor(place / 2), "--turn": alone ? `${((i * 37) % 7) - 3}deg` : "0deg", transitionDelay: `${i * 0.035}s` } as CSSProperties;
                  return <li key={job} data-desk={theirs ? "yours" : alone ? "loose" : "ours"} style={style}>{job}</li>;
                })}
              </ul>
            </div>
          </div>
        </div>
        <div className={`four ${s.reasons}`}>{REASONS.map((x) => <div key={x.t}><h3 className="t3">{x.t}</h3><p className="soft">{x.b}</p></div>)}</div>
      </div>
    </section>
  );
}
