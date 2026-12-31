"use client";

import { Saira } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import { Head, money, useJump, type ConceptProps } from "./shared";
import { playNoise, type Noise } from "./sounds";
import { openTimes, useNow } from "./time";
import s from "./Auto.module.css";

const font = Saira({ subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });

const NOISES: { key: Noise; label: string }[] = [{ key: "squeal", label: "Squeal" }, { key: "grind", label: "Grinding" }, { key: "hum", label: "Humming" }, { key: "click", label: "Clicking" }, { key: "knock", label: "Knocking" }, { key: "rattle", label: "Rattle" }];
const WHEN = ["When I brake", "When I turn", "As I speed up", "Over bumps", "Standing still"] as const;
type Spot = "wheel" | "rear" | "engine" | "belly";
type Cause = { name: string; drive: "yes" | "soon" | "stop"; say: string; parts: number; hours: number; spot: Spot; same: boolean };
const CAUSES = {
  pads: { name: "Worn brake pads", drive: "soon", say: "The pads have a metal tab that squeals on purpose when they get thin. You have some time, usually weeks, not months.", parts: 95, hours: 1.2, spot: "wheel", same: true },
  rotors: { name: "Brake pads worn through", drive: "stop", say: "Metal is rubbing on metal. Stopping takes longer and the discs are being damaged with every press.", parts: 260, hours: 2, spot: "wheel", same: true },
  bearing: { name: "Wheel bearing", drive: "soon", say: "It usually gets louder with speed and changes when you lean into a curve. Don't put a long trip on it.", parts: 140, hours: 1.8, spot: "wheel", same: true },
  joint: { name: "CV joint", drive: "soon", say: "Clicking in tight turns means the joint at the end of the axle is dry or worn. If you hear it going straight too, stop driving.", parts: 165, hours: 1.7, spot: "wheel", same: true },
  links: { name: "Worn suspension links", drive: "yes", say: "A small part that holds the car level in corners has gone loose. It's annoying more than dangerous.", parts: 70, hours: 1, spot: "rear", same: true },
  belt: { name: "Drive belt slipping", drive: "soon", say: "The belt runs the alternator and often the cooling. If it breaks, the car stops within minutes.", parts: 60, hours: 0.8, spot: "engine", same: true },
  oil: { name: "Engine knock", drive: "stop", say: "Turn it off and check the oil. Knocking under load can mean the engine isn't being oiled, and every mile adds to the bill.", parts: 40, hours: 1.5, spot: "engine", same: false },
  lifters: { name: "Ticking valve gear", drive: "soon", say: "Often old or low oil. Check the level today. If a change of oil doesn't quiet it, we look further.", parts: 55, hours: 0.7, spot: "engine", same: true },
  shield: { name: "Loose heat shield", drive: "yes", say: "A thin metal cover over the exhaust has come loose. It sounds terrible and it's one of the cheapest things we fix.", parts: 18, hours: 0.5, spot: "belly", same: true },
  tires: { name: "Uneven tires", drive: "yes", say: "Tires worn on one edge hum like a bearing. We balance and align first, because it costs less than guessing.", parts: 25, hours: 1.2, spot: "rear", same: true },
  shocks: { name: "Worn shocks", drive: "soon", say: "The car bounces more than it should and takes longer to stop. Both sides get changed together.", parts: 240, hours: 2.2, spot: "rear", same: true },
} satisfies Record<string, Cause>;
// What each noise usually means at each moment, in the order of WHEN.
const LIKELY: Record<Noise, (keyof typeof CAUSES)[]> = {
  squeal: ["pads", "belt", "belt", "shocks", "belt"], grind: ["rotors", "bearing", "bearing", "shocks", "belt"], hum: ["rotors", "bearing", "tires", "tires", "belt"],
  click: ["pads", "joint", "joint", "links", "lifters"], knock: ["links", "links", "oil", "links", "oil"], rattle: ["pads", "links", "shield", "shield", "shield"],
};
const CARS: [string, number][] = [["Small car", 1], ["SUV or van", 1.3], ["Pickup", 1.45], ["European", 1.85]];
const RATE = 135;
const DRIVE = { yes: "Safe to drive", soon: "Drive it here, not on a trip", stop: "Stop driving it" };

function Car({ spot }: { spot: Spot }) {
  const at = { wheel: [486, 166], rear: [152, 166], engine: [500, 104], belly: [318, 176] }[spot];
  return (
    <svg viewBox="0 0 620 226" className={s.car} aria-hidden="true">
      <path d="M20 150C16 112 34 100 78 94L138 88C168 48 196 30 252 28H336C384 28 408 52 440 86L540 98C584 104 604 120 602 152C602 164 594 168 582 168H528A44 44 0 0 0 440 168H198A44 44 0 0 0 108 168H40C26 168 20 162 20 150Z" fill="#fff" stroke="#17130a" strokeWidth="6" strokeLinejoin="round" />
      <path d="M160 88C182 58 204 46 248 45V88ZM264 45H332C368 45 388 62 412 88H264Z" fill="#17130a" /><path d="M256 92V166M424 92C432 116 432 140 428 166M278 108H304" stroke="#17130a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M584 118L602 122" stroke="#17130a" strokeWidth="9" strokeLinecap="round" /><path d="M22 122H42" stroke="#d9210b" strokeWidth="11" strokeLinecap="round" />
      {[152, 486].map((x) => <g key={x}><circle cx={x} cy="172" r="36" fill="#17130a" /><circle cx={x} cy="172" r="17" fill="#ffd21f" /><path d={`M${x} 158V186M${x - 14} 172H${x + 14}`} stroke="#17130a" strokeWidth="4" /></g>)}
      <g transform={`translate(${at[0]} ${at[1] + (spot === "wheel" || spot === "rear" ? 6 : 0)})`}><g key={spot} className={s.spot}><circle r="44" /><circle r="30" /></g></g>
    </svg>
  );
}

export default function Auto({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const id = useId();
  const [noise, setNoise] = useState<Noise>("squeal");
  const [when, setWhen] = useState(0);
  const [car, setCar] = useState(0);
  const [quote, setQuote] = useState("");
  const [slot, setSlot] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const halt = useRef<() => void>(() => {});

  const c: Cause = CAUSES[LIKELY[noise][when]];
  const parts = Math.round((c.parts * CARS[car][1]) / 5) * 5, labor = Math.round((c.hours * RATE) / 5) * 5;
  const low = Math.round(((parts + labor) * 0.9) / 5) * 5, high = Math.round(((parts + labor) * 1.15) / 5) * 5;
  const other = Number(quote.replace(/[^\d.]/g, ""));

  useEffect(() => () => { halt.current(); void audio.current?.close(); }, []);

  function play(kind: Noise) {
    setNoise(kind); setSlot(null); halt.current();
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const { scope, stop, seconds } = playNoise(kind, ctx);
    const data = new Uint8Array(scope.fftSize), box = canvas.current, pen = box?.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const draw = () => {
      if (box && pen) {
        scope.getByteTimeDomainData(data);
        pen.clearRect(0, 0, box.width, box.height); pen.beginPath(); pen.lineWidth = 5; pen.lineJoin = "round"; pen.strokeStyle = "#ffd21f";
        for (let i = 0; i < 300; i++) pen.lineTo((i / 299) * box.width, box.height / 2 + ((data[i * 3] - 128) / 128) * box.height * 1.25);
        pen.stroke();
      }
      id = requestAnimationFrame(draw);
    };
    if (!calm) draw();
    const done = setTimeout(() => halt.current(), seconds * 1000 + 60);
    halt.current = () => { cancelAnimationFrame(id); clearTimeout(done); stop(); if (box && pen) pen.clearRect(0, 0, box.width, box.height); setPlaying(false); halt.current = () => {}; };
    setPlaying(true);
  }

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}><p className={s.name}>{name}</p><button className={s.call} onClick={() => jump("drop")}>Drop it off</button></header>
        <div className={s.hero}>
          <Head full={full} level={1} className={s.h1}>What does it sound like?</Head>
          <p className={s.sub}>Press the one closest to yours. Turn your volume up.</p>
        </div>

        <div className={s.bench}>
          <div className={s.scope} data-playing={playing || undefined}><canvas ref={canvas} width={900} height={170} aria-hidden="true" /><p>{playing ? NOISES.find((n) => n.key === noise)!.label : "Press a sound to hear it"}</p></div>
          <div className={s.noises} role="group" aria-label="The noise">{NOISES.map((n) => <button key={n.key} aria-pressed={noise === n.key} onClick={() => play(n.key)}>{n.label}</button>)}</div>
          <p className={s.ask}>When do you hear it?</p>
          <div className={s.when} role="group" aria-label="When you hear it">{WHEN.map((w, i) => <button key={w} aria-pressed={when === i} onClick={() => { setWhen(i); setSlot(null); }}>{w}</button>)}</div>
        </div>

        <section className={s.answer} aria-live="polite">
          <div className={s.carBox}><Car spot={c.spot} /></div>
          <div>
            <p className={s.drive} data-drive={c.drive}>{DRIVE[c.drive]}</p>
            <Head full={full} level={2} className={s.h2}>{c.name}</Head>
            <p className={s.say}>{c.say}</p>
          </div>
        </section>

        <section className={s.bill}>
          <div>
            <Head full={full} level={2} className={s.h2}>{money(low)} to {money(high)}</Head>
            <div className={s.cars} role="group" aria-label="Your car">{CARS.map(([t], i) => <button key={t} aria-pressed={car === i} onClick={() => setCar(i)}>{t}</button>)}</div>
            <dl><div><dt>Parts</dt><dd>{money(parts)}</dd></div><div><dt>Labor, {c.hours} {c.hours === 1 ? "hour" : "hours"} at ${RATE}</dt><dd>{money(labor)}</dd></div></dl>
            {!c.same && <p className={s.fine}>This covers finding the problem. If the engine is hurt, you get a separate price before anything is opened.</p>}
          </div>
          <div className={s.second}>
            <label htmlFor={`${id}q`}>Did another shop give you a price?</label>
            <span><i>$</i><input id={`${id}q`} inputMode="numeric" placeholder="Their quote" value={quote} maxLength={7} onChange={(e) => setQuote(e.target.value)} autoComplete="off" /></span>
            <p role="status">{!other ? `Type it in and see how it compares for ${c.name.toLowerCase()}.`
              : other > high ? `That's ${money(other - high)} above our range. Ask them which parts they're using and how many hours they've counted.`
              : other < low ? `That's ${money(low - other)} below our range. Ask if it covers new parts, both sides and a warranty.`
              : "That's a fair price. If you trust them, let them do it."}</p>
          </div>
        </section>

        <section className={s.drop} data-sec="drop">
          <div><Head full={full} level={2} className={s.h2}>{slot ? "Bring the key" : c.drive === "stop" ? "Have it towed to us" : "Leave it with us"}</Head>
            <p>{slot ? `${slot}, for the ${noise === "grind" ? "grinding" : NOISES.find((n) => n.key === noise)!.label.toLowerCase()}. We call before we touch anything that isn't on the estimate. This is a demo, so nothing was booked.` : c.same ? "Most of these go home the same day. We text you a photo of the old part next to the new one." : "We look the same day and call you with a price before we go further."}</p></div>
          {slot ? <button className={s.dark} onClick={() => setSlot(null)}>Pick another time</button>
            : <div className={s.slots}>{openTimes(now, { starts: [7.5, 9, 12.5], closed: [0], lead: 1, count: 3 }).map((t) => <button key={t} onClick={() => setSlot(t)}>{t}</button>)}<button onClick={() => setSlot("Tonight, in the key box by the door")}>Tonight, key box</button></div>}
        </section>
        <footer className={s.foot}><p>{name}. Open Monday to Saturday from seven thirty. A sound is a clue, not a diagnosis. Prices are sample figures.</p></footer>
      </div>
    </div>
  );
}
