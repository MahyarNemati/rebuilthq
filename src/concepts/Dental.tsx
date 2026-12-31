"use client";

import { Fredoka } from "next/font/google";
import { useState } from "react";
import { Head, money, useJump, type ConceptProps } from "./shared";
import { openTimes, useNow } from "./time";
import s from "./Dental.module.css";

const font = Fredoka({ subsets: ["latin"], display: "swap", preload: false });

// One side of the mouth from the front tooth back, with the width each tooth takes on the drawing.
const KINDS: [string, number, number][] = [["front tooth", 27, 36], ["side front tooth", 23, 33], ["canine", 25, 37], ["first premolar", 27, 32], ["second premolar", 27, 32], ["first molar", 37, 37], ["second molar", 36, 36]];
type Tooth = { id: string; name: string; back: boolean; x: number; y: number; turn: number; w: number; h: number };
const TEETH: Tooth[] = (["Upper", "Lower"] as const).flatMap((jaw) => (["left", "right"] as const).flatMap((side) => {
  let run = 0;
  return KINDS.map(([kind, w, h], i) => {
    const scale = jaw === "Lower" && i < 3 ? 0.84 : 1, width = w * scale;
    const a = ((run + width / 2) / 212) * 90; run += width + 2.4;
    const rad = (a * Math.PI) / 180, dx = Math.sin(rad) * 148 * (side === "left" ? -1 : 1), dy = Math.cos(rad) * 150;
    return { id: `${jaw}${side}${i}`, name: `${jaw} ${side} ${kind}`, back: i > 2, x: +(200 + dx).toFixed(1), y: +(jaw === "Upper" ? 192 - dy : 236 + dy).toFixed(1), turn: +((side === "left" ? -a : a) * (jaw === "Upper" ? 1 : -1)).toFixed(1), w: +width.toFixed(1), h };
  });
}));

const FEELS = ["Sharp with cold or sweet", "Hurts when I bite", "Throbs on its own", "Chipped or broken", "Swollen, or tastes bad", "Nothing hurts"] as const;
const SINCE = ["Since today", "A few days", "Two weeks or more"] as const;

type Plan = { soon: string; lead: number; likely: string; tonight: string[]; visit: string; low: number; high: number; danger?: boolean };
function sort(tooth: Tooth, feel: number, since: number): Plan {
  if (feel === 4) return { soon: "Come in today", lead: 0.5, danger: true, likely: "Swelling or a bad taste usually means an infection. It won't clear by itself, even if the pain fades.", tonight: ["Rinse with warm salt water every few hours.", "Keep your head raised when you lie down.", "Don't put heat on your cheek."], visit: "Exam, one X ray and drainage or a prescription", low: 160, high: 390 };
  if (feel === 2) return { soon: since === 0 ? "Come in today or tomorrow" : "Come in today", lead: 0.5, likely: "Throbbing with nothing touching it often means the nerve is inflamed. Earlier visits leave more ways to save the tooth.", tonight: ["A cold cloth on the cheek, ten minutes on, ten off.", "Take the pain relief you normally can, as the label says.", "Skip very hot, cold and sweet things."], visit: tooth.back ? "Exam, X ray and the first stage of a root canal" : "Exam, X ray and root canal", low: tooth.back ? 480 : 620, high: tooth.back ? 980 : 940 };
  if (feel === 1) return { soon: "Come in this week", lead: 12, likely: tooth.back ? "Pain on biting is often a small crack or a filling that sits too high. Cracks grow, so sooner is cheaper." : "Pain on biting at the front is often a knock you've forgotten or a loose filling.", tonight: ["Chew on the other side.", "Avoid nuts, ice and hard crusts.", "Notice if it hurts when you bite down or when you let go. Tell us which."], visit: "Exam, X ray and a filling or bite adjustment", low: 140, high: 420 };
  if (feel === 3) return { soon: tooth.back ? "Come in this week" : "Come in within two days", lead: 4, likely: "A chip is usually simple. If you can see pink or it hurts in cold air, the nerve is close and it can't wait.", tonight: ["Keep the piece in milk if you have it.", "Cover a sharp edge with sugar free gum or wax.", "Eat soft food on the other side."], visit: tooth.back ? "Exam and a filling, or a crown if it's large" : "Exam and bonding, matched to your color", low: 180, high: tooth.back ? 1250 : 460 };
  if (feel === 0) return since === 2
    ? { soon: "Come in this week", lead: 24, likely: "Two weeks of sharp cold pain points to a cavity or a gum line that has pulled back.", tonight: ["Use a toothpaste for sensitive teeth, and leave a little on the tooth.", "Drink through a straw.", "Brush softly at the gum."], visit: "Exam, X ray and a filling if it needs one", low: 140, high: 340 }
    : { soon: "It can wait a week", lead: 72, likely: "A quick, sharp feeling that stops right away is often sensitivity. If it lasts longer than a few seconds, move your visit up.", tonight: ["Use a toothpaste for sensitive teeth.", "Skip whitening for now.", "Watch whether it gets longer or stronger."], visit: "Exam and a cleaning", low: 95, high: 210 };
  return { soon: "No rush, pick a good day", lead: 48, likely: "Good. A visit now is mostly about keeping it that way.", tonight: ["Brush for two minutes. Most people stop at one.", "Clean between the teeth once a day.", "Write down anything you want to ask."], visit: "Exam, X rays and a cleaning", low: 150, high: 240 };
}

export default function Dental({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const [tooth, setTooth] = useState(TEETH[5]);
  const [feel, setFeel] = useState(2);
  const [since, setSince] = useState(1);
  const [cover, setCover] = useState(80);
  const [first, setFirst] = useState(true);
  const [nervous, setNervous] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const p = sort(tooth, feel, since);
  const pay = (n: number) => { const own = first ? Math.min(50, n) : 0; return own + (n - own) * (1 - cover / 100); };
  const slots = openTimes(now, { starts: [8, 9.5, 11, 13.5, 15, 16.5], closed: [0], lead: p.lead, count: 4 });
  // On a day we're closed, or late in the evening, "today" isn't on offer. Say so.
  const soon = /today/.test(p.soon) && slots.length > 0 && !/^Today/.test(slots[0]) ? "Be first in when we open" : p.soon;
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setSlot(null); };

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <nav className={s.nav} aria-label={`${name} sections`}><button onClick={() => jump("nervous")}>Nervous?</button><button className={s.call} onClick={() => jump("times")}>Open times</button></nav>
        </header>

        <div className={s.hero}>
          <div className={s.mouthBox}>
            <svg viewBox="0 0 400 428" className={s.mouth} aria-hidden="true">
              <path d="M200 6C318 6 392 92 392 214S318 422 200 422 8 336 8 214 82 6 200 6Z" fill="#ff8e88" />
              <path d="M200 74C286 74 326 128 326 192V236C326 300 286 354 200 354S74 300 74 236V192C74 128 114 74 200 74Z" fill="#7c1f33" />
              <path d="M200 236C262 236 292 268 288 300C282 340 240 354 200 354S118 340 112 300C108 268 138 236 200 236Z" fill="#ff7a80" /><path d="M200 252V318" stroke="#e85d68" strokeWidth="5" strokeLinecap="round" />
              {TEETH.map((t) => (
                <g key={t.id} transform={`translate(${t.x} ${t.y}) rotate(${t.turn})`} className={s.tooth} data-on={t.id === tooth.id || undefined} onClick={() => reset(setTooth)(t)}>
                  <rect x={-t.w / 2} y={-t.h / 2} width={t.w} height={t.h} rx={t.back ? 10 : 9} />
                  {t.back && <path d={`M${-t.w / 4} 0H${t.w / 4}M0 ${-t.h / 5}V${t.h / 5}`} />}
                </g>
              ))}
            </svg>
            <label className={s.pick}><span>{tooth.name}</span>
              <select aria-label="Which tooth" value={tooth.id} onChange={(e) => reset(setTooth)(TEETH.find((t) => t.id === e.target.value)!)}>{TEETH.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
            </label>
          </div>
          <div className={s.ask}>
            <Head full={full} level={1} className={s.h1}>Which tooth is it?</Head>
            <p className={s.sub}>Press it, the way you&apos;d see it in a mirror. Then tell us what it does.</p>
            <div className={s.opts} role="group" aria-label="What it feels like">{FEELS.map((f, i) => <button key={f} aria-pressed={feel === i} onClick={() => reset(setFeel)(i)}>{f}</button>)}</div>
            {feel !== 5 && <div className={s.since} role="group" aria-label="How long">{SINCE.map((f, i) => <button key={f} aria-pressed={since === i} onClick={() => reset(setSince)(i)}>{f}</button>)}</div>}
          </div>
        </div>

        <section className={s.result} data-sec="result" aria-live="polite">
          {p.danger && <p className={s.danger}><strong>Fever, trouble swallowing or breathing, or swelling near your eye or neck?</strong> Go to an emergency room now. Don&apos;t wait for us.</p>}
          <div>
            <Head full={full} level={2} className={s.h2}>{soon}</Head>
            <p className={s.likely}>{p.likely}</p>
          </div>
          <div>
            <Head full={full} level={3} className={s.h3}>{feel === 5 ? "Until then" : "What helps tonight"}</Head>
            <ul>{p.tonight.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section className={s.cost}>
          <div>
            <Head full={full} level={2} className={s.h2}>What you&apos;d pay</Head>
            <p>{p.visit}</p>
            <p className={s.price}>{pay(p.low) === pay(p.high) ? money(pay(p.low)) : `${money(pay(p.low))} to ${money(pay(p.high))}`}</p>
            <p className={s.fine}>The full fee is {money(p.low)} to {money(p.high)}. You get one exact number before we start.</p>
          </div>
          <div className={s.plan}>
            <label htmlFor="cover">My plan covers <b>{cover}%</b></label>
            <input id="cover" type="range" min={0} max={100} step={10} value={cover} onChange={(e) => setCover(Number(e.target.value))} aria-valuetext={`${cover} percent`} />
            <label className={s.check}><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} />I still have a $50 deductible this year</label>
            <p className={s.fine}>{cover === 0 ? "No plan? You can split anything over $300 into four payments." : "We send the claim. You pay only your part on the day."}</p>
          </div>
        </section>

        <section className={s.times} data-sec="times">
          <Head full={full} level={2} className={s.h2}>{slot ? "See you then" : "Next open times"}</Head>
          {slot
            ? <div role="status" className={s.done}><p>{slot}, for your {tooth.name.toLowerCase()}. {nervous ? "We've added fifteen quiet minutes at the start and a stop signal that we respect." : "Come five minutes early."} This is a demo, so nothing was booked.</p><button onClick={() => setSlot(null)}>Pick another time</button></div>
            : <><label className={s.check}><input type="checkbox" checked={nervous} onChange={(e) => setNervous(e.target.checked)} />I&apos;m nervous, give me extra time</label><div className={s.slots}>{slots.map((t) => <button key={t} onClick={() => setSlot(t)}>{t}</button>)}</div></>}
        </section>

        <section className={s.nervous} data-sec="nervous">
          <Head full={full} level={2} className={s.h2}>If you haven&apos;t been in years</Head>
          <div><p>Nobody here will tell you off. The first visit is a look, a talk and a plan. Nothing sharp happens unless you ask for it.</p><p>Raise your left hand and we stop, every time. You can bring someone, wear headphones or just come and sit in the chair.</p></div>
        </section>
        <footer className={s.foot}><p>{name}. This page helps you decide how soon to come in. It isn&apos;t a diagnosis. Prices are sample figures.</p></footer>
      </div>
    </div>
  );
}
