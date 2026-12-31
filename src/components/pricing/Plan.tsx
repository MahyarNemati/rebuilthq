"use client";

import { useState } from "react";
import { included, setBrief, useBrief } from "@/lib/brief";
import { EXTRAS, PACKAGES, PRICE } from "@/lib/packages";
import { Tick } from "@/components/site/Icons";
import s from "./Pricing.module.css";

function PackTabs({ label }: { label: string }) {
  const { pack } = useBrief();
  return <div className={`seg seg-wide ${s.tabs}`} role="group" aria-label={label}>{PACKAGES.map((p, i) => <button key={p.name} type="button" aria-pressed={i === pack} onClick={() => setBrief({ pack: i })}>{p.name}</button>)}</div>;
}

// The three packages. Side by side on a wide screen, one at a time on a phone.
export function PackageCards() {
  const { pack } = useBrief();
  return (
    <>
      <div className={s.cardTabs}><PackTabs label="Package" /></div>
      <div className={s.cards}>
        {PACKAGES.map((p, i) => (
          <div key={p.name} data-on={i === pack} className={`${s.card} ${i === 1 ? "on-ink" : "on-white"}`}>
            <h2>{p.name}</h2>
            <p className="soft">{p.fit}</p>
            <p className={s.price}>{PRICE}</p>
            <ul>{p.points.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
            <p className={s.choose}>Choose it if: <span className="soft">{p.choose}</span></p>
            <a className="btn" href="#plan" onClick={() => setBrief({ pack: i, plan: true })}>Build my plan from this</a>
          </div>
        ))}
      </div>
    </>
  );
}

// Switches on the left, the written plan on the right. What they choose goes with them to the booking card.
export function PlanBuilder() {
  const brief = useBrief();
  const [fresh, setFresh] = useState(false); // the paper only animates once they change something
  const { pack, extras } = brief;
  const lines = [
    ...PACKAGES[pack].plan,
    ...EXTRAS.filter((x, i) => included(i, pack) && !x.silent).map((x) => x.line),
    ...EXTRAS.filter((x, i) => extras[i] && !included(i, pack)).map((x) => x.line),
  ];
  return (
    <div className={`on-ink split ${s.builder}`} onClickCapture={() => setFresh(true)}>
      <div>
        <h2 className="t2">Build your plan</h2>
        <p className="lead soft" style={{ margin: "14px 0 26px" }}>Start from a package and add what you need. The paper writes itself.</p>
        <PackTabs label="Start from" />
        <div className={s.switches}>
          {EXTRAS.map((x, i) => {
            const inc = included(i, pack), on = inc || extras[i];
            return (
              <button key={x.name} type="button" role="switch" aria-checked={on} disabled={inc} onClick={() => setBrief({ extras: extras.map((v, n) => (n === i ? !v : v)), plan: true })}>
                <span className={s.track} aria-hidden="true"><span /></span><span>{x.name}</span><span>{inc ? "Included" : on ? "Added" : "Add"}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className={s.desk}>
        <div className={`on-white ${s.paper}`} data-fresh={fresh}>
          <p className="soft">Your plan</p>
          <h3>{PACKAGES[pack].name}</h3>
          <ul aria-live="polite">{lines.map((x) => <li key={x}><Tick size={20} />{x}</li>)}</ul>
          <p className={s.total}><span>One price</span><span>In writing, after the call</span></p>
          <a className="btn" href="#book" onClick={() => setBrief({ plan: true })}>Bring this to a call</a>
        </div>
      </div>
    </div>
  );
}
