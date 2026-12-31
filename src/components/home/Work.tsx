"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CONCEPTS, INDUSTRIES, type IndustryKey } from "@/lib/industries";
import { setMarket, useTrade } from "@/lib/market";
import { useStill } from "@/lib/still";
import { WORDS } from "@/lib/words";
import { Chevron } from "@/components/site/Icons";
import { Shot } from "@/components/site/Shot";
import { centerOf, slideTo } from "./deck";
import s from "./Work.module.css";

const KEYS = INDUSTRIES.map((i) => i.key), COUNT = KEYS.length;

// The eleven example sites. A fan of browser windows on a wide screen, a row of phones to swipe on a small one.
export function Work() {
  const { key, typed } = useTrade();
  const still = useStill();
  const row = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<{ key: IndustryKey; at: number }>({ key, at: KEYS.indexOf(key) });
  const at = picked.key === key ? picked.at : KEYS.indexOf(key); // a new trade brings its own example forward
  const id = KEYS[at], all = WORDS[id].all;

  const swiped = () => Boolean(row.current && getComputedStyle(row.current).display === "flex"); // the phone layout
  function show(n: number) {
    const to = (n + COUNT) % COUNT;
    if (swiped()) slideTo(row.current, to, still || Math.abs(to - at) > 2);
    else setPicked({ key, at: to });
  }
  useEffect(() => { if (swiped()) slideTo(row.current, KEYS.indexOf(key), true); }, [key]);

  return (
    <section id="work" className={`band ${s.section}`}>
      <div className="wrap head2">
        <h2 className="t2">Eleven trades. No two sites alike.</h2>
        <p className="lead soft">We designed and built each of these to show what we&apos;d make for that trade. They&apos;re concept projects, and every one works.</p>
      </div>
      <div ref={row} className={s.row} role="group" aria-label="Example sites" onScroll={(e) => { if (swiped()) { const n = centerOf(e.currentTarget); if (n !== at) setPicked({ key, at: n }); } }}>
        {KEYS.map((k, i) => {
          let d = i - at;
          if (d > COUNT / 2) d -= COUNT;
          if (d < -COUNT / 2) d += COUNT;
          const far = Math.abs(d);
          const style = { "--x": `${d === 0 ? 0 : Math.sign(d) * (54 + far * 22)}%`, "--s": far === 0 ? 1 : far === 1 ? 0.74 : 0.56, "--o": far > 2 ? 0 : far === 2 ? 0.55 : 1, zIndex: 10 - far } as CSSProperties;
          return (
            <button key={k} type="button" className={s.site} style={style} data-far={far > 2} aria-label={`${CONCEPTS[k].name}, ${INDUSTRIES[i].name.toLowerCase()}`} aria-pressed={d === 0} onClick={() => show(i)}>
              <span className={s.glass}><Shot id={k} name={k === key && typed ? typed : undefined} view="both" sizes="(min-width: 1000px) 55vw, 270px" /></span>
            </button>
          );
        })}
      </div>
      <div className={`wrap ${s.about}`}>
        <button type="button" className="btn btn-line btn-round" aria-label="Previous site" onClick={() => show(at - 1)}><Chevron back /></button>
        <div aria-live="polite"><h3 className="t3">{CONCEPTS[id].name}</h3><p className="soft">{CONCEPTS[id].what}<span> {CONCEPTS[id].why}</span></p></div>
        <button type="button" className="btn btn-line btn-round" aria-label="Next site" onClick={() => show(at + 1)}><Chevron /></button>
      </div>
      <div className={`wrap ${s.next}`}>
        <Link className="btn" href={`/live/${id}`}>Open this site and use it</Link>
        <a className="btn btn-line" href="#win" onClick={() => setMarket({ key: id, byHand: true })}>How we win work for {all}</a>
      </div>
    </section>
  );
}
