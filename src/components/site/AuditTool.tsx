"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { INDUSTRIES } from "@/lib/industries";

type Check = { id: string; group: string; label: string; why: string; pass: boolean };
type Result = { host: string; score: number; loadSeconds: number; platform: string; checks: Check[] };

const GROUPS: [string, string][] = [
  ["search", "Being found on Google"], ["clients", "Turning visitors into calls"], ["speed", "Speed and phones"], ["trust", "Looking trustworthy"], ["ai", "Being quoted by AI assistants"],
];

export function AuditTool({ startUrl, startIndustry }: { startUrl: string; startIndustry: string }) {
  const [url, setUrl] = useState(startUrl);
  const [industry, setIndustry] = useState(startIndustry);
  const [busy, setBusy] = useState(Boolean(startUrl));
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const started = useRef(false);

  const run = useCallback(async (address: string, trade: string) => {
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: address, industry: trade }) });
      const data = await res.json();
      if (res.ok) { setResult(data); setError(""); } else { setResult(null); setError(data.error); }
    } catch {
      setResult(null);
      setError("The check didn't run. See if you're online, then try again.");
    }
    setBusy(false);
  }, []);

  useEffect(() => {
    if (started.current || !startUrl) return;
    started.current = true;
    void run(startUrl, startIndustry);
  }, [run, startUrl, startIndustry]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    void run(url, industry);
  }

  const missing = result?.checks.filter((c) => !c.pass).length ?? 0;
  return (
    <>
      <form className="audit-form" onSubmit={submit}>
        <input className="input" required maxLength={300} aria-label="Your website address" placeholder="yourbusiness.com" value={url} onChange={(e) => setUrl(e.target.value)} autoComplete="url" autoCapitalize="none" spellCheck={false} inputMode="url" />
        <select className="input" aria-label="Your industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {INDUSTRIES.map((i) => <option key={i.key} value={i.key}>{i.name}</option>)}<option value="other">Another industry</option>
        </select>
        <button className="btn" disabled={busy}>{busy ? "Reading your site" : "Check my website"}</button>
      </form>
      <div aria-live="polite">
        {error && <p className="alert" style={{ marginTop: 24 }}>{error}</p>}
        {busy && !error && <p className="lead" style={{ marginTop: 32 }}>Opening your homepage and reading it. This usually takes about ten seconds.</p>}
      </div>
      {result && !busy && (
        <div className="grid12" style={{ marginTop: 64, rowGap: 48 }}>
          <div className="c5 stack">
            <p className="score">{result.score}</p>
            <h2 className="t3">{result.host} scored {result.score} out of 100</h2>
            <p className="copy">{missing === 0 ? "We found nothing missing. That's rare." : `${missing} of ${result.checks.length} checks need work.`} The homepage answered in {result.loadSeconds} seconds{result.platform ? ` and runs on ${result.platform}` : ""}.</p>
            <div className="row"><Link className="btn" href={`/book${industry !== "other" ? `?industry=${industry}` : ""}`}>Book a call about this</Link></div>
            <p className="small">We only read the homepage, and some sites hide parts of themselves from automatic checks. Treat this as a list of things to look at.</p>
          </div>
          <div className="c7 checks">
            {GROUPS.map(([g, title]) => {
              const list = result.checks.filter((c) => c.group === g).sort((a, b) => Number(a.pass) - Number(b.pass));
              return (
                <div key={g}>
                  <h3 className="t3">{title}</h3>
                  <ul>{list.map((c) => (
                    <li key={c.id}><span className="tick" data-ok={c.pass} /><strong>{c.label}<span className="trap">{c.pass ? ", found" : ", missing"}</span></strong>{!c.pass && <p className="copy">{c.why}</p>}</li>
                  ))}</ul>
                </div>
              );
            })}
            <p className="small">A filled square means we found it. An empty one means we didn&apos;t.</p>
          </div>
        </div>
      )}
    </>
  );
}
