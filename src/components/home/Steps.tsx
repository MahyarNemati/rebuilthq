"use client";

import { useEffect, useRef, useState } from "react";
import { briefLines, THEMES, useBrief } from "@/lib/brief";
import { useTrade } from "@/lib/market";
import { useInView, useStill } from "@/lib/still";
import { Phone, Tick } from "@/components/site/Icons";
import { Shot } from "@/components/site/Shot";
import s from "./Steps.module.css";

const STEPS = [
  { tab: "Call", t: "The call", when: "Thirty minutes, free", you: "Tell us about your customers and the work you want more of. Send sites you like, if you have any.", we: "Ask what your site is failing to do, then tell you honestly whether to repair it or rebuild it." },
  { tab: "Plan", t: "The plan", when: "One price, in writing", you: "Read it, change it, then say yes or no.", we: "List every page, every feature and one price. Nothing starts before your yes." },
  { tab: "Draft", t: "The draft", when: "On your own phone", you: "Open a real site, not a picture of one, and mark what's wrong.", we: "Write it, design it, build it, then change what you marked." },
  { tab: "Launch", t: "The launch", when: "Usually within a few weeks", you: "Answer the phone.", we: "Connect your domain, set up your Google Business Profile, test every form and track every call." },
];
const HOLD = 5200; // how long each step stays up while they move by themselves

// What the client is holding after each step. Moves on by itself until a step is pressed.
export function Steps() {
  const still = useStill();
  const area = useRef<HTMLDivElement>(null);
  const seen = useInView(area, 0.4);
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const auto = seen && !held && !still;
  const pick = (n: number) => { setHeld(true); setOn(n); };

  useEffect(() => {
    if (!auto) return;
    const beat = setInterval(() => setOn((n) => (n + 1) % STEPS.length), HOLD);
    return () => clearInterval(beat);
  }, [auto]);

  return (
    <section id="steps" className="band">
      <div className="wrap">
        <h2 className="t2">What you&apos;ll have in your hands at each step</h2>
        <div ref={area} className={s.split}>
          <div>
            <div className={`seg seg-wide ${s.tabs}`} role="group" aria-label="Step">{STEPS.map((x, i) => <button key={x.t} type="button" aria-pressed={i === on} onClick={() => pick(i)}>{x.tab}</button>)}</div>
            <ol className={s.list}>
              {STEPS.map((x, i) => (
                <li key={x.t} data-on={i === on}>
                  <button type="button" aria-expanded={i === on} onClick={() => pick(i)}><strong>{x.t}</strong><span>{x.when}</span></button>
                  <div className={s.fold} inert={i !== on}><div><div className={s.who}><p><b>You</b> <span className="soft">{x.you}</span></p><p><b>We</b> <span className="soft">{x.we}</span></p></div></div></div>
                  {i === on && <span key={String(auto)} className={s.bar} data-run={auto} style={{ animationDuration: `${HOLD}ms` }} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
          <div className={s.scene}><Scene at={on} /></div>
        </div>
      </div>
    </section>
  );
}

function Scene({ at }: { at: number }) {
  const { key, typed, shown, industry } = useTrade();
  const brief = useBrief();
  const rows = industry.searches.rows, name = typed || undefined;
  const likes = brief.likes.filter((x) => x.trim()).length;

  if (at === 0)
    return (
      <div key="call" className={s.notes}>
        <h3>Notes from the call</h3>
        {[
          ["Business", shown], ["Wants more", rows[0].win], ["Site today", "No prices, no way to book"],
          ["Sites they like", likes ? briefLines(brief, "they").find((x) => x.startsWith("Sites"))!.replace("Sites they like: ", "") : "Two links, for the calm layout"], ["Colours", THEMES[brief.theme].name],
        ].map(([t, b], i) => <p key={t}><span>{t}</span><b style={{ animationDelay: `${0.15 + i * 0.28}s` }}>{b}</b></p>)}
      </div>
    );
  if (at === 1)
    return (
      <div key="plan" className={s.plan}>
        <h3>The plan for {shown}</h3>
        <ul>{rows.map((r, i) => <li key={r.page} style={{ animationDelay: `${0.15 + i * 0.12}s` }}><Tick size={18} />{r.page}</li>)}</ul>
        <p className={s.price}><span>One price</span><span>In writing</span></p>
        <svg viewBox="0 0 180 50" width="150" height="42" aria-hidden="true"><path pathLength="1" d="M6 34c10-30 20-30 18-6s-8 12 4-6 14-8 10 6 8 8 16-6 12-6 8 6 12 4 22-12 22 0 60-2" /></svg>
        <span className={s.stamp}>Approved</span>
      </div>
    );
  if (at === 2)
    return (
      <div key="draft" className={s.draft}>
        <div><div><Shot id={key} name={name} view="phone" sizes="250px" /></div></div>
        <p>Can this be bigger?</p><p>Done. Have a look.</p>
      </div>
    );
  return (
    <div key="launch" className={s.launch}>
      <div className={s.live}><Shot id={key} name={name} view="desk" sizes="480px" /></div>
      <div className={s.ringing}><span aria-hidden="true"><Phone size={22} /></span><p>Call from your website<strong>{rows[0].win}</strong></p></div>
    </div>
  );
}
