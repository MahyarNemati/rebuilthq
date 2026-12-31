"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useTrade } from "@/lib/market";
import { useInView, useStill } from "@/lib/still";
import { Lens, Phone, Play } from "@/components/site/Icons";
import { Shot } from "@/components/site/Shot";
import { fitTo, NameField, TradeWord } from "@/components/site/TradeFields";
import s from "./Hero.module.css";

type Scene = { row: number; side: "old" | "new"; call: "asleep" | "ringing" | "answered" };

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// One loop of the demo, in milliseconds: the old site comes back, a search is typed, the blade rebuilds the site, the phone rings.
const LOOP = { back: 700, typeFrom: 300, typeTo: 2100, cutFrom: 2700, cutTo: 4300, end: 13000 };

// The opening. The blade's position is one number from 0 (their old site) to 1 (the new one), kept in the --p custom property.
export function Hero() {
  const { key, typed, shown, words, industry } = useTrade();
  const still = useStill();
  const [wants, setWants] = useState<boolean | null>(null); // null until they press play or pause
  const [scene, setScene] = useState<Scene>({ row: 0, side: "new", call: "ringing" });
  const play = wants ?? !still;
  const stage = useRef<HTMLDivElement>(null), range = useRef<HTMLInputElement>(null);
  const at = useRef(1), glide = useRef(0), lastKey = useRef(key), visible = useRef(true);
  const inView = useInView(stage, 0);
  useEffect(() => { visible.current = inView; }, [inView]);

  // Some rows are won without a phone call, so the phone never announces those.
  const rows = industry.searches.rows.filter((r) => !/no phone|without a call|app fee/.test(r.win));
  const row = rows[scene.row % rows.length];

  const put = (p: number) => {
    at.current = p;
    stage.current?.style.setProperty("--p", p.toFixed(4));
    if (range.current) range.current.value = String(Math.round(p * 1000));
  };
  const type = (q: number) => stage.current?.style.setProperty("--q", q.toFixed(3));

  useEffect(() => {
    const changed = lastKey.current !== key;
    lastKey.current = key;
    if (!play) return;
    cancelAnimationFrame(glide.current);
    // A new trade skips the slow part and goes straight to the rebuild.
    let t = changed ? LOOP.cutFrom - 600 : 0, last = 0, from = changed ? 0 : at.current, side = "", call = "", raf = 0;
    const show = (next: Partial<Scene>) => {
      if (next.side === side && next.call === call) return;
      side = next.side ?? side; call = next.call ?? call;
      setScene((x) => ({ ...x, ...next }));
    };
    if (changed) put(0);
    const frame = (now: number) => {
      if (last && visible.current) t += Math.min(now - last, 64);
      last = now;
      if (t >= LOOP.end) { t = 0; from = 1; setScene((x) => ({ ...x, row: x.row + 1, call: "asleep" })); }
      put(t < LOOP.back ? from * (1 - ease(t / LOOP.back)) : ease(Math.max(0, Math.min(1, (t - LOOP.cutFrom) / (LOOP.cutTo - LOOP.cutFrom)))));
      type(Math.max(0, Math.min(1, (t - LOOP.typeFrom) / (LOOP.typeTo - LOOP.typeFrom))));
      show({ side: t > (LOOP.cutFrom + LOOP.cutTo) / 2 ? "new" : "old", call: t >= LOOP.cutTo ? "ringing" : "asleep" });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); type(1); };
  }, [play, key]);
  useEffect(() => () => cancelAnimationFrame(glide.current), []);

  function slideTo(to: 0 | 1) {
    setWants(false);
    cancelAnimationFrame(glide.current);
    setScene((x) => ({ ...x, side: to ? "new" : "old", call: to ? "ringing" : "asleep" }));
    if (still) return put(to);
    const from = at.current;
    let start = 0;
    const move = (now: number) => {
      start = start || now;
      const k = Math.min(1, (now - start) / 1000);
      put(from + (to - from) * ease(k));
      if (k < 1) glide.current = requestAnimationFrame(move);
    };
    glide.current = requestAnimationFrame(move);
  }

  function drag(value: string) {
    const p = Number(value) / 1000;
    setWants(false);
    cancelAnimationFrame(glide.current);
    put(p);
    setScene((x) => ({ ...x, side: p > 0.5 ? "new" : "old", call: p > 0.45 ? (x.call === "answered" ? "answered" : "ringing") : "asleep" }));
  }

  function rebuild(e: FormEvent) {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
    stage.current?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
    if (still) { put(1); return; }
    put(0);
    slideTo(1);
  }

  return (
    <section className={`on-blue ${s.hero}`}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.text}>
          <h1 className={s.title} style={fitTo(key, 0)} aria-label={`Be the ${words.who} they call first.`}>Be the <br className={s.brPhone} /><TradeWord /> <br />they call first.</h1>
          <p className={s.sub}>We write, design and build a website that answers the question your {words.customer} is really asking. So they call you, not the next name on the list.</p>
          <div className={s.buttons}><Link className="btn btn-big" href="/book">Book a free call</Link><Link className="btn btn-line btn-big" href="/pricing">See pricing</Link></div>
        </div>

        <div className={s.controls}>
          <div className="seg" role="group" aria-label="Compare the old and new website">
            <button type="button" aria-pressed={scene.side === "old"} onClick={() => slideTo(0)}>Before</button>
            <button type="button" aria-pressed={scene.side === "new"} onClick={() => slideTo(1)}>After</button>
          </div>
          <button type="button" className="btn btn-line btn-round" aria-label={play ? "Pause the demo" : "Play the demo"} onClick={() => setWants(!play)}><Play on={play} /></button>
        </div>

        <div className={s.scene}>
          <div ref={stage} className={`on-white ${s.stage}`} style={{ "--p": 1, "--q": 1 } as CSSProperties}>
            <div className={s.search}><p><Lens /><span className={s.query}>{row.q}</span><span className={s.caret} aria-hidden="true" /></p></div>
            <div className={s.view}>
              <OldSite name={shown} who={words.who} />
              <div className={s.fresh}><Shot id={key} name={typed || undefined} view="both" sizes="(min-width: 1000px) 80vw, 420px" eager /></div>
              <div className={s.blade} aria-hidden="true" />
              <input ref={range} className={s.range} type="range" min="0" max="1000" defaultValue="1000" aria-label="Drag to compare the old website with the rebuilt one" onChange={(e) => drag(e.target.value)} />
              <div className={s.grip} aria-hidden="true"><svg width="28" height="16" viewBox="0 0 28 16"><path d="M8 2 2 8l6 6M20 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            </div>
          </div>

          <div className={s.phone} data-call={scene.call}>
            <div className={s.body}>
              <p className={s.owner}>Your phone</p>
              {scene.call === "asleep" && <p className={s.quiet}>No calls yet</p>}
              {scene.call === "ringing" && (
                <>
                  <div className={s.ring}>
                    <span className={s.icon} aria-hidden="true"><Phone size={40} /></span>
                    <p><span className={s.from}>Call from your website</span><strong>{row.win}</strong></p>
                  </div>
                  <button type="button" className={`btn ${s.answer}`} onClick={() => { setWants(false); setScene((x) => ({ ...x, side: "new", call: "answered" })); put(1); }}>Answer</button>
                </>
              )}
              {scene.call === "answered" && (
                <>
                  <p className={s.says}>“Hi. I searched {row.q} and your page came up. Can you help?”</p>
                  <div className={s.after}><Link className="btn" href="/book">Get these calls</Link><button type="button" className="btn btn-line" onClick={() => setScene((x) => ({ ...x, call: "ringing" }))}>Hang up</button></div>
                </>
              )}
            </div>
          </div>
        </div>

        <form className={`on-white ${s.form}`} onSubmit={rebuild}>
          <NameField label="Put your business name on it" />
          <button className={`btn ${s.rebuild}`}>Rebuild my website</button>
          <p className="small">Concept project. Change the trade in the headline and the page follows.</p>
        </form>
      </div>
    </section>
  );
}

// The site they have now. Drawn plainly on purpose, and never read out.
function OldSite({ name, who }: { name: string; who: string }) {
  return (
    <div className={s.old} aria-hidden="true">
      <div className={s.oldTop}><strong>{name}</strong><span>Home &nbsp; About Us &nbsp; Our Services &nbsp; Gallery &nbsp; Links &nbsp; Contact Us</span></div>
      <div className={s.oldRow}>
        <div className={s.oldPhoto}>Photo coming soon</div>
        <div className={s.oldText}><b>Welcome to our website!</b><span>We are a full service {who} proud to offer quality service at a competitive price. Your satisfaction is our number one priority.</span><span>Please fill out the form on our contact page and someone will get back to you within 3 to 5 business days.</span><i>Click here to learn more</i></div>
      </div>
      <div className={s.oldRow}><div /><div /><div /></div>
    </div>
  );
}
