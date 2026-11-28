"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { smoothScrollTo } from "@/lib/scroll";
import { PRACTICE_AREAS } from "@/lib/site";
import { formatCity, formatEmail, formatFirm, formatName, formatPhone, formatWebsite, isEmail, phoneDigits } from "@/lib/formatters";

type Data = {
  email: string;
  name: string;
  firm: string;
  practiceArea: string;
  hasWebsite: "" | "none" | "outdated" | "ok";
  website: string;
  phone: string;
  city: string;
  hp: string;
};

const EMPTY: Data = { email: "", name: "", firm: "", practiceArea: "", hasWebsite: "", website: "", phone: "", city: "", hp: "" };

const STEPS = ["email", "name", "firm", "practice", "website", "contact"] as const;
type Step = (typeof STEPS)[number];

const WEBSITE_CHOICES: { value: Data["hasWebsite"]; label: string }[] = [
  { value: "none", label: "No, I don't have one yet" },
  { value: "outdated", label: "Yes, but it needs work" },
  { value: "ok", label: "Yes, and I'm happy with it" },
];

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  );
}

export default function ConsultForm() {
  const [data, setData] = useState<Data>(EMPTY);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const step: Step = STEPS[stepIdx];
  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setData((d) => ({ ...d, [k]: v })); setError(""); };

  // Focus the first field of each step (but not on first page load).
  const didMount = useRef(false);
  useEffect(() => {
    if (!didMount.current) { didMount.current = true; return; }
    inputRef.current?.focus({ preventScroll: true });
  }, [stepIdx]);

  // The hero email box starts the flow here, already on step two.
  useEffect(() => {
    const onStart = (e: Event) => {
      const detail = (e as CustomEvent<{ email?: string; website?: string; hasWebsite?: Data["hasWebsite"] }>).detail ?? {};
      setData((d) => ({
        ...d,
        ...(detail.email ? { email: detail.email } : {}),
        ...(detail.website ? { website: detail.website, hasWebsite: detail.hasWebsite ?? "outdated" } : {}),
      }));
      setError("");
      setStepIdx(detail.email ? 1 : 0);
      smoothScrollTo(rootRef.current, "center");
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 650);
    };
    window.addEventListener("consult:start", onStart);
    return () => window.removeEventListener("consult:start", onStart);
  }, []);

  const validate = useCallback((s: Step): string => {
    switch (s) {
      case "email": return isEmail(data.email) ? "" : "Enter an email address like you@yourfirm.com.";
      case "name": return data.name.trim().length >= 2 ? "" : "Enter your name.";
      case "firm": return data.firm.trim().length >= 2 ? "" : "Enter your firm's name. If you practice solo, your own name works.";
      case "practice": return data.practiceArea ? "" : "Choose the practice area closest to yours.";
      case "website": return data.hasWebsite ? "" : "Choose one option.";
      case "contact":
        if (data.city.trim().length < 2) return "Enter the city where you practice.";
        if (data.phone && phoneDigits(data.phone) < 10) return "Enter a full phone number, or leave it blank.";
        return "";
    }
  }, [data]);

  async function submit() {
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, hasWebsite: data.hasWebsite || "none", languages: [] }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.error || "failed");
      setStatus("sent");
    } catch {
      setStatus("failed");
      setError("Your request didn't go through. Send it again, or email us directly.");
    }
  }

  function next(override?: Partial<Data>) {
    const merged = { ...data, ...override };
    if (override) setData(merged);
    const msg = override ? "" : validate(step);
    if (msg) { setError(msg); return; }
    if (stepIdx === STEPS.length - 1) { submit(); return; }
    setStepIdx((i) => i + 1);
  }

  function back() { setError(""); setStepIdx((i) => Math.max(0, i - 1)); }

  const onKey = (e: React.KeyboardEvent) => { if (e.key === "Enter") { e.preventDefault(); next(); } };

  if (status === "sent") {
    return (
      <div ref={rootRef} className="bg-white px-7 py-14 sm:px-14 text-center" style={{ borderRadius: 3 }}>
        <div className="w-16 h-16 rounded-full bg-[var(--ink)] flex items-center justify-center mx-auto mb-7">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brass-light)" strokeWidth="2.5" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
        </div>
        <h3 className="h2 !text-[2.4rem] mb-4">Thank you, {data.name.split(" ")[0]}.</h3>
        <p className="body-lg measure mx-auto">We&apos;ve received your request and will contact you at <b className="text-[var(--ink)]">{data.email}</b> to schedule your free consultation.</p>
      </div>
    );
  }

  const progress = ((stepIdx + 1) / STEPS.length) * 100;

  return (
    <div ref={rootRef} className="bg-white px-6 py-9 sm:px-12 sm:py-12 min-h-[400px] sm:min-h-[470px] flex flex-col" style={{ borderRadius: 3 }}>
      {/* progress */}
      <div className="flex items-center justify-between mb-3 text-[15px] text-[var(--muted)]">
        <span>Step {stepIdx + 1} of {STEPS.length}</span>
        {stepIdx > 0 && <button type="button" onClick={back} className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--rule)] hover:decoration-[var(--ink)]">Back</button>}
      </div>
      <div className="h-[3px] bg-[var(--stone)] mb-10" aria-hidden="true">
        <div className="h-full bg-[var(--brass-light)] transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>

      <div key={step} className="step-enter flex-1 flex flex-col">
        {step === "email" && (
          <>
            <label htmlFor="c-email" className="h3 !text-[1.9rem] !font-normal mb-2 block">What&apos;s your email?</label>
            <p className="text-[17px] text-[var(--slate)] mb-7">We&apos;ll send your consultation details here.</p>
            <input ref={inputRef} id="c-email" type="email" inputMode="email" autoComplete="email" placeholder="you@yourfirm.com"
              value={data.email} onChange={(e) => set("email", formatEmail(e.target.value))} onKeyDown={onKey} className="step-input" />
          </>
        )}

        {step === "name" && (
          <>
            <label htmlFor="c-name" className="h3 !text-[1.9rem] !font-normal mb-2 block">What&apos;s your name?</label>
            <p className="text-[17px] text-[var(--slate)] mb-7">First and last name.</p>
            <input ref={inputRef} id="c-name" type="text" autoComplete="name" placeholder="Maria Lopez" maxLength={120}
              value={data.name} onChange={(e) => set("name", formatName(e.target.value))} onKeyDown={onKey} className="step-input" />
          </>
        )}

        {step === "firm" && (
          <>
            <label htmlFor="c-firm" className="h3 !text-[1.9rem] !font-normal mb-2 block">What&apos;s the name of your firm?</label>
            <p className="text-[17px] text-[var(--slate)] mb-7">If you practice on your own, your name is fine.</p>
            <input ref={inputRef} id="c-firm" type="text" autoComplete="organization" placeholder="Lopez Law Firm" maxLength={160}
              value={data.firm} onChange={(e) => set("firm", formatFirm(e.target.value))} onKeyDown={onKey} className="step-input" />
          </>
        )}

        {step === "practice" && (
          <>
            <p className="h3 !text-[1.9rem] !font-normal mb-2" id="c-practice">What&apos;s your main practice area?</p>
            <p className="text-[17px] text-[var(--slate)] mb-6">Pick the closest one.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="radiogroup" aria-labelledby="c-practice">
              {[...PRACTICE_AREAS, "Other"].map((p) => (
                <button key={p} type="button" role="radio" aria-checked={data.practiceArea === p}
                  onClick={() => next({ practiceArea: p })} className="choice !py-3.5">{p}</button>
              ))}
            </div>
          </>
        )}

        {step === "website" && (
          <>
            <p className="h3 !text-[1.9rem] !font-normal mb-2" id="c-site">Do you have a website now?</p>
            <p className="text-[17px] text-[var(--slate)] mb-6">Either answer is fine. Most firms we help are starting fresh.</p>
            <div className="space-y-2.5" role="radiogroup" aria-labelledby="c-site">
              {WEBSITE_CHOICES.map((c) => (
                <button key={c.value} type="button" role="radio" aria-checked={data.hasWebsite === c.value}
                  onClick={() => (c.value === "none" ? next({ hasWebsite: c.value, website: "" }) : set("hasWebsite", c.value))}
                  className="choice">{c.label}</button>
              ))}
            </div>
            {(data.hasWebsite === "outdated" || data.hasWebsite === "ok") && (
              <div className="mt-7 step-enter">
                <label htmlFor="c-url" className="text-[16px] font-semibold block mb-1">Website address <span className="font-normal text-[var(--muted)]">(optional)</span></label>
                <input ref={inputRef} id="c-url" type="text" inputMode="url" autoComplete="url" placeholder="yourfirm.com" maxLength={200}
                  value={data.website} onChange={(e) => set("website", formatWebsite(e.target.value))} onKeyDown={onKey} className="step-input" />
              </div>
            )}
          </>
        )}

        {step === "contact" && (
          <>
            <p className="h3 !text-[1.9rem] !font-normal mb-2">Last step. Where do you practice?</p>
            <p className="text-[17px] text-[var(--slate)] mb-7">Add a phone number if you&apos;d like a call instead of an email.</p>
            <label htmlFor="c-city" className="text-[16px] font-semibold block mb-1">City and state</label>
            <input ref={inputRef} id="c-city" type="text" autoComplete="address-level2" placeholder="Houston, TX" maxLength={120}
              value={data.city} onChange={(e) => set("city", formatCity(e.target.value))} onKeyDown={onKey} className="step-input mb-7" />
            <label htmlFor="c-phone" className="text-[16px] font-semibold block mb-1">Phone <span className="font-normal text-[var(--muted)]">(optional)</span></label>
            <input id="c-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 123 4567"
              value={data.phone} onChange={(e) => set("phone", formatPhone(e.target.value))} onKeyDown={onKey} className="step-input" />
          </>
        )}

        {/* honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
          <label htmlFor="c-hp">Leave this empty</label>
          <input id="c-hp" type="text" tabIndex={-1} autoComplete="off" value={data.hp} onChange={(e) => set("hp", e.target.value)} />
        </div>

        <p className="min-h-[28px] mt-4 text-[16px] text-[#A12A2A]" role="alert">{error}</p>

        {step !== "practice" && !(step === "website" && !data.hasWebsite) && (
          <div className="mt-auto pt-4 flex items-center gap-5">
            <button type="button" onClick={() => next()} disabled={status === "sending"} className="btn btn-brand">
              {step === "contact" ? (status === "sending" ? "Sending…" : "Request my free consultation") : "Continue"}
              {step !== "contact" && <Arrow />}
            </button>
            {step !== "contact" && step !== "website" && <span className="hidden sm:inline text-[15px] text-[var(--muted)]">or press Enter</span>}
          </div>
        )}
      </div>
    </div>
  );
}
