"use client";

import { useState } from "react";
import s from "./apps.module.css";

type Account = { who: string; why: string; pay: number; renews: number; seen: string; use: number[]; facts: string[]; steps: string[] };
const ALL: Account[] = [
  { who: "Northpine Supply", why: "Use fell by half this month", pay: 1450, renews: 24, seen: "9 days ago", use: [90, 94, 88, 92, 70, 48, 41], facts: ["Their main user left in the spring", "Two people never finished setup"], steps: ["Call the new manager", "Offer a setup hour"] },
  { who: "Tidal Ops", why: "Same problem reported three times", pay: 820, renews: 96, seen: "Today", use: [60, 62, 66, 71, 70, 74, 72], facts: ["Export fails on files over 20 MB", "Engineering has a fix in testing"], steps: ["Tell them the date of the fix", "Send the file by hand today"] },
  { who: "Vega Tile", why: "Ready for more seats", pay: 310, renews: 210, seen: "Today", use: [30, 38, 45, 58, 70, 84, 96], facts: ["Five people share three logins", "They asked about the warehouse team"], steps: ["Send the price for ten seats"] },
];
const TEAM = ["Me", "Jonah", "Edie"];

export default function AccountsApp() {
  const [open, setOpen] = useState<number | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [owner, setOwner] = useState<Record<number, string>>({});
  const handled = (i: number) => ALL[i].steps.every((t) => done.includes(t));

  if (open === null) return (
    <div className={s.app}>
      <p className={s.title}>Who needs a call</p>
      <p className={s.sub}>{ALL.filter((_, i) => !handled(i)).length || "None"} left today, most urgent first</p>
      <ul className={s.rows}>{ALL.map((a, i) => <li key={a.who}><button className={s.row} style={{ gridTemplateColumns: "1fr auto" }} onClick={() => setOpen(i)}><span><b>{a.who}</b>{a.why}</span><span className={s.state} data-on={handled(i)}>{handled(i) ? "Handled" : owner[i] ?? ""}</span></button></li>)}</ul>
      <div className={s.tally}><p>Looked after today</p><p className={s.big}>${ALL.reduce((n, a, i) => n + (handled(i) ? a.pay : 0), 0).toLocaleString("en-US")}</p><p>of ${ALL.reduce((n, a) => n + a.pay, 0).toLocaleString("en-US")} a month at stake</p></div>
    </div>
  );

  const a = ALL[open];
  return (
    <div className={s.app}>
      <div className={s.body}>
        <button className={s.back} onClick={() => setOpen(null)}>Back to the list</button>
        <p className={s.title}>{a.who}</p>
        <p className={s.sub}>${a.pay.toLocaleString("en-US")} a month, renews in {a.renews} days<br />Last seen {a.seen.toLowerCase()}</p>
        <svg viewBox="0 0 280 76" role="img" aria-label={`Weekly use over seven weeks: ${a.use.join(", ")}`} style={{ display: "block", width: "100%", background: "var(--wash)" }}>{a.use.map((u, i) => <rect key={i} x={10 + i * 38} y={70 - u * 0.62} width="30" height={u * 0.62} fill={i > 4 ? "var(--app)" : "var(--edge)"} />)}</svg>
        <ul className={s.files}>{a.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <ul className={s.tasks}>{a.steps.map((t) => <li key={t}><label><input type="checkbox" checked={done.includes(t)} onChange={() => setDone(done.includes(t) ? done.filter((x) => x !== t) : [...done, t])} /><span>{t}</span></label></li>)}</ul>
        <p style={{ margin: "12px 0 8px", fontWeight: 600 }}>Who does it?</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }} role="group" aria-label="Who does it">{TEAM.map((t) => <button key={t} className={owner[open] === t ? s.main : s.plain} style={{ marginTop: 0, minHeight: 48 }} aria-pressed={owner[open] === t} onClick={() => setOwner({ ...owner, [open]: t })}>{t}</button>)}</div>
      </div>
    </div>
  );
}
