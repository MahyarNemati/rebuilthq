"use client";

import { useEffect, useState } from "react";
import SiteMock, { VARIANTS } from "./SiteMock";

// One clean browser view that crossfades between sample sites for different practices.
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
      <div className="grid">
        {VARIANTS.map((v, i) => (
          <div key={v.practice} className="col-start-1 row-start-1 mock-fade min-w-0" style={{ opacity: i === active ? 1 : 0 }} aria-hidden={i !== active}>
            <SiteMock variant={i} />
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2" role="tablist" aria-label="Sample websites by practice area">
        {VARIANTS.map((v, i) => (
          <button
            key={v.practice}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`text-[17px] pb-1.5 border-b-2 transition-colors ${i === active ? "text-white border-[var(--brass-light)]" : "text-white/50 border-transparent hover:text-white/80"}`}
          >
            {v.practice}
          </button>
        ))}
      </div>
    </div>
  );
}
