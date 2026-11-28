"use client";

import { useState } from "react";
import { PRACTICE_AREAS } from "@/lib/site";

const LANG_OPTIONS = ["Spanish", "Portuguese", "Chinese", "Tagalog", "Vietnamese", "Korean", "Haitian Creole", "Other"];

const inputCls =
  "w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm text-[var(--text)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent)] transition-colors";

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="text-xs tracking-wider uppercase text-[var(--text-muted)] mb-1.5 block" style={{ fontFamily: "var(--font-mono)" }}>
      {children}
    </label>
  );
}

export default function AuditForm() {
  const [form, setForm] = useState({
    name: "",
    firm: "",
    email: "",
    phone: "",
    city: "",
    website: "",
    practiceArea: "",
    message: "",
    hp: "",
  });
  const [languages, setLanguages] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function toggleLang(l: string) {
    setLanguages((cur) => (cur.includes(l) ? cur.filter((x) => x !== l) : [...cur, l]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, languages }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || "Something went wrong");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "sent") {
    return (
      <div className="glass-card rounded-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--accent-bg)] flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
        </div>
        <h3 className="text-2xl mb-2" style={{ fontFamily: "var(--font-display)" }}>Request received.</h3>
        <p className="text-[var(--text-secondary)]">
          We&apos;ll run your searches on Google, ChatGPT, Perplexity and Gemini{languages.length ? ` in ${languages.join(", ")}` : ""} and get back to you with what we find.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 md:p-8 space-y-5 !transform-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="f-name">Your name</Label>
          <input id="f-name" type="text" required maxLength={200} value={form.name} onChange={set("name")} className={inputCls} placeholder="Jane Ortiz" autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="f-firm">Firm name</Label>
          <input id="f-firm" type="text" required maxLength={200} value={form.firm} onChange={set("firm")} className={inputCls} placeholder="Ortiz Law, PLLC" autoComplete="organization" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="f-email">Email</Label>
          <input id="f-email" type="email" required maxLength={254} value={form.email} onChange={set("email")} className={inputCls} placeholder="you@yourfirm.com" autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="f-phone">Phone</Label>
          <input id="f-phone" type="tel" maxLength={40} value={form.phone} onChange={set("phone")} className={inputCls} placeholder="(555) 123-4567" autoComplete="tel" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="f-practice">Main practice area</Label>
          <select id="f-practice" required value={form.practiceArea} onChange={set("practiceArea")} className={inputCls}>
            <option value="" disabled>Choose one</option>
            {PRACTICE_AREAS.map((p) => (<option key={p} value={p}>{p}</option>))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <Label htmlFor="f-city">City / metro you serve</Label>
          <input id="f-city" type="text" required maxLength={120} value={form.city} onChange={set("city")} className={inputCls} placeholder="Houston, TX" />
        </div>
      </div>

      <div>
        <Label>Languages your clients speak</Label>
        <div className="flex flex-wrap gap-2">
          {LANG_OPTIONS.map((l) => (
            <button type="button" key={l} onClick={() => toggleLang(l)} aria-pressed={languages.includes(l)}
              className={`lang-chip ${languages.includes(l) ? "lang-chip--active" : ""}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="f-site">Current website (if any)</Label>
        <input id="f-site" type="text" maxLength={300} value={form.website} onChange={set("website")} className={inputCls} placeholder="yourfirm.com" autoComplete="url" />
      </div>
      <div>
        <Label htmlFor="f-msg">Anything else?</Label>
        <textarea id="f-msg" rows={3} maxLength={2000} value={form.message} onChange={set("message")} className={`${inputCls} resize-none`} placeholder="e.g. We get Spanish-speaking walk-ins but almost no calls from our website." />
      </div>

      {/* Honeypot — hidden from people, catches bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="f-hp">Leave this empty</label>
        <input id="f-hp" type="text" tabIndex={-1} autoComplete="off" value={form.hp} onChange={set("hp")} />
      </div>

      {status === "error" && <p className="text-sm text-[var(--accent)]">{error}. Please try again or email us directly.</p>}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center !rounded-lg">
        {status === "sending" ? "Sending…" : "Get My Free AI Visibility Audit"}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </button>
      <p className="text-center text-xs text-[var(--text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>
        Free. No obligation. We never share your information.
      </p>
    </form>
  );
}
