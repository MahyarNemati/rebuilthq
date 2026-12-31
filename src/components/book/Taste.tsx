"use client";

import { useState, type CSSProperties } from "react";
import { FEELS, setBrief, THEMES, useBrief } from "@/lib/brief";
import { useTrade } from "@/lib/market";
import { FEEL_LOOKS } from "@/lib/nameFonts";
import { Tick } from "@/components/site/Icons";
import { NameField, TradePick } from "@/components/site/TradeFields";
import s from "./Taste.module.css";

const MOST = 3; // sites they can send

// Optional questions about taste, with a sketch that changes as they answer. The answers go along with the booking.
export function Taste() {
  const { shown, words, industry } = useTrade();
  const { likes, theme, feel, look } = useBrief();
  const [rows, setRows] = useState(1);
  const t = THEMES[theme], f = FEEL_LOOKS[feel], face = { fontFamily: f.fontFamily, fontWeight: f.fontWeight } as CSSProperties;
  const open = Math.max(rows, likes.length);

  return (
    <div className={`wrap ${s.grid}`}>
      <div className={s.form}>
        <div className={s.part}>
          <h2 className="t3">Your business</h2>
          <NameField label="Business name" />
          <div className="field"><span id="what">What you do</span><TradePick label="What you do" /></div>
        </div>
        <div className={s.part}>
          <div><h2 className="t3">Sites you like</h2><p className="soft">Up to three, from any industry. We&apos;ll ask what you like about them.</p></div>
          {Array.from({ length: open }, (_, i) => (
            <label key={i} className="field"><span>{i ? `Site ${i + 1}` : "A site you like"}</span>
              <input className="input" type="text" inputMode="url" maxLength={200} placeholder="asiteyoulike.com" autoCapitalize="none" autoComplete="off" spellCheck={false} value={likes[i] ?? ""} onChange={(e) => setBrief({ likes: Array.from({ length: open }, (_, n) => (n === i ? e.target.value : likes[n] ?? "")) })} />
            </label>
          ))}
          {open < MOST && <button type="button" className={s.chip} onClick={() => setRows(open + 1)}>Add another site</button>}
        </div>
        <div className={`${s.part} ${s.after}`}>
          <div><h2 className="t3">Colours you lean towards</h2><p className="soft">Have a logo? We&apos;ll match it. This is only a starting point.</p></div>
          <div className={s.themes} role="group" aria-label="Colour theme">
            {THEMES.map((x, i) => <button key={x.name} type="button" className={s.theme} aria-pressed={i === theme} onClick={() => setBrief({ theme: i })}><span aria-hidden="true"><i style={{ background: x.bg }} /><i style={{ background: x.ink }} /><i style={{ background: x.accent }} /></span>{x.name}</button>)}
          </div>
        </div>
        <div className={`${s.part} ${s.after}`}>
          <h2 className="t3">How it should feel</h2>
          <div className={s.feels} role="group" aria-label="The feeling">{FEELS.map((x, i) => <button key={x} type="button" className={s.chip} aria-pressed={i === feel} onClick={() => setBrief({ feel: i })}>{x}</button>)}</div>
        </div>
        <div className={`${s.after} ${s.add}`} role="status">
          {look ? <p><Tick size={26} />Added. We&apos;ll look at it before we talk.</p> : <button type="button" className="btn btn-big" onClick={() => setBrief({ look: true })}>Add this to my call</button>}
        </div>
      </div>

      <div className={s.side}>
        <div className={s.sketch} aria-hidden="true" style={{ "--bg": t.bg, "--fg": t.ink, "--pop": t.accent, "--on": t.on, "--r": `${f.radius}px` } as CSSProperties}>
          <div className={s.sketchTop}><strong style={face}>{shown}</strong><span>Contact</span></div>
          <div className={s.sketchBody}>
            <p style={{ ...face, letterSpacing: f.letterSpacing, lineHeight: f.lineHeight }}>{words.opening}</p>
            <div style={face}>{industry.searches.rows.map((r) => <span key={r.page}>{r.page}</span>)}</div>
          </div>
          <div className={s.sketchFoot}><span>{industry.searches.rows[0].page}</span><span>Call us now</span></div>
        </div>
        <p className={`soft ${s.note}`}>A quick sketch to test colours and feeling. Your real design starts from an empty page.</p>
      </div>
    </div>
  );
}
