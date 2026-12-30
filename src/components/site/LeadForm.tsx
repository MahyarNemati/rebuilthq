"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { readAttribution, trackConversion } from "@/lib/attribution";
import { INDUSTRIES } from "@/lib/industries";

type Props = { source: string; industry?: string; business?: string; short?: boolean; thanks?: boolean; button?: string };

export function LeadForm({ source, industry = "", business = "", short, thanks, button = "Send it" }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState<{ field: string; text: string } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("busy"); setError(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), source, attribution: readAttribution() }),
      });
      const data = await res.json();
      if (res.ok) {
        if (thanks) return router.push("/start/thanks");
        trackConversion();
        return setState("sent");
      }
      setError({ field: data.field ?? "", text: data.error });
      if (data.field) (form.elements.namedItem(data.field === "contact" ? "phone" : data.field) as HTMLElement | null)?.focus();
    } catch {
      setError({ field: "", text: "Your message did not go through. See if you're online, then send it again." });
    }
    setState("idle");
  }

  if (state === "sent") return <div className="good" role="status"><p className="t3">We have it.</p><p>We read every message ourselves and answer by the next business day.</p></div>;
  const bad = (f: string) => (error && (error.field === f || (error.field === "contact" && (f === "email" || f === "phone"))) ? true : undefined);

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label className="field"><span>Your name</span><input className="input" name="name" autoComplete="name" maxLength={120} aria-invalid={bad("name")} /></label>
      <label className="field"><span>Business name</span><input className="input" name="business" autoComplete="organization" maxLength={160} defaultValue={business} /></label>
      <div className="form-2">
        <label className="field"><span>Phone</span><input className="input" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-invalid={bad("phone")} /></label>
        <label className="field"><span>Email</span><input className="input" name="email" type="email" autoComplete="email" maxLength={254} aria-invalid={bad("email")} /></label>
      </div>
      {short ? <input type="hidden" name="industry" value={industry} /> : (
        <>
          <label className="field"><span>What you do</span>
            <select className="input" name="industry" defaultValue={industry}><option value="">Choose one</option>{INDUSTRIES.map((i) => <option key={i.key} value={i.key}>{i.name}</option>)}<option value="other">Something else</option></select>
          </label>
          <label className="field"><span>What would you like to change?</span><textarea className="input" name="message" maxLength={3000} /></label>
        </>
      )}
      <div className="trap" aria-hidden="true"><label>Leave this empty<input name="website2" tabIndex={-1} autoComplete="off" /></label></div>
      {error && <p className="alert" role="alert">{error.text}</p>}
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending" : button}</button>
      <p className="small">A phone number or an email is enough. We use it to answer you and for nothing else.</p>
    </form>
  );
}
