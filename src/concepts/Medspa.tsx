"use client";

import { Tenor_Sans } from "next/font/google";
import { useId, useState, type CSSProperties } from "react";
import { Head, money, useJump, type ConceptProps } from "./shared";
import { addDays, daysBetween, longDate, openTimes, shortDate, useNow } from "./time";
import s from "./Medspa.module.css";

const font = Tenor_Sans({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

type Care = "pregnant" | "acne" | "tan";
const SAFETY: { key: Care; label: string }[] = [
  { key: "pregnant", label: "I'm pregnant or nursing" },
  { key: "acne", label: "I took isotretinoin in the last six months" },
  { key: "tan", label: "I have a fresh tan or sunburn" },
];
// visits: how many, gap: days between them, settle: days to leave between the last visit and the date.
type Treatment = { name: string; does: string; visits: number; gap: number; settle: number; price: number; down: string; no: Partial<Record<Care, string>>; tone: string };
const LIST: Treatment[] = [
  { name: "Laser hair removal", does: "Less hair, less shaving", visits: 6, gap: 35, settle: 14, price: 130, down: "A day of warmth", no: { pregnant: "We wait until after nursing.", acne: "Skin needs six months to recover first." }, tone: "#6b4230" },
  { name: "Microneedling", does: "Smoother texture, softer scars", visits: 3, gap: 28, settle: 28, price: 320, down: "Red for one to three days", no: { acne: "Healing is slower for six months.", pregnant: "Better to wait. We'll keep your place." }, tone: "#935c3f" },
  { name: "Light peel", does: "Brighter, more even skin", visits: 2, gap: 28, settle: 14, price: 160, down: "Flaking for three to five days", no: { acne: "Peels can scar after isotretinoin.", pregnant: "Ask your doctor first. A facial is a safe swap." }, tone: "#bb8058" },
  { name: "Wrinkle relaxer", does: "Softer lines when you move", visits: 1, gap: 0, settle: 28, price: 290, down: "No downtime, full effect in two weeks", no: { pregnant: "We don't treat during pregnancy or nursing." }, tone: "#d6a27c" },
  { name: "Lip or cheek filler", does: "A little volume where it left", visits: 1, gap: 0, settle: 28, price: 680, down: "Swelling for a few days, sometimes a bruise", no: { pregnant: "We don't treat during pregnancy or nursing." }, tone: "#e8c1a2" },
  { name: "Hydrating facial", does: "Fresh and calm for the photos", visits: 1, gap: 0, settle: 3, price: 140, down: "No downtime", no: {}, tone: "#f4dcc8" },
];
const QUICK: [string, number][] = [["In two weeks", 14], ["In six weeks", 42], ["In three months", 91], ["In eight months", 243]];

type Fit = { state: "fits" | "part" | "late" | "no"; note: string; visits: Date[] };
function fit(t: Treatment, now: Date, date: Date, safety: Care[]): Fit {
  const stop = safety.map((k) => t.no[k]).find(Boolean);
  if (stop) return { state: "no", note: stop, visits: [] };
  const sun = safety.includes("tan") && ["Laser hair removal", "Light peel", "Microneedling"].includes(t.name) ? 28 : 0;
  const room = daysBetween(now, date) - t.settle - Math.max(2, sun);
  const can = room < 0 ? 0 : t.gap ? Math.min(t.visits, Math.floor(room / t.gap) + 1) : 1;
  const weeks = (n: number) => { const w = Math.ceil(n / 7); return w === 1 ? "one week" : `${w} weeks`; };
  if (!can) return { state: "late", note: `Needs ${weeks(t.settle + Math.max(2, sun))} before the day${sun ? ", because a tan has to fade first" : ""}.`, visits: [] };
  const visits = Array.from({ length: can }, (_, i) => { const d = addDays(date, -t.settle - (can - 1 - i) * t.gap); return d.getDay() === 0 ? addDays(d, -1) : d; });
  return can < t.visits ? { state: "part", note: `Time for ${can} of ${t.visits} visits. You'd see some of it by then.`, visits } : { state: "fits", note: t.visits > 1 ? `${t.visits} visits, ${Math.round(t.gap / 7)} weeks apart. ${t.down}.` : `${t.down}.`, visits };
}
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function Medspa({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const id = useId();
  const [picked, setPicked] = useState<string | null>(null);
  const [safety, setSafety] = useState<Care[]>([]);
  const [chosen, setChosen] = useState<string[]>(["Light peel", "Hydrating facial"]);
  const [slot, setSlot] = useState<string | null>(null);

  const date = !now ? null : picked ? new Date(`${picked}T12:00:00`) : addDays(now, 91);
  const span = now && date ? Math.max(1, daysBetween(now, date)) : 1;
  const rows = now && date ? LIST.map((t) => ({ t, f: fit(t, now, date, safety) })) : LIST.map((t) => ({ t, f: { state: "fits", note: "", visits: [] } as Fit }));
  const plan = rows.filter((r) => chosen.includes(r.t.name) && r.f.visits.length);
  const visits = plan.flatMap((r) => r.f.visits.map((d) => ({ d, n: r.t.name }))).sort((a, b) => a.d.getTime() - b.d.getTime());
  const total = plan.reduce((n, r) => n + r.f.visits.length * r.t.price, 0);
  const x = (d: Date) => `${Math.min(100, Math.max(0, (daysBetween(now!, d) / span) * 100))}%`;
  const flip = (list: string[], k: string) => (list.includes(k) ? list.filter((y) => y !== k) : [...list, k]);

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}><p className={s.name}>{name}</p><button onClick={() => jump("plan")}>Your plan</button></header>

        <div className={s.hero}>
          <Head full={full} level={1} className={s.h1}>What day is it for?</Head>
          <div className={s.when}>
            <label className={s.date} htmlFor={`${id}d`}><span>{date ? longDate(date) : "Pick a date"}</span>
              <input id={`${id}d`} type="date" aria-label="The date" min={now ? iso(addDays(now, 4)) : undefined} max={now ? iso(addDays(now, 540)) : undefined} value={date ? iso(date) : ""} onChange={(e) => { const d = e.target.value; if (now && d && daysBetween(now, new Date(`${d}T12:00:00`)) > 0) { setPicked(d); setSlot(null); } }} onClick={(e) => { try { e.currentTarget.showPicker(); } catch { /* the field still works by typing */ } }} />
            </label>
            <div className={s.quick} role="group" aria-label="Quick dates">{QUICK.map(([t, n]) => <button key={t} aria-pressed={span === n} onClick={() => { if (now) { setPicked(iso(addDays(now, n))); setSlot(null); } }}>{t}</button>)}</div>
          </div>
        </div>

        <section className={s.chart}>
          <div className={s.safety} role="group" aria-label="Safety"><p>Anything we should know?</p>{SAFETY.map((x) => <label key={x.key}><input type="checkbox" checked={safety.includes(x.key)} onChange={() => { setSafety(flip(safety, x.key) as Care[]); setSlot(null); }} />{x.label}</label>)}</div>
          <div className={s.ends} aria-hidden="true"><span>Today</span><span>{date ? shortDate(date) : ""}</span></div>
          <ul>
            {rows.map(({ t, f }) => {
              const on = chosen.includes(t.name) && f.visits.length > 0;
              return (
                <li key={t.name} data-state={f.state} data-on={on || undefined}>
                  <button aria-pressed={on} disabled={!f.visits.length} onClick={() => { setChosen(flip(chosen, t.name)); setSlot(null); }}>
                    <span className={s.what}><b>{t.name}</b><i>{t.does}</i></span>
                    <span className={s.line} style={{ "--tone": t.tone } as CSSProperties} aria-hidden="true">
                      {now && f.visits.length > 0 && <em style={{ left: x(f.visits[0]), right: 0 }} />}
                      {now && f.visits.map((d) => <u key={d.getTime()} style={{ left: x(d) }} />)}
                    </span>
                    <span className={s.note}>{f.state === "late" && <b>Too late for this one. </b>}{f.state === "no" && <b>Not now. </b>}{f.note}</span>
                    <span className={s.cost}>{money(t.price)}{t.visits > 1 ? " a visit" : ""}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className={s.key}>Each dot is a visit. The band after the last dot is time for your skin to settle.</p>
        </section>

        <section className={s.plan} data-sec="plan">
          <div>
            <Head full={full} level={2} className={s.h2}>{visits.length ? `${visits.length} ${visits.length === 1 ? "visit" : "visits"}, ${money(total)}` : "Nothing picked yet"}</Head>
            <p className={s.lead}>{visits.length ? "Pay as you go, one visit at a time. Changing your mind costs nothing up to a day before." : "Press a treatment above to add it. If nothing fits your date, come and talk. The first talk is free."}</p>
          </div>
          {visits.length > 0 && (
            <div>
              <ol>{visits.map((v, i) => <li key={`${v.n}${i}`}><b>{shortDate(v.d)}</b><span>{v.n}</span></li>)}<li><b>{date ? shortDate(date) : ""}</b><span>Your day</span></li></ol>
              {slot ? <p className={s.done} role="status">{slot} is yours for the {visits[0].n.toLowerCase()}. A nurse looks at your skin first and may change the plan. This is a demo, so nothing was booked.</p>
                : <><p className={s.pickTime}>Times for your first visit</p><div className={s.slots}>{openTimes(now, { starts: [10, 13, 16.5], count: 3, lead: 24, from: visits[0].d }).map((t) => <button key={t} onClick={() => setSlot(t)}>{t}</button>)}</div></>}
            </div>
          )}
        </section>

        <section className={s.honest}>
          <Head full={full} level={2} className={s.h2}>We say no a lot.</Head>
          <div><p>If a treatment won&apos;t help, or there isn&apos;t time to do it safely, we tell you before you pay. Nobody here is paid by the syringe.</p><p>A nurse practitioner sees every new client and does every injection. You leave with the plan in writing, even if you don&apos;t come back.</p></div>
        </section>
        <footer className={s.foot}><p>{name}. General guidance, not medical advice. Times and prices are sample figures.</p></footer>
      </div>
    </div>
  );
}
