"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { Choice } from "./Choice";
import { Down } from "./Icons";

type Check = { id: string; group: string; label: string; why: string; pass: boolean };
type Result = { host: string; score: number; loadSeconds: number; platform: string; checks: Check[] };

const TRADES = [...INDUSTRIES.map((i) => ({ value: i.key as string, label: i.name })), { value: "other", label: "Another industry" }];
const GROUPS: [string, string][] = [
  ["search", "Being found on Google"], ["clients", "Turning visitors into calls"], ["speed", "Speed and phones"], ["trust", "Looking trustworthy"], ["ai", "Being quoted by AI assistants"],
];

const MARKS = ["Reading your homepage", "Looking for service pages", "Checking speed and phones", "Checking what AI assistants see"];

// The form works as a plain link to /audit before any script loads. Once it does, the answer opens right under it,
// in a panel that never grows: the score stays put and the list scrolls inside.
// `industry` fixes the trade and hides the menu. `preset` only chooses what the menu starts on.
export function AuditTool({ startUrl = "", industry: fixed = "", preset = "other" }: { startUrl?: string; industry?: string; preset?: string }) {
  const [url, setUrl] = useState(startUrl);
  const [picked, setPicked] = useState<string | null>(null);
  const industry = fixed || picked || preset;
  const [busy, setBusy] = useState(Boolean(startUrl));
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [show, setShow] = useState<"missing" | "found">("missing");
  const started = useRef(false);
  const list = useRef<HTMLDivElement>(null);

  const run = useCallback(async (address: string, trade: string) => {
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: address, industry: trade }) });
      const data = await res.json();
      if (res.ok) { setResult(data); setError(""); setShow(data.checks.every((c: Check) => c.pass) ? "found" : "missing"); } else { setResult(null); setError(data.error); }
    } catch {
      setResult(null);
      setError("The check didn't run. See if you're online, then try again.");
    }
    setBusy(false);
  }, []);

  useEffect(() => {
    if (started.current || !startUrl) return;
    started.current = true;
    void run(startUrl, industry);
  }, [run, startUrl, industry]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    void run(url, industry);
  }

  const missing = result?.checks.filter((c) => !c.pass).length ?? 0;
  const groups = result ? GROUPS.map(([g, name]) => ({ g, name, list: result.checks.filter((c) => c.group === g && c.pass === (show === "found")) })).filter((x) => x.list.length) : [];
  const pick = (next: "missing" | "found") => { setShow(next); list.current?.scrollTo({ top: 0 }); };

  return (
    <>
      <form className="audit-form" action="/audit" onSubmit={submit}>
        <input className="input" name="url" required maxLength={300} aria-label="Your website address" placeholder="yourbusiness.com" value={url} onChange={(e) => setUrl(e.target.value)} autoComplete="url" autoCapitalize="none" spellCheck={false} inputMode="url" />
        {fixed ? <input type="hidden" name="industry" value={fixed} /> : (
          <Choice className="input" name="industry" title="Your industry" aria-label="Your industry" options={TRADES} value={industry} choose={setPicked}>
            {TRADES.find((t) => t.value === industry)?.label}<Down />
          </Choice>
        )}
        <button className="btn" disabled={busy}>{busy ? "Reading your site" : "Check my website"}</button>
      </form>
      <div aria-live="polite">
        {error && !busy && <p className="alert" style={{ marginTop: 24 }}>{error}</p>}
        {busy && <span className="trap">Opening your homepage and reading it. This usually takes about ten seconds.</span>}
        {result && !busy && <span className="trap">{result.host} scored {result.score} out of 100. {missing} checks need work.</span>}
      </div>
      {busy && (
        <div className="verdict verdict-busy" aria-hidden="true">
          <p className="t3">Opening {url.replace(/^https?:\/\//i, "").replace(/\/.*$/, "") || "your site"}</p>
          <ul>{MARKS.map((m, n) => <li key={m} style={{ animationDelay: `${n * 2.2}s` }}>{m}</li>)}</ul>
        </div>
      )}
      {result && !busy && (
        <div className="verdict">
          <div className="verdict-sum">
            <p className="score">{result.score}</p>
            <div>
              <h3 className="t3">{result.host} scored {result.score} out of 100</h3>
              <p className="copy">{missing === 0 ? "We found nothing missing. That's rare." : `${missing} of ${result.checks.length} checks need work.`} <span className="verdict-more">The homepage answered in {result.loadSeconds} seconds{result.platform ? ` and runs on ${result.platform}` : ""}.</span></p>
            </div>
            <Link className="btn" href={`/book${industry !== "other" ? `?industry=${industry}` : ""}`}>Book a call about this</Link>
            <p className="small verdict-more">We only read the homepage, and some sites hide parts of themselves from automatic checks. Treat this as a list of things to look at.</p>
          </div>
          <div className="verdict-main">
            <div className="verdict-tabs" role="group" aria-label="Which checks to show">
              <button type="button" aria-pressed={show === "missing"} onClick={() => pick("missing")}>Needs work <span>{missing}</span></button>
              <button type="button" aria-pressed={show === "found"} onClick={() => pick("found")}>Found <span>{result.checks.length - missing}</span></button>
            </div>
            <div className="verdict-list" ref={list} tabIndex={0} role="region" aria-label={show === "missing" ? "Checks that need work" : "Checks we found"}>
              {groups.length === 0 && <p className="copy" style={{ paddingTop: 20 }}>{show === "missing" ? "Nothing here. Every check passed." : "We didn't find any of the things we look for."}</p>}
              {groups.map((x) => (
                <section key={x.g}>
                  <h4>{x.name}</h4>
                  <ul>{x.list.map((c) => <li key={c.id}><span className="tick" data-ok={c.pass} /><strong>{c.label}</strong>{!c.pass && <p className="copy">{c.why}</p>}</li>)}</ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
