"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const never = () => () => {};

export function CancelCall({ id, when }: { id: string; when: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  // The server does not know the visitor's timezone, so the time is written in the browser only.
  const local = useSyncExternalStore(never, () => new Date(when).toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }), () => "");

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
      <p className="lead">{local ? `Your call is on ${local}.` : "Loading your call"}</p>
      {error && <p className="alert" role="alert">{error}</p>}
      <div className="row"><button className="btn" onClick={cancel} disabled={state === "busy"}>{state === "busy" ? "Cancelling" : "Cancel this call"}</button><Link className="link" href="/">Keep it</Link></div>
    </div>
  );
}
