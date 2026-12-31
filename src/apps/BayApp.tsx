"use client";

import { useState } from "react";
import s from "./apps.module.css";

type Part = "pad" | "tire" | "filter";
const FINDS: { part: Part; what: string; now: string; say: string; price: number; urgent: boolean }[] = [
  { part: "pad", what: "Front brake pads", now: "2 mm left", say: "New ones are 11 mm. We change them at 3.", price: 285, urgent: true },
  { part: "tire", what: "Rotate and balance", now: "Front tires wearing faster", say: "Evens them out so all four last about a year longer.", price: 60, urgent: false },
  { part: "filter", what: "Cabin air filter", now: "Full of leaves", say: "It can wait. You can also do this one yourself in five minutes.", price: 45, urgent: false },
];

function Photo({ part }: { part: Part }) {
  return (
    <svg viewBox="0 0 300 96" role="img" aria-label={{ pad: "A worn brake pad next to a new one", tire: "A tire worn on one edge", filter: "A filter full of leaves" }[part]} style={{ display: "block", width: "100%", background: "var(--wash)" }}>
      {part === "pad" && <g fill="var(--ink)"><rect x="42" y="20" width="12" height="56" /><rect x="54" y="24" width="7" height="48" fill="var(--app)" /><rect x="184" y="20" width="12" height="56" /><rect x="196" y="24" width="38" height="48" fill="var(--app)" /><text x="42" y="92" fontSize="13">Yours</text><text x="184" y="92" fontSize="13">New</text></g>}
      {part === "tire" && <g><path d="M40 82V34Q40 16 62 16H238Q260 16 260 34V82Z" fill="var(--ink)" /><path d="M84 16V82M124 16V82M164 16V82" stroke="#fff" strokeWidth="7" /><path d="M200 22V82" stroke="#fff" strokeWidth="2" /><path d="M206 16H238Q260 16 260 34V82H206Z" fill="var(--app)" opacity=".7" /></g>}
      {part === "filter" && <g><rect x="40" y="16" width="220" height="64" fill="#fff" stroke="var(--ink)" strokeWidth="4" /><path d="M58 18V78M76 18V78M94 18V78M112 18V78M130 18V78M148 18V78M166 18V78M184 18V78M202 18V78M220 18V78M240 18V78" stroke="var(--edge)" strokeWidth="3" />{[[80, 40], [128, 58], [170, 34], [214, 56], [104, 64]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`} d="M-14 0Q0-12 14 0Q0 12-14 0Z" fill="var(--app)" />)}</g>}
    </svg>
  );
}

export default function BayApp() {
  const [say, setSay] = useState<Record<number, boolean>>({});
  const [sent, setSent] = useState(false);
  const yes = FINDS.filter((_, i) => say[i]), left = FINDS.length - Object.keys(say).length;
  const total = yes.reduce((n, f) => n + f.price, 0);

  if (sent) return (
    <div className={s.app}>
      <p className={s.title}>{yes.length ? "We're on it" : "Nothing extra today"}</p>
      <p className={s.sub}>{yes.length ? "Your car is on the lift. Ready at 4:30 today." : "Your oil change is done. Come by any time before six."}</p>
      <dl className={s.lines}>
        <div><dt>Oil change, booked</dt><dd>$75</dd></div>
        {yes.map((f) => <div key={f.what}><dt>{f.what}</dt><dd>${f.price}</dd></div>)}
        <div className={s.total}><dt>Total</dt><dd>${total + 75}</dd></div>
      </dl>
      <div className={s.ok} role="status"><b>In writing</b>You said yes to {yes.length} of {FINDS.length}. Nothing else gets done without asking.</div>
      <button className={s.plain} onClick={() => setSent(false)}>Change my mind</button>
    </div>
  );

  return (
    <div className={s.app}>
      <div className={s.body}>
        <p className={s.title}>We found {FINDS.length} things</p>
        <p className={s.sub}>Yes or no to each. You decide.</p>
        {FINDS.map((f, i) => (
          <div className={s.sheet} key={f.what} style={{ marginBottom: 14 }}>
            <Photo part={f.part} />
            <b>{f.what}, ${f.price}</b>
            <p><strong>{f.now}.</strong> {f.say}{f.urgent ? " Please don't leave this one." : ""}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button className={say[i] === true ? s.main : s.plain} style={{ marginTop: 0, minHeight: 50 }} aria-pressed={say[i] === true} onClick={() => setSay({ ...say, [i]: true })}>Yes, do it</button>
              <button className={say[i] === false ? s.main : s.plain} style={{ marginTop: 0, minHeight: 50 }} aria-pressed={say[i] === false} onClick={() => setSay({ ...say, [i]: false })}>Not now</button>
            </div>
          </div>
        ))}
      </div>
      <button className={s.main} style={{ flex: "none" }} disabled={left > 0} onClick={() => setSent(true)}>{left ? `${left} left to answer` : total ? `Send, $${total} more` : "Send, nothing extra"}</button>
    </div>
  );
}
