"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { NAME_FONTS } from "@/lib/nameFonts";
import { useInView, useStill } from "@/lib/still";
import { Chevron, Phone } from "@/components/site/Icons";
import s from "./Layers.module.css";

const LAYERS = [
  { t: "Words your customer uses", b: "We interview you for about an hour, then write every page the way your customers talk. You correct what we got wrong.", depth: 1 },
  { t: "A design nobody else has", b: "Drawn from an empty page for your business. The eleven example sites share nothing but the people who made them.", depth: 0 },
  { t: "One tool that earns its place", b: "Here it's a question that gives an answer. Elsewhere it's a price guide or a planting plan. One useful thing beats ten sections about your values.", depth: 2 },
  { t: "A way to reach you, everywhere", b: "Calls, forms and bookings go straight to your phone. Each one is tracked, so you know which page brought it.", depth: 3 },
  { t: "The part Google reads", b: "One clear page for each service, business details that match everywhere and a complete Google Business Profile.", depth: -1 },
];

// A law firm's website, pulled apart into the five jobs behind it.
export function Layers() {
  const still = useStill();
  const box = useRef<HTMLDivElement>(null), tilt = useRef<HTMLDivElement>(null);
  const seen = useInView(box, 0.45, true);
  const [joined, setJoined] = useState<boolean | null>(null); // null until they press the button
  const [on, setOn] = useState(-1);
  const apart = joined === null ? still || seen : !joined;

  const open = (n: number) => { setJoined(false); setOn(n); };
  const at = (i: number) => ({
    "--z": apart ? LAYERS[i].depth - 1 + (on === i ? 0.35 : 0) : LAYERS[i].depth * 0.02,
    opacity: !apart || on < 0 || on === i ? 1 : 0.16,
  }) as CSSProperties;

  function lean(e: PointerEvent<HTMLDivElement>) {
    if (still || e.pointerType !== "mouse" || !tilt.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    tilt.current.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 12}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 10}deg)`;
  }

  return (
    <section id="inside" className={`band on-ink ${s.section}`}>
      <div className={`wrap ${s.split}`}>
        <div>
          <h2 className="t2">A site that wins is five jobs, not one</h2>
          <p className="lead soft" style={{ marginTop: 16 }}>This is a law firm&apos;s website, taken apart.<span className={s.wide}> Press a layer to see what it does.</span></p>
          <div className={s.list}>
            {LAYERS.map((x, i) => (
              <div key={x.t}>
                <button type="button" aria-expanded={on === i} onClick={() => open(on === i ? -1 : i)}>{x.t}</button>
                {on === i && <p className="soft">{x.b}</p>}
              </div>
            ))}
          </div>
          <button type="button" className={`btn btn-line ${s.wide}`} style={{ marginTop: 26 }} onClick={() => { setJoined(apart); setOn(-1); }}>{apart ? "Put it back together" : "Take it apart"}</button>
        </div>

        <div className={s.show}>
          <div ref={box} className={s.stage} role="img" aria-label="A law firm website separated into five layers: what Google reads, the design, the words, the tool and the ways to reach the firm" onPointerMove={lean} onPointerLeave={() => { if (tilt.current) tilt.current.style.transform = "none"; }}>
            <div className={s.box}><div ref={tilt} className={s.tilt}><div className={s.stack} data-apart={apart} style={{ "--serif": NAME_FONTS.law.fontFamily } as CSSProperties}>
              <div className={`${s.layer} ${s.google}`} style={at(4)}>
                <span className={s.ask}>what to do after a car accident</span>
                <span className={s.url}>haldenosei.example</span><span className={s.link}>Hurt in a car accident? What to do first</span><span className={s.snip}>The first three steps, what to bring and how fees work.</span>
                <span className={s.facts}><span>Name and address match</span><span>Hours match</span><span>A page per service</span></span>
              </div>
              <div className={`${s.layer} ${s.design}`} style={at(1)}><span /><span /><span /></div>
              <div className={`${s.layer} ${s.words}`} style={at(0)}>
                <b>Halden &amp; Osei</b><strong>What<br />happened?</strong>
                <span>{["I was hurt in an accident", "My marriage is ending", "Someone in my family died", "I was arrested"].map((x) => <span key={x}>{x}</span>)}</span>
              </div>
              <div className={`${s.layer} ${s.tool}`} style={at(2)}><span><b>What to do first</b><span>1. See a doctor today.</span><span>2. Write down what happened.</span><span>3. Keep every receipt.</span></span></div>
              <div className={`${s.layer} ${s.reach}`} style={at(3)}><b>Talk to a lawyer about this</b><span><Phone size={16} />New call from your website</span></div>
            </div></div></div>
          </div>

          <div className={s.steer}>
            <span>{on < 0 ? "All five" : `${on + 1} of 5`}</span>
            <button type="button" className="btn btn-line btn-round" aria-label="Previous layer" onClick={() => open(on < 0 ? 4 : on - 1)}><Chevron back /></button>
            <button type="button" className="btn btn-line btn-round" aria-label="Next layer" onClick={() => open(on === 4 ? -1 : on + 1)}><Chevron /></button>
          </div>
          <div className={s.now} aria-live="polite">
            <h3 className="t3">{on < 0 ? "Five jobs, stacked" : LAYERS[on].t}</h3>
            <p className="soft">{on < 0 ? "Tap through the layers to see what each one does." : LAYERS[on].b}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
