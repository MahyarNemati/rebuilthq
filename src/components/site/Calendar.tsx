"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { readAttribution, trackConversion } from "@/lib/attribution";
import { INDUSTRIES } from "@/lib/industries";
import { LeadForm } from "./LeadForm";

type Booked = { id: string; start: string; ics: string; emailed: boolean };
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const longDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function Calendar({ industry, business }: { industry: string; business: string }) {
  const [slots, setSlots] = useState<string[] | null>(null);
  const [down, setDown] = useState(false);
  const [picked, setPicked] = useState<{ day: string; slot: string }>({ day: "", slot: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ code: string; text: string } | null>(null);
  const [booked, setBooked] = useState<Booked | null>(null);
  const done = useRef<HTMLHeadingElement>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/bookings/slots", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setSlots(((await res.json()) as { slots: string[] }).slots);
    } catch { setDown(true); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  useEffect(() => { if (booked) done.current?.focus(); }, [booked]);

  // Days are grouped in the visitor's own timezone.
  const days = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const s of slots ?? []) { const k = keyOf(new Date(s)); map.set(k, [...(map.get(k) ?? []), s]); }
    return map;
  }, [slots]);

  const weeks = useMemo(() => {
    const keys = [...days.keys()];
    if (!keys.length) return [];
    const cur = fromKey(keys[0]);
    cur.setDate(cur.getDate() - ((cur.getDay() + 6) % 7));
    const last = fromKey(keys[keys.length - 1]);
    const rows: Date[][] = [];
    while (cur <= last) rows.push(Array.from({ length: 7 }, () => { const d = new Date(cur); cur.setDate(cur.getDate() + 1); return d; }));
    return rows;
  }, [days]);

  const day = days.has(picked.day) ? picked.day : days.keys().next().value ?? "";
  const times = days.get(day) ?? [];
  const slot = times.includes(picked.slot) ? picked.slot : "";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!slot) return setError({ code: "slot", text: "Pick a time first." });
    setBusy(true); setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), start: slot, timezone: zone, attribution: readAttribution() }),
      });
      const data = await res.json();
      if (res.ok) { trackConversion(); setBooked(data); return; }
      setError({ code: data.code, text: data.error });
      if (data.code === "slot_taken") { setPicked({ day, slot: "" }); await load(); }
      else (form.elements.namedItem(data.code) as HTMLElement | null)?.focus?.();
    } catch {
      setError({ code: "", text: "The booking did not go through. See if you're online, then try again." });
    } finally { setBusy(false); }
  }

  function saveInvite() {
    if (!booked) return;
    const href = URL.createObjectURL(new Blob([booked.ics], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href, download: "rebuilth-call.ics" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  if (down || (slots && !slots.length))
    return (
      <div className="grid12 cal">
        <div className="c5 stack"><h2 className="t2">{down ? "The calendar isn't answering right now." : "Every time in the next month is taken."}</h2><p className="copy">Leave your number or email instead and we&apos;ll find a time together.</p></div>
        <div className="c7"><LeadForm source="Booking page, no calendar" industry={industry} business={business} /></div>
      </div>
    );

  if (booked)
    return (
      <div className="booked">
        <h2 className="t2" ref={done} tabIndex={-1}>You&apos;re booked for {longDay(new Date(booked.start))} at {time(booked.start)}.</h2>
        <p className="lead">We&apos;ll call the number you gave us. {booked.emailed ? "A confirmation is on its way to your email." : "Save it to your calendar now, because we don't send a confirmation email."}</p>
        <div className="row"><button className="btn" onClick={saveInvite}>Add to my calendar</button><a className="link" href={`/book/cancel?id=${booked.id}`}>Cancel this call</a></div>
      </div>
    );

  return (
    <div className="grid12 cal">
      <div className="c7 stack">
        <h2 className="t3" id="cal-title">Pick a day</h2>
        {!slots ? <p className="copy" role="status">Loading open times</p> : (
          <table className="cal-table" aria-labelledby="cal-title">
            <thead><tr>{WEEK.map((w) => <th key={w} scope="col">{w}</th>)}</tr></thead>
            <tbody>
              {weeks.map((w, wi) => (
                <tr key={wi}>
                  {w.map((d, di) => {
                    const k = keyOf(d), month = d.getDate() === 1 || (wi === 0 && di === 0) ? d.toLocaleDateString("en-US", { month: "short" }) : "";
                    const inner = <>{month && <small>{month}</small>}{d.getDate()}</>;
                    return <td key={k}>{days.has(k)
                      ? <button type="button" className="cal-day" aria-pressed={k === day} aria-label={longDay(d)} onClick={() => setPicked({ day: k, slot: "" })}>{inner}</button>
                      : <span className="cal-day">{inner}</span>}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="small">Black outlines are open days. Times are shown in your timezone{slots && zone ? `, ${zone.split("/").pop()!.replace(/_/g, " ")}` : ""}.</p>
      </div>

      <div className="c5 stack">
        {slots && (
          <>
            <h2 className="t3">{longDay(fromKey(day))}</h2>
            <div className="times" role="group" aria-label="Open times">
              {times.map((t) => <button key={t} type="button" aria-pressed={t === slot} onClick={() => { setPicked({ day, slot: t }); setError(null); }}>{time(t)}</button>)}
            </div>
            <form className="form" onSubmit={submit} noValidate>
              <label className="field"><span>Your name</span><input className="input" name="name" autoComplete="name" maxLength={120} aria-invalid={error?.code === "name" || undefined} /></label>
              <label className="field"><span>Phone number we should call</span><input className="input" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-invalid={error?.code === "phone" || undefined} /></label>
              <label className="field"><span>Email</span><input className="input" name="email" type="email" autoComplete="email" maxLength={254} aria-invalid={error?.code === "email" || undefined} /></label>
              <label className="field"><span>Business name</span><input className="input" name="business" autoComplete="organization" maxLength={160} defaultValue={business} /></label>
              <label className="field"><span>What you do</span>
                <select className="input" name="industry" defaultValue={industry}><option value="">Choose one</option>{INDUSTRIES.map((i) => <option key={i.key} value={i.key}>{i.name}</option>)}<option value="other">Something else</option></select>
              </label>
              <label className="field"><span>Anything we should know first? (optional)</span><textarea className="input" name="notes" maxLength={2000} /></label>
              <div className="trap" aria-hidden="true"><label>Leave this empty<input name="website2" tabIndex={-1} autoComplete="off" /></label></div>
              {error && <p className="alert" role="alert">{error.text}</p>}
              <button className="btn" disabled={busy}>{busy ? "Booking" : slot ? `Book ${time(slot)}` : "Pick a time to book"}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
