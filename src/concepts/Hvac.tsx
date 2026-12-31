"use client";

import { Lexend } from "next/font/google";
import { useId, useRef, useState, type PointerEvent } from "react";
import { Head, useJump, type ConceptProps } from "./shared";
import { openTimes, useNow } from "./time";
import s from "./Hvac.module.css";

const font = Lexend({ subsets: ["latin"], display: "swap", preload: false });

const MIN = 0, MAX = 100, SWEEP = 270;
const MODES = {
  cold: {
    h1: "It should be warmer in there.", body: "No heat is an emergency for us too. We keep three slots open every winter day for furnaces that quit.",
    checkTitle: "Check these before you call", checks: ["Is the thermostat set to heat, and above the room temperature?", "Is the furnace switch on? It looks like a light switch, often near the stairs.", "Is the filter grey and furry? Take it out and try again."],
    offer: "Furnace repair", price: "$129 to find the problem", slots: { starts: [8, 12, 16], length: 2, closed: [] as number[], lead: 1, count: 3 },
  },
  mild: {
    h1: "Nothing is broken. Good time to call.", body: "Spring and fall are when a tune up costs least and when we can come on the day you want.",
    checkTitle: "What we do in a tune up", checks: ["Clean the coils and the burner, change the filter.", "Measure the airflow in every room, not only at the unit.", "Tell you how many good years are left, in writing."],
    offer: "Two visits a year", price: "$19 a month", slots: { starts: [9, 13], length: 3, closed: [0], lead: 40, count: 3 },
  },
  hot: {
    h1: "It should be cooler in there.", body: "On the hottest days we work until nine. Tell us if someone at home is very young, old or unwell and you go to the front.",
    checkTitle: "Check these before you call", checks: ["Is there ice on the pipe outside? Switch the system off and let it thaw.", "Is the outdoor unit buried in leaves or fluff? Clear a hand's width around it.", "Is the filter grey and furry? Take it out and try again."],
    offer: "Air conditioning repair", price: "$129 to find the problem", slots: { starts: [7, 9, 13, 17, 19], length: 2, closed: [] as number[], lead: 1, count: 3 },
  },
};

const point = (temp: number, r: number) => {
  const a = ((-SWEEP / 2 + ((temp - MIN) / (MAX - MIN)) * SWEEP - 90) * Math.PI) / 180;
  return [+(200 + Math.cos(a) * r).toFixed(1), +(200 + Math.sin(a) * r).toFixed(1)] as const;
};

export default function Hvac({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const [temp, setTemp] = useState(18);
  const [slot, setSlot] = useState<string | null>(null);
  const dial = useRef<SVGSVGElement>(null);
  const id = useId();
  const key = temp < 50 ? "cold" : temp < 76 ? "mild" : "hot";
  const m = MODES[key];

  function change(next: number) {
    setTemp(Math.min(MAX, Math.max(MIN, Math.round(next))));
    setSlot(null);
  }
  function drag(e: PointerEvent<SVGSVGElement>) {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const deg = (Math.atan2(e.clientX - box.left - box.width / 2, -(e.clientY - box.top - box.height / 2)) * 180) / Math.PI;
    change(((Math.max(-SWEEP / 2, Math.min(SWEEP / 2, deg)) + SWEEP / 2) / SWEEP) * (MAX - MIN) + MIN);
  }
  const [x1, y1] = point(temp, 128), [x2, y2] = point(temp, 176);

  return (
    <div ref={root} className={`${s.root} ${font.className}`} data-mode={key}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <nav className={s.nav} aria-label={`${name} sections`}><button onClick={() => jump("plan")}>Comfort plan</button><button onClick={() => jump("rooms")}>Uneven rooms</button></nav>
        </header>

        <div className={s.hero}>
          <div className={s.dialBox}>
            <svg ref={dial} viewBox="0 0 400 400" className={s.dial} onPointerDown={drag} onPointerMove={drag} aria-hidden="true">
              <circle cx="200" cy="200" r="194" className={s.rim} />
              <circle cx="200" cy="200" r="112" className={s.face} />
              {Array.from({ length: 51 }, (_, i) => {
                const t = i * 2, [a, b] = point(t, i % 5 ? 154 : 144), [c, d] = point(t, 172);
                return <path key={t} d={`M${a} ${b}L${c} ${d}`} className={t <= temp ? s.tickOn : s.tick} strokeWidth={i % 5 ? 3 : 5} />;
              })}
              <path d={`M${x1} ${y1}L${x2} ${y2}`} className={s.needle} />
              <text x="200" y="222" className={s.temp}>{temp}°</text>
              <text x="200" y="254" className={s.where}>outside</text>
            </svg>
            <label className={s.slider} htmlFor={id}>Set the weather outside
              <input id={id} type="range" min={MIN} max={MAX} value={temp} onChange={(e) => change(Number(e.target.value))} aria-valuetext={`${temp} degrees outside`} />
            </label>
          </div>
          <div className={s.words}>
            <Head full={full} level={1} className={s.h1}>{m.h1}</Head>
            <p className={s.body}>{m.body}</p>
            <div className={s.offer}>
              <p className={s.offerName}>{m.offer}</p><p>{m.price}</p>
              {slot ? <p className={s.done} role="status">{slot} is held for you. This is a demo, so no one is really on the way.</p>
                : <div className={s.slots}>{openTimes(now, m.slots).map((t) => <button key={t} onClick={() => setSlot(t)}>{t}</button>)}</div>}
            </div>
          </div>
        </div>

        <section className={s.checks}>
          <Head full={full} level={2} className={s.h2}>{m.checkTitle}</Head>
          <ul>{m.checks.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section className={s.plan} data-sec="plan">
          <Head full={full} level={2} className={s.h2}>The comfort plan is $19 a month.</Head>
          <dl>
            <div><dt>Two visits</dt><dd>One before winter, one before summer. You choose the days.</dd></div>
            <div><dt>Front of the line</dt><dd>When it breaks on the worst day, members go first.</dd></div>
            <div><dt>No visit fee</dt><dd>You pay for parts and time, not for the drive.</dd></div>
          </dl>
        </section>
        <section className={s.rooms} data-sec="rooms">
          <Head full={full} level={2} className={s.h2}>One room is never right?</Head>
          <p>It&apos;s rarely the furnace. It&apos;s usually a crushed duct, a missing return or a room that needs its own thermostat. We measure every room before we suggest anything.</p>
        </section>
        <footer className={s.foot}><p>{name}. Prices on this page are sample figures.</p></footer>
      </div>
    </div>
  );
}
