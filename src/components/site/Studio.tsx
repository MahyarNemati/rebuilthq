"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useId, useState } from "react";
import { Concept, loadConcept } from "@/concepts";
import { CONCEPTS, INDUSTRIES, type IndustryKey } from "@/lib/industries";
import { BrowserFrame, PhoneFrame } from "./Frames";
import s from "./Studio.module.css";

const address = (name: string) => `${name.toLowerCase().normalize("NFKD").replace(/&/g, "and").replace(/[^a-z0-9]/g, "").slice(0, 28) || "yourbusiness"}.example`;

// The homepage signature: type a name, pick a trade, and a working site rebuilds around it.
export function Studio() {
  const [name, setName] = useState("");
  const [key, setKey] = useState<IndustryKey>("electrical");
  const [changed, setChanged] = useState(0);
  const id = useId();
  const typed = useDeferredValue(name.trim());
  const shown = typed || CONCEPTS[key].name;
  const site = address(shown);
  const label = `Example website for ${shown}`;

  // Fetch the other five quietly once the page is idle, so switching feels instant.
  useEffect(() => {
    const t = setTimeout(() => INDUSTRIES.forEach((i) => loadConcept(i.key)), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div data-mark={key}>
      <div className={s.controls}>
        <div className={s.nameBox}>
          <label htmlFor={id}>Your business name</label>
          <input id={id} className={s.name} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={CONCEPTS[key].name} autoComplete="organization" spellCheck={false} />
        </div>
        <fieldset className={s.trades}>
          <legend>What you do</legend>
          <div>
            {INDUSTRIES.map((i) => (
              <label key={i.key} style={{ "--c": i.color, "--on": i.on } as React.CSSProperties} onPointerEnter={() => loadConcept(i.key)}>
                <input type="radio" name={`${id}t`} checked={key === i.key} onChange={() => { setKey(i.key); setChanged((n) => n + 1); }} />
                <span>{i.tab}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={s.stage}>
        <BrowserFrame address={site} label={label} className={s.wide}><Concept key={key} id={key} name={shown} /></BrowserFrame>
        <PhoneFrame label={`${label}, on a phone`} industry={key} scroll className={s.phone}><Concept key={key} id={key} name={shown} /></PhoneFrame>
        {changed > 0 && <span key={changed} className={s.wipe} aria-hidden="true" />}
      </div>
      <div className={s.caption}>
        <p><strong>Concept project.</strong> {typed ? "A working example with your name on it. Press anything." : `${CONCEPTS[key].name} is an invented business. Press anything, it works.`}</p>
        <p className={s.links}>
          <Link className="link" href={`/live/${key}${typed ? `?name=${encodeURIComponent(typed)}` : ""}`}>Open it full screen</Link>
          <Link className="link" href={`/book?industry=${key}${typed ? `&business=${encodeURIComponent(typed)}` : ""}`}>Book a call about yours</Link>
        </p>
      </div>
    </div>
  );
}
