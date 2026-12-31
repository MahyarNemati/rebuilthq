"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { byKey, CONCEPTS } from "@/lib/industries";
import { useMarket } from "@/lib/market";
import s from "./Timeline.module.css";

const STEPS = [
  { t: "A call", when: "Thirty minutes, free", b: "You talk about your customers and the jobs you want more of. We ask what your current site is failing to do." },
  { t: "A written plan", when: "One price, on paper", b: "Every page, every feature and one price. Nothing starts until you say yes to it." },
  { t: "A working draft", when: "On your own phone", b: "You open a real site, not a picture of one. Tell us what's wrong and we change it." },
  { t: "Launch", when: "Usually within a few weeks", b: "We connect your domain, set up your Google Business Profile, test every form and turn on tracking for calls and messages." },
];
const END = STEPS.length;
const PACE = 5200; // milliseconds a step takes when it plays by itself
const CHECKS = ["Domain connected", "Google profile set up", "Every form tested", "Call tracking on"];
const VOICE = Array.from({ length: 36 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7) + Math.sin(i * 0.61)) * 36));

const at = (n: number) => ({ "--at": n }) as CSSProperties;

// One project, from the first call to the first inquiry, on a line you can drag. The position is a single
// number, --p, that runs from 0 to 4. The drawings are pure CSS on top of it, so they play backwards too.
// What gets written, planned, drafted and launched is the visitor's own market.
export function Timeline({ title }: { title: string }) {
  const { key, name } = useMarket();
  const rows = byKey[key].searches.rows;
  const who = name.trim() || CONCEPTS[key].name;
  const site = `${who.toLowerCase().normalize("NFKD").replace(/&/g, "and").replace(/[^a-z0-9]/g, "").slice(0, 22) || "yourbusiness"}.example`;

  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const p = useRef(0);
  const until = useRef(END);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  const move = useCallback((next: number) => {
    const v = Math.max(0, Math.min(END, next));
    p.current = v;
    root.current?.style.setProperty("--p", v.toFixed(4));
    if (range.current) range.current.value = String(v);
    if (clock.current) {
      const sec = Math.round(Math.min(1, v) * 1800);
      clock.current.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
    }
    setStep(Math.min(END - 1, Math.floor(v)));
    setEnded(v >= END);
  }, []);

  // It plays once, the first time someone reaches it. After that it only moves when asked.
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    move(0);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (p.current === 0) setPlaying(true);
    }, { threshold: 0.45 });
    seen.observe(el);
    return () => seen.disconnect();
  }, [move]);

  useEffect(() => {
    if (!playing) return;
    let last = 0, id = 0;
    const tick = (now: number) => {
      if (last) move(Math.min(until.current, p.current + Math.min(now - last, 64) / PACE));
      last = now;
      if (p.current >= until.current) setPlaying(false);
      else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, move]);

  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (n: number) => { // play one step, then wait
    const stop = n === END - 1 ? END : n + 0.999;
    if (still()) return move(stop);
    until.current = stop;
    move(n);
    setPlaying(true);
  };
  const toggle = () => {
    if (playing) return setPlaying(false);
    until.current = END;
    if (still()) return move(ended ? 0.999 : Math.min(END, Math.floor(p.current) + 1.999));
    if (p.current >= END) move(0);
    setPlaying(true);
  };
  const drag = (v: number) => { setPlaying(false); move(v); };
  const keys = (e: KeyboardEvent) => {
    const by = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25 }[e.key];
    if (!by) return;
    e.preventDefault();
    drag(p.current + by);
  };

  return (
    <section className="band band-top">
      <div className="wrap" ref={root} data-step={step} style={{ "--p": 0.999 } as CSSProperties}>
        <div className={s.head}>
          <h2 className="t2">{title}</h2>
          <button type="button" className={s.play} data-playing={playing || undefined} onClick={toggle}>{playing ? "Pause" : ended ? "Play again" : "Play"}</button>
        </div>

        <div className={s.rail}>
          <div className={s.line} aria-hidden="true"><i /><b /></div>
          <input ref={range} type="range" min={0} max={END} step={0.01} defaultValue={0} onChange={(e) => drag(Number(e.target.value))} onKeyDown={keys} aria-label="Move through the project" aria-valuetext={STEPS[step].t} />
          <span className={s.knob} aria-hidden="true" />
          <ol className={s.stops}>
            {STEPS.map((x, n) => (
              <li key={x.t}><button type="button" onClick={() => show(n)} aria-current={n === step ? "step" : undefined} data-past={n < step || undefined}>{x.t}</button></li>
            ))}
          </ol>
        </div>

        <div className={s.view}>
          <ol className={s.words}>
            {STEPS.map((x, n) => <li key={x.t} data-on={n === step || undefined}><h3>{x.t}</h3><p className={s.when}>{x.when}</p><p className="copy">{x.b}</p></li>)}
          </ol>

          <div className={s.stage} aria-hidden="true">
            <div className={s.sheet}>
              <div className={`${s.scene} ${s.call}`}>
                <div className={s.caller}><svg viewBox="0 0 24 24"><path d="M6.6 3.5 9.4 4l1.2 4.2-2 1.7a13 13 0 0 0 5.5 5.5l1.7-2 4.2 1.2.5 2.8c.2 1.4-.8 2.6-2.2 2.6C10.4 20 4 13.6 4 5.7 4 4.3 5.2 3.3 6.6 3.5Z" /></svg><strong>{who}</strong><span ref={clock}>30:00</span></div>
                <div className={s.voice}>{VOICE.map((h, i) => <i key={i} style={{ height: `${h}%`, "--at": i / VOICE.length } as CSSProperties} />)}</div>
                <p className={s.small}>What you want more of</p>
                <ul>{rows.slice(0, 3).map((r, i) => <li key={r.win} style={at(0.2 + i * 0.24)}><span>{r.win}</span></li>)}</ul>
              </div>

              <div className={`${s.scene} ${s.plan}`}>
                <p className={s.planTitle}>The plan for {who}</p>
                <ul>{rows.map((r, i) => <li key={r.page} className={s.in} style={at(0.04 + i * 0.1)}><span>{r.page}</span><i /></li>)}</ul>
                <p className={`${s.price} ${s.in}`} style={at(0.56)}><span>One price</span><span>Agreed first</span></p>
                <div className={s.sign}><svg viewBox="0 0 150 44"><path pathLength={1} d="M6 32C16 4 26 2 22 22S10 42 18 34 36 14 40 18 30 36 40 32 52 16 54 20 48 34 58 30 72 12 76 16 66 34 78 30 96 18 104 20 116 28 144 14" /></svg><span>Your yes</span></div>
              </div>

              <div className={`${s.scene} ${s.draft}`}>
                <div className={s.mini}>
                  <p className={s.miniName}>{who}</p>
                  <p className={s.miniHead}>{rows[0].page}</p>
                  <p className={s.miniCall}>Call us now</p>
                  <ul>{rows.slice(1, 5).map((r, i) => <li key={r.page} style={at(0.1 + i * 0.06)}>{r.page}</li>)}</ul>
                </div>
              </div>

              <div className={`${s.scene} ${s.live}`}>
                <div className={s.bar}><i /><span><em>{site}</em></span></div>
                <div className={s.page}>
                  <p className={s.liveName}>{who}</p>
                  <p className={s.liveHead}>{rows[0].page}</p>
                  <p className={s.liveCall}>Call us now</p>
                  <ul>{rows.slice(1, 4).map((r) => <li key={r.page}>{r.page}</li>)}</ul>
                </div>
              </div>
            </div>

            <p className={`${s.note} ${s.ask}`}>Can the call button be bigger?</p>
            <p className={`${s.note} ${s.done}`}>Done. Have another look.</p>
            <ul className={s.checks}>{CHECKS.map((c, i) => <li key={c} style={at(0.24 + i * 0.12)}><i />{c}</li>)}</ul>
            <p className={s.ping}><span>New inquiry</span>{rows[0].win}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
