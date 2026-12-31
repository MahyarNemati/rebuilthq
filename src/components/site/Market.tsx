"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AppDemo } from "@/apps";
import { aNoun, byKey, type IndustryKey } from "@/lib/industries";
import { setMarket, useMarket } from "@/lib/market";
import { AuditTool } from "./AuditTool";
import { BookBand } from "./Blocks";
import { PhoneFrame } from "./Frames";

// The parts of the homepage that follow the market chosen in the hero sentence.

export function MarketBefore() {
  const i = byKey[useMarket().key];
  return (
    <section className="band band-top">
      <div className="wrap">
        <div className="grid12 sec-head">
          <h2 className="t2 c7">{i.before.title}</h2>
          <p className="copy c5">Every page we build for {aNoun(i.noun)} starts here, with the person on the other side of the screen. <Link className="link" href={`/${i.slug}`}>See the full plan</Link></p>
        </div>
        <div className="facts facts-4">{i.before.items.map((x) => <div key={x.t}><h3 className="t3">{x.t}</h3><p className="copy">{x.b}</p></div>)}</div>
      </div>
    </section>
  );
}

export function MarketApp() {
  const { key } = useMarket();
  const i = byKey[key];
  return (
    <section className="band demo-band">
      <div className="wrap grid12 demo-grid">
        <div className="c6 demo-phone"><PhoneFrame label={`Example app for ${aNoun(i.noun)}`}><AppDemo key={key} id={key} /></PhoneFrame></div>
        <div className="c6 demo-text">
          <h2 className="t2">{i.app.title}</h2>
          <p className="lead">{i.app.body}</p>
          <ul className="plain-list">{i.app.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p><strong>Concept project.</strong> Press anything, it works.</p>
        </div>
      </div>
    </section>
  );
}

export function MarketAudit() {
  const { key } = useMarket();
  return <AuditTool preset={key} />;
}

export function MarketBook() {
  return <BookBand industry={useMarket().key} />;
}

// Placed on an industry page, so the homepage opens on that market afterwards.
export function RememberMarket({ id, name = "" }: { id?: IndustryKey; name?: string }) {
  useEffect(() => setMarket({ ...(id ? { key: id, byHand: true } : {}), ...(name ? { name } : {}) }), [id, name]);
  return null;
}
