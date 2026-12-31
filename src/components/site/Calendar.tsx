"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { readAttribution, trackConversion } from "@/lib/attribution";
import { briefLines, useBrief } from "@/lib/brief";
import { useTrade } from "@/lib/market";
import { useInView } from "@/lib/still";
import { BookingQuestions } from "./BookingQuestions";
import { Chevron } from "./Icons";
import { CALL_QUESTIONS, Questions, type Answers, type Problem, type Question } from "./Questions";

type Booked = { id: string; start: string; ics: string; emailed: boolean };
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const longDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
const WEEK = 5; // open days shown at once

// The booking card. A day and a time first, then one short question at a time, all in the same place.
// When the calendar can't be reached the same card asks how to reach them instead. `source` says which page it was on.
export function Calendar({ source, ready = true }: { source: string; ready?: boolean }) {
  const { key, typed, byHand, industry } = useTrade();
  const brief = useBrief();
  const [slots, setSlots] = useState<string[] | null>(null);
  const [down, setDown] = useState(!ready);
  const [week, setWeek] = useState(0);
  const [picked, setPicked] = useState({ day: "", slot: "" });
  const [asking, setAsking] = useState<Question[] | null>(null); // the questions still open when they continued
  const [onTimes, setOnTimes] = useState(true);
  const [note, setNote] = useState("");
  const [booked, setBooked] = useState<Booked | null>(null);
  const card = useRef<HTMLDivElement>(null), done = useRef<HTMLHeadingElement>(null);
  const near = useInView(card, 0, true);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/bookings/slots", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setSlots(((await res.json()) as { slots: string[] }).slots);
    } catch { setDown(true); }
  }, []);
  useEffect(() => { if (near && ready) void Promise.resolve().then(load); }, [near, ready, load]);
  useEffect(() => { if (booked) done.current?.focus(); }, [booked]);

  // Days are grouped in the visitor's own timezone.
  const days = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const s of slots ?? []) { const k = keyOf(new Date(s)); map.set(k, [...(map.get(k) ?? []), s]); }
    return map;
  }, [slots]);

  const all = [...days.keys()], weeks = Math.ceil(all.length / WEEK), at = Math.min(week, Math.max(0, weeks - 1));
  const shown = all.slice(at * WEEK, at * WEEK + WEEK);
  const day = shown.includes(picked.day) ? picked.day : shown[0] ?? "";
  const times = days.get(day) ?? [];
  const slot = times.includes(picked.slot) ? picked.slot : "";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const known: Answers = { business: typed, industry: byHand ? key : "" };
  const notes = briefLines(brief, "they").join("\n");
  const bring = [...(byHand || typed ? [byHand ? `${industry.name}${typed ? `, ${typed}` : ""}` : typed] : []), ...briefLines(brief, "you")];

  function next() {
    setAsking((a) => a ?? CALL_QUESTIONS.filter((q) => !(q.name === "business" && typed) && !(q.name === "industry" && byHand)));
    setNote(""); setOnTimes(false);
  }

  async function send(a: Answers): Promise<Problem | null> {
    if (!slot) { setOnTimes(true); return { field: "", text: "Pick a time first." }; }
    try {
      const res = await fetch("/api/bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...a, notes: [a.notes, notes].filter(Boolean).join("\n\n").slice(0, 2000), start: slot, timezone: zone, attribution: readAttribution() }),
      });
      const data = await res.json();
      if (res.ok) { trackConversion(); setBooked(data); return null; }
      if (data.code === "slot_taken") {
        setPicked({ day, slot: "" }); setNote(data.error); setOnTimes(true); await load();
        return { field: "", text: "" }; // the times view says it, so the questions stay clean for the next try
      }
      return { field: data.code, text: data.error };
    } catch {
      return { field: "", text: "The booking did not go through. See if you're online, then try again." };
    }
  }

  function saveInvite() {
    if (!booked) return;
    const href = URL.createObjectURL(new Blob([booked.ics], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href, download: "rebuilth-call.ics" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  const packed = bring.length > 0 && (
    <div className="book-bring"><strong>What we&apos;ll have in front of us</strong>{bring.map((x) => <p key={x}>{x}</p>)}</div>
  );

  if (down || (slots && !slots.length))
    return (
      <div className="bookcard on-white stack" ref={card}>
        <div>
          <h3>{slots ? "Every time in the next month is taken" : "Tell us how to reach you"}</h3>
          <p className="soft">We&apos;ll answer by the next business day with a time for your call.</p>
        </div>
        <BookingQuestions source={source} industry={known.industry} business={known.business} notes={notes} compact />
        {packed}
      </div>
    );

  if (booked)
    return (
      <div className="bookcard on-white ask-done" ref={card}>
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" pathLength="1" /><path d="M20 33l8.5 8.5L45 25" pathLength="1" /></svg>
        <h3 ref={done} tabIndex={-1} style={{ fontSize: "1.75rem" }}>You&apos;re booked for {longDay(new Date(booked.start))} at {time(booked.start)}.</h3>
        <p className="lead">We&apos;ll call the number you gave us. {booked.emailed ? "A confirmation is on its way to your email." : "Save it to your calendar now, because we don't send a confirmation email."}</p>
        <div className="row"><button type="button" className="btn" onClick={saveInvite}>Add to my calendar</button><a className="link" href={`/book/cancel?id=${booked.id}`}>Cancel this call</a></div>
      </div>
    );

  return (
    <div className="bookcard on-white" ref={card}>
      <div hidden={!onTimes}>
        <div className="book-top">
          <h3>Pick a time for your call</h3>
          <div className="book-week">
            <button type="button" className="btn btn-line btn-round" aria-label="Earlier days" disabled={at === 0} onClick={() => setWeek(at - 1)}><Chevron back /></button>
            <button type="button" className="btn btn-line btn-round" aria-label="Later days" disabled={at >= weeks - 1} onClick={() => setWeek(at + 1)}><Chevron /></button>
          </div>
        </div>
        {!slots ? (
          <div className="book-wait" role="status" aria-label="Loading open times">
            <div className="book-days" aria-hidden="true">{Array.from({ length: WEEK }, (_, i) => <span key={i} className="book-slot" />)}</div>
            <div className="book-times" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} className="book-slot" />)}</div>
          </div>
        ) : (
          <>
            <div className="book-days" role="group" aria-label="Day">
              {shown.map((k) => {
                const d = fromKey(k);
                return <button key={k} type="button" className="book-slot" aria-pressed={k === day} aria-label={longDay(d)} onClick={() => setPicked({ day: k, slot: "" })}><small>{d.toLocaleDateString("en-US", { weekday: "short" })}</small><b>{d.getDate()}</b></button>;
              })}
            </div>
            <div className="book-times" role="group" aria-label={`Open times on ${longDay(fromKey(day))}`}>
              {times.map((t) => <button key={t} type="button" className="book-slot" aria-pressed={t === slot} onClick={() => { setPicked({ day, slot: t }); setNote(""); }}>{time(t)}</button>)}
            </div>
          </>
        )}
        <div aria-live="polite">{note && <p className="alert" style={{ marginTop: 12 }}>{note}</p>}</div>
        <p className="small" style={{ marginTop: 14 }}>{slots ? `${longDay(fromKey(day))}. Shown in your timezone${zone ? `, ${zone.split("/").pop()!.replace(/_/g, " ")}` : ""}.` : "Thirty minutes on the phone, free."}</p>
        <button type="button" className="btn btn-full" style={{ marginTop: 16 }} disabled={!slot} onClick={next}>{slot ? `Continue with ${time(slot)}` : "Choose a time"}</button>
      </div>
      {asking && (
        <div className="stack book-in" hidden={onTimes}>
          <div className="book-top">
            <p className="soft" style={{ lineHeight: 1.35 }}>{slot && `${longDay(new Date(slot))} at ${time(slot)}`}</p>
            <button type="button" className="btn btn-line btn-small" onClick={() => setOnTimes(true)}>Change time</button>
          </div>
          <Questions questions={asking} start={known} button="Book this call" busyButton="Booking" compact send={send} />
          {packed}
        </div>
      )}
    </div>
  );
}
