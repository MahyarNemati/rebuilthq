"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useState, type CSSProperties } from "react";
import { Concept, loadConcept } from "@/concepts";
import { aNoun, byKey, CONCEPTS, INDUSTRIES, plural, type Industry, type IndustryKey } from "@/lib/industries";
import { guessMarket, setMarket, useMarket } from "@/lib/market";
import { BrowserFrame, PhoneFrame } from "./Frames";
import s from "./Studio.module.css";

const address = (name: string) => `${name.toLowerCase().normalize("NFKD").replace(/&/g, "and").replace(/[^a-z0-9]/g, "").slice(0, 28) || "yourbusiness"}.example`;

const TYPE = 34;   // milliseconds for each typed letter of a search
const READ = 5200; // how long a search stays up once it has been typed

// The homepage signature. One sentence says who the visitor is, and everything under it is rebuilt
// for that market: how its customers search, the page that answers, the work it wins, and a working site.
export function Studio() {
  const { key, name, byHand } = useMarket();
  const [changed, setChanged] = useState(0);
  const typed = useDeferredValue(name.trim());
  const i = byKey[key];
  const concept = CONCEPTS[key];
  const shown = typed || concept.name;
  const label = `Example website for ${shown}`;

  // Fetch the other five quietly once the page is idle, so changing market feels instant.
  useEffect(() => {
    const t = setTimeout(() => INDUSTRIES.forEach((x) => loadConcept(x.key)), 2500);
    return () => clearTimeout(t);
  }, []);

  // "Marlow Electric" is an electrician. Follow the name until the visitor picks a trade themselves.
  const rename = (value: string) => {
    const guess = byHand ? null : guessMarket(value);
    if (guess && guess !== key) setChanged((n) => n + 1);
    setMarket({ name: value, ...(guess ? { key: guess } : {}) });
  };
  const choose = (next: IndustryKey) => {
    if (next !== key) setChanged((n) => n + 1);
    setMarket({ key: next, byHand: true });
  };

  return (
    <div>
      <div className={s.ask} role="group" aria-label="Your business">
        <p className={s.say}>
          <span>I run</span>
          <span className={s.unit}>
            <span className={s.grow} data-value={name || concept.name}>
              <input aria-label="Your business name" size={1} value={name} maxLength={40} onChange={(e) => rename(e.target.value)} placeholder={concept.name} autoComplete="organization" spellCheck={false} enterKeyHint="done" />
            </span>
            <span>,</span>
          </span>
          <span className={s.pick}>
            <span aria-hidden="true">{aNoun(i.noun)}</span>
            <select aria-label="What you do" value={key} onChange={(e) => choose(e.target.value as IndustryKey)} onFocus={() => INDUSTRIES.forEach((x) => loadConcept(x.key))}>
              {INDUSTRIES.map((x) => <option key={x.key} value={x.key}>{aNoun(x.noun)}</option>)}
            </select>
          </span>
        </p>
        <p className={s.hint}>Type your name and choose your trade. Everything below rebuilds around your market.</p>
      </div>

      <div className={s.board}>
        <div key={key} className={s.story} data-fresh={changed > 0 || undefined}>
          <h2 className={`t2 ${s.hook}`}>{i.line}</h2>
          <p className={`copy ${s.sub}`}>{i.sub}</p>
          <Path rows={i.searches.rows} who={typed} />
          <div className={s.go}>
            <Link className="btn" href={`/book?industry=${key}${typed ? `&business=${encodeURIComponent(typed)}` : ""}`}>Book a call</Link>
            <Link className="link" href={`/${i.slug}`}>The full plan for {plural(i.noun)}</Link>
          </div>
        </div>

        <div className={s.stage}>
          <div className={s.frames}>
            <BrowserFrame address={address(shown)} label={label} className={s.wide}><Concept key={key} id={key} name={shown} /></BrowserFrame>
            <PhoneFrame label={`${label}, on a phone`} scroll className={s.phone}><Concept key={key} id={key} name={shown} /></PhoneFrame>
            {changed > 0 && <span key={changed} className={s.wipe} aria-hidden="true" />}
          </div>
          <div className={s.caption}>
            <p><strong>Concept project.</strong> {typed ? "A working example with your name on it. Press anything." : `${concept.name}. Press anything, it works.`}</p>
            <Link className="link" href={`/live/${key}${typed ? `?name=${encodeURIComponent(typed)}` : ""}`}>Open it full screen</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// One customer at a time: what they type, the page they land on, and the work that page is built to win.
// It moves on by itself. The bar that fills is the timer, so hovering or pressing pause really does stop it.
function Path({ rows, who }: { rows: Industry["searches"]["rows"]; who: string }) {
  const [at, setAt] = useState(0);
  const [moved, setMoved] = useState(false); // the first search is shown still, so the page loads calm
  const [playing, setPlaying] = useState(true);
  const row = rows[at];
  const wait = moved ? row.q.length * TYPE : 0;
  const go = (step: number, hand: boolean) => {
    setMoved(true);
    if (hand) setPlaying(false);
    setAt((n) => (n + step + rows.length) % rows.length);
  };

  return (
    <div className={s.path} data-still={!moved || undefined}>
      <ol key={at} className={s.stops} style={{ "--wait": `${wait}ms` } as CSSProperties}>
        <li>
          <span className={s.label}>A customer searches</span>
          <span className={s.query}>
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="4.75" /><path d="M10.6 10.6 14.5 14.5" /></svg>
            <Typed text={row.q} live={moved} />
          </span>
        </li>
        <li className={s.land}>
          <span className={s.label}>They land on your page</span>
          <span className={s.page}>{row.page}</span>
          <span className={s.job}>{row.job}</span>
        </li>
        <li className={s.win}>
          <span className={s.label}>{who ? `What ${who} wins` : "What you win"}</span>
          <span className={s.prize}>{row.win}</span>
        </li>
      </ol>

      <div className={s.pager}>
        <ol className={s.ticks} aria-hidden="true">
          {rows.map((r, n) => (
            <li key={r.q} data-done={n < at || undefined}>
              {n === at && <span key={`${at}${playing}`} className={s.fill} data-run={playing || undefined} style={{ animationDuration: `${wait + READ}ms` }} onAnimationEnd={() => go(1, false)} />}
            </li>
          ))}
        </ol>
        <span className={s.count}>{at + 1} of {rows.length}</span>
        <button type="button" className={s.toggle} data-playing={playing} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the searches" : "Play the searches"} />
        <button type="button" className={s.prev} onClick={() => go(-1, true)} aria-label="Previous search" />
        <button type="button" className={s.next} onClick={() => go(1, true)} aria-label="Next search" />
      </div>
    </div>
  );
}

// Types a search out letter by letter. The letters still to come are in the page but invisible,
// so the line keeps its final size and nothing around it moves.
function Typed({ text, live }: { text: string; live: boolean }) {
  const [n, setN] = useState(() => (live && !matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : text.length));
  useEffect(() => {
    if (n >= text.length) return;
    const t = setTimeout(() => setN((x) => x + 1), TYPE);
    return () => clearTimeout(t);
  }, [n, text.length]);
  return <span><span className={n < text.length ? s.typing : undefined}>{text.slice(0, n)}</span><span className={s.rest}>{text.slice(n)}</span></span>;
}
