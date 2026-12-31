"use client";

import { useState } from "react";
import s from "./apps.module.css";

type Party = { time: string; who: string; n: number; note: string; table: string };
const BOOK: Party[] = [
  { time: "6:00", who: "Whitlock", n: 2, note: "", table: "Table 4" },
  { time: "6:30", who: "Raman", n: 4, note: "Nut allergy, one guest", table: "Table 9" },
  { time: "7:15", who: "Okafor", n: 3, note: "No gluten, one guest", table: "Table 7" },
  { time: "8:00", who: "Lindqvist", n: 6, note: "Birthday, two vegetarian", table: "Table 12" },
];
const WAIT = [{ who: "Brandt", n: 2, since: 12 }, { who: "Vega", n: 4, since: 5 }];
const DISHES = ["Lake trout", "Short rib", "Mussels", "Poached pear"];
const TABS = ["Tonight", "Waiting", "Menu"] as const;

export default function HostApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Tonight");
  const [open, setOpen] = useState<number | null>(null);
  const [seated, setSeated] = useState<number[]>([0]);
  const [told, setTold] = useState<number[]>([]);
  const [texted, setTexted] = useState<number[]>([]);
  const [off, setOff] = useState<string[]>([]);
  const flip = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const p = open === null ? null : BOOK[open];
  const covers = BOOK.reduce((n, b, i) => n + (seated.includes(i) ? b.n : 0), 0);

  return (
    <div className={s.app}>
      <div className={s.body}>
        {tab === "Tonight" && !p && <>
          <p className={s.title}>Tonight</p>
          <p className={s.sub}>{covers} of {BOOK.reduce((n, b) => n + b.n, 0)} guests seated</p>
          <ul className={s.rows}>{BOOK.map((b, i) => <li key={b.who}><button className={s.row} onClick={() => setOpen(i)}><span className={s.time}>{b.time}</span><span><b>{b.who}, {b.n}</b>{b.note || "No notes"}</span><span className={s.state} data-on={seated.includes(i)}>{seated.includes(i) ? "Seated" : ""}</span></button></li>)}</ul>
        </>}
        {tab === "Tonight" && p && open !== null && <>
          <button className={s.back} onClick={() => setOpen(null)}>Back to tonight</button>
          <p className={s.title}>{p.who}, {p.n} guests</p>
          <p className={s.sub}>{p.time} at {p.table.toLowerCase()}</p>
          {p.note && <div className={s.ok}><b>{p.note}</b>{told.includes(open) ? "The kitchen has confirmed it." : "The kitchen hasn't confirmed this yet."}</div>}
          {p.note && !told.includes(open) && <button className={s.plain} onClick={() => setTold([...told, open])}>Tell the kitchen</button>}
          <div style={{ marginTop: 14 }}><button className={s.main} disabled={!seated.includes(open) && Boolean(p.note) && !told.includes(open)} onClick={() => setSeated(flip(seated, open))}>{seated.includes(open) ? "Undo, not seated yet" : p.note && !told.includes(open) ? "Kitchen first, then seat" : `Seat at ${p.table.toLowerCase()}`}</button></div>
        </>}
        {tab === "Waiting" && <>
          <p className={s.title}>Waiting</p>
          <p className={s.sub}>They can walk around. Their phone tells them when.</p>
          {WAIT.map((w, i) => <div className={s.sheet} key={w.who} style={{ marginBottom: 12 }}><b>{w.who}, {w.n} guests</b><p>{texted.includes(i) ? "Texted. We hold the table for ten minutes." : `Here for ${w.since} minutes`}</p><button className={texted.includes(i) ? s.plain : s.main} onClick={() => setTexted(flip(texted, i))}>{texted.includes(i) ? "Give the table away" : "Text them, it's ready"}</button></div>)}
        </>}
        {tab === "Menu" && <>
          <p className={s.title}>Sold out?</p>
          <p className={s.sub}>Tick it once. It leaves the website, the order page and the kitchen screen.</p>
          <ul className={s.tasks}>{DISHES.map((d) => <li key={d}><label><input type="checkbox" checked={off.includes(d)} onChange={() => setOff(flip(off, d))} /><span>{d}</span></label></li>)}</ul>
          <p role="status">{off.length ? `${off.length} ${off.length === 1 ? "dish is" : "dishes are"} off until tomorrow morning.` : "Everything is on tonight."}</p>
        </>}
      </div>
      <div className={s.tabs} role="group" aria-label="Screens">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setOpen(null); }}>{t}{t === "Waiting" && texted.length < WAIT.length && <i>{WAIT.length - texted.length}</i>}</button>)}</div>
    </div>
  );
}
