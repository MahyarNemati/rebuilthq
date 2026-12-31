"use client";

import Link from "next/link";
import type { IndustryKey } from "@/lib/industries";
import { useTrade } from "@/lib/market";
import { WORDS } from "@/lib/words";
import { Shot } from "@/components/site/Shot";
import { fitTo, TradeWord } from "@/components/site/TradeFields";
import s from "./Trade.module.css";

export function TradeHero({ id, sub }: { id: IndustryKey; sub: string }) {
  const { typed } = useTrade();
  const name = typed || undefined;
  return (
    <section className="on-blue">
      <div className={`wrap ${s.hero}`}>
        <div>
          <h1 className={s.title} style={fitTo(id, 1)} aria-label={`What we do for every ${WORDS[id].who}`}>What we do for every <TradeWord id={id} /></h1>
          <p className="lead soft">{sub}</p>
          <div className="pair"><Link className="btn btn-big" href={`/book?industry=${id}`}>Book a free call</Link><a className="btn btn-line btn-big" href="#check">Check my website</a></div>
        </div>
        <div className={s.shots}>
          <div className={s.big}><Shot id={id} name={name} view="desk" sizes="(min-width: 1000px) 50vw, 92vw" eager /></div>
          <div className={s.small}><div><Shot id={id} name={name} view="phone" sizes="(min-width: 1000px) 180px, 28vw" eager alt="The same website on a phone" /></div></div>
        </div>
      </div>
    </section>
  );
}
