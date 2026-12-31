"use client";

import { Caprasimo, Figtree } from "next/font/google";
import { useState } from "react";
import { Head, money, useJump, type ConceptProps } from "./shared";
import { addDays, clock, dayName, useNow } from "./time";
import s from "./Restaurant.module.css";

const display = Caprasimo({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const body = Figtree({ subsets: ["latin"], display: "swap", preload: false });

type Food = "meat" | "fish" | "shellfish" | "gluten" | "dairy" | "egg" | "nuts";
const NEEDS: { key: string; label: string; note: string; no: Food[] }[] = [
  { key: "vegetarian", label: "Vegetarian", note: "vegetarian", no: ["meat", "fish", "shellfish"] },
  { key: "vegan", label: "Vegan", note: "vegan", no: ["meat", "fish", "shellfish", "dairy", "egg"] },
  { key: "gluten", label: "No gluten", note: "no gluten", no: ["gluten"] },
  { key: "dairy", label: "No dairy", note: "no dairy", no: ["dairy"] },
  { key: "nuts", label: "Nut allergy", note: "nut allergy", no: ["nuts"] },
  { key: "shellfish", label: "Shellfish allergy", note: "shellfish allergy", no: ["shellfish"] },
];
type Dish = { name: string; with: string; price: number; has: Food[]; swap?: Partial<Record<Food, string>> };
const MENU: { course: string; dishes: Dish[] }[] = [
  { course: "To start", dishes: [
    { name: "Charred rye", with: "Cultured butter, salt", price: 7, has: ["gluten", "dairy"], swap: { gluten: "on seeded gluten free bread", dairy: "with olive oil" } },
    { name: "Beets", with: "Whipped feta, pistachio", price: 14, has: ["dairy", "nuts"], swap: { nuts: "with toasted seeds", dairy: "without the feta" } },
    { name: "Mussels", with: "Cider, leeks, butter", price: 18, has: ["shellfish", "dairy"], swap: { dairy: "with olive oil" } },
    { name: "White bean soup", with: "Rosemary, black pepper", price: 11, has: [] },
  ] },
  { course: "Mains", dishes: [
    { name: "Rye gnocchi", with: "Mushrooms, sage, brown butter", price: 24, has: ["gluten", "dairy", "egg"], swap: { dairy: "with sage oil" } },
    { name: "Roast chicken", with: "Lemon, potatoes, pan juices", price: 29, has: ["meat"] },
    { name: "Lake trout", with: "Almonds, brown butter, greens", price: 31, has: ["fish", "dairy", "nuts"], swap: { nuts: "without almonds", dairy: "with lemon oil" } },
    { name: "Roast squash", with: "Lentils, chili oil, herbs", price: 22, has: [] },
    { name: "Short rib", with: "Rye crumbs, horseradish cream", price: 34, has: ["meat", "gluten", "dairy"], swap: { gluten: "without crumbs", dairy: "with fresh horseradish" } },
  ] },
  { course: "Sweet", dishes: [
    { name: "Chocolate rye cake", with: "Soured cream", price: 12, has: ["gluten", "dairy", "egg"] },
    { name: "Poached pear", with: "Hazelnuts, thyme", price: 11, has: ["nuts"], swap: { nuts: "without hazelnuts" } },
    { name: "Lemon sorbet", with: "Olive oil, salt", price: 9, has: [] },
  ] },
];
const ALL = MENU.flatMap((c) => c.dishes);

// Monday is closed. The rest is opening and last call, on a 24 hour clock.
const HOURS: Record<number, [number, number]> = { 0: [16, 21], 2: [17, 22], 3: [17, 22], 4: [17, 22], 5: [17, 23], 6: [17, 23] };

type Seat = string[];
// yes, yes with a change, or no: what the kitchen would say about one dish for one guest.
function answer(dish: Dish, seat: Seat): { ok: boolean; change: string[] } {
  const no = new Set(seat.flatMap((k) => NEEDS.find((n) => n.key === k)!.no));
  const clash = dish.has.filter((f) => no.has(f));
  return { ok: clash.every((f) => dish.swap?.[f]), change: clash.map((f) => dish.swap?.[f] ?? "").filter(Boolean) };
}
const place = (i: number, n: number) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return { left: `${(50 + Math.cos(a) * 36).toFixed(2)}%`, top: `${(50 + Math.sin(a) * 36).toFixed(2)}%` }; };

export default function Restaurant({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const now = useNow();
  const [seats, setSeats] = useState<Seat[]>([[], ["vegetarian"], ["gluten"], ["nuts"]]);
  const [at, setAt] = useState(1);
  const [only, setOnly] = useState(false);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [who, setWho] = useState("");
  const [booked, setBooked] = useState(false);

  const change = (next: Seat[]) => { setSeats(next); setBooked(false); };
  const toggle = (k: string) => change(seats.map((x, i) => (i !== at ? x : x.includes(k) ? x.filter((y) => y !== k) : [...x, k])));
  const works = (d: Dish) => seats.every((x) => answer(d, x).ok);
  const shared = ALL.filter(works).length;
  const notes = NEEDS.map((n) => ({ n: seats.filter((x) => x.includes(n.key)).length, t: n.note })).filter((x) => x.n).map((x) => `${x.n} ${x.t}`);

  const hour = now ? now.getHours() + now.getMinutes() / 60 : 0;
  const today = now ? HOURS[now.getDay()] : undefined;
  const open = !now ? "" : !today ? "Closed today. Open tomorrow at 5." : hour < today[0] ? `Opens today at ${clock(today[0])}` : hour < today[1] ? `Open now, last call ${clock(today[1])}` : "Closed for tonight";
  const days = now ? Array.from({ length: 9 }, (_, i) => addDays(now, i)).filter((d) => HOURS[d.getDay()] && (d.getDate() !== now.getDate() || hour < HOURS[d.getDay()][1] - 1.5)).slice(0, 5) : [];
  const chosen = days[day];
  const times = chosen ? Array.from({ length: 12 }, (_, i) => HOURS[chosen.getDay()][0] + i / 2)
    .filter((h) => h <= HOURS[chosen.getDay()][1] - 1.5 && (dayName(chosen, now!) !== "Today" || h > hour + 0.5))
    .map((h) => ({ h, free: ((chosen.getDate() * 5 + h * 2 * 3) % 7 > 1) && !(seats.length > 6 && h >= 18.5 && h < 20.5) })) : [];

  return (
    <div ref={root} className={`${s.root} ${body.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={`${s.name} ${display.className}`}>{name}</p>
          <p className={s.open}>{open}</p>
          <button className={s.book} onClick={() => jump("book")}>Book a table</button>
        </header>

        <div className={s.hero}>
          <div className={s.words}>
            <Head full={full} level={1} className={`${s.h1} ${display.className}`}>Who’s coming?</Head>
            <p className={s.sub}>Press a plate and say what that guest can&apos;t eat. The menu below answers for the whole table.</p>
            <div className={s.guest}>
              <p className={s.guestName}>Guest {at + 1}{seats[at].length ? "" : " eats everything"}</p>
              <div className={s.needs} role="group" aria-label={`What guest ${at + 1} can't eat`}>{NEEDS.map((n) => <button key={n.key} aria-pressed={seats[at].includes(n.key)} onClick={() => toggle(n.key)}>{n.label}</button>)}</div>
              <div className={s.count}>
                <button disabled={seats.length >= 8} onClick={() => { change([...seats, []]); setAt(seats.length); }}>Add a guest</button>
                <button disabled={seats.length <= 1} onClick={() => { change(seats.filter((_, i) => i !== at)); setAt(Math.max(0, at - 1)); }}>Remove guest {at + 1}</button>
              </div>
            </div>
          </div>
          <div className={s.table} role="group" aria-label="The table">
            <div className={s.cloth} aria-hidden="true"><p className={display.className}>{shared}</p><span>of {ALL.length} dishes work for everyone</span></div>
            {seats.map((x, i) => <button key={i} className={s.plate} style={place(i, seats.length)} aria-pressed={at === i} data-need={x.length > 0 || undefined} onClick={() => setAt(i)} aria-label={`Guest ${i + 1}${x.length ? `, ${x.join(", ")}` : ""}`}><b className={display.className}>{i + 1}</b></button>)}
          </div>
        </div>

        <section className={s.menu} data-sec="menu">
          <div className={s.menuHead}>
            <Head full={full} level={2} className={`${s.h2} ${display.className}`}>Tonight’s menu</Head>
            <button aria-pressed={only} onClick={() => setOnly(!only)} className={s.only}>Only what everyone can eat</button>
          </div>
          <div className={s.courses}>
            {MENU.map((c) => {
              const list = c.dishes.filter((d) => !only || works(d));
              return (
                <div key={c.course}>
                  <Head full={full} level={3} className={s.course}>{c.course}</Head>
                  {list.length === 0 && <p className={s.none}>Nothing here suits everyone. Turn the filter off to see who can have what.</p>}
                  <ul>{list.map((d) => {
                    const all = seats.map((x) => answer(d, x)), swaps = [...new Set(all.filter((a) => a.ok).flatMap((a) => a.change))];
                    return (
                      <li key={d.name}>
                        <p className={s.dish}><span className={display.className}>{d.name}</span><b>{money(d.price)}</b></p>
                        <p className={s.with}>{d.with}</p>
                        <p className={s.who}>
                          <span role="img" aria-label={all.every((a) => a.ok) ? "Works for everyone" : `Works for guests ${all.map((a, i) => (a.ok ? i + 1 : 0)).filter(Boolean).join(", ") || "none"}`}>{all.map((a, i) => <i key={i} data-ok={a.ok} data-swap={a.change.length > 0 && a.ok}>{i + 1}</i>)}</span>
                          {swaps.length > 0 && <em>Or {swaps.join(", ")}</em>}
                        </p>
                      </li>
                    );
                  })}</ul>
                </div>
              );
            })}
          </div>
          <p className={s.key}>A filled number can eat it as it is. An outlined number can with the change shown. Tell your server about any allergy too. We cook in one kitchen.</p>
        </section>

        <section className={s.booking} data-sec="book">
          <div>
            <Head full={full} level={2} className={`${s.h2} ${display.className}`}>A table for {seats.length}</Head>
            <p className={s.slip}>{notes.length ? `The kitchen will know: ${notes.join(", ")}.` : "No allergies or diets to pass on."}</p>
            {seats.length > 6 && <p className={s.slip}>For seven or more we seat early or late, so the whole table eats together.</p>}
          </div>
          {booked && chosen && time !== null ? (
            <div className={s.done} role="status"><p className={display.className}>{dayName(chosen, now!)} at {clock(time)}</p><p>{who.trim() || "Your table"}, {seats.length} {seats.length === 1 ? "guest" : "guests"}{notes.length ? `, ${notes.join(", ")}` : ""}. This is a demo, so nothing was booked.</p><button onClick={() => setBooked(false)}>Change it</button></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (time !== null) setBooked(true); }}>
              <div className={s.days} role="group" aria-label="Day">{days.map((d, i) => <button type="button" key={d.getTime()} aria-pressed={day === i} onClick={() => { setDay(i); setTime(null); }}>{dayName(d, now!)}</button>)}</div>
              <div className={s.times} role="group" aria-label="Time">{times.map((t) => <button type="button" key={t.h} disabled={!t.free} aria-pressed={time === t.h} onClick={() => setTime(t.h)}>{clock(t.h)}</button>)}</div>
              <div className={s.last}><label>Name for the booking<input required value={who} maxLength={40} onChange={(e) => setWho(e.target.value)} autoComplete="off" /></label><button className={s.solid} disabled={time === null}>{time === null ? "Pick a time" : "Book the table"}</button></div>
            </form>
          )}
        </section>
        <footer className={s.foot}><p>{name}. Dinner Tuesday to Sunday. Closed Monday, when we bake.</p></footer>
      </div>
    </div>
  );
}
