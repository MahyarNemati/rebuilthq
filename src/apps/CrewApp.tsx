"use client";

import { useState } from "react";
import type { IndustryKey } from "@/lib/industries";
import s from "./apps.module.css";

type Job = { time: string; what: string; who: string; where: string; gate: string; tasks: string[]; lines: [string, number][] };
type Trade = Extract<IndustryKey, "plumbing" | "electrical" | "hvac" | "landscaping">;

const JOBS: Record<Trade, Job[]> = {
  plumbing: [
    { time: "8:30", what: "Replace water heater", who: "Dana Whitlock", where: "18 Alder Court", gate: "Side gate, code 4410", tasks: ["Shut off water and gas", "Photo of the old label", "Fit and test the new tank", "Take the old tank away"], lines: [["Water heater, 50 gallon", 980], ["Labor, 3 hours", 420], ["Disposal", 60]] },
    { time: "12:00", what: "Kitchen sink leak", who: "Priya Raman", where: "305 Fennel Street, unit 6", gate: "Buzz 306, they will let you up", tasks: ["Photo under the sink", "Replace the trap", "Run it for ten minutes"], lines: [["Trap and fittings", 38], ["Labor, 1 hour", 140]] },
    { time: "2:30", what: "Drain camera", who: "Corner Bakery", where: "71 Mill Road", gate: "Use the back door, ask for Lou", tasks: ["Find the cleanout", "Record the video", "Mark the blockage"], lines: [["Camera inspection", 260]] },
  ],
  electrical: [
    { time: "8:00", what: "200 amp panel", who: "Dana Whitlock", where: "18 Alder Court", gate: "Utility cuts power at 8:15", tasks: ["Photo of the old panel", "Confirm the power is off", "Label every circuit", "Photo for the inspector"], lines: [["200 amp panel and breakers", 1450], ["Labor, 7 hours", 980], ["Permit", 185]] },
    { time: "3:30", what: "Car charger quote", who: "Priya Raman", where: "305 Fennel Street", gate: "Driveway on the left", tasks: ["Measure panel to parking", "Photo of the panel", "Check the load"], lines: [["Site visit", 0]] },
    { time: "5:00", what: "Flickering lights", who: "Corner Bakery", where: "71 Mill Road", gate: "Closed at 5, ask for Lou", tasks: ["Find the loose neutral", "Test under load"], lines: [["Service call", 129], ["Labor, 1 hour", 140]] },
  ],
  hvac: [
    { time: "8:30", what: "No heat", who: "Dana Whitlock", where: "18 Alder Court", gate: "Dog in the yard, friendly", tasks: ["Read the error code", "Photo of the board", "Test for ten minutes"], lines: [["Igniter", 85], ["Labor, 1 hour", 140]] },
    { time: "11:00", what: "Fall tune up", who: "Priya Raman", where: "305 Fennel Street", gate: "Plan member since spring", tasks: ["Change filter, 16 by 25 by 4", "Clean the burner", "Measure airflow by room"], lines: [["Covered by the comfort plan", 0]] },
    { time: "2:00", what: "Heat pump quote", who: "Corner Bakery", where: "71 Mill Road", gate: "Roof hatch is unlocked", tasks: ["Measure the shop floor", "Photo of the electrical panel"], lines: [["Site visit", 0]] },
  ],
  landscaping: [
    { time: "7:30", what: "Weekly visit", who: "Dana Whitlock", where: "18 Alder Court", gate: "Back gate, code 4410", tasks: ["Mow and edge", "Weed the front bed", "Photo for the client"], lines: [["Weekly care", 85]] },
    { time: "9:15", what: "Plant 14 shrubs", who: "Priya Raman", where: "305 Fennel Street", gate: "Plants are in the driveway", tasks: ["Set out by the plan", "Client approves the layout", "Plant, water, mulch", "Photo from the street"], lines: [["Shrubs, 14", 630], ["Mulch, 2 yards", 130], ["Labor, 4 hours", 320]] },
    { time: "2:00", what: "Drainage check", who: "Corner Bakery", where: "71 Mill Road", gate: "Patio is behind the shop", tasks: ["Run the hose for ten minutes", "Mark where it pools"], lines: [["Site visit", 0]] },
  ],
};

const sum = (jobs: Job[]) => jobs.reduce((n, j) => n + j.lines.reduce((m, [, v]) => m + v, 0), 0).toLocaleString("en-US");

type State = { done: Set<number>; told: boolean; paid: boolean };
const fresh = (): State => ({ done: new Set(), told: false, paid: false });

export default function CrewApp({ trade }: { trade: Trade }) {
  const jobs = JOBS[trade];
  const [open, setOpen] = useState<number | null>(null);
  const [bill, setBill] = useState(false);
  const [states, setStates] = useState<State[]>(() => jobs.map(fresh));
  const patch = (i: number, p: Partial<State>) => setStates((all) => all.map((x, k) => (k === i ? { ...x, ...p } : x)));
  const back = () => (bill ? setBill(false) : setOpen(null));

  if (open === null) {
    const left = states.filter((x) => !x.paid).length;
    return (
      <div className={s.app}>
        <p className={s.title}>Today</p>
        <p className={s.sub}>{left === 0 ? "All done. Go home." : left === 1 ? "One job left" : `${left} jobs left, in driving order`}</p>
        <ul className={s.rows}>
          {jobs.map((j, i) => (
            <li key={j.time}>
              <button className={s.row} onClick={() => setOpen(i)}>
                <span className={s.time}>{j.time}</span>
                <span><b>{j.what}</b>{j.where}</span>
                <span className={s.state} data-on={states[i].paid}>{states[i].paid ? "Paid" : states[i].told ? "On the way" : ""}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={s.tally}><p>Invoiced today</p><p className={s.big}>${sum(jobs.filter((_, i) => states[i].paid))}</p><p>of ${sum(jobs)} planned</p></div>
      </div>
    );
  }

  const j = jobs[open], st = states[open];
  const total = j.lines.reduce((n, [, v]) => n + v, 0);

  if (bill)
    return (
      <div className={s.app}>
        <button className={s.back} onClick={back}>Back to the job</button>
        <p className={s.title}>Invoice</p>
        <p className={s.sub}>{j.who}, {j.what.toLowerCase()}</p>
        <dl className={s.lines}>{j.lines.map(([t, v]) => <div key={t}><dt>{t}</dt><dd>${v.toLocaleString("en-US")}</dd></div>)}<div className={s.total}><dt>Total</dt><dd>${total.toLocaleString("en-US")}</dd></div></dl>
        {st.paid
          ? <div className={s.ok} role="status"><b>{total ? "Paid by card" : "Signed off"}</b>The receipt went to {j.who}.</div>
          : <button className={s.main} onClick={() => patch(open, { paid: true })}>{total ? `Take $${total.toLocaleString("en-US")}` : "Sign off the visit"}</button>}
        {st.paid && <button className={s.plain} onClick={() => { setBill(false); setOpen(null); }}>Back to today</button>}
      </div>
    );

  return (
    <div className={s.app}>
      <button className={s.back} onClick={back}>Back to today</button>
      <p className={s.title}>{j.what}</p>
      <p className={s.sub}>{j.who}<br />{j.where}<br />{j.gate}</p>
      {st.told
        ? <div className={s.ok} role="status"><b>{j.who} knows you&apos;re coming</b>They got a text with your name and a map.</div>
        : <button className={s.main} onClick={() => patch(open, { told: true })}>I&apos;m on my way</button>}
      <ul className={s.tasks}>
        {j.tasks.map((t, i) => (
          <li key={t}><label><input type="checkbox" checked={st.done.has(i)} onChange={() => { const done = new Set(st.done); if (!done.delete(i)) done.add(i); patch(open, { done }); }} /><span>{t}</span></label></li>
        ))}
      </ul>
      <button className={s.plain} disabled={st.done.size < j.tasks.length} onClick={() => setBill(true)}>
        {st.done.size < j.tasks.length ? `${j.tasks.length - st.done.size} left before the invoice` : "Make the invoice"}
      </button>
    </div>
  );
}
