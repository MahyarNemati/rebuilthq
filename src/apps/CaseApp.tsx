"use client";

import { useState } from "react";
import s from "./apps.module.css";

const STEPS = [
  { t: "We sent your claim to the insurer", d: "March 3", b: "It included your medical records and the photos of the car.", state: "done" },
  { t: "They answered with an offer", d: "April 9", b: "It was too low. We told them why, in writing, the same week.", state: "done" },
  { t: "We are negotiating", d: "Now", b: "This part is slow and quiet. No news usually means they are reading.", state: "now" },
  { t: "Settle, or file a lawsuit", d: "Likely in June", b: "It's your decision. We will explain both choices on the phone first.", state: "next" },
];
const TABS = ["Case", "Papers", "Messages"] as const;

export default function CaseApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Case");
  const [open, setOpen] = useState(2);
  const [signed, setSigned] = useState(false);
  const [name, setName] = useState("");
  const [draft, setDraft] = useState("");
  const [mine, setMine] = useState<string[]>([]);

  return (
    <div className={s.app}>
      <div className={s.body}>
        {tab === "Case" && (
          <>
            <p className={s.title}>Any news?</p>
            <p className={s.sub}>Yes. We are negotiating with the insurer. You don&apos;t have to do anything today{signed ? "." : ", except sign one paper."}</p>
            <ol className={s.steps}>
              {STEPS.map((x, i) => (
                <li key={x.t} data-state={x.state}>
                  <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><b>{x.t}</b><span>{x.d}</span></button>
                  {open === i && <p>{x.b}</p>}
                </li>
              ))}
            </ol>
          </>
        )}
        {tab === "Papers" && (
          <>
            <p className={s.title}>Papers</p>
            <p className={s.sub}>{signed ? "Nothing left to sign." : "One paper needs your signature."}</p>
            <div className={s.sheet}>
              <b>Permission to get your medical records</b>
              <p>This lets us ask St. Brannock Hospital for the records from your visit on February 11. Nothing else.</p>
              {signed ? <p className={s.signature} role="status">{name}</p> : (
                <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) setSigned(true); }}>
                  <label className={s.field}>Type your name to sign<input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} autoComplete="off" /></label>
                  <button className={s.main} disabled={!name.trim()}>Sign this paper</button>
                </form>
              )}
            </div>
            <ul className={s.files}><li>Our agreement<span>Signed January 28</span></li><li>Letter to the insurer<span>Sent March 3</span></li></ul>
          </>
        )}
        {tab === "Messages" && (
          <>
            <p className={s.title}>Messages</p>
            <div className={s.chat}>
              <p className={s.them}>Hi, it&apos;s Miriam. The insurer has our reply. I expect to hear back within two weeks.</p>
              {mine.map((m, i) => <p key={i} className={s.me}>{m}</p>)}
              {mine.length > 0 && <p className={s.them} role="status">Got it. I read these every weekday before five.</p>}
            </div>
            <form className={s.send} onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { setMine([...mine, draft.trim()]); setDraft(""); } }}>
              <input aria-label="Message to your lawyer" placeholder="Write to your lawyer" value={draft} maxLength={160} onChange={(e) => setDraft(e.target.value)} />
              <button>Send</button>
            </form>
          </>
        )}
      </div>
      <div className={s.tabs} role="group" aria-label="Client portal sections">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}{t === "Papers" && !signed && <i>1</i>}</button>)}</div>
    </div>
  );
}
