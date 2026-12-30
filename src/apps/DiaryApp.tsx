"use client";

import { useState } from "react";
import s from "./apps.module.css";

const TABS = ["Progress", "Decide", "Extras"] as const;
const ROOMS = [{ n: "Kitchen", p: 70, b: "Cabinets are in. The counter is measured and arrives on Thursday." }, { n: "Hall bathroom", p: 35, b: "Pipes passed inspection. Waterproofing starts tomorrow." }, { n: "Back stairs", p: 0, b: "Starts when the kitchen is finished." }];
const CHOICES = [
  { q: "Grout for the kitchen tile", by: "Needed by Wednesday", options: [{ t: "Warm white", c: "#ece4d6" }, { t: "Clay", c: "#c98b6b" }, { t: "Charcoal", c: "#474544" }] },
  { q: "Bathroom tap finish", by: "Needed by next Monday", options: [{ t: "Brass", c: "#c39a4b" }, { t: "Steel", c: "#b9bec2" }, { t: "Black", c: "#1c1c1c" }] },
];

export default function DiaryApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Progress");
  const [room, setRoom] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [extra, setExtra] = useState<"wait" | "yes" | "no">("wait");
  const open = CHOICES.length - Object.keys(picked).length;

  return (
    <div className={s.app}>
      <div className={s.body}>
        {tab === "Progress" && (
          <>
            <p className={s.title}>Week nine</p>
            <p className={s.sub}>Four people are on site today. They leave at four thirty.</p>
            <ul className={s.roomsList}>
              {ROOMS.map((r, i) => (
                <li key={r.n}>
                  <button aria-expanded={room === i} onClick={() => setRoom(room === i ? -1 : i)}>
                    <b>{r.n}</b><span>{r.p ? `${r.p}% done` : "Not started"}</span><i><em style={{ width: `${r.p}%` }} /></i>
                  </button>
                  {room === i && <p>{r.b}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
        {tab === "Decide" && (
          <>
            <p className={s.title}>{open === 0 ? "All decided" : open === 1 ? "One choice left" : "Two choices left"}</p>
            <p className={s.sub}>{open === 0 ? "The crew has your answers." : "The crew waits for these, so they have dates."}</p>
            {CHOICES.map((c, i) => (
              <fieldset key={c.q} className={s.choice}>
                <legend>{c.q}</legend>
                <p>{picked[i] !== undefined ? `You chose ${c.options[picked[i]].t.toLowerCase()}` : c.by}</p>
                <div>{c.options.map((o, k) => <button key={o.t} aria-pressed={picked[i] === k} onClick={() => setPicked({ ...picked, [i]: k })}><i style={{ background: o.c }} />{o.t}</button>)}</div>
              </fieldset>
            ))}
          </>
        )}
        {tab === "Extras" && (
          <>
            <p className={s.title}>Extra costs</p>
            <p className={s.sub}>Nothing extra starts until you approve it here.</p>
            <div className={s.sheet}>
              <b>Rotten floor under the old sink</b>
              <p>We found it on Monday. It needs new boards before the tile goes down. Adds one day.</p>
              <p className={s.big}>$640</p>
              {extra === "wait"
                ? <div className={s.pair}><button className={s.main} onClick={() => setExtra("yes")}>Approve $640</button><button className={s.plain} onClick={() => setExtra("no")}>Ask about it</button></div>
                : <div className={s.ok} role="status"><b>{extra === "yes" ? "Approved" : "Question sent"}</b>{extra === "yes" ? "Written down with today's date. Work starts tomorrow." : "The site lead will call you before four."}</div>}
            </div>
            <ul className={s.files}><li>Extra outlet by the window<span>$180, approved October 2</span></li></ul>
          </>
        )}
      </div>
      <div className={s.tabs} role="group" aria-label="Site diary sections">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}{t === "Decide" && open > 0 && <i>{open}</i>}{t === "Extras" && extra === "wait" && <i>1</i>}</button>)}</div>
    </div>
  );
}
