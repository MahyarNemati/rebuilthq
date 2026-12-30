"use client";

import Link from "next/link";
import { useState } from "react";

export function CancelCall({ id, when }: { id: string; when: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const local = new Date(when).toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });

  async function cancel() {
    setState("busy"); setError("");
    try {
      const res = await fetch("/api/bookings/cancel", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      if (res.ok) return setState("done");
      setError((await res.json()).error);
    } catch { setError("The call was not cancelled. See if you're online, then try again."); }
    setState("idle");
  }

  if (state === "done") return <div className="stack" role="status"><p className="lead">Your call is cancelled. The time is open for someone else.</p><div className="row"><Link className="btn" href="/book">Pick another time</Link></div></div>;
  return (
    <div className="stack">
      <p className="lead" suppressHydrationWarning>Your call is on {local}.</p>
      {error && <p className="alert" role="alert">{error}</p>}
      <div className="row"><button className="btn" onClick={cancel} disabled={state === "busy"}>{state === "busy" ? "Cancelling" : "Cancel this call"}</button><Link className="link" href="/">Keep it</Link></div>
    </div>
  );
}
