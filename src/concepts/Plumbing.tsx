"use client";

import { Bricolage_Grotesque } from "next/font/google";
import { useState } from "react";
import { Head, useJump, type ConceptProps } from "./shared";
import { openTimes, useNow } from "./time";
import s from "./Plumbing.module.css";

const font = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });

// Every pipe starts at the street, so tracing one shows the whole way the water travels.
const STREET = "M0 640H190V610";
const FIXTURES = [
  { key: "toilet", label: "Toilet", sign: "It runs all night", shut: "The small valve on the wall behind the toilet. Turn it to the right.", why: "Usually a worn flapper or fill valve. Most repairs take under an hour.", price: 145, urgent: false, pipe: `${STREET}V300H300V268` },
  { key: "shower", label: "Shower", sign: "The water turns cold", shut: "Nothing. It is safe to keep using it.", why: "Often a tired mixing valve, or a heater that is too small for the house.", price: 190, urgent: false, pipe: `${STREET}V300H560V170H600` },
  { key: "sink", label: "Kitchen sink", sign: "There is water in the cabinet", shut: "The two valves under the sink. Turn both to the right.", why: "A loose trap or a cracked supply line. Put a bowl under it for now.", price: 160, urgent: true, pipe: `${STREET}V490H340V430` },
  { key: "tap", label: "Outdoor tap", sign: "It froze and split", shut: "The valve just inside the basement wall. Then open the tap outside.", why: "Ice pushed the pipe apart. We replace it with one that drains itself.", price: 210, urgent: false, pipe: `${STREET}V490H872V452H900` },
  { key: "heater", label: "Water heater", sign: "There is no hot water", shut: "If it is leaking, the cold valve on top of the tank and the power or gas.", why: "Repairs are common until year ten. After that we price both options for you.", price: 180, urgent: true, pipe: `${STREET}V528H684V548` },
  { key: "washer", label: "Laundry", sign: "The drain backs up", shut: "Stop the machine. Leave the other taps off until the water goes down.", why: "The main drain is probably blocked. A camera shows us where.", price: 260, urgent: true, pipe: `${STREET}V528H478V562` },
];

function House({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const hit = (i: number) => ({ className: `${s.fixture} ${active === i ? s.on : ""}`, onClick: () => onPick(i) });
  return (
    <svg viewBox="0 0 1000 720" className={s.house} aria-hidden="true">
      <path d="M0 520H1000V720H0Z" fill="#8a5a3c" /><path d="M0 520H1000V534H0Z" fill="#4c8a4a" />
      {/* shell and rooms */}
      <path d="M110 152L500 20L890 152Z" fill="#e4552d" /><path d="M700 40H752V105L700 88Z" fill="#7a2a14" />
      <rect x="140" y="150" width="720" height="542" fill="#fffdf6" />
      <rect x="152" y="152" width="696" height="160" fill="#ffd9e0" /><rect x="152" y="324" width="696" height="186" fill="#ffe9a8" /><rect x="152" y="522" width="696" height="160" fill="#c9d8dc" />
      <path d="M440 152V312M640 324V510" stroke="#fffdf6" strokeWidth="12" />
      <g fill="#fff" fillOpacity=".55"><rect x="452" y="164" width="92" height="136" /></g>
      <path d="M452 188H544M452 212H544M452 236H544M452 260H544M452 284H544M475 164V300M498 164V300M521 164V300" stroke="#f3a9b7" strokeWidth="2" />
      {/* furniture that stays put */}
      <path d="M690 510V438C690 424 820 424 820 438V510Z" fill="#5a7fb0" /><rect x="678" y="462" width="154" height="48" rx="12" fill="#6e93c4" />
      <rect x="708" y="344" width="96" height="58" fill="#fffdf6" /><path d="M714 396L742 366L764 384L780 372L798 396Z" fill="#7fb08a" />
      <rect x="696" y="250" width="132" height="50" rx="6" fill="#fff" /><rect x="686" y="214" width="14" height="98" fill="#a86b3c" /><rect x="820" y="246" width="12" height="66" fill="#a86b3c" /><rect x="702" y="236" width="38" height="20" rx="8" fill="#ffd34d" />
      <path d="M500 324V350M472 380C472 338 528 338 528 380Z" stroke="#12305a" strokeWidth="3" fill="#e4552d" />
      <rect x="560" y="398" width="54" height="112" fill="#fffdf6" stroke="#12305a" strokeWidth="3" /><path d="M560 440H614M604 412V428M604 452V476" stroke="#12305a" strokeWidth="3" />
      {/* every pipe, quiet */}
      <g fill="none" stroke="#c77b4a" strokeWidth="8" strokeLinejoin="round">{FIXTURES.map((f) => <path key={f.key} d={f.pipe} />)}</g>
      {/* the traced pipe */}
      <path key={active} d={FIXTURES[active].pipe} pathLength={1} className={s.trace} />
      <path d={FIXTURES[active].pipe} className={s.flow} />
      {/* main shutoff */}
      <g><circle cx="190" cy="610" r="17" fill="#ffd34d" stroke="#12305a" strokeWidth="4" /><path d="M176 610H204" stroke="#12305a" strokeWidth="5" /><text x="214" y="640" className={s.label}>Main shutoff</text></g>
      <text x="22" y="664" className={s.labelLight}>Street</text>

      <g {...hit(0)}><rect x="258" y="190" width="96" height="124" fill="transparent" /><rect x="272" y="196" width="62" height="42" rx="5" /><path d="M276 246H344C344 276 328 284 318 286V310H284V286C276 280 276 262 276 246Z" /></g>
      <g {...hit(1)}><rect x="548" y="152" width="112" height="160" fill="transparent" /><path d="M598 170H628V186" fill="none" strokeWidth="7" /><path d="M612 186H644L650 198H606Z" /><path d="M618 208V222M628 208V228M638 208V222" className={s.water} /><path d="M552 268H664V286C664 300 654 308 644 308H572C562 308 552 300 552 286Z" /></g>
      <g {...hit(2)}><rect x="250" y="376" width="190" height="134" fill="transparent" /><rect x="256" y="428" width="180" height="82" fill="#5b9a8b" /><path d="M346 428V510" /><rect x="250" y="418" width="192" height="12" /><path d="M340 418V392C340 376 366 376 366 392V398" fill="none" strokeWidth="7" /></g>
      <g {...hit(3)}><rect x="858" y="420" width="100" height="100" fill="transparent" /><path d="M858 446H904V438H922V466H912V478H898V462H858Z" /><path d="M898 430H928" strokeWidth="7" /><path d="M905 486V508" className={s.water} /></g>
      <g {...hit(4)}><rect x="640" y="538" width="92" height="148" fill="transparent" /><rect x="650" y="548" width="70" height="128" rx="14" /><rect x="668" y="630" width="34" height="22" fill="#e4552d" /><path d="M662 576H708" /></g>
      <g {...hit(5)}><rect x="428" y="554" width="108" height="130" fill="transparent" /><rect x="434" y="566" width="94" height="112" rx="5" /><circle cx="481" cy="630" r="31" fill="#9fc6dc" /><path d="M446 584H516" /></g>
    </svg>
  );
}

export default function Plumbing({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const [active, setActive] = useState(2);
  const [time, setTime] = useState<string | null>(null);
  const f = FIXTURES[active];
  const pick = (i: number) => { setActive(i); setTime(null); };

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <button className={s.call} onClick={() => jump("call")}>Call us</button>
        </header>
        <Head full={full} level={1} className={s.h1}>Where is the water?</Head>
        <p className={s.sub}>Press the thing that is leaking, cold or loud. We&apos;ll show you what to turn off.</p>

        <div className={s.stage}>
          <House active={active} onPick={pick} />
          <div className={s.chips} role="group" aria-label="What needs fixing">
            {FIXTURES.map((x, i) => <button key={x.key} aria-pressed={active === i} onClick={() => pick(i)}>{x.label}</button>)}
          </div>
          <div className={s.panel} aria-live="polite">
            <Head full={full} level={2} className={s.sign}>{f.sign}</Head>
            <div className={s.shut}><p><strong>Turn off first</strong></p><p>{f.shut}</p></div>
            <p>{f.why}</p>
            <p className={s.price}>From ${f.price}, visit included</p>
            {time ? (
              <p className={s.done}>{time} is yours. On a real site the van would now have your address. This is a demo, so nothing was booked.</p>
            ) : (
              <>
                <p className={s.pickTime}>{f.urgent ? "Water on the floor? Call. If it can wait, pick a time." : "This one can wait. Pick a time."}</p>
                <div className={s.times}>{openTimes(now, { starts: [8, 10, 13, 16, 18], length: 2, closed: [], lead: f.urgent ? 1 : 20, count: 3 }).map((t) => <button key={t} onClick={() => setTime(t)}>{t}</button>)}</div>
              </>
            )}
          </div>
        </div>

        <section className={s.facts}>
          <div><Head full={full} level={3} className={s.h3}>The price is the price</Head><p>You get it in writing before a wrench comes out. If the job turns out smaller, you pay less.</p></div>
          <div><Head full={full} level={3} className={s.h3}>One plumber, start to finish</Head><p>Whoever looks at it fixes it. Four vans, all ours, stocked for the usual fifty repairs.</p></div>
          <div><Head full={full} level={3} className={s.h3}>We wear boot covers</Head><p>And we take the old parts, the packaging and the puddle with us.</p></div>
        </section>

        <section className={s.big} data-sec="call">
          <Head full={full} level={2} className={s.h2}>If it&apos;s pouring, don&apos;t type.</Head>
          <p className={s.number}>(416) 555 0142</p>
          <p>A person answers from six in the morning until ten at night. After ten, the plumber on call does.</p>
        </section>
        <footer className={s.foot}><p>{name}. License number shown here on a real site.</p></footer>
      </div>
    </div>
  );
}
