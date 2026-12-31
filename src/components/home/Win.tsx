"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useTrade } from "@/lib/market";
import { useStill } from "@/lib/still";
import { Chevron, Lens, Phone } from "@/components/site/Icons";
import { TradePick } from "@/components/site/TradeFields";
import { centerOf, slideTo } from "./deck";
import s from "./Win.module.css";

// What customers type, the page that answers and what it wins. On a wide screen the searches are a list beside one card.
// On a phone the same cards are swiped.
export function Win() {
  const { key, words, industry } = useTrade();
  const still = useStill();
  const deck = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState({ key, at: 0 });
  const at = picked.key === key ? picked.at : 0; // another trade starts from its first search
  const rows = industry.searches.rows;
  const pick = (n: number) => { if (n !== at || picked.key !== key) setPicked({ key, at: n }); };

  return (
    <section id="win" className="band">
      <div className="wrap">
        <div className="head2"><h2 className="t2">How {words.all} win the call</h2><p className="lead soft">{industry.sub}</p></div>
      </div>
      <div className={`wrap ${s.split}`}>
        <div className={s.list}>
          <h3 className="t3">What a {words.customer} types</h3>
          {rows.map((r, i) => (
            <button key={r.q} type="button" aria-pressed={i === at} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>
              <span aria-hidden="true">{r.q}</span><span>{r.q}</span>
            </button>
          ))}
        </div>
        <div key={key} ref={deck} className={s.deck} role="group" tabIndex={0} aria-label="Searches and the page that answers each one" onScroll={(e) => pick(centerOf(e.currentTarget))}>
          {rows.map((r, i) => (
            <div key={r.q} className={s.card} data-on={i === at}>
              <p className={s.search}><Lens />{r.q}</p>
              <div className={s.page}>
                <p className="soft">The page we build for it</p>
                <p className={s.name}>{r.page}</p>
                <p className={s.job}>{r.job}.</p>
                <span className={s.call}><Phone size={18} />Call us now</span>
              </div>
              <p className={s.wins}>What it wins you<strong>{r.win}</strong></p>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap">
        <div className={s.steer}>
          <span aria-live="polite">{at + 1} of {rows.length}</span>
          <button type="button" className="btn btn-line btn-round" aria-label="Previous search" disabled={at === 0} onClick={() => slideTo(deck.current, at - 1, still)}><Chevron back /></button>
          <button type="button" className="btn btn-line btn-round" aria-label="Next search" disabled={at === rows.length - 1} onClick={() => slideTo(deck.current, at + 1, still)}><Chevron /></button>
        </div>
        <div className={s.more}><Link className="btn" href={`/${industry.slug}`}>Everything we do for {words.all}</Link><TradePick label="Show this section for another trade" /></div>
      </div>
    </section>
  );
}
