"use client";

import { useState } from "react";
import { formatEmail, isEmail } from "@/lib/formatters";

// Step one of the consultation form, in the hero. Hands the email to the full form below.
export default function HeroStart() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function start(e: React.FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) { setError("Enter an email address like you@yourfirm.com."); return; }
    window.dispatchEvent(new CustomEvent("consult:start", { detail: { email } }));
  }

  return (
    <form onSubmit={start} noValidate className="max-w-xl">
      <label htmlFor="hero-email" className="block text-[17px] text-white/75 mb-3">Start with your email. It takes about a minute.</label>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          id="hero-email" type="email" inputMode="email" autoComplete="email" placeholder="you@yourfirm.com"
          value={email} onChange={(e) => { setEmail(formatEmail(e.target.value)); setError(""); }}
          className="flex-1 min-w-0 bg-white text-[var(--ink)] text-[18px] px-5 py-[15px] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-[var(--brass-light)]"
          style={{ borderRadius: 3 }}
        />
        <button type="submit" className="btn btn-brass whitespace-nowrap">Get started</button>
      </div>
      <p className="min-h-[26px] mt-2 text-[15.5px] text-[#F2B8B5]" role="alert">{error}</p>
    </form>
  );
}
