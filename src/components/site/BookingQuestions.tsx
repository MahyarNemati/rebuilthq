"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { readAttribution, trackConversion } from "@/lib/attribution";
import { PROJECT_QUESTIONS, Questions, SHORT_QUESTIONS, type Answers, type Problem } from "./Questions";

type Props = { source: string; industry?: string; business?: string; compact?: boolean; short?: boolean; thanks?: boolean; button?: string; notes?: string }; // notes: what the page already knows, added under their message

// Asks for a call one question at a time, then sends the answers to /api/inquiry, which emails them to us.
export function BookingQuestions({ source, industry = "", business = "", compact, short, thanks, button = "Send my answers", notes = "" }: Props) {
  const router = useRouter();
  const [sent, setSent] = useState<Answers | null>(null);
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (sent) done.current?.focus(); }, [sent]);

  async function send(a: Answers): Promise<Problem | null> {
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...a, message: [a.message, notes].filter(Boolean).join("\n\n").slice(0, 3000), source, attribution: readAttribution() }),
      });
      const data = await res.json();
      if (!res.ok) return { field: data.field === "contact" ? "email" : data.field ?? "", text: data.error };
      if (thanks) {
        router.push("/start/thanks"); // that page counts the conversion
        return new Promise(() => {}); // stay busy until it opens
      }
      trackConversion();
      setSent(a);
      return null;
    } catch {
      return { field: "", text: "Your answers did not go through. See if you're online, then send them again." };
    }
  }

  if (sent)
    return (
      <div className="ask-done">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" pathLength="1" /><path d="M20 33l8.5 8.5L45 25" pathLength="1" /></svg>
        <h2 className="ask-title" ref={done} tabIndex={-1}>Thanks, {sent.name.split(/\s+/)[0].slice(0, 24)}. We have it.</h2>
        <p className="lead">We&apos;ll answer by the next business day with a time for a call. You&apos;ll hear from us at <strong>{sent.phone || sent.email}</strong>.</p>
      </div>
    );

  return <Questions questions={short ? SHORT_QUESTIONS : PROJECT_QUESTIONS} start={{ industry, business }} button={button} busyButton="Sending" compact={compact} send={send} />;
}
