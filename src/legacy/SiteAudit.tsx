"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatWebsite } from "@/lib/formatters";
import { smoothScrollTo } from "@/lib/scroll";

type Group = "search" | "clients" | "speed" | "trust" | "ai";
type Check = { id: string; group: Group; label: string; why: string; max: number; points: number; pass: boolean };
type Result = {
  ok: true; url: string; host: string; brand: string; title: string; platform: string;
  phone: string; loadSeconds: number; score: number; checks: Check[];
};

const GROUPS: { id: Group; name: string }[] = [
  { id: "search", name: "Found on Google" },
  { id: "clients", name: "Turns visitors into clients" },
  { id: "speed", name: "Fast, secure, works on phones" },
  { id: "trust", name: "Builds trust" },
  { id: "ai", name: "Ready for AI search" },
];
const GROUP_NAME = Object.fromEntries(GROUPS.map((g) => [g.id, g.name])) as Record<Group, string>;

const STAGES = ["Connecting to the website", "Reading every link and heading", "Checking phone use, speed and security", "Checking Google and AI search readiness", "Measuring speed on a phone"];

function useCountUp(target: number, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Gauge({ score }: { score: number }) {
  const shown = useCountUp(score);
  const r = 88, c = 2 * Math.PI * r;
  return (
    <div className="relative w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] flex-shrink-0">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
        <circle cx="100" cy="100" r={r} fill="none" stroke="var(--brass-light)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[56px] sm:text-[64px] leading-none text-white" style={{ fontFamily: "var(--font-display)" }}>{shown}</span>
        <span className="text-[15px] text-white/60 mt-1">out of 100</span>
      </div>
    </div>
  );
}

function Bar({ value, delay = 0, tone = "gold" }: { value: number; delay?: number; tone?: "gold" | "white" }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(value), 60 + delay); return () => clearTimeout(t); }, [value, delay]);
  return (
    <div className="h-[6px] w-full bg-white/10 rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-[width] duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] ${tone === "gold" ? "bg-[var(--brass-light)]" : "bg-white"}`} style={{ width: `${w}%` }} />
    </div>
  );
}

function Mark({ pass }: { pass: boolean }) {
  return pass ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brass-light)" strokeWidth="2.6" className="flex-shrink-0 mt-[5px]" aria-label="Passed"><path d="M20 6L9 17l-5-5" /></svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E58C84" strokeWidth="2.6" className="flex-shrink-0 mt-[5px]" aria-label="Needs work"><path d="M18 6L6 18M6 6l12 12" /></svg>
  );
}

export default function SiteAudit() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [stage, setStage] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"fail" | "pass">("fail");
  const [group, setGroup] = useState<Group | null>(null);
  const [atEnd, setAtEnd] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "running") return;
    setStage(0);
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 1100);
    return () => clearInterval(t);
  }, [state]);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (!url.includes(".")) { setError("Enter your website address, like yourfirm.com."); setState("error"); return; }
    setState("running"); setError(""); setResult(null); setTab("fail"); setGroup(null);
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

  const checks = useMemo(() => result?.checks ?? [], [result]);
  const failing = checks.filter((c) => !c.pass);
  const passing = checks.filter((c) => c.pass);
  const groups = GROUPS.map((g) => {
    const items = checks.filter((c) => c.group === g.id);
    const got = items.reduce((s, c) => s + c.points, 0);
    const max = items.reduce((s, c) => s + c.max, 0);
    return { ...g, passed: items.filter((c) => c.pass).length, count: items.length, pct: max ? Math.round((got / max) * 100) : 0 };
  });
  const list = (tab === "fail" ? failing : passing)
    .filter((c) => !group || c.group === group)
    .sort((a, b) => (tab === "fail" ? b.max - a.max : 0));

  const verdict = !result ? "" :
    result.score >= 90 ? "A strong website." :
    result.score >= 75 ? "Solid, with gaps worth fixing." :
    result.score >= 55 ? "Missing pieces that cost you clients." :
    "This website is likely costing you clients.";

  // fade at the bottom of the list only while there is more to scroll
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const check = () => setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4);
    check();
    el.scrollTop = 0;
    el.addEventListener("scroll", check, { passive: true });
    return () => el.removeEventListener("scroll", check);
  }, [list.length, tab, group, state]);

  useEffect(() => {
    if (state === "done") smoothScrollTo(resultRef.current, "start");
  }, [state]);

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
        <div ref={resultRef} className="mt-10 step-enter scroll-mt-28" aria-live="polite">
          {/* summary */}
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 pb-10 border-b border-white/15">
            <Gauge score={result.score} />
            <div className="min-w-0">
              <p className="kicker text-[var(--brass-light)] mb-2 break-words">Results for {result.host}</p>
              <h3 className="text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] text-white mb-3 break-words" style={{ fontFamily: "var(--font-display)" }}>{result.brand}</h3>
              <p className="text-[20px] text-white mb-4">{verdict} {failing.length > 0 && `${failing.length} of ${checks.length} checks need work.`}</p>
              <div className="text-[16.5px] text-white/65 space-y-1">
                {result.platform && <p>Built with {result.platform}</p>}
                {result.phone && <p>Phone found on the page: {result.phone}</p>}
                <p>Responded in {result.loadSeconds} seconds</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 pt-10">
            {/* breakdown */}
            <div>
              <p className="text-[15px] font-semibold text-white/55 mb-4">How your score breaks down</p>
              <div className="space-y-1 -mx-4">
                {groups.map((g, i) => {
                  const on = group === g.id;
                  return (
                    <button key={g.id} type="button" onClick={() => setGroup(on ? null : g.id)} aria-pressed={on}
                      className={`w-full text-left px-4 py-3.5 rounded-[3px] transition-colors ${on ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"}`}>
                      <span className="flex items-baseline justify-between gap-4 mb-2.5">
                        <span className={`text-[18px] ${on ? "text-[var(--brass-light)]" : "text-white"}`}>{g.name}</span>
                        <span className="text-[15px] text-white/55 whitespace-nowrap">{g.passed} of {g.count} passed</span>
                      </span>
                      <Bar value={g.pct} delay={i * 120} />
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 pt-8 border-t border-white/15 space-y-5">
                <div>
                  <span className="flex justify-between text-[16px] mb-2"><span className="text-white/70">Your website today</span><span className="text-white">{result.score}</span></span>
                  <Bar value={result.score} tone="white" delay={200} />
                </div>
                <div>
                  <span className="flex justify-between text-[16px] mb-2"><span className="text-[var(--brass-light)]">A website built by Rebuilth</span><span className="text-[var(--brass-light)]">Every check</span></span>
                  <Bar value={100} delay={500} />
                </div>
                <p className="text-[15.5px] text-white/55 leading-relaxed">Every website we build is made to pass all {checks.length} checks on this list.</p>
              </div>
            </div>

            {/* checks */}
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-4" role="tablist" aria-label="Audit results">
                {([["fail", "Needs work", failing.length], ["pass", "Passing", passing.length]] as const).map(([id, name, n]) => (
                  <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
                    className={`px-4 py-2 rounded-full text-[16px] transition-colors ${tab === id ? "bg-white text-[var(--ink)]" : "text-white/70 hover:text-white border border-white/20"}`}>
                    {name} <span className={tab === id ? "text-[var(--brass)]" : "text-white/45"}>{n}</span>
                  </button>
                ))}
                {group && (
                  <button type="button" onClick={() => setGroup(null)} className="ml-auto text-[15px] text-white/60 hover:text-white underline underline-offset-4 decoration-white/30">
                    Show all
                  </button>
                )}
              </div>
              {group && <p className="text-[15px] text-[var(--brass-light)] mb-1">{GROUP_NAME[group]}</p>}

              <div className="relative">
                <div ref={listRef} data-lenis-prevent className="audit-scroll max-h-[26rem] lg:max-h-[30rem] overflow-y-auto pr-3" tabIndex={0} aria-label={tab === "fail" ? "Checks that need work" : "Checks that passed"}>
                  {list.length === 0 && (
                    <p className="text-[17px] text-white/70 py-6">{tab === "fail" ? "Nothing to fix here." : "None of these checks passed yet."}</p>
                  )}
                  {list.map((c, i) => (
                    <div key={c.id} className="audit-item flex gap-4 py-4 border-b border-white/10" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
                      <Mark pass={c.pass} />
                      <div className="min-w-0">
                        <p className={`text-[18.5px] ${c.pass ? "text-white/85" : "text-white"}`}>{c.label}</p>
                        {!c.pass && <p className="text-[16px] text-white/60 leading-relaxed">{c.why}</p>}
                        {!group && <p className="text-[13.5px] text-white/35 mt-1">{GROUP_NAME[c.group]}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className={`pointer-events-none absolute left-0 right-3 bottom-0 h-20 bg-gradient-to-t from-[var(--brand)] to-transparent transition-opacity duration-300 ${atEnd ? "opacity-0" : "opacity-100"}`} aria-hidden="true" />
              </div>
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
