"use client";

import { useEffect, useState } from "react";
import { formatWebsite } from "@/lib/formatters";

type Check = { id: string; label: string; why: string; max: number; points: number; pass: boolean };
type Result = {
  ok: true; url: string; host: string; brand: string; title: string; platform: string;
  phone: string; loadSeconds: number; score: number; checks: Check[];
};

const STAGES = ["Connecting to the website", "Reading the page", "Checking phone and speed", "Checking search and AI readiness"];

function Gauge({ score }: { score: number }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setShown(score); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setShown(Math.round(score * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const r = 88, c = 2 * Math.PI * r;
  return (
    <div className="relative w-[220px] h-[220px] flex-shrink-0">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
        <circle cx="100" cy="100" r={r} fill="none" stroke="var(--brass-light)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[64px] leading-none text-white" style={{ fontFamily: "var(--font-display)" }}>{shown}</span>
        <span className="text-[15px] text-white/60 mt-1">out of 100</span>
      </div>
    </div>
  );
}

function Mark({ pass }: { pass: boolean }) {
  return pass ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brass-light)" strokeWidth="2.6" className="flex-shrink-0 mt-1" aria-label="Passed"><path d="M20 6L9 17l-5-5" /></svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E58C84" strokeWidth="2.6" className="flex-shrink-0 mt-1" aria-label="Needs work"><path d="M18 6L6 18M6 6l12 12" /></svg>
  );
}

export default function SiteAudit() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [stage, setStage] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (state !== "running") return;
    setStage(0);
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 1100);
    return () => clearInterval(t);
  }, [state]);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (!url.includes(".")) { setError("Enter your website address, like yourfirm.com."); setState("error"); return; }
    setState("running"); setError(""); setResult(null);
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setResult(json);
      setState("done");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "We couldn't reach that website. Check the address and try again.");
      setState("error");
    }
  }

  function fixIt() {
    window.dispatchEvent(new CustomEvent("consult:start", { detail: { website: result?.host ?? url, hasWebsite: "outdated" } }));
  }

  const failing = result?.checks.filter((c) => !c.pass) ?? [];
  const passing = result?.checks.filter((c) => c.pass) ?? [];
  const verdict = !result ? "" : result.score >= 85 ? "A strong foundation." : result.score >= 65 ? "Good, with clear room to improve." : "This website is likely costing you clients.";

  return (
    <div>
      <form onSubmit={run} noValidate className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
        <label htmlFor="audit-url" className="sr-only">Your website address</label>
        <input id="audit-url" type="text" inputMode="url" autoComplete="url" placeholder="yourfirm.com"
          value={url} onChange={(e) => { setUrl(formatWebsite(e.target.value)); if (state === "error") setState("idle"); }}
          className="flex-1 min-w-0 bg-white text-[var(--ink)] text-[19px] px-5 py-[16px] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-[var(--brass-light)]"
          style={{ borderRadius: 3 }} />
        <button type="submit" disabled={state === "running"} className="btn btn-brass whitespace-nowrap">
          {state === "running" ? "Checking…" : "Check my website"}
        </button>
      </form>
      <p className="min-h-[28px] mt-3 text-[16px] text-[#F2B8B5]" role="alert">{state === "error" ? error : ""}</p>

      {state === "running" && (
        <div className="mt-6 space-y-3" aria-live="polite">
          {STAGES.map((s, i) => (
            <p key={s} className={`flex items-center gap-3 text-[18px] transition-opacity duration-300 ${i <= stage ? "opacity-100 text-white" : "opacity-30 text-white/60"}`}>
              <span className={`w-2 h-2 rounded-full ${i < stage ? "bg-[var(--brass-light)]" : i === stage ? "bg-white animate-pulse" : "bg-white/30"}`} />
              {s}{i === 0 && url ? ` ${url}` : ""}
            </p>
          ))}
        </div>
      )}

      {state === "done" && result && (
        <div className="mt-10 step-enter" aria-live="polite">
          <div className="flex flex-col md:flex-row md:items-center gap-10 pb-10 border-b border-white/15">
            <Gauge score={result.score} />
            <div>
              <p className="kicker text-[var(--brass-light)] mb-2">Results for {result.host}</p>
              <h3 className="text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] text-white mb-3" style={{ fontFamily: "var(--font-display)" }}>{result.brand}</h3>
              <p className="text-[20px] text-white mb-4">{verdict} {failing.length > 0 && `${failing.length} of ${result.checks.length} checks need work.`}</p>
              <div className="text-[16.5px] text-white/65 space-y-1">
                {result.platform && <p>Built with {result.platform}</p>}
                {result.phone && <p>Phone found on the page: {result.phone}</p>}
                <p>Loaded in {result.loadSeconds} seconds from our server</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 pt-8">
            <div>
              <p className="text-[15px] font-semibold text-white/55 mb-2">Needs work</p>
              {failing.length === 0 && <p className="text-[17px] text-white/70 py-4">Nothing here. Well done.</p>}
              {failing.map((c) => (
                <div key={c.id} className="flex gap-4 py-4 border-b border-white/10">
                  <Mark pass={false} />
                  <div>
                    <p className="text-[18.5px] text-white">{c.label}</p>
                    <p className="text-[16px] text-white/60 leading-relaxed">{c.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 lg:mt-0">
              <p className="text-[15px] font-semibold text-white/55 mb-2">Passing</p>
              {passing.map((c) => (
                <div key={c.id} className="flex gap-4 py-4 border-b border-white/10">
                  <Mark pass />
                  <p className="text-[18.5px] text-white/85">{c.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-5">
            <button type="button" onClick={fixIt} className="btn btn-brass">Get a website that passes every check</button>
            <p className="text-[16.5px] text-white/60">Free consultation, no obligation.</p>
          </div>
        </div>
      )}
    </div>
  );
}
