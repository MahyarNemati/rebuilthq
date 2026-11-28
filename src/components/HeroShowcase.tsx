"use client";

import { useEffect, useState } from "react";
import SiteMock, { PhoneSiteMock, VARIANTS } from "./SiteMock";

// Sample sites for different practices that crossfade on their own.
// Tablets and up see a browser; phones see the site on a phone.
export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % VARIANTS.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="min-w-0">
      <div className="hidden md:grid">
        {VARIANTS.map((v, i) => (
          <div key={v.practice} className="col-start-1 row-start-1 mock-fade min-w-0" style={{ opacity: i === active ? 1 : 0 }} aria-hidden={i !== active}>
            <SiteMock variant={i} />
          </div>
        ))}
      </div>

      <div className="md:hidden relative mx-auto w-[min(68vw,270px)]">
        <div className="grid">
          {VARIANTS.map((v, i) => (
            <div key={v.practice} className="col-start-1 row-start-1 mock-fade min-w-0" style={{ opacity: i === active ? 1 : 0 }} aria-hidden={i !== active}>
              <PhoneSiteMock variant={i} />
            </div>
          ))}
        </div>
        {/* floating proof cards */}
        <div className="absolute -left-[18%] top-[60%] bg-white px-3 py-2.5 flex items-center gap-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]" style={{ borderRadius: 4 }} aria-hidden="true">
          <span className="w-7 h-7 rounded-full bg-[var(--ink)] flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--brass-light)" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
          </span>
          <span className="text-[12.5px] leading-tight text-[var(--ink)] font-semibold">On Google<br /><span className="font-normal text-[var(--muted)]">Maps and search</span></span>
        </div>
        <div className="absolute -right-[16%] top-[80%] bg-[var(--ink)] border border-white/15 px-3 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]" style={{ borderRadius: 4 }} aria-hidden="true">
          <span className="block text-[11px] text-white/55 leading-tight">Recommended by</span>
          <span className="block text-[13px] text-[var(--brass-light)] font-semibold leading-tight">AI assistants</span>
        </div>
      </div>

      <div className="mt-8 md:mt-7 flex flex-wrap justify-center md:justify-start gap-x-6 md:gap-x-7 gap-y-2" role="tablist" aria-label="Sample websites by practice area">
        {VARIANTS.map((v, i) => (
          <button
            key={v.practice}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`text-[16px] md:text-[17px] pb-1.5 border-b-2 transition-colors ${i === active ? "text-white border-[var(--brass-light)]" : "text-white/50 border-transparent hover:text-white/80"}`}
          >
            {v.practice}
          </button>
        ))}
      </div>
    </div>
  );
}
