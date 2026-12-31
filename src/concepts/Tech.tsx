"use client";

import { Schibsted_Grotesk } from "next/font/google";
import { useId, useMemo, useState, type ChangeEvent } from "react";
import { findSame, readTable, toCsv } from "./dedupe";
import { Head, money, useJump, type ConceptProps } from "./shared";
import s from "./Tech.module.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], display: "swap", preload: false });

const SAMPLE = `Name,Email,Phone,City
Robert Kessler,rkessler@northpine.example,(416) 555 0133,Toronto
Anita Rao,anita.rao@lumenfab.example,(312) 555 0119,Chicago
Bob Kessler,,416 555 0133,Toronto
MARISOL VEGA,marisol@vegatile.example,(512) 555 0187,Austin
Dev Okafor,dev@brightyard.example,(646) 555 0102,New York
Marisol Vega,marisol+billing@vegatile.example,,Austin
Hannah Lindqvist,hannah@fjordworks.example,(206) 555 0171,Seattle
Anita Rao,,312 555 0119,Chicago
Hana Lindqvist,h.lindqvist@fjordworks.example,,Seattle
Priya Shah,priya@tidalops.example,(415) 555 0164,Oakland
Owen Brandt,owen@brandtco.example,(303) 555 0126,Denver
R. Kessler,RKessler@northpine.example,,Toronto`;
const LIMIT = 400;

// First 1,000 records free, then a cent each to 25,000, then half a cent. The same sum the slider shows.
const STOPS = [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000];
const monthly = (n: number) => Math.max(0, Math.min(n, 25000) - 1000) * 0.01 + Math.max(0, n - 25000) * 0.005;

export default function Tech({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const id = useId();
  const [text, setText] = useState(SAMPLE);
  const [editing, setEditing] = useState(false);
  const [apart, setApart] = useState<number[]>([]); // groups the visitor says are different people, by first row
  const [said, setSaid] = useState("");
  const [size, setSize] = useState(4);

  const found = useMemo(() => { const t = readTable(text); return { ...findSame({ head: t.head, rows: t.rows.slice(0, LIMIT) }), cut: Math.max(0, t.rows.length - LIMIT) }; }, [text]);
  const groups = found.groups.filter((g) => !apart.includes(g.rows[0]));
  const extra = groups.reduce((n, g) => n + g.rows.length - 1, 0);
  const inGroup = (row: number) => found.groups.findIndex((g) => g.rows.includes(row));
  const clean = [found.head, ...found.rows.flatMap((r, i) => { const g = groups.find((x) => x.rows.includes(i)); return !g ? [r] : g.rows[0] === i ? [g.merged] : []; })];
  const load = (v: string) => { setText(v.slice(0, 200000)); setApart([]); setSaid(""); };

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) { load(await file.text()); setEditing(false); }
    e.target.value = "";
  }
  function download() {
    const url = URL.createObjectURL(new Blob([toCsv(clean)], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "clean-customers.csv"; a.click();
    URL.revokeObjectURL(url);
    setSaid("Saved. That file is yours to keep.");
  }

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}><p className={s.name}>{name}</p><nav className={s.nav} aria-label={`${name} sections`}><button onClick={() => jump("safe")}>Security</button><button onClick={() => jump("price")}>Pricing</button></nav></header>
        <div className={s.hero}>
          <Head full={full} level={1} className={s.h1}><span className={s.mark}>You have the same customer twice.</span></Head>
          <p className={s.sub}>{name} finds them, shows you why it thinks so and merges them when you agree. Try it here with your own list. It never leaves your browser.</p>
        </div>

        <section className={s.tool} data-sec="tool">
          <div className={s.bar}>
            <p className={s.sum} aria-live="polite"><b>{found.rows.length}</b> rows, <b>{found.rows.length - extra}</b> real customers</p>
            <div className={s.acts}>
              <button onClick={() => setEditing(!editing)} aria-expanded={editing} aria-controls={`${id}t`}>{editing ? "Show the result" : "Paste your list"}</button>
              <label className={s.file}>Open a CSV<input type="file" accept=".csv,.tsv,.txt,text/csv" onChange={pick} /></label>
              {text !== SAMPLE && <button onClick={() => { load(SAMPLE); setEditing(false); }}>Back to the sample</button>}
            </div>
          </div>
          {editing ? (
            <div className={s.edit} id={`${id}t`}><label htmlFor={`${id}x`}>Copy cells from a spreadsheet and paste them here, headings included.</label><textarea id={`${id}x`} value={text} spellCheck={false} onChange={(e) => load(e.target.value)} /></div>
          ) : (
            <div className={s.grid}>
              <div className={s.sheet} tabIndex={0} role="region" aria-label="Your list">
                <table><thead><tr><th aria-label="Row" />{found.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{found.rows.map((r, i) => { const g = inGroup(i); return <tr key={i} data-g={g >= 0 && groups.includes(found.groups[g]) ? g % 5 : undefined}><td>{i + 1}</td>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>; })}</tbody></table>
              </div>
              <div className={s.found}>
                {found.groups.length === 0 && <p className={s.none}>{found.rows.length ? "No duplicates in this one. Good list." : "Paste a few rows to start."}</p>}
                <ul>{found.groups.map((g, i) => {
                  const off = apart.includes(g.rows[0]);
                  return (
                    <li key={g.rows[0]} data-g={off ? undefined : i % 5}>
                      <p className={s.who}><b>{found.keys.name.map((c) => g.merged[c]).join(" ") || g.merged[0]}</b><span>Rows {g.rows.map((r) => r + 1).join(", ")}</span></p>
                      <p>{off ? "Kept as separate customers." : `Because: ${g.why}.`}</p>
                      <button onClick={() => { setApart(off ? apart.filter((x) => x !== g.rows[0]) : [...apart, g.rows[0]]); setSaid(""); }}>{off ? "Merge them after all" : "Not the same person"}</button>
                    </li>
                  );
                })}</ul>
              </div>
            </div>
          )}
          <div className={s.out}>
            <button className={s.solid} disabled={!found.rows.length} onClick={download}>Download the clean list</button>
            <p role="status">{said || (found.cut ? `This page reads the first ${LIMIT} rows. The product has no limit.` : `${extra} ${extra === 1 ? "row" : "rows"} merged. The fullest name, email and phone win.`)}</p>
          </div>
        </section>

        <section className={s.price} data-sec="price">
          <div>
            <Head full={full} level={2} className={s.h2}>{monthly(STOPS[size]) === 0 ? "Free" : `${money(monthly(STOPS[size]))} a month`}</Head>
            <p>For {STOPS[size].toLocaleString("en-US")} customer records, everyone on your team included. The first 1,000 are free for good.</p>
          </div>
          <label className={s.slide}>How many records do you keep?<input type="range" min={0} max={STOPS.length - 1} value={size} onChange={(e) => setSize(Number(e.target.value))} aria-valuetext={`${STOPS[size].toLocaleString("en-US")} records`} /><span><i>500</i><i>250,000</i></span></label>
        </section>
        <section className={s.safe} data-sec="safe">
          <Head full={full} level={2} className={s.h2}>What your IT team will ask</Head>
          <dl>
            <div><dt>Does it change our data?</dt><dd>Not until a person approves the merge. Every merge can be undone for ninety days.</dd></div>
            <div><dt>Where does it live?</dt><dd>In the region you choose. This page is different: it runs on your own computer.</dd></div>
            <div><dt>How do we leave?</dt><dd>Export everything as a file, then delete the account yourself. No call needed.</dd></div>
          </dl>
        </section>
        <footer className={s.foot}><p>{name}. Prices are sample figures.</p></footer>
      </div>
    </div>
  );
}
