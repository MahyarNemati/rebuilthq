"use client";

import { useState } from "react";
import { addDays, clock, longDate, useNow } from "@/concepts/time";
import s from "./apps.module.css";

type Kind = "dental" | "medspa";
type Copy = { visit: string; who: string; days: number; gap: string; done: string; care: { day: string; list: string[]; warn: string }[]; ask: string; quick: [string, string][] };
const COPY: Record<Kind, Copy> = {
  dental: {
    visit: "Crown fitting", who: "Dr. Ines Marlow", days: 6, gap: "The lab needs until then, so earlier isn't possible.", done: "Root canal, two days ago",
    care: [
      { day: "Today", list: ["Chew on the other side", "Brush gently, don't skip it", "Take pain relief before it wears off"], warn: "Swelling that grows, or a fever. Call us, day or night." },
      { day: "Tomorrow", list: ["Soreness should be fading", "Warm salt water after meals", "No nuts, ice or hard bread"], warn: "Pain that is worse than today." },
      { day: "This week", list: ["Eat normally on the other side", "Floss everywhere but the temporary", "Slide floss out, don't pull up"], warn: "The temporary crown comes loose. Keep it and call." },
    ],
    ask: "Ask the clinic", quick: [["Is it normal that it's sore when I bite?", "Yes, for a few days. If it still hurts by the weekend the bite may be high. Come by and we'll adjust it, no charge."], ["Can I have coffee?", "Yes, once you can feel your lip again. Try it lukewarm first."]],
  },
  medspa: {
    visit: "Microneedling, visit 2 of 3", who: "Mara Teller, nurse practitioner", days: 23, gap: "Skin needs four weeks between visits. We only show days that respect that.", done: "Visit 1, five days ago",
    care: [
      { day: "Today", list: ["Gentle wash, no scrub", "Plain moisturizer, twice", "Sunscreen, even if it's cloudy"], warn: "Yellow crusting or heat in one spot. Send us a photo." },
      { day: "Tomorrow", list: ["Light flaking is fine, don't pick", "Makeup is fine from now on", "Still no acids or retinol"], warn: "Redness that spreads instead of fading." },
      { day: "This week", list: ["Bring back your usual routine slowly", "Retinol from day seven", "Keep the sunscreen going"], warn: "Dark patches that weren't there before." },
    ],
    ask: "Ask the nurse", quick: [["Can I go to the gym?", "Yes, you're past the first two days. Shower soon after and skip the sauna this week."], ["It's still a bit red. Is that okay?", "Usually, yes. It should be lighter every day. Send a photo in daylight and I'll look this afternoon."]],
  },
};
const TABS = ["Visit", "Care", "Ask"] as const;

export default function ClinicApp({ kind }: { kind: Kind }) {
  const c = COPY[kind];
  const now = useNow();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Visit");
  const [shift, setShift] = useState(0);
  const [moving, setMoving] = useState(false);
  const [coming, setComing] = useState(false);
  const [day, setDay] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const [chat, setChat] = useState<number[]>([]);
  // Three later days, never a Sunday, each with its own hour.
  const options = now ? [0, 1, 3, 8].map((n, i) => { const d = addDays(now, c.days + n); return { d: d.getDay() === 0 ? addDays(d, 1) : d, h: [10, 14.5, 9, 16][i] }; }) : [];
  const at = options[shift];

  return (
    <div className={s.app}>
      <div className={s.body}>
        {tab === "Visit" && <>
          <p className={s.title}>{moving ? "Move your visit" : c.visit}</p>
          <p className={s.sub}>{moving ? c.gap : <>{at ? `${longDate(at.d)}, ${clock(at.h)}` : "\u00a0"}<br />{c.who}</>}</p>
          {moving ? <>
            <ul className={s.rows}>{options.map((o, i) => <li key={i}><button className={s.row} style={{ gridTemplateColumns: "1fr auto" }} onClick={() => { setShift(i); setMoving(false); setComing(false); }}><span><b>{longDate(o.d)}</b>{clock(o.h)}</span><span className={s.state} data-on={i === shift}>{i === shift ? "Yours" : ""}</span></button></li>)}</ul>
            <button className={s.plain} onClick={() => setMoving(false)}>Keep it as it is</button>
          </> : <>
            {coming ? <div className={s.ok} role="status"><b>See you then</b>We&apos;ll remind you the day before.</div> : <button className={s.main} onClick={() => setComing(true)}>I&apos;ll be there</button>}
            <button className={s.plain} onClick={() => setMoving(true)}>Move it</button>
            {shift > 0 && <p style={{ marginTop: 14 }} role="status">Moved. Your old time went to the first person on the waiting list.</p>}
            <div className={s.tally}><p>Last time</p><p><b>{c.done}</b></p></div>
          </>}
        </>}
        {tab === "Care" && <>
          <p className={s.title}>{c.care[day].day}</p>
          <p className={s.sub}>Only what matters {day === 2 ? "in the next few days" : day ? "then" : "now"}.</p>
          <ul className={s.tasks}>{c.care[day].list.map((t) => <li key={t}><label><input type="checkbox" checked={done.includes(t)} onChange={() => setDone(done.includes(t) ? done.filter((x) => x !== t) : [...done, t])} /><span>{t}</span></label></li>)}</ul>
          <div className={s.ok} style={{ marginTop: 12 }}><b>Call if you notice</b>{c.care[day].warn}</div>
          <button className={s.plain} onClick={() => setDay((day + 1) % 3)}>{day === 2 ? "Back to today" : `See ${c.care[day + 1].day.toLowerCase()}`}</button>
        </>}
        {tab === "Ask" && <>
          <p className={s.title}>{c.ask}</p>
          <div className={s.chat} aria-live="polite"><p className={s.them}>How is it going? You can ask anything here.</p>{chat.flatMap((i) => [<p key={`q${i}`} className={s.me}>{c.quick[i][0]}</p>, <p key={`a${i}`} className={s.them}>{c.quick[i][1]}</p>])}</div>
          {c.quick.map(([q], i) => !chat.includes(i) && <button key={q} className={s.plain} onClick={() => setChat([...chat, i])}>{q}</button>)}
        </>}
      </div>
      <div className={s.tabs} role="group" aria-label="Screens">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setMoving(false); }}>{t}</button>)}</div>
    </div>
  );
}
